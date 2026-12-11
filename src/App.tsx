import { useEffect } from "react";
import { Wheel } from "./models/Wheel";
import "./App.css";

function App() {
  useEffect(() => {
    console.log(Wheel.ORDER.length, Wheel.RED.length);
    console.log(new Set(Wheel.ORDER).size);
  }, []);

  return <h1>Ruleta</h1>;
}

export default App;