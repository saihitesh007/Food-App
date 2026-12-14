import { createSlice } from "@reduxjs/toolkit";

let cartSlice = createSlice({
  name: "cart",
  initialState: [ ],
  reducers: {
    addToCart: (state, action) => {
       let existingItem = state.find(item => item.id === action.payload.id);
       if (existingItem) {
         existingItem.quantity += 1;
       }else{
        state.push({...action.payload, quantity: 1});
       }
    },
    removeFromCart: (state, action) => {
      let itemindex = state.findIndex((item)=> item.name==action.payload.name);
      if(itemindex!=-1)
        {
          state.splice(itemindex, 1);
        }
    },
    IncreaseQuantity: (state, action) => {
      let existingItem = state.find(item => item.id === action.payload.id);
      if (existingItem) {
        existingItem.quantity += 1;
      }
    },
    decreaseQuantity: (state, action) => {
      let existingItem = state.find(item => item.id === action.payload.id);
      if (existingItem && existingItem.quantity > 1) {
        existingItem.quantity -= 1;
      }
    },
    clearCart: (state) => {
      return [];}
}});

export const { addToCart, removeFromCart, IncreaseQuantity, decreaseQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
