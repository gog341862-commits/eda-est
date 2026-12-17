export default function Home() {
  const phone = "8 (901) 634-66-48";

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
          <p className="lead">Любимые блюда, приготовленные с заботой. Выбирайте из меню и оформляйте заказ.</p>
          <a className="button" href="/menu">Открыть меню <span>↗</span></a>
        </div>
        <div className="hero-art" aria-label="Иллюстрация еды">
          <div className="art-circle"></div>
          <div className="art-label">ЕСТЬ<br />ХОРОШО</div>
          <div className="art-sticker">СВЕЖО<br />И ВКУСНО</div>
        </div>
      </section>

      <section className="branches" id="cafe">
        <div className="section-heading">
          <p className="eyebrow">ЕДИНСТВЕННАЯ ТОЧКА ЗАКАЗА</p>
          <h2>Наше кафе</h2>
        </div>
        <div className="branch-grid">
          <article className="branch-card">
            <div className="branch-top"><span>Кафе и доставка</span><span>↗</span></div>
            <h3>Еда Есть</h3>
            <p>г. Фурманов, ул. Социалистическая, 2</p>
            <div className="branch-meta">
              <span>Телефон</span><strong>{phone}</strong>
              <span>Режим работы</span><strong>Ежедневно, 10:00–22:50</strong>
            </div>
            <a className="text-link" href={`tel:${phone.replace(/[^+\\d]/g, "")}`}>Позвонить <span>→</span></a>
          </article>
        </div>
      </section>

      <footer><a className="logo" href="/">ЕДА <span>ЕСТЬ</span></a><p>Хорошая еда — рядом.</p><small>© {new Date().getFullYear()} Еда Есть</small></footer>
    </main>
  );
}