import { React, useState } from "react";
import { useSelector, useDispatch } from "react-redux";

/* Redux Toolkit*/
import { counterActions } from "../store/counterSlice";
import { showCounterActions }  from "../store/showCounterSlice";

const Counter = () => {
  //  get the state from counterSlice
  const CounterState = useSelector((state) => state.counter.value);

  // send and action to reducer
  const dispatch = useDispatch();
   
    // counter actions
    const { increment, decrement} = counterActions;

   // show and hide state
    const [showAndHide, setShowAndHide] = useState(false);

    // showCounter actions
    const { toggleCounter } = showCounterActions;

    // get the state from showCounterSlice to make it show and hide
    // by default is false that meaning it hide 
    const showCounterState = useSelector((state) => state.showAndHideCounter.showCounter);



    return (
    <section className="h-lvh flex justify-center items-center flex-col space-y-5">
      {/* If showCounterState is true show the counter else hide it */}
      {showCounterState && (
        <>
          <main>
            <h1>Counter : {CounterState}</h1>
          </main>

          <div className="space-x-2">
            <button
              className="bg-blue-700 text-white p-2 rounded-lg  hover:bg-blue-500 duration-200 ease-in "
              onClick={() => dispatch(increment(5))}
            >
              Increment
            </button>
            <button
              className="bg-purple-700 p-2 rounded-lg text-white hover:bg-purple-500 duration-200 ease-in"
              onClick={() => dispatch(decrement(2))}
            >
              Decrement
            </button>
          </div>
        </>
      )}

      <button
        className="bg-teal-700 p-2 rounded-lg text-white hover:bg-teal-500 duration-200 ease-in"
        onClick={() => {
          dispatch(toggleCounter());
          setShowAndHide(!showAndHide);
        }}
      >
        {showAndHide ? "Hide" : "Show"}
      </button>
    </section>
  );
};

export default Counter;
