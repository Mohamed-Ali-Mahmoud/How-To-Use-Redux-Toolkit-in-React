import "./styles.css";
import store from "./store/index";
import { Provider } from "react-redux";
import Counter from "./components/Counter";

export default function App() {
  return (
    <div className="App">
      {/* Provider Make Subscribe to the store */}
      <Provider store={store}>
        <Counter />
      </Provider>
    </div>
  );
}
