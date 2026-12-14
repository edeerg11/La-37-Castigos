import { Wheel } from "./Wheel";

export type BetType = "number" | "color" | "parity" | "dozen";

export type Bet = {
    id: string;
    type: BetType;
    value: number | string;
    amount: number;
};

export const PAYOUTS: Record<BetType, number> = {
    number: 35,
    color: 1,
    parity: 1,
    dozen: 2,
};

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
    }

    return won;

    
}

export function payoutFor(bet: Bet, result: number): number {
    let payout: number = 0;

    if (isWinner(bet, result)) {
        payout = bet.amount + bet.amount * PAYOUTS[bet.type];
    }

    return payout;
}

export function totalPayout(bets: Bet[], result: number): number {
    let total: number = 0;

    for (const bet of bets) {
        total += payoutFor(bet, result);
    }

    return total;
}