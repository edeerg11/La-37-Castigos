import { useCallback, useEffect, useState } from "react";
import Balance from "./components/Balance";
import ChipSelector from "./components/ChipSelector";
import BettingBoard from "./components/BettingBoard";
import BetList from "./components/BetList";
import History from "./components/History";
import RouletteWheel from "./components/RouletteWheel";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { Wheel } from "./models/Wheel";
import { totalBet, totalPayout, type Bet, type BetType } from "./models/Bet";
import ResultModal, { type Outcome } from "./components/ResultModal";
import "./App.css";

const CHIPS = [10, 20, 50, 100, 200];
const START_BALANCE = 10000;
const SPIN_MS = 4000;
const HISTORY_MAX = 100;

function App() {
  const [balance, setBalance] = useLocalStorage<number>("roulette:balance", START_BALANCE);
  const [history, setHistory] = useLocalStorage<number[]>("roulette:history", []);
  const [bets, setBets] = useState<Bet[]>([]);
  const [chip, setChip] = useState<number>(10);
  const [spinning, setSpinning] = useState<boolean>(false);
  const [pendingResult, setPendingResult] = useState<number | null>(null);
  const [lastResult, setLastResult] = useState<number | null>(null);
  const [rotation, setRotation] = useState<number>(0);
  const [message, setMessage] = useState<string>("Elige una ficha y apuesta");
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const closeOutcome = useCallback(() => setOutcome(null), []);

  const betAmount = totalBet(bets);

  useEffect(() => {
    if (!spinning || pendingResult === null) {
      return;
    }

    const timer = setTimeout(() => {
      const won = totalPayout(bets, pendingResult);
      const net = won - totalBet(bets);

      setBalance((prev) => prev + won);
      setHistory((prev) => [pendingResult, ...prev].slice(0, HISTORY_MAX));
      setLastResult(pendingResult);
      setOutcome({ number: pendingResult, net });
      setBets([]);
      setSpinning(false);
    }, SPIN_MS);

    return () => clearTimeout(timer);
  }, [spinning, pendingResult, bets, setBalance, setHistory]);

  function handleAddBet(type: BetType, value: number | string) {
    if (spinning || balance < chip) {
      return;
    }

    const existing = bets.find((b) => b.type === type && b.value === value);

    setBalance(balance - chip);

    if (existing) {
      setBets(bets.map((b) => (b.id === existing.id ? { ...b, amount: b.amount + chip } : b)));
    } else {
      setBets([...bets, { id: crypto.randomUUID(), type, value, amount: chip }]);
    }
  }

  function handleRemoveBet(id: string) {
    const bet = bets.find((b) => b.id === id);

    if (spinning || !bet) {
      return;
    }

    setBalance(balance + bet.amount);
    setBets(bets.filter((b) => b.id !== id));
  }

  function handleSpin() {
    if (spinning || bets.length === 0) {
      return;
    }

    const number = new Wheel().spin();
    const step = 360 / Wheel.ORDER.length;
    const center = Wheel.ORDER.indexOf(number) * step + step / 2;
    const target = (360 - center + 360) % 360;
    const current = rotation % 360;
    const delta = (target - current + 360) % 360;

    setRotation(rotation + 360 * 5 + delta);
    setPendingResult(number);
    setSpinning(true);
  }

  function handleReset() {
    setBalance(START_BALANCE);
    setHistory([]);
    setBets([]);
    setLastResult(null);
    setOutcome(null);
  }

  return (
    <div className="app">
      <header className="top">
        <h1>La 37 Castigos</h1>
        <Balance balance={balance} totalBet={betAmount} />
      </header>

      <div className="stage">
        <div className="stage-left">
          <RouletteWheel rotation={rotation} lastResult={lastResult} spinMs={SPIN_MS} />
        </div>

        <div className="stage-right">
          <BettingBoard bets={bets} onBet={handleAddBet} disabled={spinning} />
          <div className="controls">
            <ChipSelector chips={CHIPS} selected={chip} onSelect={setChip} disabled={spinning} />
            <div className="actions">
              <button onClick={handleSpin} disabled={spinning || bets.length === 0}>
                Girar
              </button>
              <button onClick={handleReset} disabled={spinning}>
                Visita al ATM
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="extras">
        <BetList bets={bets} onRemove={handleRemoveBet} disabled={spinning} />
        <History history={history} />
      </div>
      {outcome && <ResultModal outcome={outcome} onClose={closeOutcome} />}
    </div>
  );
}

export default App;