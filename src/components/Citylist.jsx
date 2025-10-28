import React from "react";
import "./Citylist.css";

function Citylist() {
  const cities = [
    "Bangalore",
    "Gurgaon",
    "Hyderabad",
    "Delhi",
    "Mumbai",
    "Pune",
    "Kolkata",
    "Chennai",
    "Ahmedabad",
    "Chandigarh",
    "Jaipur",
  ];

  return (
    <div className="cities-section">
      <h2>Cities with food delivery</h2>
      <div className="cities-grid">
        {cities.map((city, index) => (
          <div key={index} className="city-card">
            Order food online in <br /> {city}
          </div>
        ))}
        <div className="city-card show-more">
          <span>Show More</span> <span className="arrow">⌄</span>
        </div>
      </div>
    </div>
  );
}

export default Citylist;
