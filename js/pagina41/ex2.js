// Efetuar a leitura de um valor inteiro positivo ou negativo e apresentar o número lido como sendo um
// valor positivo, ou seja, o programa deverá apresentar o módulo de um número fornecido. Lembre-se
// de verificar se o número fornecido é menor que zero; sendo, multiplique-o por -1

const prompt = require("prompt-sync")();

let numero_inteiro = parseInt(prompt("Digite um número inteiro: "));

if (numero_inteiro < 0) {
  numero_inteiro = numero_inteiro * -1;
}

console.log("O valor positivo do número é: " + numero_inteiro);
