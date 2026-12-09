import {examples} from "./examples.js";

const directions = {
    F: ["right", "down"],
    7: ["left", "down"],
    L: ["right", "up"],
    J: ["left", "up"],
    "-": ["left", "right"],
    "|": ["up", "down"],
};

function repairBoard(grid) {
    const rows = grid.length;
    const cols = grid[0].length;

    let up = [];

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r]?.[c] === ".") {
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
                if (r === 0 && c === 0) {
                    console.log(states);
                }
                const elements = Object.keys(directions).filter((key) => {
                    return (
                        directions[key].includes("right") &&
                        directions[key].includes("left") &&
                        directions[key].includes("up") &&
                        directions[key].includes("down")
                    );
                });
                console.log(elements);
            }
        }

    }

    // console.log("Obstructions (#): " + obstruction);
    // console.log("Damaged (.): " + damaged);
    // console.log("Vertical (|): " + vertical);
    // console.log("Horizontal (-): " + horizontal);
    // console.log("F_Traces (F): " + f_traces);
    // console.log("7_Traces (7): " + seven_traces);
    // console.log("J_Traces (J): " + j_traces);
    // console.log("L_Traces (L): " + l_traces);
}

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
console.log(repairBoard(examples.task.one.first));
// console.log(repairBoard(examples.task.one.first));

// Tests
//console.log(classifyNeighbor(undefined, ["|", "F", "7"]));
// console.log(classifyNeighbor(".", ["|", "F", "7"]));
// console.log(classifyNeighbor("F", ["|", "F", "7"]));
// console.log(classifyNeighbor("-", ["|", "F", "7"]));
