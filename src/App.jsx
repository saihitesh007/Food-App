import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import './App.css';

import Home from "./Home";
import NonVeg from "./NonVeg";
import Veg from "./veg";
import Cart from "./Cart";
import SignUp from "./SignUp";
import Login from "./Login";
import { useSelector } from "react-redux";

function App() {
  let cartItems = useSelector(globalState => globalState.cart);

  let user = JSON.parse(localStorage.getItem("LoggedInUser")) || null;
  
  let logoutLogics = () =>{
     // Remove logged in user
    localStorage.removeItem("LoggedInUser");

    // Refresh page
    window.location.reload();
  }
  return (
    <div className="app-shell">
      <BrowserRouter>
        <header className="restaurant-header">
          <nav className="restaurant-nav">
            <Link to="/home" className="brand-logo">
              <span className="brand-mark">✦</span>
              <span className="brand-text">
                <strong>Saffron &amp; Ember</strong>
                <small>KITCHEN &amp; FINE DINING</small>
              </span>
            </Link>

            <div className="nav-links">
              <Link to="/home" className="nav-link">Home</Link>
              <Link to="/veg" className="nav-link">
                <span className="diet-dot veg-dot" aria-hidden="true" />
                Veg Menu
              </Link>
              <Link to="/nonveg" className="nav-link">
                <span className="diet-dot nonveg-dot" aria-hidden="true" />
                Non-Veg Menu
              </Link>
              <Link to="/cart" className="nav-cart-btn">
                <span aria-hidden="true">🍽️</span>
                <span>Cart</span>
                <span className="cart-badge">{cartItems.length}</span>
              </Link>

              {user ? (
                <>
                  <span className="nav-link">Welcome, {user.name}</span>
                  <button className="nav-link" onClick={logoutLogics}>
                    Logout
                  </button>
                </>
              ) : (
                <>
                <Link to="/signup" className="nav-link">Sign Up</Link>
                <span className="nav-link">|</span>
                  <Link to="/login" className="nav-link">Login</Link>
                </>
              )}
            </div>
          </nav>
        </header>

        <div className="app-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/veg" element={<Veg />} />
            <Route path="/nonveg" element={<NonVeg />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
