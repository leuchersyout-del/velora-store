import { useState } from 'react';
import { Link } from 'react-router-dom';
import Empty from '../components/Empty.jsx';
import { Summary } from './Cart.jsx';
import { useStore } from '../context/Store.jsx';
import { digits, isEmail, money } from '../lib/format.js';

const validate = (f) => {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'Введите имя и фамилию';
  if (!isEmail(f.email.trim())) e.email = 'Введите email в формате name@example.com';
  if (digits(f.phone).length < 10) e.phone = 'Введите телефон не короче 10 цифр';
  if (f.address.trim().length < 6) e.address = 'Укажите город, улицу и дом';
  return e;
};

export default function Checkout() {
  const { lines, total, clear } = useStore();
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', comment: '' });
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);
  const [busy, setBusy] = useState(false);

  const change = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: '' }); };

  const submit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) { document.querySelector('[aria-invalid="true"]')?.focus(); return; }
    setBusy(true);
    setTimeout(() => {
      setOrder({ num: `VL-${Date.now().toString().slice(-6)}`, total, email: form.email.trim() });
      clear();
      setBusy(false);
    }, 700);
  };

  if (order) {
    return (
      <div className="wrap">
        <div className="empty">
          <h2>Заказ {order.num} принят</h2>
          <p className="muted">Сумма {money(order.total)}. Подтверждение придёт на {order.email}. Это демонстрационный заказ: оплата не списывалась.</p>
          <Link className="btn" to="/catalog">Вернуться в каталог</Link>
        </div>
      </div>
    );
  }
  if (!lines.length) {
    return <div className="wrap"><Empty title="Нечего оформлять" text="Добавьте товары в корзину, чтобы перейти к оформлению." /></div>;
  }

  const field = (k, label, props = {}) => (
    <label className="field">
      <span>{label}</span>
      <input value={form[k]} onChange={change(k)} aria-invalid={!!errors[k]} {...props} />
      {errors[k] && <em role="alert">{errors[k]}</em>}
    </label>
  );

  return (
    <section className="sec-sm">
      <div className="wrap">
        <h1 className="h-page">Оформление заказа</h1>
        <div className="cart-grid">
          <form className="form" onSubmit={submit} noValidate>
            {field('name', 'Имя и фамилия', { autoComplete: 'name' })}
            <div className="two">
              {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
              {field('phone', 'Телефон', { type: 'tel', autoComplete: 'tel', placeholder: '+7' })}
            </div>
            {field('address', 'Адрес доставки', { autoComplete: 'street-address' })}
            <label className="field">
              <span>Комментарий к заказу</span>
              <textarea rows="3" value={form.comment} onChange={change('comment')} />
            </label>
            <p className="note">Демонстрационное оформление: платёж не требуется, данные никуда не отправляются.</p>
            <button className="btn" disabled={busy}>{busy ? 'Отправляем…' : 'Подтвердить заказ'}</button>
          </form>
          <Summary />
        </div>
      </div>
    </section>
  );
}
