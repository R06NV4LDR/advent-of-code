//import {examples} from "./example.js";

// --- Day 8 - Part Two---

const seed = "abcde";
const sequence = seed.split("");

for (let i = 1; i < 128; i++) {
    const piece = sequence.slice(i - 1, i - 1 + i);
    piece.reverse();
    sequence.push(...piece);
//console.log(sequence);
//    sequence.toReversed(push(seed.slice(i)));
}

//console.log(sequence);
let p = 59;


function letterAt(seed: string, p: number) {
    while (p >= seed.length) {
        let N = 1;
        let L = seed.length;
        while (L + N <= p) {
            L += N;
            N++;
        }
//        console.log("N: " + N);
//        console.log("L: " + L);

        let positionAfter = p - L;
        let positionBefore = (N - 1) - positionAfter;
        let newIndex = (N - 1) + positionBefore;
//        console.log("newIndex: " + newIndex);

//console.log(sequence.slice(10, 21));
//console.log(sequence.toString());

        p = newIndex;
//        console.log(sequence[p]);
    }
    return seed[p];
}

console.log(letterAt("abcde", 59));
console.log(letterAt("krtmwjgn", 71));