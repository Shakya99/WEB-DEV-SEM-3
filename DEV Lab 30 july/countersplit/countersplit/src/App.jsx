import { useState } from "react";

const Display = ({ count }) => {
  return <h2>Count: {count}</h2>;
};

const Controls = ({ count, setCount }) => {
  return (
    <>
      <button onClick={() => setCount(count - 1)} disabled={count === 0}>
        Decrease
      </button>

      <button onClick={() => setCount(count + 1)} disabled={count === 10}>
        Increase
      </button>
    </>
  );
};

const App = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Display count={count} />
      <Controls count={count} setCount={setCount} />
    </div>
  );
};

export default App;