import { Link } from "react-router-dom";
import Page from "../components/Page.jsx";
import PostCard from "../components/PostCard.jsx";
import Cmd from "../components/Cmd.jsx";
import { posts } from "../data/posts.js";

// EDIT ME: what you're doing right now. Keep each line short.
const rightNow = [
  { label: "Working", title: "IT Technician", detail: "Redwire, San Luis Obispo" },
  {
    label: "Building",
    title: "A personal dashboard",
    detail: "Homelab and device status on one private page, headed for the cluster."
  },
  { label: "Coaching", title: "Age-group and masters swimmers", detail: "SLO Swim Club" }
];

// EDIT ME: this quarter's courses.
const studying = {
  program: "Computer Engineering at Cal Poly",
  courses: ["Computer Security", "Networks", "Ethics in Technology", "Electric Circuit Analysis"]
};

const recentPosts = posts.slice(0, 3);

export default function Home() {
  return (
    <Page as="div" className="page home">
      <section className="hero" aria-labelledby="hero-name">
        <p className="hero-cmd" aria-hidden="true">
          <span className="cmd-ps">$</span> whoami
        </p>
        <h1 id="hero-name" className="hero-name">
          Ross M. Poletti
        </h1>
        <p className="hero-intro">
          {/* EDIT ME: a sentence or two on what you're building or into right now. */}
          I study Computer Engineering at Cal Poly and work as an IT technician at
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

      <section className="right-now" aria-labelledby="right-now-title">
        <h2 id="right-now-title" className="right-now-title">
          <span className="status-dot" aria-hidden="true" />
          Right now
          <Cmd className="cmd-end">uptime</Cmd>
        </h2>
        <dl className="right-now-grid">
          {rightNow.map((item) => (
            <div className="right-now-item" key={item.label}>
              <dt className="meta">{item.label}</dt>
              <dd>
                <strong>{item.title}</strong>
                <span>{item.detail}</span>
              </dd>
            </div>
          ))}
        </dl>
        <div className="studying">
          <h3 className="meta">Studying</h3>
          <p className="studying-program">{studying.program}</p>
          <ul className="course-list" aria-label="Courses this quarter">
            {studying.courses.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-posts" aria-labelledby="home-posts-title">
        <div className="section-head">
          <h2 id="home-posts-title">Latest writing</h2>
          <Cmd>ls ~/blog</Cmd>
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
    </Page>
  );
}
