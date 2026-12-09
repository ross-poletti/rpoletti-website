import { Link } from "react-router-dom";
import Card from "./Card.jsx";
import { formatDate } from "../lib/format.js";

/** Whole card is the link target (the title's link stretches over it). */
export default function PostCard({ post }) {
  return (
    <Card className="blog-item" lift whileTap={{ scale: 0.985 }}>
      <time className="blog-date" dateTime={post.date}>
        {formatDate(post.date)}
      </time>
      <h3>
        <Link className="stretched-link" to={`/blog/${post.slug}`}>
          {post.title}
        </Link>
      </h3>
      <p>{post.excerpt}</p>
      <span className="project-link" aria-hidden="true">
        Read post <span className="arrow">&rarr;</span>
      </span>
    </Card>
  );
}
