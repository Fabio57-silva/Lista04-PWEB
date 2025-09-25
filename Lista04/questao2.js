const prompt = require('prompt-sync')();
let nota = parseInt(prompt('Digite sua nota: '));

let status  = (nota >=7) ? "Aprovado" : "Reprovado";
console.log(status);