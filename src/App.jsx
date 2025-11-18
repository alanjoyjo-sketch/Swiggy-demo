import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Front from "./components/front";
import Fooditems from "./components/Fooditems";
import Shopgroceries from './components/Shopgroceries'
import Resturants from "./components/Resturants"
import Download from './components/Download'
import Citylist from './components/Citylist'
function App() {
  return(

  <div>
     {/* <Router>
       <Routes>
          <Route path="/" element={<Front />} />
   <Route path="/signin" element={<h1>Sign In Page</h1>} />
      
 
 
       </Routes>
     </Router> 
      */}
      <Front/>
 <Fooditems/>
    <Shopgroceries/>
    <Resturants/>
    <Download/>
    <Citylist/> 
 
  </div>
 
  );
  
  
}


export default App;

