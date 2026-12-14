// El tablero: casillas de numeros y apuestas externas, colocadas en una cuadrícula CSS
// Cada casilla muestra una ficha con lo apostado en ella.
import { Fragment, type ReactNode } from "react";
import { Wheel } from "../models/Wheel";
import type { Bet, BetType } from "../models/Bet";

type BettingBoardProps = {
    bets: Bet[];                                              // apuestas actuales para pintar las fichas
    onBet: (type: BetType, value: number | string) => void;  // avisa a App de que casilla se ha pulsado
    disabled: boolean;                                        // true mientras gira la rueda
};

// Casilla de la fila de abajo (1-18, par, rombos, impar, 19-36)
type OutsideCell = {
    key: string;
    type: BetType;
    value: number | string;
    content: ReactNode; // texto o elemento que se muestra dentro
};

const wheel = new Wheel();

const ROWS = [3, 2, 1];
const COLS = Array.from({ length: 12 }, (_, i) => i);

const OUTSIDE: OutsideCell[] = [
    { key: "low", type: "half", value: "low", content: "1-18" },
    { key: "even", type: "parity", value: "even", content: "Par" },
    { key: "black", type: "color", value: "black", content: <span className="diamond black" /> },
    { key: "red", type: "color", value: "red", content: <span className="diamond red" /> },
    { key: "odd", type: "parity", value: "odd", content: "Impar" },
    { key: "high", type: "half", value: "high", content: "19-36" },
];
// Color de la ficha segun el importe (de mayor a menor)
const CHIP_COLORS = [
    { min: 200, color: "#6a2c91" },
    { min: 100, color: "#222222" },
    { min: 50, color: "#b3261e" },
    { min: 20, color: "#1c8a45" },
    { min: 0, color: "#1d3fa8" },
];
// Devuelve el color de la primera franja que cabe en el importe
function chipColor(amount: number): string {
    const found = CHIP_COLORS.find((c) => amount >= c.min);
    const color = found ? found.color : "#1d3fa8";

    return color;
}

function BettingBoard({ bets, onBet, disabled }: BettingBoardProps) {
    // Ficha de una casilla, busca si hay apuesta ahi y si la hay la dibuja
    function renderChip(type: BetType, value: number | string) {
        const bet = bets.find((b) => b.type === type && b.value === value);
        let chip = null;

        if (bet) {
            const color = chipColor(bet.amount);
            const background = `radial-gradient(circle, ${color} 0 62%, transparent 63%), repeating-conic-gradient(#fff 0 12deg, ${color} 12deg 30deg)`;

            chip = (
                <span className="chip-badge" style={{ background }}>
                    {bet.amount}
                </span>
            );
        }

        return chip;
    }

    return (
        <div className="board">
            <div className="table">
                <button
                    className="cell zero"
                    style={{ gridRow: "1 / span 3", gridColumn: 1 }}
                    disabled={disabled}
                    onClick={() => onBet("number", 0)}
                >
                    <span className="oval green">0</span>
                    {renderChip("number", 0)}
                </button>

                {ROWS.map((row, r) => (
                    <Fragment key={row}>
                        {COLS.map((c) => {
                            const n = c * 3 + row;

                            return (
                                <button
                                    key={n}
                                    className="cell"
                                    style={{ gridRow: r + 1, gridColumn: c + 2 }}
                                    disabled={disabled}
                                    onClick={() => onBet("number", n)}
                                >
                                    <span className={`oval ${wheel.colorOf(n)}`}>{n}</span>
                                    {renderChip("number", n)}
                                </button>
                            );
                        })}

                        <button
                            className="cell outside-cell"
                            style={{ gridRow: r + 1, gridColumn: 14 }}
                            disabled={disabled}
                            onClick={() => onBet("column", row)}
                        >
                            2 a 1
                            {renderChip("column", row)}
                        </button>
                    </Fragment>
                ))}

                {[1, 2, 3].map((d) => (
                    <button
                        key={d}
                        className="cell outside-cell"
                        style={{ gridRow: 4, gridColumn: `${2 + (d - 1) * 4} / span 4` }}
                        disabled={disabled}
                        onClick={() => onBet("dozen", d)}
                    >
                        {d}ª docena
                        {renderChip("dozen", d)}
                    </button>
                ))}

                {OUTSIDE.map((o, k) => (
                    <button
                        key={o.key}
                        className="cell outside-cell"
                        style={{ gridRow: 5, gridColumn: `${2 + k * 2} / span 2` }}
                        disabled={disabled}
                        onClick={() => onBet(o.type, o.value)}
                    >
                        {o.content}
                        {renderChip(o.type, o.value)}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default BettingBoard;