import { useEffect, useState, useMemo } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useProducts, CATEGORY_MAP } from '../context/ProductContext';
import ProductCard from '../components/ProductCard.jsx';
import '../styles/ProductList.css';

const SORT_OPTIONS = [
  { value: 'default', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

export default function ProductList() {
  const { gender } = useParams();
  const { fetchCategoryProducts, cache, loading, error } = useProducts();
  const [sort, setSort] = useState('default');
  const [subCategory, setSubCategory] = useState('all');

  const isValidGender = Object.keys(CATEGORY_MAP).includes(gender);

  useEffect(() => {
    if (isValidGender) {
      fetchCategoryProducts(gender);
    }
    setSort('default');
    setSubCategory('all');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gender]);

  const products = cache[gender] || [];

  const subCategories = useMemo(() => {
    const set = new Set(products.map((p) => p.category));
    return ['all', ...Array.from(set)];
  }, [products]);

  const displayed = useMemo(() => {
    let list = [...products];
    if (subCategory !== 'all') {
      list = list.filter((p) => p.category === subCategory);
    }
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, subCategory, sort]);

  if (!isValidGender) {
    return <Navigate to="/home" replace />;
  }

  const config = CATEGORY_MAP[gender];

  return (
    <div className="container product-list-page">
      <div className="product-list-header">
        <div>
          <span className="eyebrow">Collection</span>
          <h1>{config.label}</h1>
        </div>

        <div className="product-list-controls">
          <select value={subCategory} onChange={(e) => setSubCategory(e.target.value)}>
            {subCategories.map((cat) => (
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
          Loading {config.label.toLowerCase()} collection…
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
