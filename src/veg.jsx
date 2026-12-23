import React from 'react';
import './veg.css';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from 'react-toastify';

function Veg() {
  const vegItems = [
    { id: 1, name: 'Veg Biryani', price: 150, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500' },
    { id: 2, name: 'Paneer Butter Masala', price: 180, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500' },
    { id: 3, name: 'Masala Dosa', price: 80, image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500' },
    { id: 4, name: 'Veg Fried Rice', price: 120, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500' },
    { id: 5, name: 'Paneer Tikka', price: 160, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500' },
    { id: 6, name: 'Chole Bhature', price: 100, image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500' },
    { id: 7, name: 'Veg Pizza', price: 200, image: 'https://images.unsplash.com/photo-1571066811602-716837d681de?w=500' },
    { id: 8, name: 'Veg Burger', price: 90, image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500' },
    { id: 9, name: 'Idli Sambar', price: 60, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500' },
    { id: 10, name: 'Pav Bhaji', price: 100, image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500' },
    { id: 11, name: 'Veg Noodles', price: 110, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500' },
    { id: 12, name: 'Mushroom Curry', price: 170, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
    { id: 13, name: 'Aloo Paratha', price: 70, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500' },
    { id: 14, name: 'Veg Momos', price: 90, image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500' },
    { id: 15, name: 'Gobi Manchurian', price: 130, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500' }
  ];

  let dispatch = useDispatch();

  return (
    <section className="veg-container">
      <ToastContainer position="top-center" autoClose={2000} />

      <div className="menu-hero veg-hero">
        <div className="menu-badge veg-menu-badge">
          <span className="veg-mark" aria-hidden="true">
            <span />
          </span>
          100% PURE VEGETARIAN KITCHEN
        </div>
        <h1>The Garden Kitchen Menu</h1>
        <p className="subtitle">
          Farm-fresh produce, slow-simmered gravies, and wood-fired favorites prepared fresh to order.
        </p>
        <div className="menu-meta-bar">
          <span>🌿 {vegItems.length} Signature Veg Plates</span>
          <span>•</span>
          <span>Prepared Fresh Daily</span>
        </div>
      </div>

      <div className="veg-grid">
        {vegItems.map((item) => (
          <article className="veg-card" key={item.id}>
            <div className="veg-card-media">
              <img src={item.image} alt={item.name} />
              <span className="card-diet-pill veg-pill-badge">
                <span className="veg-mark" aria-hidden="true">
                  <span />
                </span>
                PURE VEG
              </span>
            </div>

            <div className="veg-info">
              <div className="veg-title-row">
                <h3>{item.name}</h3>
                <p className="veg-price">₹{item.price}</p>
              </div>
              <span className="veg-caption">Served hot from the Saffron &amp; Ember kitchen</span>
              <button
                onClick={() => {
                  dispatch(addToCart(item));
                  toast.success(`Product ${item.name} added to cart successfully!`);
                }}
              >
                + Add to Cart
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Veg;
