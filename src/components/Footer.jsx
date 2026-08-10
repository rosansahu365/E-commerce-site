import '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">THREADLINE</div>
        <p>Menswear, womenswear &amp; kidswear — powered by a dummy product catalog for demo purposes.</p>
        <div className="footer-tags">
          <span>Free delivery over ₹2000</span>
          <span>GST included at checkout</span>
          <span>Coupons applied at cart</span>
        </div>
      </div>
    </footer>
  );
}
