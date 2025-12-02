import React from "react";
import { motion } from "framer-motion";

export default function ActivityItem({ text }) {
  return (
    <motion.p
      className="activity"
      initial={{ x: 40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      ✔ {text}
    </motion.p>
  );
}
