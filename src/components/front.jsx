import React from "react";
import "./Front.css";

function Front() {
  return (
    <div className="main">
      
      <nav className="navbar">
        <div className="logo">
          <img src="/Swiggylogo.png" alt="Swiggy Logo" />
          <h2>Swiggy</h2>
        </div>
        <div className="nav-links">
          <a href="#">Swiggy Corporate</a>
          <a href="#">Partner with us</a>
          <a href="#download" className="get-app">Get the App
          </a>
          <button className="signin">Sign in</button>
        </div>
      </nav>

    
      <div className="hero">
        <img src="/Veg.png" alt="Vegetables" className="left-img" />
        <div className="hero-text">
          <h1>
            Order food & groceries. Discover best restaurants.{" "}
            <span>Swiggy it!</span>
          </h1>

          <div className="search-boxes">
            <input
              type="text"
              placeholder="Enter your delivery location"
              className="search-input"
            />
            <input
              type="text"
              placeholder="Search for restaurant, item or more"
              className="search-input"
            />
          </div>
        </div>
        <img src="/right.png" alt="Sushi" className="right-img" />
      </div>

   
      <div className="cards">
        <div className="card">
          <h2>FOOD DELIVERY</h2>
          <p>FROM RESTAURANTS</p>
          <span className="offer">UPTO 60% OFF</span>
          <img src="/Delivery.PNG" alt="Food Delivery" className="del" />
        </div>

        <div className="card">
          <h2>INSTAMART</h2>
          <p>INSTANT GROCERY</p>
          <span className="offer">UPTO 60% OFF</span>
          <img src="/Instamart.PNG" alt="Instamart" />
        </div>

        <div className="card">
          <h2>DINEOUT</h2>
          <p>EAT OUT & SAVE MORE</p>
          <span className="offer">UPTO 50% OFF</span>
          <img src="/Dineout.PNG" alt="Dineout"className="dine" />
        </div>
      </div>
    </div>
  );
}

export default Front;
