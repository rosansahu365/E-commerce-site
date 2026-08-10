import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Home.css';

const CATEGORY_TILES = [
  {
    key: 'men',
    label: 'Men',
    initial: 'M',
    copy: 'Shirts, sneakers & watches built for the everyday commute.',
    tone: 'tone-men',
  },
  {
    key: 'women',
    label: 'Women',
    initial: 'W',
    copy: 'Dresses, bags & watches for the whole week ahead.',
    tone: 'tone-women',
  },
  {
    key: 'kids',
    label: 'Kids',
    initial: 'K',
    copy: 'Playground-ready basics and fun accessories.',
    tone: 'tone-kids',
  },
];

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="container home-hero-inner">
          <span className="eyebrow" style={{ color: 'rgba(247,246,242,0.65)' }}>
            Welcome back, {user?.username}
          </span>
          <h1>
            THE LINE
            <br />
            FOR EVERY <span className="hero-accent">WARDROBE</span>
          </h1>
          <p>Shop three racks under one roof — Men, Women and Kids — all in one checkout.</p>
          <div className="home-hero-actions">
            <Link to="/products" className="btn btn-accent">
              Shop All Products
            </Link>
            <Link to="/category/women" className="btn btn-outline home-hero-outline">
              Shop Women
            </Link>
          </div>
        </div>
      </section>

      <section className="container home-categories">
        <div className="section-heading">
          <span className="eyebrow">01 / Shop by category</span>
          <h2>Pick your rack</h2>
        </div>
        <div className="category-grid">
          {CATEGORY_TILES.map((tile) => (
            <Link to={`/category/${tile.key}`} className={`category-tile ${tile.tone}`} key={tile.key}>
              <div className="category-tile-media">
                <span className="category-tile-initial">{tile.initial}</span>
              </div>
              <div className="category-tile-body">
                <h3>{tile.label}</h3>
                <p>{tile.copy}</p>
                <span className="category-tile-cta">Browse collection →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container home-perks">
        <div className="perk-card">
          <span className="perk-icon">🚚</span>
          <h4>Free delivery over ₹2000</h4>
          <p>Spend ₹2000 or more after discounts and delivery is on us.</p>
        </div>
        <div className="perk-card">
          <span className="perk-icon">🏷️</span>
          <h4>Spend-based coupons</h4>
          <p>Automatically unlock 10% off ₹5,000, 20% off ₹7,000 and 30% off ₹10,000.</p>
        </div>
        <div className="perk-card">
          <span className="perk-icon">🧾</span>
          <h4>GST included</h4>
          <p>Every order shows a transparent 12% GST breakup before you pay.</p>
        </div>
      </section>
    </div>
  );
}
