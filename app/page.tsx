const branches = [
  {
    name: "Основное кафе",
    address: "г. Фурманов, ул. Социалистическая, 2",
    phone: "8 (901) 634-66-48",
    hours: "Ежедневно, 10:00–22:50",
    note: "Кафе и доставка"
  },
  {
    name: "Фудтрак",
    address: "г. Фурманов, ул. Тимирязева, 3",
    phone: "8 (901) 037-19-95",
    hours: "График уточняется",
    note: "Отдельное меню"
  }
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="logo" href="/">ЕДА <span>ЕСТЬ</span></a>
        <span className="city">Фурманов</span>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">КАФЕ · STREET FOOD · ДОСТАВКА</p>
          <h1>Вкусно.<br /><span>Удобно.</span><br />Рядом.</h1>
          <p className="lead">Выбирайте любимую точку, знакомьтесь с меню и оформляйте заказ.</p>
          <a className="button" href="#branches">Выбрать точку <span>↗</span></a>
        </div>
        <div className="hero-art" aria-label="Иллюстрация еды">
          <div className="art-circle"></div>
          <div className="art-label">ЕСТЬ<br />ХОРОШО</div>
          <div className="art-sticker">СВЕЖО<br />И ВКУСНО</div>
        </div>
      </section>

      <section className="branches" id="branches">
        <div className="section-heading">
          <p className="eyebrow">ВЫБИРАЙТЕ СВОЮ ТОЧКУ</p>
          <h2>Где будем готовить?</h2>
        </div>
        <div className="branch-grid">
          {branches.map((branch) => (
            <article className="branch-card" key={branch.name}>
              <div className="branch-top"><span>{branch.note}</span><span>↗</span></div>
              <h3>{branch.name}</h3>
              <p>{branch.address}</p>
              <div className="branch-meta">
                <span>Телефон</span><strong>{branch.phone}</strong>
                <span>Режим работы</span><strong>{branch.hours}</strong>
              </div>
              <a className="text-link" href={`tel:${branch.phone.replace(/[^+\d]/g, "")}`}>Позвонить <span>→</span></a>
            </article>
          ))}
        </div>
      </section>

      <footer><a className="logo" href="/">ЕДА <span>ЕСТЬ</span></a><p>Хорошая еда — рядом.</p><small>© {new Date().getFullYear()} Еда Есть</small></footer>
    </main>
  );
}