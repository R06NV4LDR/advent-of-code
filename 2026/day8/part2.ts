//import {examples} from "./example.js";

// --- Day 8 - Part Two---

const seed = "abcde";
const sequence = seed.split("");
//console.log(sequence);



for (let i = 1; i < 128; i++) {
    const piece = sequence.slice(i-1, i-1 + i);
    piece.reverse();
    sequence.push(...piece);
//console.log(sequence);

//    sequence.toReversed(push(seed.slice(i)));

}

console.log(sequence.slice(60, 60 + 8));
console.log(sequence.toString());

