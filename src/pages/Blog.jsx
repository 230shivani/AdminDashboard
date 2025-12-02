import React from "react";
import "./Blog.css";
import { motion } from "framer-motion";

export default function Blog() {
  const posts = [
    {
      id: 1,
      title: "Product Launch Success",
      author: "Alex M.",
      date: "2025-01-01",
      excerpt: 1,
      category: "Published",
      status: "Published",
      views: "11M",
      thumbnail: "https://images.unsplash.com/photo-1557683316-973673baf926",
    },
    {
      id: 2,
      title: "Summer Style",
      author: "Alex M.",
      date: "2025-01-10",
      excerpt: 2,
      category: "Published",
      status: "Published",
      views: "9M",
      thumbnail: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
    },
    {
      id: 3,
      title: "Summer Style Guide",
      author: "Alex M.",
      date: "2025-02-08",
      excerpt: 3,
      category: "Draft",
      status: "Draft",
      views: "0",
      thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978",
    },
    {
      id: 4,
      title: "Company Culture Deep Dive",
      author: "Alex M.",
      date: "2025-02-25",
      excerpt: 3,
      category: "Draft",
      status: "Draft",
      views: "1M",
      thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    },
  ];

  return (
    <motion.div
      className="blog-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="blog-header">
        <h1>Blog Posts</h1>
        <button className="new-post-btn">+ Add New Post</button>
      </div>

      {/* Search */}
      <input
        type="text"
        className="blog-search"
        placeholder="Search blog posts..."
      />

      {/* Blog Table */}
      <div className="blog-table-box">
        <table className="blog-table">
          <thead>
            <tr>
              <th>Post</th>
              <th>Author</th>
              <th>Date</th>
              <th>Excerpt</th>
              <th>Status</th>
              <th>Views</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {posts.map((post, i) => (
              <motion.tr
                key={post.id}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <td className="post-info">
                  <img src={post.thumbnail} alt="" />
                  <span>{post.title}</span>
                </td>
                <td>{post.author}</td>
                <td>{post.date}</td>
                <td>{post.excerpt}</td>
                <td>
                  <span
                    className={`status-tag ${
                      post.status === "Published" ? "green" : "orange"
                    }`}
                  >
                    {post.status}
                  </span>
                </td>
                <td>{post.views}</td>
                <td className="action-icons">
                  <span>✏️</span>
                  <span>🗑️</span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
