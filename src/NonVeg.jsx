import React from 'react';
import './NonVeg.css';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from 'react-toastify';

function NonVeg() {
  const nonVegItems = [
    { id: 1, name: 'Chicken Biryani', price: 180, image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500' },
    { id: 2, name: 'Chicken 65', price: 150, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
    { id: 3, name: 'Mutton Biryani', price: 250, image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500' },
    { id: 4, name: 'Butter Chicken', price: 220, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
    { id: 5, name: 'Chicken Tikka', price: 200, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500' },
    { id: 6, name: 'Fish Fry', price: 180, image: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500' },
    { id: 7, name: 'Prawn Curry', price: 230, image: 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=500' },
    { id: 8, name: 'Chicken Burger', price: 130, image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500' },
    { id: 9, name: 'Chicken Noodles', price: 160, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500' },
    { id: 10, name: 'Tandoori Chicken', price: 280, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500' },
    { id: 11, name: 'Egg Fried Rice', price: 120, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500' },
    { id: 12, name: 'Chicken Shawarma', price: 140, image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500' },
    { id: 13, name: 'Mutton Curry', price: 260, image: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=500' },
    { id: 14, name: 'Fish Biryani', price: 220, image: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500' },
    { id: 15, name: 'Chicken Lollipop', price: 170, image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500' }
  ];

  let dispatch = useDispatch();
 
  return (
    <section className="nonveg-container">
       <ToastContainer position="top-right"autoClose={2000} />

      <div className="menu-hero nonveg-hero">
        <div className="menu-badge nonveg-menu-badge">
          <span className="nonveg-mark" aria-hidden="true">
            <span />
          </span>
          CLAY OVEN &amp; GRILL KITCHEN
        </div>
        <h1>The Smokehouse &amp; Grill Menu</h1>
        <p className="nonveg-subtitle">
          Slow-cooked Awadhi biryanis, charcoal-kissed tandoori cuts, and coastal spice classics.
        </p>
        <div className="menu-meta-bar">
          <span>🔥 {nonVegItems.length} Chef Grill Plates</span>
          <span>•</span>
          <span>Charcoal &amp; Spice Infused</span>
        </div>
      </div>

      <div className="nonveg-grid">
        {nonVegItems.map((item) => (
          <article className="nonveg-card" key={item.id}>
            <div className="nonveg-card-media">
              <img src={item.image} alt={item.name} />
              <span className="card-diet-pill nonveg-pill-badge">
                <span className="nonveg-mark" aria-hidden="true">
                  <span />
                </span>
                NON-VEG
              </span>
            </div>

            <div className="nonveg-info">
              <div className="nonveg-title-row">
                <h3>{item.name}</h3>
                <p className="nonveg-price">₹{item.price}</p>
              </div>
              <span className="nonveg-caption">Fire-roasted &amp; plated fresh in our kitchen</span>
              <button onClick={() => {
                dispatch(addToCart(item));
                 toast.success(`Product ${item.name} added to cart successfully!`)
              }}>
                + Add to Cart
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default NonVeg;
