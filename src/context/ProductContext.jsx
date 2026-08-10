import { createContext, useContext, useState, useCallback } from 'react';

const ProductContext = createContext(null);

const BASE_URL = 'https://dummyjson.com';

// DummyJSON doesn't ship a dedicated "kids" category, so we map our three
// storefront sections onto real DummyJSON categories that best fit each look.
export const CATEGORY_MAP = {
  men: {
    label: 'Men',
    apiCategories: ['mens-shirts', 'mens-shoes', 'mens-watches'],
  },
  women: {
    label: 'Women',
    apiCategories: ['womens-dresses', 'womens-shoes', 'womens-bags', 'womens-watches'],
  },
  kids: {
    label: 'Kids',
    apiCategories: ['tops', 'sunglasses'],
  },
};

export function ProductProvider({ children }) {
  const [cache, setCache] = useState({}); // { men: [...], women: [...], kids: [...] }
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);

  // Fetches the entire DummyJSON catalog (not filtered by category) so an
  // "All Products" view can display everything the API has.
  const fetchAllProducts = useCallback(async () => {
    if (cache.all) return cache.all;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${BASE_URL}/products?limit=0`);
      if (!res.ok) throw new Error('Failed to load products');
      const data = await res.json();
      const merged = (data.products || []).map((p) => ({ ...p, storeCategory: 'all' }));
      setCache((prev) => ({ ...prev, all: merged }));
      setLoading(false);
      return merged;
    } catch (err) {
      setError(err.message || 'Something went wrong while fetching products.');
      setLoading(false);
      return [];
    }
  }, [cache]);

  const fetchCategoryProducts = useCallback(
    async (gender) => {
      if (cache[gender]) return cache[gender];
      setLoading(true);
      setError('');
      try {
        const config = CATEGORY_MAP[gender];
        const responses = await Promise.all(
          config.apiCategories.map((cat) =>
            fetch(`${BASE_URL}/products/category/${cat}`).then((res) => {
              if (!res.ok) throw new Error(`Failed to load ${cat}`);
              return res.json();
            })
          )
        );
        const merged = responses.flatMap((r) => r.products || []).map((p) => ({
          ...p,
          storeCategory: gender,
        }));
        setCache((prev) => ({ ...prev, [gender]: merged }));
        setLoading(false);
        return merged;
      } catch (err) {
        setError(err.message || 'Something went wrong while fetching products.');
        setLoading(false);
        return [];
      }
    },
    [cache]
  );

  const searchProducts = useCallback(async (query) => {
    if (!query || !query.trim()) {
      setSearchResults([]);
      return [];
    }
    setSearchLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/products/search?q=${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error('Search failed');
      const data = await res.json();
      setSearchResults(data.products || []);
      setSearchLoading(false);
      return data.products || [];
    } catch (err) {
      setSearchLoading(false);
      setSearchResults([]);
      return [];
    }
  }, []);

  return (
    <ProductContext.Provider
      value={{
        fetchCategoryProducts,
        fetchAllProducts,
        cache,
        loading,
        error,
        searchProducts,
        searchResults,
        searchLoading,
        setSearchResults,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error('useProducts must be used within ProductProvider');
  return ctx;
}
