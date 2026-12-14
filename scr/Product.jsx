import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Art from '../components/Art.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Empty from '../components/Empty.jsx';
import { Heart } from '../components/Icons.jsx';
import { useStore } from '../context/Store.jsx';
import { PRODUCTS, catName } from '../data/products.js';
import { money } from '../lib/format.js';

export default function Product() {
  const { id } = useParams();
  const { add, favs, toggleFav, MAX_QTY } = useStore();
  const [qty, setQty] = useState(1);
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return <div className="wrap"><Empty title="Товар не найден" text="Возможно, ссылка устарела. Выберите товар в каталоге." /></div>;
  }
  const fav = favs.includes(product.id);
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id);

  return (
    <section className="sec-sm">
      <div className="wrap">
        <nav className="crumbs muted" aria-label="Навигация">
          <Link to="/catalog">Каталог</Link> / <Link to={`/catalog?cat=${product.category}`}>{catName(product.category)}</Link> / {product.name}
        </nav>
        <div className="pdp">
          <div className="pdp-media"><Art category={product.category} tone={product.tone} label={product.name} /></div>
          <div className="pdp-info">
            <h1>{product.name}</h1>
            <p className="price big">{money(product.price)}</p>
            <p className="lead">{product.desc}</p>
            <dl className="specs">
              <dt>Материалы</dt><dd>{product.material}</dd>
              <dt>Размеры</dt><dd>{product.dims}</dd>
              <dt>Доставка</dt><dd>5–7 дней, бесплатно от 150 000 ₽</dd>
              <dt>Гарантия</dt><dd>10 лет на каркас</dd>
            </dl>
            <div className="row buy">
              <div className="qty" role="group" aria-label="Количество">
                <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Меньше" disabled={qty <= 1}>−</button>
                <span aria-live="polite">{qty}</span>
                <button onClick={() => setQty(Math.min(MAX_QTY, qty + 1))} aria-label="Больше" disabled={qty >= MAX_QTY}>+</button>
              </div>
              <button className="btn grow" onClick={() => add(product.id, qty)}>Добавить в корзину</button>
              <button className={'icon outline' + (fav ? ' on' : '')} onClick={() => toggleFav(product.id)} aria-pressed={fav} aria-label={fav ? 'Убрать из избранного' : 'В избранное'}><Heart filled={fav} /></button>
            </div>
          </div>
        </div>
        {related.length > 0 && (
          <div className="related">
            <h2>Из этой же категории</h2>
            <div className="grid">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          </div>
        )}
      </div>
    </section>
  );
}
