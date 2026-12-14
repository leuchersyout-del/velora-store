import { useState } from 'react';
import { Link } from 'react-router-dom';
import Empty from '../components/Empty.jsx';
import { isEmail } from '../lib/format.js';

export function About() {
  return (
    <section className="sec-sm">
      <div className="wrap">
        <h1 className="h-page">О компании</h1>
        <div className="split">
          <p className="lead">VELORA основана в 2014 году тремя дизайнерами, которым надоела мебель на пару лет. Мы начали с одного дивана и маленькой мастерской под Москвой.</p>
          <div className="prose">
            <p>Сегодня мы работаем с европейскими фабриками и локальными мастерами. Каждую модель рисуем сами и выпускаем только после полугода тестов.</p>
            <p>Используем массив дуба и ясеня из сертифицированных лесов, льняные и шерстяные ткани, натуральный камень. Если материал нельзя восстановить или заменить, мы его не берём.</p>
            <p>Каждую вещь можно отреставрировать: мы меняем чехлы, перетягиваем сиденья и обновляем покрытие дерева.</p>
          </div>
        </div>
        <ul className="values">
          <li><h3>Материалы</h3><p className="muted">Только натуральное дерево, камень, шерсть и лён. Без ламинатов и заменителей.</p></li>
          <li><h3>Долговечность</h3><p className="muted">Десять лет гарантии на каркас и бесплатная замена изношенных деталей.</p></li>
          <li><h3>Ответственность</h3><p className="muted">Небольшие партии, упаковка из картона и вывоз старой мебели при доставке.</p></li>
        </ul>
        <div className="row"><Link className="btn" to="/catalog">Смотреть каталог</Link><Link className="btn ghost" to="/contacts">Приехать в шоурум</Link></div>
      </div>
    </section>
  );
}

export function Contacts() {
  const [f, setF] = useState({ name: '', email: '', text: '' });
  const [err, setErr] = useState({});
  const [sent, setSent] = useState(false);
  const change = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErr({ ...err, [k]: '' }); };
  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (f.name.trim().length < 2) x.name = 'Введите имя';
    if (!isEmail(f.email.trim())) x.email = 'Введите email в формате name@example.com';
    if (f.text.trim().length < 10) x.text = 'Напишите хотя бы одно предложение';
    setErr(x);
    if (!Object.keys(x).length) { setSent(true); setF({ name: '', email: '', text: '' }); }
  };
  return (
    <section className="sec-sm">
      <div className="wrap">
        <h1 className="h-page">Контакты</h1>
        <div className="split">
          <div className="prose">
            <h3>Шоурум в Москве</h3>
            <p>Тихий переулок, 12<br />Ежедневно с 10:00 до 20:00</p>
            <h3>Связаться с нами</h3>
            <p>+7 (495) 000-00-00<br />hello@velora.example</p>
            <p className="muted">Отвечаем на письма в течение рабочего дня.</p>
          </div>
          {sent ? (
            <div className="empty left">
              <h2>Сообщение отправлено</h2>
              <p className="muted">Мы ответим на указанную почту. Это демонстрация: письмо никуда не уходит.</p>
              <button className="btn ghost" onClick={() => setSent(false)}>Написать ещё</button>
            </div>
          ) : (
            <form className="form" onSubmit={submit} noValidate>
              <label className="field"><span>Имя</span><input value={f.name} onChange={change('name')} aria-invalid={!!err.name} />{err.name && <em role="alert">{err.name}</em>}</label>
              <label className="field"><span>Email</span><input type="email" value={f.email} onChange={change('email')} aria-invalid={!!err.email} />{err.email && <em role="alert">{err.email}</em>}</label>
              <label className="field"><span>Сообщение</span><textarea rows="5" value={f.text} onChange={change('text')} aria-invalid={!!err.text} />{err.text && <em role="alert">{err.text}</em>}</label>
              <button className="btn">Отправить сообщение</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function NotFound() {
  return <div className="wrap"><Empty title="Такой страницы нет" text="Проверьте адрес или вернитесь на главную." to="/" action="На главную" /></div>;
}
