import React from "react";
import "./Resturant.css";

function Resurants() {
  const restaurants = [
    {
      cuisine: "Asian • Continental",
      price: "$900 for two",
      place: "Fort Kochi, Kochi",
      km: "6.5 km",
      offer: "Flat 10% off on preBooking +2 more",
      bank: "Up to 10% off with bank offers",
      img: "/Hotel.jpg"
    },
    {
      cuisine: "Asian • Japanese",
      price: "$1000 for two",
      place: "Panambily Nagar, Kochi",
      km: "5.7 km",
      offer: null,
      bank: "Up to 10% off with bank offers",
      img: "/Hotel.jpg"
    },
    {
      cuisine: "South Indian • Kerala",
      price: "$120 for two",
      place: "Aditya Tower, Kochi",
      km: "5.7 km",
      offer: null,
      bank: "Up to 10% off with bank offers",
      img: "/Hotel.jpg"
    }
  ];

  return (
    <div>
      <h2 id="Discover">Discover best restaurants on Dineout</h2>
      <div className="restaurant-section">
        {restaurants.map((res, i) => (
          <div className="Res-card" key={i}>
            <img src={res.img} alt="Hotel" />
            <p>{res.cuisine}</p>
            <p id="prize">{res.price}</p>
            <p id="place">{res.place}</p>
            <p id="km">{res.km}</p>
            {res.offer && <div className="Offer"><center><p>{res.offer}</p></center></div>}
            <div className="Bankoff"><center><p>{res.bank}</p></center></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Resurants;
