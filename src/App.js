import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Blog from "./pages/Blog";

import "./App.css";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <Router>
      <div className="app-container">
        
        {/* Sidebar */}
        <Sidebar open={open} />

        {/* Right Content Area */}
        <div className="main-area">
          <Topbar toggleSidebar={() => setOpen(!open)} />

          <div className="page-content">

            {/* Page Routes */}
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/products" element={<Products />} />
              <Route path="/blog" element={<Blog />} />
            </Routes>

          </div>
        </div>
      </div>
    </Router>
  );
}
