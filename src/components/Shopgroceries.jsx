import React from "react";
import './Shopgroceries.css'

function Shopgroceries(){


return(
 <div className="Shop">
   <h2 id="head">Shop Groceries on instamart</h2>

 
<div className = "Veg">
  <center>
    <img src="/Cauliflower.PNG" width="100" height="160" alt="Vegetabels"></img>
    </center>
  </div>
<p id="caption">Fresh<br/></p>
  <p id="getables">Vegetabels</p>


  <div className="Coconut">
  <img src="/Coconut.PNG" width="130" height="160" className= "Coconut" alt="Coconut"></img>
  </div>
  <p id="Fresh">Fresh</p>
  <p id="Fruits">Fruits</p>



   <div className="Bread">
  <img src="/Bread.PNG" width="130" height="160"  alt="Bread"></img>
  </div>
  <p id="Bread">Dairy,Bread</p>
  <p id="Eggs">and Eggs</p>



<div className="Rice">
  <img src="/Rice.PNG" width="130" height="160"  alt="Rice"></img>
  </div>
  <p id="Rice">Rice, Atta And</p>
  <p id="Dal">Dals</p>



<div className="Dry">
  <img src="/Dryfruits.PNG" width="130" height="160"  alt="DryFruits"></img>
  </div>
  <p id="Dry">Dry Fruits And</p>
  <p id="Masala">Masalas</p>

 </div>

)

}
export default Shopgroceries