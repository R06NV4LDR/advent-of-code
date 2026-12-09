import {examples} from "./examples.js";

// --- Day 3 - Part Two ---

function countCornerSquares(grid) {
    const points = [];
    const rows = grid.length;
    const cols = grid[0].length;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === "#") points.push([r, c]);
        }
    }
    console.log(points);
    let count = 0;

    for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
            const [r1, c1] = points[i];
            const [r2, c2] = points[j];

            const dr = r2 - r1;
            const dc = c2 - c1;

            const r3 = r1 - dc, c3 = c1 + dr;
            const r4 = r1 - dc, c4 = c2 + dr;

            if (grid[r3]?.[c3] === "#" && grid[r4]?.[c4] === "#") {
                count++;
            }
        }
    }
    return count / 2;

}

console.log("Part 2, First: " + countCornerSquares(examples.partTwo.one.first));
console.log("Part 2, Second: " + countCornerSquares(examples.partTwo.one.second));
console.log("Part 2, Fourth: " +countCornerSquares(examples.partTwo.one.fourth));
console.log("Part 2, Third: " +countCornerSquares(examples.partTwo.one.third));
//
// console.log("Task 2, First: " +countCornerSquares(examples.task.two.first));
// console.log("Task 2, Second: " +countCornerSquares(examples.task.two.second));
// console.log("Task 2, Third: " +countCornerSquares(examples.task.two.third));
// console.log("Task 2, Fourth: " +countCornerSquares(examples.task.two.fourth));
//
// console.log("Five Squares: " +countCornerSquares(examples.task.five.first));

// console.log("Thirty Squares: " +countCornerSquares(examples.task.thirty.first));

console.log(countCornerSquares(examples.task.one.first));

