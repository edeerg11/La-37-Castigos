import { Wheel, type Color } from "../models/Wheel";

type RouletteWheelProps = {
    rotation: number;
    lastResult: number | null;
    spinMs: number;
};

const COLORS: Record<Color, string> = {
    green: "#0a7a3b",
    red: "#c0392b",
    black: "#111111",
};

const STEP = 360 / Wheel.ORDER.length;

function buildGradient(): string {
    const wheel = new Wheel();
    const parts = Wheel.ORDER.map(
        (n, i) => `${COLORS[wheel.colorOf(n)]} ${i * STEP}deg ${(i + 1) * STEP}deg`
    );
    const gradient = `conic-gradient(${parts.join(", ")})`;

    return gradient;
}

const GRADIENT = buildGradient();

function RouletteWheel({ rotation, lastResult, spinMs }: RouletteWheelProps) {
    return (
        <div className="wheel-wrapper">
            <div className="wheel-pointer" />
            <div
                className="wheel"
                style={{
                    background: GRADIENT,
                    transform: `rotate(${rotation}deg)`,
                    transition: `transform ${spinMs}ms cubic-bezier(0.17, 0.67, 0.12, 0.99)`,
                }}
            >
                {Wheel.ORDER.map((n, i) => (
                    <span
                        key={n}
                        className="wheel-number"
                        style={{ transform: `rotate(${i * STEP + STEP / 2}deg)` }}
                    >
                        {n}
                    </span>
                ))}
            </div>
            <div className="wheel-center">{lastResult ?? "–"}</div>
        </div>
    );
}

export default RouletteWheel;