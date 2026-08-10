import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { toINR, formatINR } from '../utils/currency';
import '../styles/SearchBar.css';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const { searchProducts, searchResults, searchLoading, setSearchResults } = useProducts();
  const navigate = useNavigate();
  const wrapRef = useRef(null);
  const debounceRef = useRef(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    debounceRef.current = setTimeout(() => {
      searchProducts(query);
    }, 350);
    return () => clearTimeout(debounceRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const goToResults = () => {
    if (!query.trim()) return;
    setShowDropdown(false);
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') goToResults();
    if (e.key === 'Escape') setShowDropdown(false);
  };

  return (
    <div className="search-bar" ref={wrapRef}>
      <div className="search-input-wrap">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="2" />
        </svg>
        <input
          type="text"
          placeholder="Search t-shirts, dresses, shoes…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
          onKeyDown={handleKeyDown}
        />
        {query && (
          <button
            className="search-clear"
            onClick={() => {
              setQuery('');
              setSearchResults([]);
            }}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      {showDropdown && query.trim() && (
        <div className="search-dropdown">
          {searchLoading && <div className="search-dropdown-msg">Searching…</div>}
          {!searchLoading && searchResults.length === 0 && (
            <div className="search-dropdown-msg">No products found for “{query}”.</div>
          )}
          {!searchLoading &&
            searchResults.slice(0, 6).map((p) => (
              <button
                key={p.id}
                className="search-result-item"
                onClick={() => {
                  setShowDropdown(false);
                  navigate(`/search?q=${encodeURIComponent(query.trim())}`);
                }}
              >
                <img src={p.thumbnail} alt={p.title} />
                <div>
                  <div className="search-result-title">{p.title}</div>
                  <div className="search-result-price">{formatINR(toINR(p.price))}</div>
                </div>
              </button>
            ))}
          {!searchLoading && searchResults.length > 0 && (
            <button className="search-view-all" onClick={goToResults}>
              View all {searchResults.length} results →
            </button>
          )}
        </div>
      )}
    </div>
  );
}
