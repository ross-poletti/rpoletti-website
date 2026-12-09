export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p>&copy; {new Date().getFullYear()} Ross Poletti</p>
        <p className="footer-note">Self-hosted on a home K3s cluster.</p>
      </div>
    </footer>
  );
}
