const prompt = require('prompt-sync')();
let tipo = prompt("Digite E para estudante, A para aposentado, e, R para regular: ");

switch (tipo){
    case "E":
        console.log("  ")
        console.log('Estudante → 50% de desconto');
        break;

    case "A":
        console.log("  ")
        console.log('Aposentado → 30% de desconto');
        break;

    case "R":
        console.log("  ")
        console.log('Regular → sem desconto');
        break;
}