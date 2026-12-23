import React from "react";
import { useForm } from "react-hook-form";
import "./SignUp.css";
import { useNavigate } from "react-router-dom";

function SignUp() {
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  let registerLogics = (userdata) => {
    // get the users from local storage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    //add the users to exisintg array
    users.push(userdata);

    //set the data to localstorge.
    localStorage.setItem("users", JSON.stringify(users));
    alert("Sign Up successful!");
    navigate("/Login");
    reset();
  
  };

  return (
    <section className="signup-page">
      <div className="signup-shell">
        <aside className="signup-visual-panel">
          <div className="signup-brand-badge">
            <span aria-hidden="true">✦</span>
            <span>Saffron &amp; Ember</span>
          </div>

          <div className="signup-visual-copy">
            <h2>
              Pull up a chair at our <em>hearth.</em>
            </h2>
            <p>
              Join our kitchen community for warm hospitality, wood-fired vegetarian
              classics, and charcoal-grilled signatures prepared fresh daily.
            </p>
          </div>

          <ul className="signup-perks">
            <li>
              <span className="signup-perk-icon" aria-hidden="true">🔥</span>
              <span>Freshly plated to order in 20–30 minutes</span>
            </li>
            <li>
              <span className="signup-perk-icon" aria-hidden="true">🌿</span>
              <span>Dedicated pure veg &amp; clay-oven grill menus</span>
            </li>
            <li>
              <span className="signup-perk-icon" aria-hidden="true">🍽️</span>
              <span>Seamless table ordering &amp; instant UPI checkout</span>
            </li>
          </ul>
        </aside>

        <div className="signup-form-panel">
          <div className="signup-form-header">
            <span className="section-kicker">GUEST REGISTRATION</span>
            <h1>Create Your Account</h1>
            <p>Fill in your details below to register with Saffron &amp; Ember.</p>
          </div>

          <form className="signup-form" onSubmit={handleSubmit(registerLogics)}>
            <div className="signup-field">
              <label htmlFor="signup-name">User Name</label>
              <input
                id="signup-name"
                type="text"
                placeholder="Enter User name"
                {...register("name", { required: true })}
              />
            </div>

            <div className="signup-field">
              <label htmlFor="signup-password">Password</label>
              <input
                id="signup-password"
                type="password"
                placeholder="Enter Password"
                {...register("password", { required: true })}
              />
            </div>

            <div className="signup-field">
              <label htmlFor="signup-email">Email Address</label>
              <input
                id="signup-email"
                type="email"
                placeholder="Enter Email Address"
                {...register("email", { required: true })}
              />
            </div>

            <div className="signup-field">
              <label htmlFor="signup-phone">Phone Number</label>
              <input
                id="signup-phone"
                type="number"
                placeholder="Phone Number"
                {...register("phone", { required: true })}
              />
            </div>

            <button type="submit" className="signup-submit-btn">
              Register
            </button>
          </form>

          <p className="signup-footnote">
            Crafted fresh daily · Saffron &amp; Ember Kitchen &amp; Fine Dining
          </p>
        </div>
      </div>
    </section>
  );
}

export default SignUp;