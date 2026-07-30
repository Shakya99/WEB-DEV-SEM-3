import { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [count, setCount] = useState(0);
  const [city, setCity] = useState("Delhi");
  const [data, setData] = useState([]);
  let [apiData, setApiData] = useState([]);
  console.log(apiData,"Api Datattatataat")
  
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((data) => setApiData(data));
  }, []);
  useEffect(() => {
    console.log(apiData);
  }, [apiData]);

  return (
    <div>
      <h1>Counter: {count}</h1>
      <h2>City: {city}</h2>

      <button onClick={() => setCount(count + 1)}>ADD</button>

      <button onClick={() => setCity("Mumbai")}>
        Change City
      </button>
    </div>
  );
};

export default App;