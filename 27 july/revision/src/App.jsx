
import { useState } from "react";
import "./App.css";

const App = () => {
  const [count, setCount] = useState(0);
  const [bgColor, setBgColor] = useState("black");

  return (
    <div style={{ backgroundColor: bgColor, minHeight: "100vh" }}>
      <h1>Counter: {count}</h1>

      <button onClick={() => setCount(count + 1)}>ADD</button>

      <Home setBgColor={setBgColor} />
    </div>
  );
};

export default App;

const Home = ({ setBgColor }) => {
  console.log("hehhhee");

  return (
    <div>
      <h2>Home</h2>

      <button onClick={() => setBgColor("yellow")}>yellow</button>

      <button onClick={() => setBgColor("skyblue")}>skyblue</button>
    </div>
  );
};