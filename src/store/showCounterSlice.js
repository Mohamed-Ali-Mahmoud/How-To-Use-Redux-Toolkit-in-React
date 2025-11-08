import { createSlice } from "@reduxjs/toolkit";

// 01 create Initial State
const initState = {showCounter: false}

// 02 create The Slice
const showCounterSlice = createSlice({
    name: 'showCounterSlice',
    initialState: initState,
    reducers : {
        // actions
        toggleCounter :(state, action) => {state.showCounter = !state.showCounter}
    }
})

// export actions
export const showCounterActions = showCounterSlice.actions;

// export reducer
export default showCounterSlice.reducer;

