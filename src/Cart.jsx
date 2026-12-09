
import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import './App.css'

function Cart() {

  const cartItems = useSelector((state) => state.cart.items)

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  )

  return (
    <div className="cart-container">

      <h1>🛒 My Shopping Cart</h1>

      {cartItems.length === 0 ? (

        <h2>Your Cart is Empty!</h2>

      ) : (

        <>
          {cartItems.map((item, index) => (

            <div className="cart-item" key={index}>

              <img src={item.image} alt={item.name} />

              <h3>{item.name}</h3>

              <p>₹{item.price}</p>

            </div>

          ))}

          <div className="cart-total">

            <h2>Total Amount: ₹{totalPrice}</h2>

            <button>Place Order</button>

          </div>
        </>
      )}

    </div>
  )
}

export default Cart

