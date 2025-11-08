/* Redux Toolkit */
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from './counterSlice'
import showCounterReducer from "./showCounterSlice";

// handle too many reducer
const store = configureStore({ reducer: {counter: counterReducer, showAndHideCounter: showCounterReducer}});

export default store;
