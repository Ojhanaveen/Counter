import { useState } from "react";

function App() {
  // state for count, starts at 0
  const [count, setCount] = useState(0);

  // increment function
  const handleIncrement = () => {
    setCount(count + 1);
  };

  // decrement function
  const handleDecrement = () => {
    setCount(count - 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {/* count must be displayed in format "Count: value" */}
      <h1>Count: {count}</h1>

      {/* buttons must be named exactly "Increment" and "Decrement" */}
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement} style={{ marginLeft: "10px" }}>
        Decrement
      </button>
    </div>
  );
}

export default App;
