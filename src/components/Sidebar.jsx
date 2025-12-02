import React from "react";
import "./Sidebar.css";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar({ open }) {
  const location = useLocation();

  // Add active status to link
  const isActive = (path) => (location.pathname === path ? "active" : "");

  return (
    <motion.aside
      className={`sidebar ${open ? "open" : ""}`}
      initial={{ x: -200, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Logo */}
      <h2 className="logo">⚪ Dashboard</h2>

      {/* Menu Items */}
      <ul className="menu">
        <li className={isActive("/")}>
          <Link to="/">Dashboard</Link>
        </li>

        <li className={isActive("/products")}>
          <Link to="/products">Products</Link>
        </li>

        <li className={isActive("/blog")}>
          <Link to="/blog">Blog</Link>
        </li>

        <li className={isActive("/gallery")}>
          <Link to="/gallery">Gallery</Link>
        </li>

        <li className={isActive("/team")}>
          <Link to="/team">Team</Link>
        </li>

        <li className={isActive("/contact")}>
          <Link to="/contact">Contact</Link>
        </li>

        <li className={isActive("/applicants")}>
          <Link to="/applicants">Applicants</Link>
        </li>

        <li className={isActive("/admin")}>
          <Link to="/admin">Admin</Link>
        </li>
      </ul>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="admin-avatar"></div>
        <p>Admin</p>
      </div>
    </motion.aside>
  );
}
