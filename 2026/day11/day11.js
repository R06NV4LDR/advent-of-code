import { examples } from "./examples.js";

let acc = 2026;

for (const element of examples.task.one.first) {
    let operation = element.split(" ");
    if (operation[7] === ">" || operation[7] === "<") {
        let v1= operation[6];
        let v2 = operation[8];

        console.log(v1 && v2);
        
    }
}

/*const first =  examples.task.one.first;
console.log(first.splice(0, first.indexOf('=')));
*/
