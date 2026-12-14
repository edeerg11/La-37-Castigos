import { useEffect, useState } from "react";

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
    const [value, setValue] = useState<T>(() => read(key, initialValue));

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue] as const;
}