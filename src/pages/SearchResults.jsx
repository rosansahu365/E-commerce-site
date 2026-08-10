import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard.jsx';
import '../styles/ProductList.css';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { searchProducts, searchResults, searchLoading } = useProducts();

  useEffect(() => {
    if (query) searchProducts(query);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  return (
    <div className="container product-list-page">
      <div className="product-list-header">
        <div>
          <span className="eyebrow">Search results</span>
          <h1>“{query}”</h1>
        </div>
      </div>

      {searchLoading && (
        <div className="page-loading">
          <span className="spinner" />
          Searching…
        </div>
      )}

      {!searchLoading && searchResults.length === 0 && (
        <div className="empty-state">
          <h3>No matches</h3>
          <p>We couldn't find anything for “{query}”. Try a different keyword.</p>
        </div>
      )}

      {!searchLoading && searchResults.length > 0 && (
        <>
          <p className="product-list-count">{searchResults.length} results</p>
          <div className="product-grid">
            {searchResults.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
