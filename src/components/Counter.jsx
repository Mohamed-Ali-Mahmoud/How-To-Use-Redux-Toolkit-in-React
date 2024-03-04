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
    <Box style={{ height: "100vh", padding: "20px" }}>
      {/* If showCounterState is true show the counter else hide it */}
      {showCounterState && (
        <>
          <Box>
            <h1>Counter : {state}</h1>
          </Box>

          <Box
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "20vh",
            }}
          >
            <Button
              variant="contained"
              style={{ marginRight: "10px" }}
              onClick={increment}
            >
              Increment
            </Button>
            <Button variant="outlined" onClick={decrement}>
              Decrement
            </Button>
          </Box>
        </>
      )}

      <Button
        variant="contained"
        color="secondary"
        onClick={showCounterHandler}
      >
        Show / Hide Counter
      </Button>
    </Box>
  );
};

export default Counter;
