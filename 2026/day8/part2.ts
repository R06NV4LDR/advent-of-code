//import {examples} from "./example.js";

// --- Day 8 - Part Two---

const seed = "krtmwjgn";
const sequence = seed.split("");

for (let i = 1; i < 128; i++) {
    const piece = sequence.slice(i - 1, i - 1 + i);
    piece.reverse();
    sequence.push(...piece);
//console.log(sequence);
//    sequence.toReversed(push(seed.slice(i)));
}

//console.log(sequence);
let p = 100000000000000;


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

let start = p + 1268;
let pwLength = 16;
let pwString = "";

for (let i = start -1; i < start -1 + pwLength;i++ ) {
    pwString += letterAt(seed, i );
}
console.log(pwString);

// console.log(letterAt("abcde", 59));
// console.log(letterAt("krtmwjgn", 71));
// console.log(letterAt("12345678", 71));