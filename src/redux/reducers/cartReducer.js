// src/reducers/cartReducer.js

// Import the action type constants so we can check which action is dispatched
import { ADD_ITEM, REMOVE_ITEM } from "../actions/cartActions";

// Define the initial state of the cart (an empty array at the start)
const initialState = {
  cart: [],
};

// The reducer function takes the current state and an action,
// then returns the new state based on the action type.
const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    // Case 1: Add item to cart
    case ADD_ITEM:
      // Spread the current state, then spread existing cart items
      // and add the new item (action.payload) at the end
      return { 
        ...state, 
        cart: [...state.cart, action.payload] 
      };

    // Case 2: Remove item from cart
    case REMOVE_ITEM:
      // Debugging log (currently shows the action object)
      console.log("Remove Item Action: ", action);

      return {
        ...state,
        // Filter out any item whose id matches action.payload (the id we want to remove)
        cart: state.cart.filter((item) => item.id !== action.payload),
      };

    // Default: If the action type doesn’t match any case,
    // return the current state unchanged
    default:
      return state;
  }
};

// Export the reducer so it can be combined with others in the Redux store
export default cartReducer;
