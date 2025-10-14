import { createStore } from "redux";

// 0. Create Initial State
const initState = { counter: 0, showCounter: false };

// 1. First Create Reducer Because it is a function and it will create a state and update it
// All Logic It Will Write Inside Of Reducer
// It Should Pure Function - what does this mean?
// -- This means it should not connect with any API
const counterReducer = (state = initState, action) => {
  // Write Your Logic Here

  if (action.type === "increment") {
    return { ...state, counter: state.counter + action.payload };
  }

  if (action.type == "decrement") {
    return { ...state, counter: state.counter - action.payload };
  }

  if (action.type == "showCounter") {
    return { ...state, showCounter: !state.showCounter };
  }

  return state;
};

// create a store and insert a reducer inside it
const store = createStore(counterReducer);

export default store;
