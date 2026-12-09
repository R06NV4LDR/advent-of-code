import { examples } from "./examples.js";

function repairBoard(grid) {
  const obstruction = [];
  const damaged = [];
  const vertical = [];
  const horizontal = [];
  const f_traces = [];
  const seven_traces = [];
  const l_traces = [];
  const j_traces = [];

  const rows = grid.length;
  const cols = grid[0].length;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "#") obstruction.push([r, c]);
      if (grid[r][c] === ".") damaged.push([r, c]);
      if (grid[r][c] === "|") vertical.push([r, c]);
      if (grid[r][c] === "-") horizontal.push([r, c]);

      if (grid[r][c] === "F") f_traces.push([r, c]);
      if (grid[r][c] === "7") seven_traces.push([r, c]);
      if (grid[r][c] === "L") l_traces.push([r, c]);
      if (grid[r][c] === "J") j_traces.push([r, c]);
    }
  }
  console.log("Obstructions (#): " + obstruction);
  console.log("Damaged (.): " + damaged);
  console.log("Vertical (|): " + vertical);
  console.log("Horizontal (-): " + horizontal);
  console.log("F_Traces (F): " + f_traces);
  console.log("7_Traces (7): " + seven_traces);
  console.log("J_Traces (J): " + j_traces);
  console.log("L_Traces (L): " + l_traces);
}

const board = ["F-7", "|#|", "L-J"];
console.log(repairBoard(board));
