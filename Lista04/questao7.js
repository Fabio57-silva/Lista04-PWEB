const prompt = require('prompt-sync')();
let n1 = parseInt(prompt("Digite um número: "));
let n2 = parseInt(prompt("Digite outro número: "));
let n3 = parseInt(prompt("Digite mais um número: "));

if (n1 > n2 && n1>n3){
    console.log("O número maior é: "+n1);
}

else if (n2 > n1 && n2>n3){
    console.log("O número maior é: "+n2);
}

else if (n3 > n1 && n3>n2){
    console.log("O número maior é: "+n3);
}

else if (n1 == n2 && n1 == n3){
    console.log("Todos os números são iguais, e tem o valor de: "+n1);
}