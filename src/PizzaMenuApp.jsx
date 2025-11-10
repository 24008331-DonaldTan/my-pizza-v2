export default function PizzaMenuApp() {
  return <App />;
}

// -------------------- data.js --------------------
const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

// -------------------- App.jsx --------------------
import { useMemo, useState } from "react";

function App() {
  const openHour = 10;
  const closeHour = 22;
  const hour = new Date().getHours();
  const isOpen = hour >= openHour && hour < closeHour;

  const [query, setQuery] = useState("");
  const [favs, setFavs] = useState(() => new Set());

  const filtered = useMemo(() => {
    if (!query) return pizzaData;
    const q = query.toLowerCase();
    return pizzaData.filter(
      (p) => p.name.toLowerCase().includes(q) || p.ingredients.toLowerCase().includes(q)
    );
  }, [query]);

  const toggleFav = (name) => {
    setFavs((prev) => {
      const next = new Set(prev);
      next.has(name) ? next.delete(name) : next.add(name);
      return next;
    });
  };

  return (
    <div style={styles.page}>
      <a href="#main" style={styles.skipLink}>
        Skip to content
      </a>

      <Header showTagline={isOpen} />

      <main id="main" style={styles.main}>
        <section aria-labelledby="menu-heading" style={styles.menuSection}>
          <div style={styles.menuHeaderRow}>
            <h2 id="menu-heading" style={styles.h2}>Menu</h2>
            <SearchBar value={query} onChange={setQuery} />
          </div>

          <MenuGrid>
            {filtered.map((p) => (
              <PizzaCard
                key={p.name}
                pizza={p}
                isFav={favs.has(p.name)}
                onToggleFav={() => toggleFav(p.name)}
              />
            ))}
          </MenuGrid>
        </section>
      </main>

      <Footer>
        {isOpen ? (
          <Order openHour={openHour} closeHour={closeHour} />
        ) : (
          <ClosedNotice openHour={openHour} closeHour={closeHour} />
        )}
      </Footer>
    </div>
  );
}

function Header({ showTagline }) {
  return (
    <header style={styles.header}>
      <div style={styles.brandWrap}>
        <h1 style={styles.h1}>
          Bella Pizza
          {showTagline && (
            <span style={styles.tagline} aria-label="Authentic Italian Cuisine">
              Authentic Italian Cuisine
            </span>
          )}
        </h1>
      </div>
      <nav aria-label="primary" style={styles.nav}>
        <a href="#main" style={styles.navLink}>Menu</a>
        <a href="#footer" style={styles.navLink}>Hours</a>
      </nav>
    </header>
  );
}

function SearchBar({ value, onChange }) {
  return (
    <label style={styles.searchWrap}>
      <span className="sr-only">Search pizzas</span>
      <input
        type="search"
        placeholder="Search pizzas or ingredients…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search pizzas"
        style={styles.search}
      />
    </label>
  );
}

function MenuGrid({ children }) {
  return (
    <div role="list" style={styles.grid}>
      {children}
    </div>
  );
}

function PizzaCard({ pizza, isFav, onToggleFav }) {
  const { name, ingredients, price, photoName, soldOut } = pizza;
  return (
    <article role="listitem" style={{ ...styles.card, ...(soldOut ? styles.cardSold : {}) }}>
      <figure style={styles.figure}>
        <img
          src={photoName}
          alt={name}
          style={styles.image}
          loading="lazy"
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
        <figcaption style={styles.caption}>
          <h3 style={styles.h3}>{name}</h3>
          <p style={styles.ingredients}>{ingredients}</p>
        </figcaption>
      </figure>
      <div style={styles.cardFooter}>
        {soldOut ? (
          <span style={styles.soldOut}>Sold out</span>
        ) : (
          <strong aria-label={`Price ${price} dollars`}>${price}</strong>
        )}
        <button
          type="button"
          onClick={onToggleFav}
          style={{ ...styles.btn, ...(isFav ? styles.btnOn : {}) }}
          aria-pressed={isFav}
          aria-label={isFav ? `Remove ${name} from favourites` : `Add ${name} to favourites`}
          disabled={soldOut}
        >
          {isFav ? "★ Favourite" : "☆ Favourite"}
        </button>
      </div>
    </article>
  );
}

function Footer({ children }) {
  return (
    <footer id="footer" style={styles.footer}>
      {children}
    </footer>
  );
}

function Order({ openHour, closeHour }) {
  return (
    <div style={styles.orderWrap}>
      <p style={styles.footerText}>
        We are currently open. Come visit us from {fmt(openHour)}–{fmt(closeHour)} today!
      </p>
      <button type="button" style={{ ...styles.btn, ...styles.btnPrimary }} onClick={() => alert("Ordering coming soon!")}>Order</button>
    </div>
  );
}

function ClosedNotice({ openHour, closeHour }) {
  return (
    <p style={styles.footerText}>
      Sorry, we are closed. Hours: {fmt(openHour)}–{fmt(closeHour)}.
    </p>
  );
}

function fmt(h) {
  const suffix = h >= 12 ? "pm" : "am";
  const h12 = ((h + 11) % 12) + 1;
  return `${h12}${suffix}`;
}

const styles = {
  page: { fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif", background: "#fafafa", color: "#222" },
  skipLink: { position: "absolute", left: -9999, top: "auto", width: 1, height: 1, overflow: "hidden" },
  header: { position: "sticky", top: 0, zIndex: 10, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "16px 20px", background: "white", borderBottom: "1px solid #eee" },
  brandWrap: { display: "flex", alignItems: "center", gap: 12 },
  nav: { display: "flex", gap: 16 },
  navLink: { textDecoration: "none", color: "#444" },
  h1: { fontSize: 24, margin: 0, display: "flex", alignItems: "baseline", gap: 12 },
  tagline: { fontSize: 14, color: "#c04a1b", background: "#fff1e8", padding: "2px 8px", borderRadius: 999 },
  main: { maxWidth: 1100, margin: "0 auto", padding: "20px" },
  menuSection: { display: "grid", gap: 16 },
  menuHeaderRow: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 },
  h2: { margin: 0, fontSize: 22 },
  searchWrap: { flex: 1, display: "flex", justifyContent: "flex-end" },
  search: { minWidth: 240, maxWidth: 360, width: "100%", padding: "10px 12px", borderRadius: 10, border: "1px solid #ddd" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 },
  card: { display: "grid", gridTemplateRows: "auto 1fr auto", background: "white", borderRadius: 14, overflow: "hidden", border: "1px solid #eee", boxShadow: "0 1px 2px rgba(0,0,0,0.05)" },
  cardSold: { opacity: 0.6, filter: "grayscale(0.2)" },
  figure: { margin: 0, position: "relative" },
  image: { width: "100%", height: 150, objectFit: "cover", display: "block" },
  caption: { padding: 12 },
  h3: { margin: "0 0 6px", fontSize: 18 },
  ingredients: { margin: 0, color: "#666", fontSize: 14 },
  cardFooter: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: 12, borderTop: "1px solid #f3f3f3" },
  soldOut: { color: "#b00020", fontWeight: 600 },
  btn: { font: "inherit", padding: "8px 12px", borderRadius: 10, border: "1px solid #ddd", background: "#f7f7f7", cursor: "pointer" },
  btnOn: { background: "#fff7cc", borderColor: "#ffdd66" },
  btnPrimary: { background: "#1a73e8", borderColor: "#1a73e8", color: "white" },
  footer: { marginTop: 24, padding: "20px", background: "#fff", borderTop: "1px solid #eee" },
  orderWrap: { display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" },
  footerText: { margin: 0 },
};
