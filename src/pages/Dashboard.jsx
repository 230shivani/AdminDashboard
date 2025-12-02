import React from "react";
import Card from "../components/Card";
import DataTable from "../components/DataTable";
import ActivityItem from "../components/ActivityItem";
import { motion } from "framer-motion";

export default function Dashboard() {
  // Premium gradient colors
  const gradients = [
    ["#8b5cf6", "#7c3aed"],  // Purple
    ["#14b8a6", "#0d9488"],  // Teal
    ["#3b82f6", "#2563eb"],  // Blue
    ["#f59e0b", "#d97706"],  // Orange
  ];

  const cardAnimation = {
    hidden: { opacity: 0, y: 30 },
    show: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.5 },
    }),
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="dashboard-wrapper"
    >
      <h1 className="welcome">Welcome Back, Alex!</h1>

      {/* Cards */}
      <div className="cards">
        {[1, 2, 3, 4].map((n, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={cardAnimation}
            initial="hidden"
            animate="show"
          >
            <Card
              number={n}
              label="Animated Premium Card"
              gradient={gradients[i]}
            />
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <div className="content-area">
        <DataTable />

        <div className="activity-box">
          <h3>Recent Activity</h3>

          <ActivityItem text="New product added." />
          <ActivityItem text="Blog saved." />
          <ActivityItem text="New user registered." />
        </div>
      </div>
    </motion.div>
  );
}
