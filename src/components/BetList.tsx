// Lista de apuestas de la ronda con boton para quitar cada una.
import type { Bet } from "../models/Bet";

type BetListProps = {
    bets: Bet[];
    onRemove: (id: string) => void;
    disabled: boolean;
};

function describe(bet: Bet): string {
    let label = "";
    // Switch para saber que mostrar en los mensajes cuando se escoge una apuesta
    switch (bet.type) {
        case "number":
            label = `Pleno al ${bet.value}`;
            break;
        case "color":
            label = bet.value === "red" ? "Rojo" : "Negro";
            break;
        case "parity":
            label = bet.value === "even" ? "Par" : "Impar";
            break;
        case "dozen":
            label = `${bet.value}ª docena`;
            break;
        case "column":
            label = `Columna ${bet.value} (2 a 1)`;
            break;
        case "half":
            label = bet.value === "low" ? "1-18" : "19-36";
            break;
    }

    return label;
}

function BetList({ bets, onRemove, disabled }: BetListProps) {
    return (
        <div className="bet-list">
            <h2>Tus apuestas</h2>
            {bets.length === 0 ? (
                <p>Aun no has apostado</p>
            ) : (
                <ul>
                    {bets.map((bet) => (
                        <li key={bet.id}>
                            <span>
                                {describe(bet)}: {bet.amount}
                            </span>
                            <button disabled={disabled} onClick={() => onRemove(bet.id)}>
                                Quitar
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default BetList;