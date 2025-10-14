import { React, useState, useEffect, useCallback } from "react";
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
    const action = { type: "increment", payload: 1 };
    // dispatch action function will send the action to the reducer
    dispatch(action);
  };

  const decrement = () => {
    const action = { type: "decrement", payload: 1 };
    // dispatch action function will send the action to the reducer
    dispatch(action);
  };

  /*
    ==for optimization==
    instead of using multiple action, one for increase and one for decrease 
    we will handle it in one action using parameter.
  */

  // when page is mount (renderd) set the counter to 10
  // and run it once only
  useEffect(() => {
    actionOperation("increment", 10);
  }, [actionOperation]);

  const showCounterHandler = () => {
    const action = { type: "showCounter" };
    // dispatch action function will send the action to the reducer
    dispatch(action);
  };
  // show and hide state
  const [showAndHide, setShowAndHide] = useState(false);

  return (
    <section className="h-lvh flex justify-center items-center flex-col space-y-5">
      {/* If showCounterState is true show the counter else hide it */}
      {showCounterState && (
        <>
          <main>
            <h1>Counter : {state}</h1>
          </main>

          <div className="space-x-2">
            <button
              className="bg-blue-700 text-white p-2 rounded-lg  hover:bg-blue-500 duration-200 ease-in "
              onClick={() => actionOperation("increment", 1)}
            >
              Increment
            </button>
            <button
              className="bg-purple-700 p-2 rounded-lg text-white hover:bg-purple-500 duration-200 ease-in"
              onClick={() => actionOperation("decrement", 1)}
            >
              Decrement
            </button>
          </div>
        </>
      )}

      <button
        className="bg-teal-700 p-2 rounded-lg text-white hover:bg-teal-500 duration-200 ease-in"
        onClick={() => {
          showCounterHandler();
          setShowAndHide(!showAndHide);
        }}
      >
        {showAndHide ? "Hide" : "Show"}
      </button>
    </section>
  );
};

export default Counter;
