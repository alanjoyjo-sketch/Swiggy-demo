import React from "react";
import "./Fooditems.css";

function Fooditems() {
  const items = [
    { name: "Biryani", img: "/Biriyani.png" },
    { name: "Shawarma", img: "/shawarma.PNG" },
    { name: "Burger", img: "/Burger.PNG" },
    { name: "Dosha", img: "/Dosha.PNG" },
    { name: "Shake", img: "/Shake.PNG" },
    { name: "Cake", img: "/Cake.PNG" },
    { name: "Porrota", img: "/Porrota.PNG" },
    { name: "Potichoru", img: "/Chore.PNG" },
    { name: "Pizza", img: "/piza.png" },
    { name: "Tea", img: "/Tea.PNG" },
    { name: "Icecream", img: "/icecream.PNG"},
    { name: "Idiappam", img: "/idiappam.PNG"},
    { name: "Idilly", img: "/idily.PNG"},
    { name: "Noodels", img: "/noodels.PNG"},
    { name: "Pasta", img: "/pasta.PNG"},
    { name: "Salad", img: "/salad.PNG"}
  ];

  return (
    <div className="Foodsection">
      <h2 id="food">Order our best food options</h2>
      <div className="food-grid">
        {items.map((item, index) => (
          <div className="food-card" key={index}>
            <img src={item.img} alt={item.name} />
            <p>{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Fooditems;
