import React from "react";
import "./AddonsSelection.css";




import microphones from "../assets/microphones.jpg";
import signages from "../assets/signages.jpg";
import speakers from "../assets/speakers.jpg";
import whiteboards from "../assets/whiteboards.jpg";
import projectors from "../assets/projectors.jpg";

const ADDONS = [
  { id: "speakers", name: "Speakers", price: 35, img: speakers },
  { id: "microphones", name: "Microphones", price: 45, img: microphones },
  { id: "whiteboards", name: "Whiteboards", price: 80, img: whiteboards },
  { id: "projectors", name: "Projectors", price: 200, img: projectors },
  { id: "signage", name: "Signage", price: 80, img: signages },
];

function AddOnsSelection({ selections, setSelections }) {
  const handleChange = (name, delta) => {
    setSelections((prev) => ({
      ...prev,
      [name]: Math.max(0, (prev[name] || 0) + delta),
    }));
  };

  const totalCost = ADDONS.reduce(
    (sum, addon) => sum + (selections[addon.name] || 0) * addon.price,
    0
  );

  return (
    <div className="addons-wrapper">
      <div className="section-header">Add-ons Selection</div>

      <div className="addons-grid">
        {ADDONS.map((addon) => (
          <div key={addon.id} className="addon-card">
            <img src={addon.img} alt={addon.name} className="addon-image" />
            <div className="addon-content">
              <h4>{addon.name}</h4>
              <p>${addon.price} each</p>

              <div className="quantity-controls">
                <button onClick={() => handleChange(addon.name, -1)}>-</button>
                <span>{selections[addon.name] || 0}</span>
                <button onClick={() => handleChange(addon.name, 1)}>+</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="total-cost">Total Cost: ${totalCost.toLocaleString()}</div>
    </div>
  );
}

export default AddOnsSelection;
