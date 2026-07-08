import { useState } from "react";
import "./Counter.css";

function Counter() {
  const [count, setCount] = useState(0);
let message = "";
let showCard = false;

if (count === 0) {
  message = "0 is a multiple of both 3 and 5";
  showCard = true;
}
else if (count % 3 === 0 && count % 5 === 0) {
  message = `${count} is a multiple of both 3 and 5`;
  showCard = true;
}
else if (count % 3 === 0) {
  message = `${count} is a multiple of 3`;
  showCard = true;
}
else if (count % 5 === 0) {
  message = `${count} is a multiple of 5`;
  showCard = true;
}

  return (
    <div className="container">
      <div className="card">
        <h1>Counter App</h1>

        <div className="number">{count}</div>

    {
  showCard && (
    <div className="result-card">
      <p>{message}</p>
    </div>
  )
}
<div className="buttons">
  <button
    className="decrement-btn"
    onClick={() => setCount(count - 1)}
  >
    Decrement
  </button>

  <button
    className="increment-btn"
    onClick={() => setCount(count + 1)}
  >
    Increment
  </button>

  <button
    className="reset-btn"
    onClick={() => setCount(0)}
  >
    Reset
  </button>
</div>
      </div>
    </div>
  );
}

export default Counter;