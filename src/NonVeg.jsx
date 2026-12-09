
import React from 'react'
import './NonVeg.css'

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
  ]

  return (
    <div className="nonveg-container">

      <h1>🍗 Non-Vegetarian Food Menu</h1>
      <p className="nonveg-subtitle">
        Delicious, Fresh & Tasty Non-Veg Foods
      </p>

      <div className="nonveg-grid">

        {nonVegItems.map((item) => (
          <div className="nonveg-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <div className="nonveg-info">
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              <button>Order Now</button>
            </div>

          </div>
        ))}

      </div>
    </div>
  )
}

export default NonVeg
