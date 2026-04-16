import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

// ─── MOCK DATA (replace with real API calls) ───────────────────────────────
const HERO_PRODUCT = {
  tag: "ARRIYA",
  name: "LUMPIANG SHANGHAI",
  subtitle: "Sulit Pack 80pcs",
  price: "₱XXX.XX",
  image: "https://placehold.co/300x280/ffd166/1a1a2e?text=Lumpiang+Shanghai",
};

const YOU_MIGHT_LIKE = [
  { id: 1, name: "Hotdog", price: "₱XX.XX", image: "https://placehold.co/120x120/ffb347/fff?text=Hotdog" },
  { id: 2, name: "Cheese Pork", price: "₱XX.XX", image: "https://placehold.co/120x120/e07b54/fff?text=Cheese+Pork" },
  { id: 3, name: "Longganisa", price: "₱XX.XX", image: "https://placehold.co/120x120/c0392b/fff?text=Longganisa" },
  { id: 4, name: "Lumpiang Shanghai", price: "₱XX.XX", image: "https://placehold.co/120x120/ffd166/1a1a2e?text=Shanghai" },
  { id: 5, name: "Patties", price: "₱XX.XX", image: "https://placehold.co/120x120/8d6e63/fff?text=Patties" },
  { id: 6, name: "Tocino", price: "₱XX.XX", image: "https://placehold.co/120x120/e91e63/fff?text=Tocino" },
];

const BEST_SELLERS = [
  { id: 1, name: "King's Corned Beef Premium", price: "₱XXX.XX", image: "https://placehold.co/180x160/c0392b/fff?text=Corned+Beef" },
  { id: 2, name: "Happy Fiesta Hotdog Regular", price: "₱XX.XX", image: "https://placehold.co/180x160/e67e22/fff?text=Hotdog+Regular" },
  { id: 3, name: "Happy Fiesta Hotdog Jumbo", price: "₱XX.XX", image: "https://placehold.co/180x160/d35400/fff?text=Hotdog+Jumbo" },
  { id: 4, name: "SIP – Corned Ham", price: "₱XXX.XX", image: "https://placehold.co/180x160/1a5276/fff?text=Corned+Ham" },
];

const FEATURED = [
  { id: 1, name: "Longga Ramen", price: "₱XX.XX", image: "https://placehold.co/200x180/8e44ad/fff?text=Longga+Ramen" },
  { id: 2, name: "Pork Crackle - 150g", price: "₱XX.XX", image: "https://placehold.co/200x180/c0392b/fff?text=Pork+Crackle" },
  { id: 3, name: "King's Corned Ham", price: "₱XXX.XX", image: "https://placehold.co/200x180/1a5276/fff?text=Corned+Ham" },
  { id: 4, name: "Happy Fiesta Hotdog Regular", price: "₱XX.XX", image: "https://placehold.co/200x180/e67e22/fff?text=Hotdog+Regular" },
];

// ─── MAIN HOMEPAGE ──────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <div style={s.page}>
      <Navbar />
      <HeroBanner />
      <ProductCarousel title="You Might Like" items={YOU_MIGHT_LIKE} visibleCount={5} />
      <ProductGrid title="Best Seller" items={BEST_SELLERS} />
      <ProductGrid title="Featured Products" items={FEATURED} />
      <LoadMoreButton />
      <Footer />
    </div>
  );
}

