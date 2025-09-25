const prompt = require('prompt-sync')();
let nome = "Fabio";
let senha = "F20O9";

let nome1 = prompt("Digite o nome de usuário: ");
let senha1 = prompt("Digite a senha: ");

if (nome1 == nome && senha1 == senha){
    console.log("Acesso permitdo");
}

else{
    console.log("Acesso negado");
}