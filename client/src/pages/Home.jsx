import { Link } from "react-router-dom";
import Page from "../components/Page.jsx";
import PostCard from "../components/PostCard.jsx";
import { posts } from "../data/posts.js";

// EDIT ME: the short facts beside the latest posts.
const facts = [
  { label: "Studying", value: "Computer Engineering, Cal Poly" },
  { label: "Working", value: "IT Technician at Redwire" },
  { label: "Coaching", value: "SLO Swim Club" },
  { label: "Certified", value: "CompTIA Security+ and A+" }
];

const recentPosts = posts.slice(0, 3);

export default function Home() {
  return (
    <Page as="div" className="page home">
      <section className="hero" aria-labelledby="hero-name">
        <h1 id="hero-name" className="hero-name">
          Ross Poletti
        </h1>
        <p className="hero-intro">
          {/* EDIT ME: a sentence or two on what you're building or into right now. */}
          I study computer engineering at Cal Poly and work as an IT technician at
          Redwire. At home I run a small Kubernetes cluster that hosts this site and
          the other things I build.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" to="/projects">
            See the homelab and projects
          </Link>
          <Link className="button button-secondary" to="/contact">
            Contact me
          </Link>
        </div>
      </section>

      <div className="home-columns">
        <section className="home-posts" aria-labelledby="home-posts-title">
          <div className="section-head">
            <h2 id="home-posts-title">Latest writing</h2>
            <Link className="text-link" to="/blog">
              All posts
            </Link>
          </div>
          {recentPosts.length ? (
            <div className="post-list">
              {recentPosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <p className="page-intro">No posts yet.</p>
          )}
        </section>

        <aside className="home-facts" aria-label="Quick facts">
          <dl className="fact-list">
            {facts.map((fact) => (
              <div className="fact-row" key={fact.label}>
                <dt className="meta">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </Page>
  );
}
