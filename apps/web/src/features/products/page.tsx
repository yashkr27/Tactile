'use client';
import { useState, useEffect } from 'react';
import { categories, liveItems, slugify } from '@tactile/client';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Link from 'next/link';
import { Section, Intro, Listing, useSite } from '../../components/site';
export default function Products() {
  return (
    <Suspense fallback={<Section>Loading catalogue…</Section>}>
      <Catalogue />
    </Suspense>
  );
}
function Catalogue() {
  const query = useSearchParams().toString();
  const s = useSite(),
    [q, setQ] = useState(''),
    [group, setGroup] = useState(-1),
    [page, setPage] = useState(1);
  useEffect(() => {
    const restore = () => {
      const params = new URLSearchParams(location.search);
      setGroup(categories.findIndex((c) => slugify(c) === params.get('category')));
      setPage(Math.max(1, Number(params.get('page')) || 1));
      setQ(history.state?.searchText || '');
    };
    restore();
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, [query]);
  function update(g: number, p: number, v: string) {
    setGroup(g);
    setQ(v);
    setPage(p);
    const params = new URLSearchParams();
    if (categories[g]) params.set('category', slugify(categories[g]));
    if (p > 1) params.set('page', String(p));
    history.replaceState(
      { ...history.state, searchText: v },
      '',
      location.pathname + (params.size ? '?' + params : ''),
    );
  }
  const products = liveItems(s, 'product'),
    rows = products
      .filter(
        (x) =>
          (group < 0 || x.group === group) &&
          [x.name, x.summary, x.details, categories[x.group]]
            .join(' ')
            .toLowerCase()
            .includes(q.trim().toLowerCase()),
      )
      .sort((a, b) => a.name.localeCompare(b.name)),
    count = Math.max(1, Math.ceil(rows.length / 12)),
    current = Math.min(page, count);
  return (
    <>
      <Intro
        label="Catalogue"
        title="Explore products"
        description="Find software, hardware and cloud services for your organisation."
      />
      <Section tone="catalogue">
        <div className="cat">
          <div className="filters">
            <h2>Categories</h2>
            <select
              className="box compact-filter"
              aria-label="Product category"
              value={group}
              onChange={(e) => update(Number(e.target.value), 1, q)}
            >
              {['All categories', ...categories].map((label, i) => (
                <option key={label} value={i - 1}>
                  {label} (
                  {i === 0 ? products.length : products.filter((p) => p.group === i - 1).length})
                </option>
              ))}
            </select>
            {['All categories', ...categories].map((x, j) => (
              <button
                key={x}
                className={'filter ' + (group === j - 1 ? 'active' : '')}
                aria-pressed={group === j - 1}
                onClick={() => update(j - 1, 1, q)}
              >
                <span>{x}</span>
                <small>
                  {j === 0 ? products.length : products.filter((p) => p.group === j - 1).length}
                </small>
              </button>
            ))}
          </div>
          <div>
            <input
              className="box"
              aria-label="Search products"
              placeholder="Search products or brands"
              type="search"
              value={q}
              onChange={(e) => update(group, 1, e.target.value)}
            />
            <div className="bar stack">
              <b aria-live="polite">
                {rows.length} {rows.length === 1 ? 'product' : 'products'}
              </b>
              <button className="selectbtn" onClick={() => update(-1, 1, '')}>
                Clear filters
              </button>
            </div>
            {!rows.length && (
              <p>No products match this selection. Try a different search or clear filters.</p>
            )}
            <div className="pair">
              {rows.slice(12 * (current - 1), 12 * current).map((item) => (
                <Listing key={item.slug} item={item} />
              ))}
            </div>
            <div className="row">
              {count > 1 &&
                Array.from({ length: count }, (_, j) => (
                  <button
                    className={'selectbtn ' + (current === j + 1 ? 'active' : '')}
                    key={j}
                    onClick={() => {
                      update(group, j + 1, q);
                      window.scrollTo(0, 0);
                    }}
                  >
                    {j + 1}
                  </button>
                ))}
              <Link href="/contact">Ask about a product →</Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
