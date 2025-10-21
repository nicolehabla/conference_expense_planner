import React from "react";
import "./LandingPage.css";

function LandingPage({ onStart }) {
  return (
    <div className="landing-container">
      <div className="landing-content">
        <h1>Plan Your Conference Budget</h1>
        <p>
          Create an accurate estimate for rooms, add-ons, and meals for your next conference event.
        </p>
        <button className="start-button" onClick={onStart}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default LandingPage;
