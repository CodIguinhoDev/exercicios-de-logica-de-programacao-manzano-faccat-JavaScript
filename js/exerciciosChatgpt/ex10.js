// Crie um programa que peça para o usuário digitar uma senha.
// A senha correta é "1234".
// O programa deve continuar pedindo a senha até que o usuário acerte.
// Quando a senha for correta, exiba a mensagem:

// "Acesso permitido!"

const prompt = require("prompt-sync")();

let senha;

do {
  senha = prompt("Digite a senha: ");
  if (senha !== "1234") {
    console.log("Senha incorreta, tente novamente!");
  }
} while (senha !== "1234");

console.log("Acesso permitido!");
