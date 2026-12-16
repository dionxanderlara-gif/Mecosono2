import Card from "./card.jsx";
import React, { useState } from "react";
import Header from "./Header";

function App() {
  const [useButton, setUseButton] = useState(false);
  return (
    <div>
      <Header />
      <Card />
      
      <button onClick={() => setUseButton(true)} className="confirm">
        Confirm Booking
      </button>

      {useButton && (
        <div className="popup-overlay" onClick={() => setUseButton(false)}>
          <div className="popup-card" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setUseButton(false)}>
              &times;
            </button>

            <h1>Mecosono Booking Confirmation</h1>

            <h2>Booking Details</h2>

            <p>Client's Name: John Doe</p>
            <p>Occasion: Birthday Party</p>
            <p>Time: 6:00 PM</p>
            <p>Date: 2023-07-15</p>
            <p>Address: 123 Main Street, Cityville</p>
            <p>Email/Phone Number: Not provided</p>

            <button className="action-btn" onClick={() => setUseButton(false)}>
              Confirm
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
