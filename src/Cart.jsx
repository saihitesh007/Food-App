
import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import './App.css'
import { ToastContainer, toast } from 'react-toastify';
import { removeFromCart,  IncreaseQuantity,decreaseQuantity,clearCart } from './CartSlice';

function Cart() {

  const cartItems = useSelector((state) => state.cart)

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  )
 let dispatch = useDispatch(); 

 

  return (
    
    <div className="cart-container">
      <ToastContainer position="top-right" autoClose={3000}  />

      <h1>🛒 My Shopping Cart</h1>
      <button onClick={() => dispatch(clearCart())}>
        Clear Cart
      </button>

      {cartItems.length === 0 ? (

        <h2>Your Cart is Empty!</h2>

      ) : (

        <>
          {cartItems.map((item, index) => (

            <div className="cart-item" key={index}>

              <img src={item.image} alt={item.name} />

              <h3>{item.name}</h3>

              <p>₹{item.price}</p>
              <button onClick={() => {
                dispatch(decreaseQuantity(item));
              }}>
                -
              </button>
              <p>Quantity: {item.quantity}</p>
              <button onClick={() => {
                dispatch(IncreaseQuantity(item));
              }}>
                +
              </button>
              <button onClick={() => {
               dispatch(removeFromCart(item));
                toast.error(`Product ${item.name} removed from cart.`) }}>
                  Remove
                  
                </button>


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

