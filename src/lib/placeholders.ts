/**
 * Placeholder detection, shared by the CMS publish guard (content records), the source scan (string literals and JSX
 * text in src/) and the rendered-output scan (visible text of the built pages). See scripts/check-placeholders.mjs.
 *
 * Self-contained on purpose: no path aliases and only erasable TypeScript, so Node can run it directly from the
 * check script, and the TypeScript compiler is passed in rather than imported, so it is never bundled into the site.
 */
import type * as TS from 'typescript';

/**
 * A bracketed placeholder: "[" then a capitalised word (or a one-letter capital followed by a space, or TBD / TBC /
 * TK / XX), then up to 80 more characters, then "]". Character classes such as A-Z inside a regular expression do
 * not match, because the capital is not followed by a lowercase letter or a space.
 */
export const PLACEHOLDER = /\[(?:\p{Lu}\p{Ll}+|\p{Lu}(?=[\s\]])|TBD|TBC|TK|XX+)[^\]\n]{0,80}\]/u;

/** In visible rendered text, any bracketed run that contains a letter, capitalised or not. */
export const BRACKETED_TEXT = /\[(?=[^\]\n]*\p{L})[^\]\n]{1,80}\]/gu;

/** A visible "Sample" marker or sample-record wording in rendered output. */
export const SAMPLE_TEXT = /\bSample\b|\bsample (?:record|listing|content|tombstone|portfolio)s?\b/gu;

export interface AllowEntry {
  /** Repository-relative path the entry applies to. Omit to apply everywhere. */
  file?: string;
  /** The exact text that is allowed. */
  match: RegExp;
  /** Why this is legitimate. Required: every exception must be explained. */
  reason: string;
  /** Allowed only while this locale is not enabled in src/lib/i18n/config.ts. */
  whileLocaleDisabled?: string;
}

/** Legitimate bracketed text in source string literals and JSX text. Keep this list short. */
/** Legitimate bracketed text in source string literals and JSX text. Empty: nothing needs an exception. */
export const SOURCE_ALLOWLIST: AllowEntry[] = [];

/** Legitimate bracketed or "Sample" text in rendered output. Empty: nothing on the built site needs an exception. */
export const RENDERED_ALLOWLIST: AllowEntry[] = [];

export interface Finding {
  file: string;
  line?: number;
  text: string;
  kind: 'placeholder' | 'bracket' | 'sample';
}

const isAllowed = (list: AllowEntry[], file: string, text: string, disabledLocales: readonly string[]) =>
  list.some((a) => (!a.file || a.file === file) && a.match.test(text) && (!a.whileLocaleDisabled || disabledLocales.includes(a.whileLocaleDisabled)));

/** Every placeholder in a string. */
export function placeholdersIn(text: string): string[] {
  const re = new RegExp(PLACEHOLDER.source, 'gu');
  return [...text.matchAll(re)].map((m) => m[0]);
}

/** String literals, template text and JSX text in a TypeScript/TSX file: the text that can reach a visitor. Comments, types and regular expressions are skipped. */
export function sourceStrings(ts: typeof TS, code: string, fileName: string): { text: string; line: number }[] {
  const sf = ts.createSourceFile(fileName, code, ts.ScriptTarget.Latest, true, fileName.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const out: { text: string; line: number }[] = [];
  const visit = (n: TS.Node) => {
    if (
      ts.isStringLiteral(n) ||
      ts.isNoSubstitutionTemplateLiteral(n) ||
      ts.isTemplateHead(n) ||
      ts.isTemplateMiddle(n) ||
      ts.isTemplateTail(n) ||
      ts.isJsxText(n)
    ) {
      // Import and export paths are module specifiers, not text.
      const p = n.parent;
      const isSpecifier = p && (ts.isImportDeclaration(p) || ts.isExportDeclaration(p)) && p.moduleSpecifier === n;
      if (!isSpecifier) out.push({ text: n.text, line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1 });
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return out;
}

/** Scan one source file's strings for capitalised placeholders. */
export function scanSourceFile(ts: typeof TS, file: string, code: string, disabledLocales: readonly string[] = []): Finding[] {
  return sourceStrings(ts, code, file).flatMap(({ text, line }) =>
    placeholdersIn(text)
      .filter((m) => !isAllowed(SOURCE_ALLOWLIST, file, m, disabledLocales))
      .map((m) => ({ file, line, text: m, kind: 'placeholder' as const })),
  );
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s: string) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) =>
    e[0] === '#' ? String.fromCodePoint(e[1]?.toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : (ENTITIES[e.toLowerCase()] ?? m),
  );

/**
 * The text a visitor can see or hear in an HTML (or XML) document: element text, plus the alt, title, aria-label,
 * placeholder and meta content attributes. Scripts (including the React payload and JSON-LD) and styles are removed.
 */
export function visibleText(html: string): string {
  const attrs = [...html.matchAll(/\s(?:alt|title|aria-label|placeholder|content)="([^"]*)"/g)].map((m) => m[1] ?? '');
  const body = html
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ');
  return decode([body, ...attrs].join('\n')).replace(/[ \t\r\f\v]+/g, ' ');
}

/** Scan one rendered document for bracketed text and sample markers. */
export function scanRendered(file: string, html: string): Finding[] {
  const text = visibleText(html);
  const found: Finding[] = [];
  for (const m of text.matchAll(BRACKETED_TEXT)) if (!isAllowed(RENDERED_ALLOWLIST, file, m[0], [])) found.push({ file, text: m[0], kind: 'bracket' });
  for (const m of text.matchAll(SAMPLE_TEXT)) if (!isAllowed(RENDERED_ALLOWLIST, file, m[0], [])) found.push({ file, text: m[0], kind: 'sample' });
  if (/class="[^"]*\bbadge-sample\b/.test(html)) found.push({ file, text: 'badge-sample', kind: 'sample' });
  return found;
}
