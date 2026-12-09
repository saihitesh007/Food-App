
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import './App.css';

import Home from "./Home";
import NonVeg from "./NonVeg";
import Veg from "./veg";
import Cart from "./Cart";
import { useSelector } from "react-redux"; 

function App() {
   let cartItems = useSelector(globalState => globalState.cart.items);
  return (
    <>
      <BrowserRouter>
        <Link to="/home">Home</Link>
        <Link to="/veg">Veg items</Link>
        <Link to="/nonveg">NonVegItem</Link>
        <Link to='/cart'>Cart ({cartItems.length})</Link>


        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<NonVeg />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
export default App;


    