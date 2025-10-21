import React from "react";
import "./Navbar.css";

function Navbar({ onShowDetails }) {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1>Conference Expense Planner</h1>
      </div>
      <div className="navbar-right">
        <a href="#venue">Venue</a>
        <a href="#addons">Add-ons</a>
        <a href="#meals">Meals</a>
        <button className="details-btn" onClick={onShowDetails}>
          Show Details
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
