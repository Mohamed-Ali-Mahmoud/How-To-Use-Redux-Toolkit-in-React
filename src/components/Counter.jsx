import { React } from "react";
import { Button, Box } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
const Counter = () => {
  // dispatch is used to send an action to the reducer
  const dispatch = useDispatch();

  // useSelector is used to get the state from the store
  const state = useSelector((state) => {
    // if state less than 1 return "No Numbers"
    if (state.counter < 1) {
      return "No Numbers";
    }
    return state.counter;
  });

  const showCounterState = useSelector((state) => state.showCounter);

  const increment = () => {
    const action = { type: "increment" };
    // dispatch will send the action to the reducer
    dispatch(action);
  };

  const decrement = () => {
    const action = { type: "decrement" };
    // dispatch will send the action to the reducer
    dispatch(action);
  };

  const showCounterHandler = () => {
    const action = { type: "showCounter" };
    // dispatch will send the action to the reducer
    dispatch(action);
  };

  return (
    <section className="h-lvh p-5">
      {/* If showCounterState is true show the counter else hide it */}
      {showCounterState && (
        <>
          <Box>
            <h1>Counter : {state}</h1>
          </Box>

          <div className="flex justifiy-center items-center">
            <button className="bg-blue-500 p-5">Increment</button>
            <Button variant="outlined" onClick={decrement}>
              Decrement
            </Button>
          </div>
        </>
      )}

      <Button
        variant="contained"
        color="secondary"
        onClick={showCounterHandler}
      >
        Show / Hide Counter
      </Button>
    </section>
  );
};

export default Counter;
