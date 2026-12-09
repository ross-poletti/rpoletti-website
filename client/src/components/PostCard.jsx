import { Link } from "react-router-dom";
import { formatDate } from "../lib/format.js";

/** One blog post as a row: date, title, excerpt. The whole row is the link. */
export default function PostCard({ post }) {
  return (
    <article className="post-row">
      <time className="meta" dateTime={post.date}>
        {formatDate(post.date)}
      </time>
      <div>
        <h3>
          <Link className="stretched-link" to={`/blog/${post.slug}`}>
            {post.title}
          </Link>
        </h3>
        <p>{post.excerpt}</p>
      </div>
    </article>
  );
}
