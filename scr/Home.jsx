import { Link } from 'react-router-dom';
import { Scene } from '../components/Art.jsx';
import Art from '../components/Art.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { CATEGORIES, PRODUCTS } from '../data/products.js';

export default function Home() {
  const featured = PRODUCTS.filter((p) => p.featured);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <h1>Мебель, в которой хочется остаться дома</h1>
            <p className="lead">Диваны, столы и свет из натуральных материалов. Собираем небольшими партиями и даём гарантию десять лет.</p>
            <div className="row">
              <Link className="btn" to="/catalog">Смотреть каталог</Link>
              <Link className="btn ghost" to="/about">О мастерской</Link>
            </div>
          </div>
          <Scene />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>Выберите комнату по предмету</h2>
          <div className="cats">
            {CATEGORIES.map((c) => {
              const sample = PRODUCTS.find((p) => p.category === c.id);
              return (
                <Link key={c.id} to={`/catalog?cat=${c.id}`} className="cat">
                  <Art category={c.id} tone={sample.tone} label={c.name} />
                  <span>{c.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="sec-head">
            <h2>Любимые вещи покупателей</h2>
            <Link className="link" to="/catalog">Весь каталог</Link>
          </div>
          <div className="grid">{featured.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <h2>Мы делаем меньше вещей, но делаем их лучше</h2>
          <div>
            <p className="lead">Каждая модель проходит полгода испытаний: на прочность каркаса, износ ткани и удобство посадки. Если что-то не выдерживает проверку, мы не выпускаем это в продажу.</p>
            <ul className="facts">
              <li><strong>10 лет</strong><span>гарантия на каркас</span></li>
              <li><strong>14 дней</strong><span>на возврат без объяснений</span></li>
              <li><strong>5–7 дней</strong><span>доставка по Москве и области</span></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
