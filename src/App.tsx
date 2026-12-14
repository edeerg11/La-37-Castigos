import { useEffect } from "react";
import { payoutFor, totalPayout, type Bet } from "./models/Bet";
import "./App.css";

function App() {
  useEffect(() => {
    const bets: Bet[] = [
      { id: "a", type: "number", value: 7, amount: 10 },
      { id: "b", type: "color", value: "red", amount: 10 },
      { id: "c", type: "parity", value: "even", amount: 10 },
      { id: "d", type: "dozen", value: 1, amount: 10 },
    ];

    for (const bet of bets) {
      console.log(bet.type, bet.value, payoutFor(bet, 7));
    }
    console.log("Total con el 7:", totalPayout(bets, 7));
    console.log("Total con el 0:", totalPayout(bets, 0));
  }, []);

  return <h1>Ruleta</h1>;
}

export default App;