const prompt = require('prompt-sync')();
let n1 = parseInt(prompt('Digite um número: '));
console.log("  ")
let n2 = parseInt(prompt('Digite outro um número: '));
console.log("  ")
let op = prompt('Digite S se quer uma soma, Sub para subtração, M para multiplicação e D para divisão: ');

switch (op){
    case "S":
        let r = n1 + n2;
        console.log("  ")
        console.log('A soma é: '+r);
        break;

    case "Sub":
        r = n1 - n2;
        console.log("  ")
        console.log('A subtração é: '+r);
        break;

    case "M":
        r = n1 * n2;
        console.log("  ")
        console.log('A multiplicação é: '+r);
        break;

    case "D":
        r = n1 / n2;
        console.log("  ")
        console.log("A divisão é: "+r);
        break;
}