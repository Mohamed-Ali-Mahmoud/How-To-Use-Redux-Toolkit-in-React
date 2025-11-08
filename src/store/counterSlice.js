/* Redux Toolkit */
import { createSlice} from "@reduxjs/toolkit";

// 01 create Initial State
const initState = { value: 0}

// 02 create The Slice
const counterSlice = createSlice({
  name: "counterSlice",
  initialState: initState,
  reducers: {
    // actions
    increment: (state, action) => {state.value += action.payload},
    decrement: (state, action) => {state.value -= action.payload}
  }
});

// export actions
export const counterActions = counterSlice.actions;

// export reducer
export default counterSlice.reducer;