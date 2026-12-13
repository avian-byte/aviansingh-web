import { shelfByCategory } from '@/lib/life';

/**
 * Avian's shelf, grouped by category. `full` shows the one-line takeaway for every book (the /reading page); the
 * compact form (Life) lists title and author only.
 */
export function Shelf({ full = true, headingLevel = 2 }: { full?: boolean; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <div className={full ? "shelf" : "shelf compact"} data-testid="shelf">
      {shelfByCategory().map((g) => (
        <section key={g.category} className="shelf-group" aria-label={g.category}>
          <H>{g.category}</H>
          <ul className="shelf-books">
            {g.books.map((b) => (
              <li key={b.title}>
                <span>
                  <cite className="bt" style={{ fontStyle: 'normal' }}>{b.title}</cite>
                  {b.must ? <span className="must">Must read</span> : null}
                </span>
                <span className="ba">{b.author}</span>
                {full ? <span className="bw">{b.why}</span> : null}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
