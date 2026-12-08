//import {examples} from "./example.js";

// --- Day 8 ---

const seed = "krtmwjgn";
const sequence = seed.split("");
//console.log(sequence);



for (let i = 1; i < 71; i++) {
const piece = sequence.slice(i-1, i-1 + i);
piece.reverse();
sequence.push(...piece);
//console.log(sequence);

//    sequence.toReversed(push(seed.slice(i)));

}

console.log(sequence.slice(1267, 1267 + 16));

//console.log(sequence);

