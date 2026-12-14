# La 37 Castigos

**La 37 Castigos** es una aplicación web que simula una ruleta de casino europea. Permite realizar apuestas con fichas virtuales, girar la ruleta y consultar los resultados y estadísticas de las partidas.

El proyecto está desarrollado con React y TypeScript, utilizando Vite como herramienta de desarrollo.

## Características

- **Ruleta interactiva:** ruleta europea con números del 0 al 36 y sus respectivos colores.
- **Sistema de apuestas:** permite apostar a números concretos, colores, par/impar, docenas, columnas y mitades.
- **Fichas virtuales:** diferentes valores de apuesta (10, 20, 50, 100 y 200).
- **Gestión del saldo:** saldo inicial de 10.000 unidades virtuales y actualización automática según los resultados.
- **Resultados:** muestra el número ganador y las ganancias o pérdidas de cada tirada.
- **Historial:** guarda los últimos 100 resultados de la ruleta.
- **Estadísticas:** muestra los números más frecuentes (calientes) y menos frecuentes (fríos).
- **Persistencia de datos:** guarda el saldo y el historial en el almacenamiento local del navegador.
- **Reinicio:** permite recuperar el saldo inicial y limpiar el historial.

## Tecnologías utilizadas

- **React 19:** desarrollo de la interfaz mediante componentes.
- **TypeScript:** tipado estático y organización del código.
- **Vite:** entorno de desarrollo y compilación.
- **CSS:** diseño y estilos de la aplicación.
- **LocalStorage:** almacenamiento de datos en el navegador.

## Estructura del proyecto

```text
La 37 Castigos/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── roulette_icon.png
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Balance.tsx
│   │   ├── BetList.tsx
│   │   ├── BettingBoard.tsx
│   │   ├── ChipSelector.tsx
│   │   ├── History.tsx
│   │   ├── ResultModal.tsx
│   │   └── RouletteWheel.tsx
│   ├── hooks/
│   │   └── useLocalStorage.ts
│   ├── models/
│   │   ├── Bet.ts
│   │   └── Wheel.ts
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Instalación y ejecución

Es necesario tener instalado **Node.js** y npm.

1. Clonar el repositorio:

```bash
git clone https://github.com/edeerg11/La-37-Castigos.git
```

2. Entrar en la carpeta del proyecto:

```bash
cd La-37-Castigos
```

3. Instalar las dependencias:

```bash
npm install
```

4. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en la dirección local que indique Vite, normalmente `http://localhost:5173`.

## Otros comandos

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Compila el proyecto para producción. |
| `npm run preview` | Previsualiza la versión compilada. |
| `npm run lint` | Comprueba el código con ESLint. |

## Funcionamiento

1. Seleccionar el valor de la ficha con la que se quiere apostar.
2. Elegir una o varias apuestas en el tablero.
3. Pulsar el botón **Girar** para iniciar la ruleta.
4. Esperar al resultado y consultar las ganancias o pérdidas.
5. Revisar el historial y las estadísticas de las tiradas.

El saldo y el historial se conservan al cerrar y volver a abrir la aplicación gracias a LocalStorage.

---

*Proyecto desarrollado con fines educativos.*
