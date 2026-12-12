import type { Block } from '@/lib/content';
import { Inline } from './Inline';

/** Renders content blocks as an essay or playbook body. */
export function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'p':
            return <p key={i}><Inline text={b.text} /></p>;
          case 'h2':
            return <h2 key={i}>{b.text}</h2>;
          case 'h3':
            return <h3 key={i}>{b.text}</h3>;
          case 'ul':
            return <ul key={i}>{b.items.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ul>;
          case 'ol':
            return <ol key={i}>{b.items.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ol>;
          case 'quote':
            return <blockquote key={i}><Inline text={b.text} /></blockquote>;
          case 'rule':
            return <p key={i} className="rule-line"><span>The rule: </span>{b.text}</p>;
          case 'note':
            return <p key={i} className="note"><Inline text={b.text} /></p>;
        }
      })}
    </div>
  );
}
