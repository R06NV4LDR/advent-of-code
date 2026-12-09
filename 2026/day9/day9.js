import { examples } from "./examples.js";

function repairBoard(grid) {
//  const obstruction = [];
//  const damaged = [];
//  const vertical = [];
//  const horizontal = [];
//  const f_traces = [];
//  const seven_traces = [];
//  const l_traces = [];
//  const j_traces = [];

  const rows = grid.length;
  const cols = grid[0].length;

  let up = [];

  function classifyNeighbor(neighbor, pointsToMe) {}

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r]?.[c] === ".") {
        // oben
        if (grid[r - 1]?.[c]) {
          console.log("Found a damaged tile above at position: " + r + ", " + c);
        }
        // links
        if (grid[r]?.[c - 1]) {
          console.log("Found a damaged tile to the left at position: " + r + ", " + c);
        }
        // rechts
        if (grid[r]?.[c + 1]) {
          console.log("Found a damaged tile to the right at position: " + r + ", " + c);
        }
        // unten
        if (grid[r + 1]?.[c]) {
          console.log("Found a damaged tile below at position: " + r + ", " + c);
        }

        // if (grid[r - 1][c - 1]) {
        // }
        // if (grid[r - 1][c - 1]) {
        // }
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

const board = ["F-7", "|#|", "L-J"];
//console.log(repairBoard(board));
console.log(repairBoard(examples.task.one.first));
