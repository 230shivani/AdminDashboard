import React from "react";
import "./Products.css";
import { motion } from "framer-motion";

export default function Products() {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: "$120",
      category: "Electronics",
      stock: 35,
      gradient: ["#6366f1", "#8b5cf6"],
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "$80",
      category: "Gadgets",
      stock: 50,
      gradient: ["#06b6d4", "#3b82f6"],
    },
    {
      id: 3,
      name: "Office Chair",
      price: "$220",
      category: "Furniture",
      stock: 12,
      gradient: ["#f59e0b", "#ef4444"],
    },
  ];

  return (
    <motion.div
      className="product-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="product-header">
        <h1>Products</h1>
        <button className="add-btn">+ Add New Product</button>
      </div>

      {/* Product Cards */}
      <div className="product-cards">
        {products.map((p, i) => (
          <motion.div
            key={i}
            className="product-card"
            style={{
    background: `linear-gradient(135deg, ${p.gradient[0]}, ${p.gradient[1]})`,
    color: "white",
  }}

            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          >
            <h2>{p.name}</h2>
            <p>Category: {p.category}</p>
            <p>Price: {p.price}</p>
            <p>Stock: {p.stock}</p>
          </motion.div>
        ))}
      </div>

      {/* Product Table */}
      <div className="product-table-box">
        <h3>Product List</h3>
        <table className="product-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>{p.price}</td>
                <td>{p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