// ─── NAVBAR ─────────────────────────────────────────────────────────────────
function Navbar() {
  const [cartCount] = useState(0);
  return (
    <nav style={s.nav}>
      <div style={s.navInner}>
        <a href="/" style={{ textDecoration: "none" }}>
          <div style={s.logoBadge}>
            ANA'S<br /><span style={{ fontSize: "7px", letterSpacing: "2px" }}>FROZEN PRODUCTS</span>
          </div>
        </a>
        <div style={s.navLinks}>
          {["HOME", "SHOP", "CART", "ABOUT", "CONTACT"].map((l) => (
            <a key={l} href={`/${l.toLowerCase()}`} style={s.navLink}
              onMouseEnter={e => e.target.style.opacity = "0.6"}
              onMouseLeave={e => e.target.style.opacity = "1"}>
              {l}
            </a>
          ))}
        </div>
        <div style={s.navIcons}>
          <span style={s.icon} title="Search">🔍</span>
          <Link to="/login" style={s.icon} title="Login">
             👤
          </Link>          
          <a href="/wishlist" style={s.icon} title="Wishlist">🤍</a>
          <a href="/cart" style={{ ...s.icon, position: "relative" }} title="Cart">
            🛒
            {cartCount > 0 && <span style={s.cartBadge}>{cartCount}</span>}
          </a>
        </div>
      </div>
    </nav>
  );
}

// ─── HERO BANNER ─────────────────────────────────────────────────────────────
function HeroBanner() {
  return (
    <section style={s.hero}>
      <div style={s.heroContent}>
        <span style={s.heroTag}>— ARRIYA</span>
        <h1 style={s.heroTitle}>{HERO_PRODUCT.name}</h1>
        <p style={s.heroSubtitle}>{HERO_PRODUCT.subtitle}</p>
        <p style={s.heroPrice}>{HERO_PRODUCT.price}</p>
        <div style={s.heroDots}>
          <span style={{ ...s.dot, backgroundColor: "#1a1a2e" }} />
          <span style={s.dot} />
          <span style={s.dot} />
        </div>
      </div>
      <div style={s.heroImageWrap}>
        <div style={s.heroWatermark}>ARRIYA</div>
        <img src={HERO_PRODUCT.image} alt={HERO_PRODUCT.name} style={s.heroImg} />
      </div>
    </section>
  );
}

// ─── CAROUSEL (You Might Like) ────────────────────────────────────────────────
function ProductCarousel({ title, items, visibleCount = 5 }) {
  const [index, setIndex] = useState(0);
  const max = Math.max(0, items.length - visibleCount);
  const prev = () => setIndex(i => Math.max(0, i - 1));
  const next = () => setIndex(i => Math.min(max, i + 1));
  const visible = items.slice(index, index + visibleCount);

  return (
    <section style={s.section}>
      <h2 style={s.sectionTitle}>{title}</h2>
      <div style={s.carouselRow}>
        <button onClick={prev} style={{ ...s.arrowBtn, opacity: index === 0 ? 0.3 : 1 }}>‹</button>
        <div style={s.carouselTrack}>
          {visible.map(item => <ProductCard key={item.id} item={item} size="sm" />)}
        </div>
        <button onClick={next} style={{ ...s.arrowBtn, opacity: index === max ? 0.3 : 1 }}>›</button>
      </div>
    </section>
  );
}

// ─── PRODUCT GRID ────────────────────────────────────────────────────────────
function ProductGrid({ title, items }) {
  return (
    <section style={s.section}>
      <h2 style={s.sectionTitle}>{title}</h2>
      <div style={s.grid}>
        {items.map(item => <ProductCard key={item.id} item={item} size="md" />)}
      </div>
    </section>
  );
}

// ─── PRODUCT CARD ─────────────────────────────────────────────────────────────
function ProductCard({ item, size }) {
  const [hovered, setHovered] = useState(false);
  const imgSize = size === "sm" ? 110 : 160;
  return (
    <div
      style={{ ...s.card, transform: hovered ? "translateY(-4px)" : "none", transition: "transform 0.2s" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ ...s.cardImgWrap, width: imgSize, height: imgSize }}>
        <img src={item.image} alt={item.name} style={s.cardImg} />
      </div>
      <p style={s.cardName}>{item.name}</p>
      <p style={s.cardPrice}>{item.price}</p>
      {hovered && (
        <button style={s.addBtn} onClick={() => alert(`Added ${item.name} to cart`)}>
          + Add to Cart
        </button>
      )}
    </div>
  );
}

