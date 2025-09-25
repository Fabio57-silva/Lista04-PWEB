const prompt = require('prompt-sync')();
let nota = parseInt(prompt("Digite uma nota de 0 a 10: "));

switch (nota) {
    case 0:
    case 1:
    case 2:
        console.log("F");
        break;

    case 3:
    case 4:
        console.log("D");
        break;

    case 5:
    case 6:
        console.log("C");
        break;

    case 7:
    case 8:
        console.log("B");
        break;

    case 9:
    case 10:
        console.log("A");
        break;
}