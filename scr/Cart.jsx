import { Link } from 'react-router-dom';
import Art from '../components/Art.jsx';
import Empty from '../components/Empty.jsx';
import { useStore } from '../context/Store.jsx';
import { FREE_DELIVERY_FROM, money } from '../lib/format.js';

export function Summary({ children }) {
  const { subtotal, delivery, total } = useStore();
  return (
    <aside className="summary">
      <h2>Ваш заказ</h2>
      <p><span>Товары</span><span>{money(subtotal)}</span></p>
      <p><span>Доставка</span><span>{delivery ? money(delivery) : 'Бесплатно'}</span></p>
      {delivery > 0 && <p className="muted small">Добавьте товаров на {money(FREE_DELIVERY_FROM - subtotal)} — и доставка будет бесплатной.</p>}
      <p className="total"><span>Итого</span><span>{money(total)}</span></p>
      {children}
    </aside>
  );
}

export default function Cart() {
  const { lines, setQty, remove, clear, MAX_QTY } = useStore();
  if (!lines.length) {
    return <div className="wrap"><Empty title="В корзине пока пусто" text="Выберите мебель в каталоге — она появится здесь." /></div>;
  }
  return (
    <section className="sec-sm">
      <div className="wrap">
        <h1 className="h-page">Корзина</h1>
        <div className="cart-grid">
          <ul className="lines">
            {lines.map(({ product: p, qty }) => (
              <li key={p.id} className="line">
                <Link to={`/product/${p.id}`} className="line-img"><Art category={p.category} tone={p.tone} label={p.name} /></Link>
                <div className="line-main">
                  <h3><Link to={`/product/${p.id}`}>{p.name}</Link></h3>
                  <p className="muted">{money(p.price)} за штуку</p>
                  <button className="link" onClick={() => remove(p.id)}>Удалить</button>
                </div>
                <div className="qty" role="group" aria-label={`Количество: ${p.name}`}>
                  <button onClick={() => setQty(p.id, qty - 1)} aria-label="Меньше">−</button>
                  <span>{qty}</span>
                  <button onClick={() => setQty(p.id, qty + 1)} aria-label="Больше" disabled={qty >= MAX_QTY}>+</button>
                </div>
                <p className="price line-sum">{money(p.price * qty)}</p>
              </li>
            ))}
            <li><button className="link" onClick={clear}>Очистить корзину</button></li>
          </ul>
          <Summary><Link className="btn block" to="/checkout">Оформить заказ</Link></Summary>
        </div>
      </div>
    </section>
  );
}
