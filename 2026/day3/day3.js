import {examples} from "./examples.js";

function countCornerSquares(grid) {
    const points = [];
    const rows = grid.length;
    const cols = grid[0].length;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === "#") points.push([r, c]);
        }
    }
    //console.log(points);

    let count = 0;

    for (const element of points) {
        const [r, c] = element;
        for (let d = 1; d < rows; d++) {
            if (grid[r]?.[c + d] === "#" && grid[r + d]?.[c] === "#" && grid[r + d]?.[c + d] === "#") {
                count++;
            }
        }

      //  console.log([r, c]);
    }
    return count;
}
// console.log("Task 1, First: " +countCornerSquares(examples.task.one.first));
// console.log("Task 1, Second: " +countCornerSquares(examples.task.one.second));
// console.log("Task 1, Third: " +countCornerSquares(examples.task.one.third));
// console.log("Task 1, Fourth: " +countCornerSquares(examples.task.one.fourth));
//
// console.log("Task 2, First: " +countCornerSquares(examples.task.two.first));
// console.log("Task 2, Second: " +countCornerSquares(examples.task.two.second));
// console.log("Task 2, Third: " +countCornerSquares(examples.task.two.third));
// console.log("Task 2, Fourth: " +countCornerSquares(examples.task.two.fourth));
//
// console.log("Five Squares: " +countCornerSquares(examples.task.five.first));

// console.log("Thirty Squares: " +countCornerSquares(examples.task.thirty.first));
console.log(countCornerSquares(examples.task.input));
