import React from "react";
import { motion } from "framer-motion";
import "./Card.css";

export default function Card({ number, label, gradient }) {
  return (
    <motion.div
      className="card-box"
      style={{
        "--c1": gradient[0],
        "--c2": gradient[1],
      }}
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="card-number">{number}</h2>
      <p className="card-label">{label}</p>
    </motion.div>
  );
}
