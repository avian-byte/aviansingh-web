import type { ReactNode } from 'react';
import { Breadcrumbs } from './Breadcrumbs';

export function LegalPage({ title, path, updated, children }: { title: string; path: string; updated: string; children: ReactNode }) {
  return (
    <section className="section-tight">
      <div className="wrap stack-lg" style={{ maxWidth: 860 }}>
        <Breadcrumbs items={[{ name: title, path }]} />
        <h1 className="h1">{title}</h1>
        <p className="small muted">Last updated {updated}.</p>
        <div className="prose">{children}</div>
      </div>
    </section>
  );
}
