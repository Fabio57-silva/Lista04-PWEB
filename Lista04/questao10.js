const prompt = require('prompt-sync')();
let ano = parseInt(prompt("Digite um ano para saber se é bissexto: "));

if (ano % 4 === 0){
    console.log('O ano '+ano+' é um ano bissexto');
}

else{
    console.log('O ano '+ano+' não é um ano bissexto');
}