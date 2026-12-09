import { Link, useParams } from "react-router-dom";
import { motion } from "motion/react";
import Page from "../components/Page.jsx";
import Card from "../components/Card.jsx";
import { posts } from "../data/posts.js";
import { formatDate } from "../lib/format.js";
import { rise } from "../lib/motion.js";

export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((entry) => entry.slug === slug);

  if (!post) {
    return (
      <Page>
        <motion.h2 variants={rise}>Post not found</motion.h2>
        <motion.p className="page-intro" variants={rise}>
          That post doesn't exist. <Link to="/blog">Back to the blog</Link>.
        </motion.p>
      </Page>
    );
  }

  return (
    <Page>
      <motion.div className="blog-post-header" variants={rise}>
        <Link className="project-link back-link" to="/blog">
          <span className="arrow">&larr;</span> Back to Blog
        </Link>
        <time className="blog-date" dateTime={post.date}>
          {formatDate(post.date)}
        </time>
        <h2>{post.title}</h2>
      </motion.div>
      <Card as="div" className="blog-post">
        {post.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </Card>
    </Page>
  );
}
