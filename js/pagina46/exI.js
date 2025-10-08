// Elaborar um programa que efetue a leitura de 10 valores numéricos e apresente no final o total do
// somatório e a média aritmética dos valores lidos

const prompt = require("prompt-sync")();

let soma_total = 0;
let contador = 1;

while (contador <= 10) {
  let valor = parseFloat(prompt("Digite o " + contador + "º valor: "));
  soma_total = soma_total + valor;
  contador++;
}

let media = soma_total / 10;

console.log("Soma total: " + soma_total);
console.log("Média aritmética: " + media);
