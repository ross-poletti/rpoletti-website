import { motion } from "motion/react";
import Page from "../components/Page.jsx";
import PostCard from "../components/PostCard.jsx";
import { posts } from "../data/posts.js";
import { rise } from "../lib/motion.js";

export default function Blog() {
  return (
    <Page>
      <motion.h2 variants={rise}>Blog</motion.h2>
      {posts.length ? (
        <div className="blog-list">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <motion.p className="page-intro" variants={rise}>
          No posts yet — check back soon.
        </motion.p>
      )}
    </Page>
  );
}
