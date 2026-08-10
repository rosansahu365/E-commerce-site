import { useCart } from '../context/CartContext';
import { toINR, formatINR } from '../utils/currency';
import '../styles/ProductCard.css';

export default function ProductCard({ product }) {
  const { items, addToCart, increaseQty, decreaseQty } = useCart();
  const cartItem = items.find((i) => i.id === product.id);
  const price = toINR(product.price);
  const originalPrice = product.discountPercentage
    ? Math.round(price / (1 - product.discountPercentage / 100))
    : null;

  const handleAdd = () => {
    addToCart({
      id: product.id,
      title: product.title,
      price,
      thumbnail: product.thumbnail,
      category: product.category,
      storeCategory: product.storeCategory,
      brand: product.brand,
    });
  };

  return (
    <div className="product-card">
      <div className="product-card-media">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        {product.discountPercentage > 0 && (
          <span className="product-tag">
            <span className="product-tag-hole" />
            -{Math.round(product.discountPercentage)}%
          </span>
        )}
        {product.rating && (
          <span className="product-rating">★ {product.rating.toFixed(1)}</span>
        )}
      </div>

      <div className="product-card-body">
        <span className="eyebrow">{product.brand || product.category}</span>
        <h3 className="product-title">{product.title}</h3>

        <div className="product-price-row">
          <span className="product-price">{formatINR(price)}</span>
          {originalPrice && <span className="product-price-strike">{formatINR(originalPrice)}</span>}
        </div>

        {!cartItem ? (
          <button className="btn btn-block product-add-btn" onClick={handleAdd}>
            Add to Cart
          </button>
        ) : (
          <div className="qty-stepper">
            <button onClick={() => decreaseQty(product.id)} aria-label="Remove one">
              −
            </button>
            <span>{cartItem.quantity} in cart</span>
            <button onClick={() => increaseQty(product.id)} aria-label="Add one more">
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
