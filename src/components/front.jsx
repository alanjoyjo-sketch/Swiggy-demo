import React from "react";
import { useNavigate } from "react-router-dom";
import "./Front.css";
import Fooditems from "./Fooditems";
import Download from "./Download";


function Front() {
  const navigate = useNavigate();

  return (
    <div className="card-container" style={{ backgroundColor: "orangered" }}>

   
      <div className="logo">

          <img src="/Swiggylogo.png" width="40" height="40" alt="Swiggy Logo" />
        </div>
        <p id="cap">Swiggy</p>

        <div className="links">
          <div className="cp" onClick={() => navigate("/")}>
            Swiggy Corporate
          </div>

          <div className="cp1" onClick={() => navigate("/")}>
            Partner with us
          </div>
          <div className="cp2" onClick={() => navigate("/GetApp")}>
            Get the App
          </div>
        
          <div className="cp3" onClick={() => navigate("/signin")}>
            Sign In
          </div>
        </div>

      
   

      <div className="Rimg">
        <img src="/right.png" width="200" height="250" alt="Right" />
      </div>

      <div className="Limg">
        <img src="/Veg.png" width="250" height="250" alt="Left" />
      </div>
        <p id="heading">
        Order Food & Groceries. Discover
        <br />
        Best Restaurants. Swiggy it!
      </p>



      <input
        type="text"
        id="location"
        placeholder="Enter your location"
        className="location"
        list="locations"
      />
      <datalist id="locations">
        <option value="My current location" />
      </datalist>

     
      
      

      <input
        type="text"
        id="Order"
        placeholder="Search for Restaurants, items or more  🔍"
        className="location1"
        list="locations1"
      />
      <datalist id="locations1">
        <option value="Biryani" />
        <option value="Burger" />
        <option value="Shawarma" />
        <option value="Pizza" />
      </datalist>

    
      <div className="delivery">
        <p id="del">FOOD DELIVERY</p>
        <p id="rest">FROM RESTAURANTS</p>
        <p className="offer-text">UPTO 60% OFF</p>
        <img
          src="/Delivery.PNG"
          width="80"
          height="80"
          className="Del"
          alt="Delivery"
        />
      </div>
       

       <div className="instamart">
        <p id="del">INSTAMART</p>
        <p id="rest">INSTANT GROCERY</p>
        <p className="offer-text">UPTO 60% OFF</p>
        <img
          src="/Instamart.PNG"
          width="100"
          height="100"
          className="Imart"
          alt="Instamart"
        />
      </div> 

      <div className="dineout">
        <p id="del">DINEOUT</p>
        <p id="rest">EAT OUT & SAVE MORE</p>
        <p className="offer-text">UPTO 50% OFF</p>
        <img
          src="/Dineout.PNG"
          width="100"
          height="100"
          className="Dout"
          alt="Dineout"
        />
      </div>
 
      <div className="border"></div>
      <br />

    </div>
  
  );
}

export default Front;










