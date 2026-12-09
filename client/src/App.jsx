import { useLayoutEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { MotionConfig } from "motion/react";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Experience from "./pages/Experience.jsx";
import Certifications from "./pages/Certifications.jsx";
import Projects from "./pages/Projects.jsx";
import HandsOn from "./pages/HandsOn.jsx";
import Services from "./pages/Services.jsx";
import Blog from "./pages/Blog.jsx";
import BlogPost from "./pages/BlogPost.jsx";
import Contact from "./pages/Contact.jsx";

function AppRoutes() {
  const location = useLocation();

  // New page starts at the top, before paint, so there's no visible jump.
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/experience" element={<Experience />} />
      <Route path="/certifications" element={<Certifications />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/hands-on" element={<HandsOn />} />
      <Route path="/services" element={<Services />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}

export default function App() {
  return (
    // reducedMotion="user": with prefers-reduced-motion, transform and layout
    // animations are dropped and only opacity fades remain.
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Nav />
        <main>
          <AppRoutes />
        </main>
        <Footer />
      </BrowserRouter>
    </MotionConfig>
  );
}
