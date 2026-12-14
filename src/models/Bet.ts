import { Wheel } from "./Wheel";
// Al apostar el saldo baja al instante, al salir el numero se devuelve lo apostado + premio.
export type BetType = "number" | "color" | "parity" | "dozen" | "column" | "half";

export type Bet = {
    id: string;
    type: BetType;
    value: number | string;
    amount: number;
};
// Sistema de pago por tipo
export const PAYOUTS: Record<BetType, number> = {
    number: 35,
    color: 1,
    parity: 1,
    dozen: 2,
    column: 2,
    half: 1,
};
// Switch para manejar cuando se gana la apuesta, si es 0 se pierde en todas excepto si es pleno al 0
export function isWinner(bet: Bet, result: number): boolean {
    const wheel = new Wheel();
    let won: boolean = false;

    switch (bet.type) {
        case "number":
            won = bet.value === result;
            break;

        case "color":
            won = wheel.colorOf(result) === bet.value;
            break;

        case "parity":
            if (result !== 0) {
                const parity = result % 2 === 0 ? "even" : "odd";
                won = parity === bet.value;
            }
            break;

        case "dozen":
            if (result !== 0) {
                const dozen = Math.ceil(result / 12);
                won = dozen === bet.value;
            }
            break;

        case "column":
            if (result !== 0) {
                const column = result % 3 === 0 ? 3 : result % 3;
                won = column === bet.value;
            }
            break;

        case "half":
            if (result !== 0) {
                const half = result <= 18 ? "low" : "high";
                won = half === bet.value;
            }
            break;
    }

    return won;
}

// Dinero a devolver por una apuesta: 0 si pierde, apuesta + premio si gana
export function payoutFor(bet: Bet, result: number): number {
    let payout: number = 0;

    if (isWinner(bet, result)) {
        payout = bet.amount + bet.amount * PAYOUTS[bet.type];
    }

    return payout;
}

// Dinero a devolver por TODAS las apuestas
export function totalPayout(bets: Bet[], result: number): number {
    let total: number = 0;

    for (const bet of bets) {
        total += payoutFor(bet, result);
    }

    return total;
}

// Dinero apostado ahora mismo
export function totalBet(bets: Bet[]): number {
    let total: number = 0;

    for (const bet of bets) {
        total += bet.amount;
    }

    return total;
}