// Ultimos numeros y estadisticas, calientes y frios
import { Wheel, type Color } from "../models/Wheel";

type HistoryProps = {
    history: number[]; // el mas reciente primero
};

type Stat = {
    number: number;
    count: number; // veces que ha salido
    since: number; // tiradas desde la ultima vez que salio
};

type BallProps = {
    n: number;
    count?: number;     // opcional (solo en calientes y frios)
    latest?: boolean;   // true (la ultima tirada)
};

const wheel = new Wheel();
const BG: Record<Color, string> = {
    green: "#0a7a3b",
    red: "#c0392b",
    black: "#111111",
};
const RECENT = 10;         // bolas en ultimos numeros
const HOT_COLD_SIZE = 5;   // calientes y frios que se muestran
const MIN_SPINS = 5;       // tiradas minimas para mostrar estadisticas

// Estadistica de los 37 numeros a partir del historial
function buildStats(history: number[]): Stat[] {
    const stats = Wheel.ORDER.map((n) => {
        const count = history.filter((h) => h === n).length;
        const index = history.indexOf(n);
        const since = index === -1 ? history.length : index;

        return { number: n, count, since };
    });

    return stats;
}
// Bola de color con su numero para mostrar
function Ball({ n, count, latest }: BallProps) {
    const color = wheel.colorOf(n);

    return (
        <span className="ball-wrap">
            <span className={latest ? "ball latest" : "ball"} style={{ background: BG[color] }}>
                {n}
            </span>
            {count !== undefined && <span className="ball-count">×{count}</span>}
        </span>
    );
}
function History({ history }: HistoryProps) {
    const recent = history.slice(0, RECENT);
    const stats = buildStats(history);

    // Calientes: mas veces primero, si son iguales, el que salio antes
    const hot = stats
        .filter((s) => s.count > 0)
        .sort((a, b) => b.count - a.count || a.since - b.since)
        .slice(0, HOT_COLD_SIZE);

    // Fríos: menos veces primero, si son iguales, el que lleva mas sin salir
    const cold = [...stats]
        .sort((a, b) => a.count - b.count || b.since - a.since || a.number - b.number)
        .slice(0, HOT_COLD_SIZE);

    const enough = history.length >= MIN_SPINS;

    return (
        <div className="history">
            <h2>Últimos números</h2>
            {recent.length === 0 ? (
                <p>Aun no hay tiradas</p>
            ) : (
                <div className="history-list">
                    {recent.map((n, i) => (
                        <Ball key={i} n={n} latest={i === 0} />
                    ))}
                </div>
            )}

            <h2 className="history-subtitle">Calientes y fríos</h2>
            {!enough ? (
                <p>Haz al menos {MIN_SPINS} tiradas para ver las estadisticas</p>
            ) : (
                <>
                    <div className="hot-cold">
                        <div>
                            <h3>🔥 Calientes</h3>
                            <div className="history-list">
                                {hot.map((s) => (
                                    <Ball key={s.number} n={s.number} count={s.count} />
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3>❄️ Frios</h3>
                            <div className="history-list">
                                {cold.map((s) => (
                                    <Ball key={s.number} n={s.number} count={s.count} />
                                ))}
                            </div>
                        </div>
                    </div>
                    <p className="history-note">Calculado con las ultimas {history.length} tiradas</p>
                </>
            )}
        </div>
    );
}

export default History;