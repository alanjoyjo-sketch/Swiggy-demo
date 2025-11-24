// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "./Front.css";



// function Front() {
//   const navigate = useNavigate();

//   return (
//     <div className="card-container" style={{ backgroundColor: "orangered" }}>

   
//       <div className="logo">

//           <img src="/Swiggylogo.png" width="40" height="40" alt="Swiggy Logo" />
//         </div>
//         <p id="cap">Swiggy</p>

//         <div className="links">
//           <div className="cp" onClick={() => navigate("/")}>
//             Swiggy Corporate
//           </div>

//           <div className="cp1" onClick={() => navigate("/")}>
//             Partner with us
//           </div>
//           <div className="cp2" onClick={() => navigate("/GetApp")}>
//             Get the App
//           </div>
        
//           <div className="cp3" onClick={() => navigate("/signin")}>
//             Sign In
//           </div>
//         </div>

      
   

//       <div className="Rimg">
//         <img src="/right.png" width="200" height="250" alt="Right" />
//       </div>

//       <div className="Limg">
//         <img src="/Veg.png" width="250" height="250" alt="Left" />
//       </div>
//         <p id="heading">
//         Order Food & Groceries. Discover
//         <br />
//         Best Restaurants. Swiggy it!
//       </p>



//       <input
//         type="text"
//         id="location"
//         placeholder="Enter your location"
//         className="location"
//         list="locations"
//       />
//       <datalist id="locations">
//         <option value="My current location" />
//       </datalist>

     
      
      

//       <input
//         type="text"
//         id="Order"
//         placeholder="Search for Restaurants, items or more  🔍"
//         className="location1"
//         list="locations1"
//       />
//       <datalist id="locations1">
//         <option value="Biryani" />
//         <option value="Burger" />
//         <option value="Shawarma" />
//         <option value="Pizza" />
//       </datalist>

    
//       <div className="delivery">
//         <p id="del">FOOD DELIVERY</p>
//         <p id="rest">FROM RESTAURANTS</p>
//         <p className="offer-text">UPTO 60% OFF</p>
//         <img
//           src="/Delivery.PNG"
//           width="80"
//           height="80"
//           className="Del"
//           alt="Delivery"
//         />
//       </div>
       

//        <div className="instamart">
//         <p id="del">INSTAMART</p>
//         <p id="rest">INSTANT GROCERY</p>
//         <p className="offer-text">UPTO 60% OFF</p>
//         <img
//           src="/Instamart.PNG"
//           width="100"
//           height="100"
//           className="Imart"
//           alt="Instamart"
//         />
//       </div> 

//       <div className="dineout">
//         <p id="del">DINEOUT</p>
//         <p id="rest">EAT OUT & SAVE MORE</p>
//         <p className="offer-text">UPTO 50% OFF</p>
//         <img
//           src="/Dineout.PNG"
//           width="100"
//           height="100"
//           className="Dout"
//           alt="Dineout"
//         />
//       </div>
 
//       <div className="border"></div>
//       <br />

//     </div>
  
//   );
// }

// export default Front;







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
