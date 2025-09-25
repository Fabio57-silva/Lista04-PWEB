const prompt = require('prompt-sync')();
let grau = parseFloat(prompt('Digite a temperatura: '));
let tipograu = prompt("Digite 'C' se a temperatura está em Celsius ou 'F' se está em fahrenheit: ");

if (tipograu == 'C'){
    let fimgrau = (grau * 1,8) + 32;
    console.log('A temperatura em fahrenheit é: ' + fimgrau);
}

else if (tipograu == 'F'){
    let fimgrau = ((grau - 32) *5)/9;
    console.log('A temperatura em Celsius é: '+ fimgrau);
}

else{
    console.log('Digite um tipo de temperatura válida');
}