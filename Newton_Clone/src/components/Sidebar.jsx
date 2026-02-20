import React from "react";
import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-title">S2'25 CS+AI RU</h1>
        <span className="sidebar-badge">Enrolled</span>
      </div>
      <div className="sidebar-list-home">
        <p>Home</p>
      </div>

      <div className="sidebar-subjects">
        <h2 className="sidebar-section-title">Subjects</h2>
        <ul className="sidebar-subjects-list">
          <li>DSA - C</li>
          <li>DSA Lab 2 - C</li>
          <li>Maths II - C</li>
          <li>Maths II Tut 2 - C</li>
          <li>WAP - C</li>
          <li>WAP Lab 2 - C</li>
        </ul>
        <div className="sidebar-list-item">
          <p>Scorecard</p>
        </div>
        <div className="sidebar-list-item">
          <p>My Timeline</p>
        </div>
        <div className="sidebar-list-item">
          <p>Expert Sessions</p>
        </div>
        <div className="sidebar-list-item">
          <p>Calendar</p>
        </div>
        <div className="sidebar-list-item">
          <p>Arena</p>
        </div>
        <div className="sidebar-list-item">
          <p>Leaderboard</p>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
