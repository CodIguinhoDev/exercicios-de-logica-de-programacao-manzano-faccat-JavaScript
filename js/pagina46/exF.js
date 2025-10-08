// Elaborar um programa que apresente como resultado o valor de uma potência de uma base
// qualquer elevada a um expoente qualquer, ou seja, de BE, em que B é o valor da base e E o valor
// do expoente. Observe que neste exercício não pode ser utilizado o operador de exponenciação do
// portuguol (^).

const prompt = require("prompt-sync")();

let base = parseInt(prompt("Digite a base: "));
let expoente = parseInt(prompt("Digite o expoente: "));

let resultado = 1;
let contador = 1;

while (contador <= expoente) {
  resultado = resultado * base;
  contador++;
}

console.log("Resultado: " + resultado);
