 "use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const products = [
  { name: "Шашлык свинина мякоть", price: 231, category: "Шашлык" },
  { name: "Шашлык куриный мякоть", price: 242, category: "Шашлык" },
  { name: "Люля-кебаб", price: 300, category: "Шашлык" },
  { name: "Пицца «Азиатская» 30 см", price: 750, category: "Пицца" },
  { name: "Пицца «Азиатская» 40 см", price: 1350, category: "Пицца" },
  { name: "Пицца «С говядиной» 30 см", price: 799, category: "Пицца" },
  { name: "Пицца «Кебаб»", price: 670, category: "Пицца" },
  { name: "Биф бургер", price: 517, category: "Бургеры и комбо" },
  { name: "Цыпа бургер", price: 448, category: "Бургеры и комбо" },
  { name: "Бургер сет №1", price: 639, category: "Бургеры и комбо", oldPrice: 853 },
  { name: "Шаурма с курицей", price: 280, category: "Шаурма" },
  { name: "Шаурма со свининой", price: 340, category: "Шаурма" },
  { name: "Салат «Цезарь с курицей»", price: 460, category: "Салаты" },
  { name: "Салат с говядиной", price: 590, category: "Салаты" },
  { name: "Удон с курицей", price: 450, category: "Паста и азиатская кухня" },
  { name: "Том-Ям с курицей", price: 460, category: "Паста и азиатская кухня" },
  { name: "Морс чёрная смородина 0,3 л", price: 70, category: "Напитки", oldPrice: 100 },
  { name: "Айс латте 0,5 л", price: 210, category: "Напитки" }
];

const categories = ["Все", ...Array.from(new Set(products.map((p) => p.category)))];

export default function MenuPage() {
  const [active, setActive] = useState("Все");
  const [cartCount, setCartCount] = useState(0);
  const filtered = useMemo(
    () => active === "Все" ? products : products.filter((p) => p.category === active),
    [active]
  );

  return (
    <main>
      <header className="topbar">
        <Link className="logo" href="/">ЕДА <span>ЕСТЬ</span></Link>
        <Link className="city" href="/">На главную ↗</Link>
      </header>
      <section className="menu-hero">
        <p className="eyebrow">ЕДА ЕСТЬ · ФУРМАНОВ</p>
        <h1>Наше <span>меню.</span></h1>
        <p className="lead">Выбирайте любимые блюда. Ассортимент и цены взяты из сохранённого каталога кафе.</p>
        <div className="menu-note">Цены требуют подтверждения перед запуском приёма заказов.</div>
      </section>
      <section className="catalog">
        <div className="catalog-heading">
          <div><p className="eyebrow">ВЫБИРАЙТЕ</p><h2>Что сегодня вкусного?</h2></div>
          <div className="cart-counter">В корзину добавлено: <strong>{cartCount}</strong></div>
        </div>
        <nav className="category-list" aria-label="Категории меню">
          {categories.map((category) => (
            <button key={category} className={active === category ? "category active" : "category"} onClick={() => setActive(category)}>{category}</button>
          ))}
        </nav>
        <div className="product-grid">
          {filtered.map((product) => (
            <article className="product-card" key={product.name}>
              <div className="product-visual"><span>ЕДА <b>ЕСТЬ</b></span><small>{product.category}</small></div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="product-bottom">
                  <div className="price">{product.price.toLocaleString("ru-RU")} ₽ {product.oldPrice && <del>{product.oldPrice.toLocaleString("ru-RU")} ₽</del>}</div>
                  <button className="add-button" onClick={() => setCartCount((n) => n + 1)} aria-label={`Добавить ${product.name}`}>+</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <footer><Link className="logo" href="/">ЕДА <span>ЕСТЬ</span></Link><p>г. Фурманов, ул. Социалистическая, 2</p><small>© {new Date().getFullYear()} Еда Есть</small></footer>
    </main>
  );
}
