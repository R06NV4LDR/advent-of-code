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
    for (let r = 0; r < rows; r++) {
        grid[r] = grid[r].split("");

    }
    console.log(grid[0]);

    let up = [];
    let changed = true;
    do {
        changed = false;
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
                    //console.log(grid[r][c], states);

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
    console.log(grid);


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


// Tests
//console.log(classifyNeighbor(undefined, ["|", "F", "7"]));
// console.log(classifyNeighbor(".", ["|", "F", "7"]));
// console.log(classifyNeighbor("F", ["|", "F", "7"]));
// console.log(classifyNeighbor("-", ["|", "F", "7"]));
