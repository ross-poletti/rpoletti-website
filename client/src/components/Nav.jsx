import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { snappy } from "../lib/motion.js";
import ThemeToggle from "./ThemeToggle.jsx";

const links = [
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/certifications", label: "Certifications" },
  { to: "/projects", label: "Projects" },
  { to: "/hands-on", label: "Hands-On" },
  { to: "/services", label: "Services" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" }
];

// The sheet materializes out of the Menu button (transform-origin: top right)
// and leaves along the same path it came in on.
/** The working directory in the brand prompt follows the page, like `cd`. */
function promptPath(pathname) {
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed ? `~${trimmed}` : "~";
}

const sheetHidden ={ opacity: 0, scale: 0.94, y: -8, filter: "blur(10px)" };
const sheetShown = { opacity: 1, scale: 1, y: 0, filter: "blur(0px)" };

export default function Nav() {
  const { pathname } = useLocation();
  const [hovered, setHovered] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);

  // Show the scroll-edge treatment only when content actually sits under the bar.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => event.key === "Escape" && setMenuOpen(false);
    const onPointer = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen]);

  return (
    <header className="site-nav" data-scrolled={scrolled || undefined} ref={headerRef}>
      <div className="nav-inner">
        <Link to="/" className="brand" aria-label="Ross Poletti, home">
          <span className="brand-host" aria-hidden="true">
            ross@poletti
          </span>
          <span className="brand-path" aria-hidden="true">
            <span className="brand-dir">:{promptPath(pathname)}</span>$
          </span>
          <span className="cursor" aria-hidden="true" />
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          <ul className="nav-links" onPointerLeave={() => setHovered(null)}>
            {links.map((link) => {
              const active = pathname === link.to || pathname.startsWith(`${link.to}/`);
              return (
                <li key={link.to} onPointerEnter={() => setHovered(link.to)}>
                  <NavLink to={link.to} className={active ? "active" : undefined}>
                    {hovered === link.to && !active ? (
                      <motion.span className="nav-hover" layoutId="nav-hover" transition={snappy} />
                    ) : null}
                    {active ? (
                      <motion.span className="nav-pill" layoutId="nav-pill" transition={snappy} />
                    ) : null}
                    <span className="nav-label">{link.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-icon" data-open={menuOpen || undefined} aria-hidden="true">
              <span />
              <span />
            </span>
            Menu
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-menu"
            className="mobile-sheet"
            aria-label="Primary"
            initial={sheetHidden}
            animate={sheetShown}
            exit={sheetHidden}
            transition={snappy}
          >
            <ul>
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} className={({ isActive }) => (isActive ? "active" : undefined)}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
