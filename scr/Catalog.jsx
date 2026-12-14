import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { CATEGORIES, PRODUCTS, catName } from '../data/products.js';

export default function Catalog() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const cat = params.get('cat') || 'all';
  const [sort, setSort] = useState('default');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, []);

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value && value !== 'all') next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const items = useMemo(() => {
    const s = q.trim().toLowerCase();
    let r = PRODUCTS.filter((p) =>
      (cat === 'all' || p.category === cat) &&
      (!s || `${p.name} ${p.material} ${catName(p.category)}`.toLowerCase().includes(s))
    );
    if (sort === 'asc') r = [...r].sort((a, b) => a.price - b.price);
    if (sort === 'desc') r = [...r].sort((a, b) => b.price - a.price);
    return r;
  }, [q, cat, sort]);

  const reset = () => { setParams({}, { replace: true }); setSort('default'); };

  return (
    <section className="sec-sm">
      <div className="wrap">
        <h1 className="h-page">Каталог</h1>
        <div className="filters">
          <div className="chips" role="group" aria-label="Категории">
            {[{ id: 'all', name: 'Все' }, ...CATEGORIES].map((c) => (
              <button key={c.id} className={'chip' + (cat === c.id ? ' on' : '')} onClick={() => setParam('cat', c.id)} aria-pressed={cat === c.id}>{c.name}</button>
            ))}
          </div>
          <div className="row ctl">
            <input type="search" value={q} onChange={(e) => setParam('q', e.target.value)} placeholder="Поиск по названию или материалу" aria-label="Поиск товаров" />
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Сортировка">
              <option value="default">По умолчанию</option>
              <option value="asc">Сначала дешевле</option>
              <option value="desc">Сначала дороже</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="grid" aria-busy="true">
            {Array.from({ length: 8 }, (_, i) => <div key={i} className="sk"><div /><span /><span /></div>)}
          </div>
        ) : items.length ? (
          <>
            <p className="muted count">Найдено товаров: {items.length}</p>
            <div className="grid">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          </>
        ) : (
          <div className="empty">
            <h2>Ничего не нашлось</h2>
            <p className="muted">Попробуйте изменить запрос или выбрать другую категорию.</p>
            <button className="btn" onClick={reset}>Сбросить фильтры</button>
          </div>
        )}
      </div>
    </section>
  );
}
