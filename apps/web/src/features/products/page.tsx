'use client';
import { useState, useEffect } from 'react';
import { categories, liveItems, slugify } from '@tactile/client';
import {
  LayoutGrid,
  Cloud,
  PenTool,
  ChartNoAxesCombined,
  ShieldCheck,
  Monitor,
  Video,
  Search,
} from 'lucide-react';
import Link from 'next/link';
import { Section, Intro, Listing, useSite } from '../../components/site';
export default function Products() {
  const s = useSite(),
    products = liveItems(s, 'product'),
    [q, setQ] = useState(''),
    [group, setGroup] = useState(-1),
    [page, setPage] = useState(1);
  useEffect(() => {
    const restore = () => {
      const params = new URLSearchParams(location.search);
      setGroup(categories.findIndex((c) => slugify(c) === params.get('category')));
      setPage(Math.max(1, Math.trunc(Number(params.get('page'))) || 1));
      setQ(history.state?.searchText || '');
    };
    restore();
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, []);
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
  const rows = products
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
            <label className="category-picker">
              Category
              <select
                className="box"
                value={group}
                onChange={(e) => update(Number(e.target.value), 1, q)}
              >
                {['All categories', ...categories].map((title, j) => (
                  <option key={title} value={j - 1}>
                    {title}
                  </option>
                ))}
              </select>
            </label>
            {['All categories', ...categories].map((x, j) => {
              const Icon =
                [LayoutGrid, Cloud, PenTool, ChartNoAxesCombined, ShieldCheck, Monitor, Video][j] ??
                LayoutGrid;
              return (
                <button
                  key={x}
                  className={'filter ' + (group === j - 1 ? 'active' : '')}
                  aria-pressed={group === j - 1}
                  onClick={() => update(j - 1, 1, q)}
                >
                  <Icon size={19} />
                  {x}{' '}
                  <span aria-hidden="true">
                    {j ? products.filter((item) => item.group === j - 1).length : products.length}
                  </span>
                </button>
              );
            })}
          </div>
          <div>
            <div className="finder">
              <Search size={21} />
              <input
                className="box"
                aria-label="Search products"
                placeholder="Search products or brands"
                type="search"
                value={q}
                onChange={(e) => update(group, 1, e.target.value)}
              />
            </div>
            <div className="bar results">
              <b aria-live="polite">
                {rows.length} {rows.length === 1 ? 'product' : 'products'}
              </b>
              <button
                className="selectbtn"
                disabled={!q && group === -1 && page === 1}
                onClick={() => update(-1, 1, '')}
              >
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
                    aria-current={current === j + 1 ? 'page' : undefined}
                    aria-label={'Page ' + (j + 1)}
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
