import React from "react";
import "./Resturant.css"

function Resurants(){

return(
<div>

  <h2 id="Discover">Discover best resturants on Dineout</h2>
 
 

<div className="Res1">
  <img src="/Hotel.jpg"  height="149" alt="Hotel"></img>
<p style={{ fontSize: "13px", marginLeft: "12px" }}>Asian * continental</p>
    <p id="prize">$900 for two</p>
        <p id="place">fortKochi  kochi</p>
        <p id="km">6.5 km</p>

 <div className="Offer">
<center>
  <p>Flat 10% offer on preBooking    +2 more</p>
</center>
 </div>


 <div className="Bankoff">
<center>
  <p>Up to 10% off with bank offers</p>
</center>
 </div>

  </div>



  
<div className="Res2">
  <img src="/Hotel.jpg"  height="149" alt="Hotel"></img>
<p style={{ fontSize: "13px", marginLeft: "12px" }}>Asian * japanes</p>
    <p id="prize">$1000 for two</p>
        <p id="place">PanambilyNagar, kochi</p>
        <p id="km">5.7 km</p>


 <div className="Bankoff">
<center>
  <p>Up to 10% off with bank offers</p>
</center>
 </div>

  </div>



<div className="Res3">
  <img src="/Hotel.jpg"  height="149" alt="Hotel"></img>
<p style={{ fontSize: "13px", marginLeft: "12px" }}>Southindia * Kerala</p>
    <p id="prize">$120 for two</p>
        <p id="place">Aditya Tower, kochi</p>
        <p id="km">5.7 km</p>


 <div className="Bankoff">
<center>
  <p>Up to 10% off with bank offers</p>
</center>
 </div>

  </div>


</div>

)

}
export default Resurants 