import React from "react";
import "./VenueSelection.css";

import auditoriumHall from "../assets/auditoriumHall.jpg";
import conferenceRoom from "../assets/conferenceRoom.jpg";
import presentationRooms from "../assets/presentationRooms.jpg";
import largeMeetingRoom from "../assets/largeMeetingRoom.jpg";
import smallMeetingRoom from "../assets/smallMeetingRoom.jpg";

const ROOMS = [
  { id: "auditorium", name: "Auditorium Hall", capacity: 200, price: 5500, img: auditoriumHall },
  { id: "conference", name: "Conference Room", capacity: 15, price: 3500, img: conferenceRoom },
  { id: "presentation", name: "Presentation Rooms", capacity: 50, price: 700, img: presentationRooms },
  { id: "large_meeting", name: "Large Meeting Room", capacity: 10, price: 900, img: largeMeetingRoom },
  { id: "small_meeting", name: "Small Meeting Room", capacity: 5, price: 1100, img: smallMeetingRoom },
];

function VenueSelection({ selections, setSelections }) {
  const handleChange = (name, delta) => {
    setSelections((prev) => ({
      ...prev,
      [name]: Math.max(0, (prev[name] || 0) + delta),
    }));
  };

  const totalCost = ROOMS.reduce(
    (sum, room) => sum + (selections[room.name] || 0) * room.price,
    0
  );

  return (
    <div className="venue-wrapper">
      <div className="section-header">Venue Room Selection</div>

      <div className="venue-grid">
        {ROOMS.map((room) => (
          <div key={room.id} className="venue-card">
            <img src={room.img} alt={room.name} className="venue-image" />
            <div className="venue-content">
              <h4>{room.name}</h4>
              <p>Capacity: {room.capacity}</p>
              <p>${room.price}</p>

              <div className="quantity-controls">
                <button onClick={() => handleChange(room.name, -1)}>-</button>
                <span>{selections[room.name] || 0}</span>
                <button onClick={() => handleChange(room.name, 1)}>+</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="total-cost">Total Cost: ${totalCost.toLocaleString()}</div>
    </div>
  );
}

export default VenueSelection;
