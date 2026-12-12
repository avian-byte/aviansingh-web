import 'server-only';
import type { Playbook } from './content';
import { flow, H, M, monogram, newDoc, P, portrait, W, wrap } from './pdf';
import { pillar } from './pillars';
import { SITE } from './site';

/** A playbook as a branded PDF: night cover with the title and portrait, then the sections. */
export async function buildPlaybookPdf(pb: Playbook): Promise<Uint8Array> {
  const { doc, fonts: f, host } = await newDoc({ title: pb.title, subject: pb.subtitle });
  const cover = doc.addPage([W, H]);
  cover.drawRectangle({ x: 0, y: 0, width: W, height: H, color: P.night });
  const img = await portrait(doc, 'bw');
  cover.drawImage(img, { x: W - 260, y: 120, width: 260, height: 325 });
  monogram(cover, f, M, H - M - 44, 44);
  cover.drawText(`FREE PLAYBOOK · ${(pillar(pb.pillar)?.name ?? '').toUpperCase()}`, { x: M, y: H - 150, size: 10, font: f.semi, color: P.signal });
  let y = H - 200;
  for (const l of wrap(pb.title.toUpperCase(), f.black, 40, W - 2 * M)) {
    cover.drawText(l, { x: M, y, size: 40, font: f.black, color: P.paper });
    y -= 42;
  }
  y -= 10;
  for (const l of wrap(pb.subtitle, f.serif, 13, 280)) {
    cover.drawText(l, { x: M, y, size: 13, font: f.serif, color: P.ash });
    y -= 19;
  }
  cover.drawRectangle({ x: 0, y: 0, width: W, height: 120, color: P.signal });
  cover.drawText('AVIAN SINGH', { x: M, y: 64, size: 22, font: f.black, color: P.ink });
  cover.drawText(`${host} · Build the team. Close the deal. Show the work.`, { x: M, y: 40, size: 10, font: f.semi, color: P.ink });

  const fl = flow(doc, f, `${pb.title} · ${host}/playbooks/${pb.slug}`);
  fl.label('Who this is for');
  fl.para(pb.audience);
  fl.label('What you get');
  fl.para(pb.promise);
  fl.blocks([{ type: 'ul', items: pb.inside }]);
  if (pb.disclaimer) {
    fl.blocks([{ type: 'note', text: pb.disclaimer }]);
  }
  for (const s of pb.sections) {
    fl.heading(s.heading);
    fl.blocks(s.body);
  }
  fl.gap(10);
  fl.heading('Keep going', 14);
  fl.para(`Every other Sunday, The Close sends one lesson from the work and one framework you can use. Subscribe at ${host}/newsletter. More playbooks at ${host}/playbooks.`);
  fl.para(`Updated ${pb.updated}. © 2026 Avian Singh. You may share this PDF unchanged with credit to ${SITE.url.replace(/^https?:\/\//, '')}.`, P.stone);
  return doc.save();
}
