import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="footer-name">
          <Link to="/">Ross Poletti</Link>
        </p>
        <p>Computer engineering at Cal Poly, San Luis Obispo</p>
        <p>
          Served from my home K3s cluster. &copy; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
