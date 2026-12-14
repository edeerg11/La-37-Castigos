// Componente raiz: guarda todo el estado del juego y reparte los datos a los hijos por props.
// Aqui vive la logica de apostar, girar y pagar.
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

const CHIPS = [10, 20, 50, 100, 200];// Tipos de fichas disponibles
const START_BALANCE = 10000;
const SPIN_MS = 4000;// Duracion del giro
const HISTORY_MAX = 100;

function App() {
  // Saldo e historial usan el hook propio y se guardan en localStorage
  const [balance, setBalance] = useLocalStorage<number>("roulette:balance", START_BALANCE);
  const [history, setHistory] = useLocalStorage<number[]>("roulette:history", []);
  const [bets, setBets] = useState<Bet[]>([]);                              // apuestas de la ronda
  const [chip, setChip] = useState<number>(10);                             // ficha elegida
  const [spinning, setSpinning] = useState<boolean>(false);                 // ¿está girando?
  const [pendingResult, setPendingResult] = useState<number | null>(null);  // número ya decidido, pendiente de mostrar
  const [lastResult, setLastResult] = useState<number | null>(null);        // número del centro de la rueda
  const [rotation, setRotation] = useState<number>(0);                      // grados acumulados de la rueda
  const [outcome, setOutcome] = useState<Outcome | null>(null);             // resultado del pop-up (null = cerrado)
  const closeOutcome = useCallback(() => setOutcome(null), []);             // useCallback mantiene la misma función entre repintados


  // Valor derivado: no va en el estado, se recalcula solo en cada repintado
  const betAmount = totalBet(bets);

  // Al empezar el giro, espera SPIN_MS y entonces paga y muestra el resultado
  useEffect(() => {
    if (!spinning || pendingResult === null) {
      return;
    }
    // Logica de la ganancia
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
    // Cancela el temporizador si el effect se vuelve a ejecutar
    return () => clearTimeout(timer);
  }, [spinning, pendingResult, bets, setBalance, setHistory]);

    // Apuesta: resta la ficha del saldo y la suma a la apuesta de esa casilla (o crea una nueva)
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

  // Devuelve su dinero al saldo
  function handleRemoveBet(id: string) {
    const bet = bets.find((b) => b.id === id);

    if (spinning || !bet) {
      return;
    }

    setBalance(balance + bet.amount);
    setBets(bets.filter((b) => b.id !== id));
  }

  // Decide el numero y calcula cuantos grados girar para que pare en el
  function handleSpin() {
    if (spinning || bets.length === 0) {
      return;
    }

    const number = new Wheel().spin();
    const step = 360 / Wheel.ORDER.length;                       // grados por sector
    const center = Wheel.ORDER.indexOf(number) * step + step / 2; // angulo del centro de su sector
    const target = (360 - center + 360) % 360;                   // posicion final para quedar bajo la flecha
    const current = rotation % 360;                              // posicion actual
    const delta = (target - current + 360) % 360;                // lo que falta para llegar

    setRotation(rotation + 360 * 5 + delta);                     // 5 vueltas completas + lo que falta
    setPendingResult(number);
    setSpinning(true);                                           // esto dispara el useEffect de arriba
  }

  function handleReset() {
    setBalance(START_BALANCE);
    setHistory([]);
    setBets([]);
    setLastResult(null);
    setOutcome(null);
  }

  return (
    // La plantilla. App no pinta detalles, solo coloca los componentes y les pasa datos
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