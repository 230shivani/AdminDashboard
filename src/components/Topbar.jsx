import React from "react";
import "./Topbar.css";

export default function Topbar({ toggleSidebar }) {
  return (
    <header className="topbar">
      <button className="menu-btn" onClick={toggleSidebar}>☰</button>
      <input className="search" placeholder="Search..." />
      <div className="profile">
        <div className="profile-pic"></div>
        <span>Alex</span>
      </div>
    </header>
  );
}
