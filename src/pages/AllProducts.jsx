import { useEffect, useState, useMemo } from 'react';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard.jsx';
import '../styles/ProductList.css';

const SORT_OPTIONS = [
  { value: 'default', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

export default function AllProducts() {
  const { fetchAllProducts, cache, loading, error } = useProducts();
  const [sort, setSort] = useState('default');
  const [category, setCategory] = useState('all');

  useEffect(() => {
    fetchAllProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const products = cache.all || [];

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category));
    return ['all', ...Array.from(set).sort()];
  }, [products]);

  const displayed = useMemo(() => {
    let list = [...products];
    if (category !== 'all') {
      list = list.filter((p) => p.category === category);
    }
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, category, sort]);

  return (
    <div className="container product-list-page">
      <div className="product-list-header">
        <div>
          <span className="eyebrow">Full catalog</span>
          <h1>All Products</h1>
        </div>

        <div className="product-list-controls">
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All types' : cat.replace(/-/g, ' ')}
              </option>
            ))}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading && (
        <div className="page-loading">
          <span className="spinner" />
          Loading the full catalog…
        </div>
      )}

      {error && !loading && (
        <div className="empty-state">
          <h3>Couldn't load products</h3>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && displayed.length === 0 && (
        <div className="empty-state">
          <h3>No products here yet</h3>
          <p>Try a different type or check back soon.</p>
        </div>
      )}

      {!loading && !error && displayed.length > 0 && (
        <>
          <p className="product-list-count">{displayed.length} products</p>
          <div className="product-grid">
            {displayed.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
