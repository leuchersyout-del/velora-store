import ProductCard from '../components/ProductCard.jsx';
import Empty from '../components/Empty.jsx';
import { useStore } from '../context/Store.jsx';
import { PRODUCTS } from '../data/products.js';

export default function Favorites() {
  const { favs } = useStore();
  const items = PRODUCTS.filter((p) => favs.includes(p.id));
  if (!items.length) {
    return <div className="wrap"><Empty title="В избранном пока ничего нет" text="Нажмите на сердце у товара, чтобы сохранить его здесь." /></div>;
  }
  return (
    <section className="sec-sm">
      <div className="wrap">
        <h1 className="h-page">Избранное</h1>
        <div className="grid">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </div>
    </section>
  );
}
