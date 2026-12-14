export type Color = "green" | "red" | "black";

export class Wheel {
    static readonly ORDER: readonly number[] = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6,
        27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
     // Los numeros rojos (Lo que no es 0 ni rojo es negro)
    static readonly RED: readonly number[] = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
    // Numero al azar
    spin(): number {
        const number = Math.floor(Math.random() * Wheel.ORDER.length);

        return number;
    }
    // Asignacion del color del numero
    colorOf(number: number): Color {
        let color: Color;

        if (number === 0) {
            color = "green";
        } else if (Wheel.RED.includes(number)) {
            color = "red";
        } else {
            color = "black";
        }
        return color;
    }

}