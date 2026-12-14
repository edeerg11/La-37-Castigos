//funciona como useState pero el valor se guarda en localStorage
// y no muere al recargar la pagina
import { useEffect, useState } from "react";
// Lee el valor guardado (si no hay nada o esta corrupto usa el inicial)
function read<T>(key: string, initialValue: T): T {
    let result = initialValue;
    const saved = localStorage.getItem(key);

    if (saved !== null) {
        try {
            result = JSON.parse(saved) as T;
        } catch {
            result = initialValue;
        }
    }

    return result;
}

export function useLocalStorage<T>(key: string, initialValue: T) {
    // Se pasa una funcion para leer localStorage solo la primera vez
    const [value, setValue] = useState<T>(() => read(key, initialValue));
    // Cada vez que cambia el valor se guarda
    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue] as const;
}