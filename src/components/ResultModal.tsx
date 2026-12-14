// Pop-up al acabar la tirada: ganas, pierdes o recuperas (Se cierra solo a los 5 segundos)
import { useEffect } from "react";
import { Wheel, type Color } from "../models/Wheel";

export type Outcome = {
    number: number;
    net: number;
};

type ResultModalProps = {
    outcome: Outcome;
    onClose: () => void;
};

const wheel = new Wheel();
const AUTO_CLOSE_MS = 5000;

const BG: Record<Color, string> = {
    green: "#0a7a3b",
    red: "#c0392b",
    black: "#111111",
};

function ResultModal({ outcome, onClose }: ResultModalProps) {
     // Efecto: programa el cierre automatico y lo cancela si el pop-up desaparece antes
    useEffect(() => {
        const timer = setTimeout(onClose, AUTO_CLOSE_MS);

        return () => clearTimeout(timer);
    }, [outcome, onClose]);
    // Segun la ganancia neta se elige el tipo, el titulo y la cantidad
    let kind = "even";
    let title = "Recuperas lo apostado";
    let amount = "0";

    if (outcome.net > 0) {
        kind = "win";
        title = "¡Has ganado!";
        amount = `+${outcome.net}`;
    } else if (outcome.net < 0) {
        kind = "lose";
        title = "Has perdido";
        amount = `${outcome.net}`;
    }

    const color = wheel.colorOf(outcome.number);
    // Clic en el fondo cierra, stopPropagation evita que cierre al pulsar dentro de la ventana
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className={`modal modal-${kind}`} onClick={(e) => e.stopPropagation()}>
                <span className="modal-label">Ha salido el</span>
                <span className="modal-ball" style={{ background: BG[color] }}>
                    {outcome.number}
                </span>
                <h2 className="modal-title">{title}</h2>
                <span className="modal-amount">{amount}</span>
                <button onClick={onClose}>Continuar</button>
            </div>
        </div>
    );
}

export default ResultModal;