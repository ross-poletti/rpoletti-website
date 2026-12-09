import { Link } from "react-router-dom";
import { motion } from "motion/react";
import Page from "../components/Page.jsx";
import Card from "../components/Card.jsx";
import PostCard from "../components/PostCard.jsx";
import { posts } from "../data/posts.js";
import { rise } from "../lib/motion.js";

// EDIT ME: adjust to whatever you want surfaced in the sidebar's quick-facts panel.
const quickFacts = [
  { label: "Studying", value: "Computer Engineering, Cal Poly" },
  { label: "Currently", value: "IT Technician at Redwire" },
  { label: "Location", value: "San Luis Obispo, CA" },
  { label: "Certified", value: "CompTIA Security+, A+" }
];

const recentPosts = posts.slice(0, 3);

export default function Home() {
  return (
    <Page as="div" className="home-layout">
      <div className="home-main">
        <section className="hero">
          <motion.p className="eyebrow" variants={rise}>
            $ whoami
          </motion.p>
          <motion.h1 variants={rise}>Ross Poletti</motion.h1>
          <motion.p className="hero-tagline" variants={rise}>
            Cal Poly Computer Engineering student, IT technician, and self-hosted
            infrastructure enthusiast.
          </motion.p>
          <motion.p className="hero-body" variants={rise}>
            {/* EDIT ME: a sentence or two on what you're building, studying, or into right now. */}
            My work spans coursework, client projects, and the self-hosted
            infrastructure I design and maintain independently.
          </motion.p>
          <motion.div className="hero-actions" variants={rise}>
            <Link className="button button-primary" to="/projects">
              View Projects
            </Link>
            <Link className="button button-secondary" to="/contact">
              Get in Touch
            </Link>
          </motion.div>
        </section>

        <section className="home-posts">
          <motion.div className="home-posts-header" variants={rise}>
            <h2>Latest from the blog</h2>
            <Link className="project-link" to="/blog">
              View all <span className="arrow">&rarr;</span>
            </Link>
          </motion.div>
          {recentPosts.length ? (
            <div className="blog-list">
              {recentPosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <motion.p className="page-intro" variants={rise}>
              No posts yet — check back soon.
            </motion.p>
          )}
        </section>
      </div>

      <aside className="home-sidebar">
        <Card as="div" className="sidebar-card">
          {/* EDIT ME: swap this for a real photo — drop an image in client/public
             and replace the initials div below with an <img>. */}
          <div className="avatar" aria-hidden="true">
            RP
          </div>
          <h3>Ross Poletti</h3>
          <p className="sidebar-tagline">Computer Engineering student &amp; IT technician</p>
          <p className="sidebar-bio">
            Cal Poly student based in San Luis Obispo, currently serving as an IT
            Technician at Redwire and a swim coach at SLO Swim Club.
          </p>
        </Card>

        <Card as="div" className="sidebar-card">
          <h3 className="sidebar-heading">Quick Facts</h3>
          <dl className="fact-list">
            {quickFacts.map((fact) => (
              <div className="fact-row" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </aside>
    </Page>
  );
}
