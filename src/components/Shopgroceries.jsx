import React from "react";
import "./Shopgroceries.css";

function Shopgroceries() {
  const groceries = [
    { img: "/Cauliflower.PNG", title: "Fresh Vegetables" },
    { img: "/Coconut.PNG", title: "Fresh Fruits" },
    { img: "/Bread.PNG", title: "Dairy, Bread & Eggs" },
    { img: "/Rice.PNG", title: "Rice, Atta & Dals" },
    { img: "/Dryfruits.PNG", title: "Dry Fruits & Masalas" },
  ];

  return (
    <div className="Shop">
      <h2 id="head">Shop Groceries on Instamart</h2>
      <div className="grocery-grid">
        {groceries.map((item, index) => (
          <div className="grocery-card" key={index}>
            <img src={item.img} alt={item.title} />
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shopgroceries;
