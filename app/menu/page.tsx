"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  images: string[];
  oldPrice?: number;
};

export default function MenuPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [active, setActive] = useState("Все");
  const [search, setSearch] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [photoIndexes, setPhotoIndexes] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadCatalog() {
      try {
        const response = await fetch("/data/products.json.gz.b64");
        if (!response.ok) throw new Error("Не удалось загрузить каталог.");

        const encoded = (await response.text()).trim();
        const binary = atob(encoded);
        const compressed = Uint8Array.from(binary, (char) => char.charCodeAt(0));

        if (typeof DecompressionStream === "undefined") {
          throw new Error("Браузер не поддерживает распаковку каталога. Обновите браузер.");
        }

        const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream("gzip"));
        const catalog = (await new Response(stream).json()) as Product[];

        if (!Array.isArray(catalog) || catalog.length === 0) {
          throw new Error("Каталог пуст.");
        }

        if (!cancelled) setProducts(catalog);
      } catch (reason) {
        if (!cancelled) {
          setError(reason instanceof Error ? reason.message : "Не удалось загрузить каталог.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadCatalog();
    return () => { cancelled = true; };
  }, []);

  const categories = useMemo(
    () => ["Все", ...Array.from(new Set(products.map((product) => product.category)))],
    [products]
  );

  const filtered = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("ru");
    return products.filter((product) => {
      const inCategory = active === "Все" || product.category === active;
      const inSearch = !query || product.name.toLocaleLowerCase("ru").includes(query);
      return inCategory && inSearch;
    });
  }, [products, active, search]);

  function changePhoto(product: Product, direction: number) {
    if (product.images.length < 2) return;
    setPhotoIndexes((current) => {
      const index = current[product.id] ?? 0;
      const next = (index + direction + product.images.length) % product.images.length;
      return { ...current, [product.id]: next };
    });
  }

  return (
    <main>
      <header className="topbar">
        <Link className="logo" href="/">ЕДА <span>ЕСТЬ</span></Link>
        <Link className="city" href="/">На главную ↗</Link>
      </header>

      <section className="menu-hero">
        <p className="eyebrow">ЕДА ЕСТЬ · ФУРМАНОВ</p>
        <h1>Наше <span>меню.</span></h1>
        <p className="lead">Все блюда из каталога кафе. У каждой позиции — оригинальные фотографии.</p>
        <div className="menu-note">Цены и ассортимент перенесены из сохранённой страницы сообщества и требуют подтверждения перед запуском заказов.</div>
      </section>

      <section className="catalog">
        <div className="catalog-heading">
          <div>
            <p className="eyebrow">ВЫБИРАЙТЕ</p>
            <h2>Что сегодня вкусного?</h2>
          </div>
          <div className="cart-counter">Добавлено: <strong>{cartCount}</strong></div>
        </div>

        {!loading && !error && (
          <>
            <label className="catalog-search">
              <span>Поиск по меню</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Например, роллы или пицца"
              />
            </label>
            <nav className="category-list" aria-label="Категории меню">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={active === category ? "category active" : "category"}
                  onClick={() => setActive(category)}
                >
                  {category}
                </button>
              ))}
            </nav>
            <p className="catalog-count">Найдено позиций: <strong>{filtered.length}</strong> из {products.length}</p>
          </>
        )}

        {loading && <div className="catalog-message">Загружаем меню и фотографии…</div>}
        {error && <div className="catalog-message catalog-error">{error}</div>}

        {!loading && !error && filtered.length === 0 && (
          <div className="catalog-message">Ничего не найдено. Попробуйте изменить запрос.</div>
        )}

        {!loading && !error && (
          <div className="product-grid">
            {filtered.map((product) => {
              const photoIndex = photoIndexes[product.id] ?? 0;
              const image = product.images[photoIndex] ?? product.images[0];
              return (
                <article className="product-card" key={product.id}>
                  <div className="product-photo">
                    {image && (
                      <img
                        src={image}
                        alt={product.name}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                    {product.images.length > 1 && (
                      <>
                        <button
                          className="photo-arrow photo-prev"
                          type="button"
                          onClick={() => changePhoto(product, -1)}
                          aria-label={`Предыдущее фото: ${product.name}`}
                        >‹</button>
                        <button
                          className="photo-arrow photo-next"
                          type="button"
                          onClick={() => changePhoto(product, 1)}
                          aria-label={`Следующее фото: ${product.name}`}
                        >›</button>
                        <span className="photo-count">{photoIndex + 1} / {product.images.length}</span>
                      </>
                    )}
                  </div>
                  <div className="product-info">
                    <p className="product-category">{product.category}</p>
                    <h3>{product.name}</h3>
                    <div className="product-bottom">
                      <div className="price">
                        {product.price.toLocaleString("ru-RU")} ₽
                        {product.oldPrice && <del>{product.oldPrice.toLocaleString("ru-RU")} ₽</del>}
                      </div>
                      <button
                        className="add-button"
                        type="button"
                        onClick={() => setCartCount((count) => count + 1)}
                        aria-label={`Добавить ${product.name}`}
                      >+</button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <footer>
        <Link className="logo" href="/">ЕДА <span>ЕСТЬ</span></Link>
        <p>г. Фурманов, ул. Социалистическая, 2</p>
        <small>© {new Date().getFullYear()} Еда Есть</small>
      </footer>
    </main>
  );
}
