import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong className="footer-brand">NEET Master</strong>
          <p>Prepare smarter. Practice better. Achieve your NEET dream.</p>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} NEET Master. Demo frontend.</p>
      </div>
    </footer>
  );
}