// ─── LOAD MORE ────────────────────────────────────────────────────────────────
function LoadMoreButton() {
  return (
    <div style={{ textAlign: "center", margin: "8px 0 40px" }}>
      <button style={s.loadMore}>LOAD MORE</button>
    </div>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={s.footer}>
      <div style={s.footerInner}>
        <div>
          <div style={{ ...s.logoBadge, width: "60px", height: "60px", fontSize: "11px", marginBottom: "12px" }}>
            ANA'S<br /><span style={{ fontSize: "6px", letterSpacing: "2px" }}>FROZEN PRODUCTS</span>
          </div>
          <p style={s.footerText}>Quality frozen products<br />delivered fresh to your door.</p>
        </div>
        <div>
          <p style={s.footerHeading}>SHOP</p>
          {["Home", "Shop", "Cart", "About", "Contact"].map(l => (
            <a key={l} href={`/${l.toLowerCase()}`} style={s.footerLink}>{l}</a>
          ))}
        </div>
        <div>
          <p style={s.footerHeading}>CONTACT</p>
          <p style={s.footerText}>info@anasfrozen.com</p>
          <p style={s.footerText}>+63 XXX XXX XXXX</p>
        </div>
      </div>
      <div style={s.footerBottom}>
        <p style={{ ...s.footerText, textAlign: "center" }}>
          © {new Date().getFullYear()} Ana's Frozen Products. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// ─── STYLES ──────────────────────────────────────────────────────────────────
const s = {
  page: { minHeight: "100vh", backgroundColor: "#f4f4f0", fontFamily: "'Georgia', serif", color: "#1a1a1a" },

  // Navbar
  nav: { backgroundColor: "#fff", borderBottom: "1px solid #e0e0e0", padding: "0 32px", position: "sticky", top: 0, zIndex: 100 },
  navInner: { maxWidth: "1100px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: "68px" },
  logoBadge: { fontSize: "12px", fontWeight: "bold", letterSpacing: "1px", border: "2px solid #1a1a2e", borderRadius: "50%", width: "52px", height: "52px", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", lineHeight: "1.3", color: "#1a1a2e", flexShrink: 0 },
  navLinks: { display: "flex", gap: "28px" },
  navLink: { textDecoration: "none", color: "#1a1a1a", fontSize: "13px", letterSpacing: "1px", fontFamily: "'Arial', sans-serif", fontWeight: "500", transition: "opacity 0.2s" },
  navIcons: { display: "flex", gap: "18px", alignItems: "center" },
  icon: { cursor: "pointer", fontSize: "18px", textDecoration: "none" },
  cartBadge: { position: "absolute", top: "-6px", right: "-8px", background: "#c0392b", color: "#fff", borderRadius: "50%", fontSize: "10px", width: "16px", height: "16px", display: "flex", alignItems: "center", justifyContent: "center" },

  // Hero
  hero: { display: "flex", alignItems: "center", justifyContent: "space-between", maxWidth: "1100px", margin: "0 auto", padding: "48px 32px 32px", gap: "32px", flexWrap: "wrap" },
  heroContent: { flex: "1", minWidth: "260px" },
  heroTag: { fontSize: "12px", letterSpacing: "3px", color: "#888", fontFamily: "'Arial', sans-serif" },
  heroTitle: { fontSize: "clamp(28px, 4vw, 42px)", fontWeight: "700", margin: "8px 0 4px", letterSpacing: "1px", lineHeight: "1.15" },
  heroSubtitle: { fontSize: "16px", color: "#555", margin: "0 0 12px", fontFamily: "'Arial', sans-serif" },
  heroPrice: { fontSize: "18px", fontWeight: "700", color: "#1a1a2e", fontFamily: "'Arial', sans-serif" },
  heroDots: { display: "flex", gap: "8px", marginTop: "20px" },
  dot: { width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#ccc", border: "1px solid #aaa" },
  heroImageWrap: { position: "relative", flex: "1", display: "flex", justifyContent: "center", alignItems: "center", minWidth: "240px" },
  heroWatermark: { position: "absolute", fontSize: "clamp(60px, 10vw, 110px)", fontWeight: "900", color: "rgba(0,0,0,0.04)", letterSpacing: "8px", userSelect: "none", zIndex: 0 },
  heroImg: { position: "relative", zIndex: 1, maxWidth: "280px", width: "100%", objectFit: "contain", borderRadius: "8px" },

  // Sections
  section: { maxWidth: "1100px", margin: "0 auto", padding: "32px 32px 8px" },
  sectionTitle: { textAlign: "center", fontSize: "20px", fontWeight: "400", letterSpacing: "2px", marginBottom: "24px", fontFamily: "'Georgia', serif" },

  // Carousel
  carouselRow: { display: "flex", alignItems: "center", gap: "8px" },
  arrowBtn: { background: "none", border: "1px solid #ccc", borderRadius: "50%", width: "36px", height: "36px", fontSize: "22px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "#1a1a2e", lineHeight: 1 },
  carouselTrack: { display: "flex", gap: "16px", flex: 1, justifyContent: "center", flexWrap: "nowrap", overflow: "hidden" },

  // Grid
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: "20px", paddingBottom: "24px" },

  // Card
  card: { display: "flex", flexDirection: "column", alignItems: "center", backgroundColor: "#fff", borderRadius: "8px", padding: "16px 12px 14px", boxShadow: "0 1px 4px rgba(0,0,0,0.07)", cursor: "pointer", position: "relative" },
  cardImgWrap: { display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "10px", overflow: "hidden", borderRadius: "6px" },
  cardImg: { width: "100%", height: "100%", objectFit: "cover" },
  cardName: { fontSize: "12.5px", textAlign: "center", margin: "0 0 4px", fontFamily: "'Arial', sans-serif", color: "#1a1a1a", lineHeight: "1.3" },
  cardPrice: { fontSize: "13px", fontWeight: "700", color: "#1a1a2e", fontFamily: "'Arial', sans-serif", margin: 0 },
  addBtn: { marginTop: "8px", backgroundColor: "#1a1a2e", color: "#fff", border: "none", borderRadius: "4px", padding: "6px 12px", fontSize: "11px", letterSpacing: "0.5px", cursor: "pointer", fontFamily: "'Arial', sans-serif", width: "100%" },

  // Load More
  loadMore: { padding: "12px 40px", border: "1.5px solid #1a1a2e", background: "transparent", borderRadius: "4px", fontSize: "13px", letterSpacing: "2px", cursor: "pointer", fontFamily: "'Arial', sans-serif", color: "#1a1a2e", fontWeight: "600" },

  // Footer
  footer: { backgroundColor: "#1a1a2e", color: "#e0e0e0", marginTop: "40px", padding: "40px 32px 20px" },
  footerInner: { maxWidth: "1100px", margin: "0 auto", display: "flex", gap: "60px", flexWrap: "wrap", paddingBottom: "28px", borderBottom: "1px solid rgba(255,255,255,0.1)" },
  footerHeading: { fontSize: "12px", letterSpacing: "2px", color: "#fff", fontFamily: "'Arial', sans-serif", fontWeight: "700", marginBottom: "12px" },
  footerText: { fontSize: "12.5px", color: "#aaa", fontFamily: "'Arial', sans-serif", lineHeight: "1.8", margin: "2px 0" },
  footerLink: { display: "block", fontSize: "12.5px", color: "#aaa", textDecoration: "none", fontFamily: "'Arial', sans-serif", lineHeight: "2" },
  footerBottom: { maxWidth: "1100px", margin: "16px auto 0" },
};