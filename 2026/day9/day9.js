import {examples} from "./examples.js";
import {tiles} from "./tiles.js";

// Welche zwei Richtungen jedes Trace-Symbol verbindet. Grundlage für den Kandidaten-Filter.
const directions = {
    F: ["right", "down"],
    7: ["left", "down"],
    L: ["right", "up"],
    J: ["left", "up"],
    "-": ["left", "right"],
    "|": ["up", "down"],
};

//Leitet beschädigte Felder (.) ab, wo nur genau ein Symbol passt. Gibt das reparierte Gitter zurück. Nicht ableitbare Felder bleiben ein Punkt.
// Achtung: verändert das übergebene Gitter (Strings werden zu Arrays). Nicht zweimal mit demselben Board aufrufen.
function repairBoard(grid) {
    const rows = grid.length;
    const cols = grid[0].length;
    // Zeilen in Arrays umwandeln, weil Strings unveränderlich sind und sonst nichts gesetzt werden kann.
    for (let r = 0; r < rows; r++) {
        grid[r] = grid[r].split("");

    }

    let changed = true;

    // Mehrere Durchgänge nötig: Ein Feld wird oft erst bestimmbar, nachdem ein Nachbar gesetzt wurde. Aufhören, sobald ein Durchgang nichts mehr ändert.
    do {
        changed = false;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (grid[r]?.[c] === ".") {
                    // Pro Richtung: Muss das Feld dorthin verbinden (needed), darf es nicht (forbidden), oder ist es offen (unknown)? Die Liste enthält die Symbole, die in der Gegenrichtung zu mir zeigen.
                    const up = classifyNeighbor(grid[r - 1]?.[c], ["|", "F", "7"]);
                    const down = classifyNeighbor(grid[r + 1]?.[c], ["|", "L", "J"]);
                    const left = classifyNeighbor(grid[r]?.[c - 1], ["-", "F", "L"]);
                    const right = classifyNeighbor(grid[r]?.[c + 1], ["-", "J", "7"]);
                    const states = {
                        up,
                        down,
                        left,
                        right,
                    };
                    // Kandidat passt, wenn für jede Richtung gilt: hat er sie, darf sie nicht `forbidden` sein; hat er sie nicht, darf sie nicht `needed` sein.
                    const elements = Object.keys(directions).filter((key) => {
                        const hasUp = directions[key].includes("up");
                        let upOk =
                            (hasUp && states.up !== "forbidden") ||
                            (!hasUp && states.up !== "needed");
                        const hasDown = directions[key].includes("down");
                        let downOk =
                            (hasDown && states.down !== "forbidden") ||
                            (!hasDown && states.down !== "needed");
                        const hasLeft = directions[key].includes("left");
                        let leftOk =
                            (hasLeft && states.left !== "forbidden") ||
                            (!hasLeft && states.left !== "needed");
                        const hasRight = directions[key].includes("right");
                        let rightOk =
                            (hasRight && states.right !== "forbidden") ||
                            (!hasRight && states.right !== "needed");

                        return upOk && downOk && leftOk && rightOk;
                    });
                    // Nur setzen, wenn eindeutig. Bei mehreren Kandidaten bleibt das Feld offen und wird vielleicht in einem späteren Durchgang lösbar.
                    if (elements.length === 1) {
                        grid[r][c] = elements[0];
                        changed = true;

                    }
                    if (r === 0 && c === 0) {
                        //  console.log(states);
                        //  console.log(elements);
                    }
                }
            }
        }
    } while (changed);
    return grid;

    //console.log(grid);
// console.log("Obstructions (#): " + obstruction);
// console.log("Damaged (.): " + damaged);
// console.log("Vertical (|): " + vertical);
// console.log("Horizontal (-): " + horizontal);
// console.log("F_Traces (F): " + f_traces);
// console.log("7_Traces (7): " + seven_traces);
// console.log("J_Traces (J): " + j_traces);
// console.log("L_Traces (L): " + l_traces);
}

// Summe aus Basiszeit × Positionsfaktor für jedes Trace-Feld. Faktor: 1 + Zeile + 1000 × Spalte. Hindernisse und offene Felder zählen nicht.
function calculatePrintTime(grid) {
    let time = 0;
    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[r].length; c++) {
            if (grid[r][c] !== tiles.obstruction.symbol && grid[r][c] !== tiles.damaged.symbol) {
                const tile = Object.values(tiles).find((t) => {
                    return t.symbol == grid[r][c];
                });
                time += tile.basetime * ((1 + r) + (1000 * c));
            }
        }
    }
    return time;
}

// Bewertet einen Nachbarn aus Sicht des aktuellen Feldes. Rand und # → forbidden, . → unknown, zeigt zu mir → needed, jeder andere Trace → forbidden.
function classifyNeighbor(neighbor, pointsToMe) {
    if (neighbor === undefined || neighbor === "#") {
        return "forbidden";
    }
    if (neighbor === ".") {
        return "unknown";
    }
    if (pointsToMe.includes(neighbor)) {
        return "needed";
    } else {
        return "forbidden";
    }
}

const board = ["F-7", "|#|", "L-J"];
console.log(calculatePrintTime(repairBoard(examples.task.input)));


// Tests
//console.log(classifyNeighbor(undefined, ["|", "F", "7"]));
// console.log(classifyNeighbor(".", ["|", "F", "7"]));
// console.log(classifyNeighbor("F", ["|", "F", "7"]));
// console.log(classifyNeighbor("-", ["|", "F", "7"]));
