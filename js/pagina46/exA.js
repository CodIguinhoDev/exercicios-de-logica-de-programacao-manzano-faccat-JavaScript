// Apresentar os resultados de uma tabuada de multiplicar (de 1 até 10) de um número qualquer

const prompt = require("prompt-sync")();

let numero = parseInt(prompt("Digite um número para ver sua tabuada: "));
let contador = 1;

while (contador <= 10) {
  let resultado = numero * contador;
  console.log(numero + " x " + contador + " = " + resultado);
  contador++;
}
