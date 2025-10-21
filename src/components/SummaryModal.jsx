import React from "react";
import "./SummaryModal.css";

function SummaryModal({ selections, onClose }) {
  const items = Object.entries(selections).filter(([_, qty]) => qty > 0);
  const total = items.reduce((sum, [_, qty]) => sum + qty, 0);

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>Summary</h3>
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Quantity</th>
            </tr>
          </thead>
          <tbody>
            {items.map(([name, qty]) => (
              <tr key={name}>
                <td>{name}</td>
                <td>{qty}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h4>Total Selections: {total}</h4>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default SummaryModal;
