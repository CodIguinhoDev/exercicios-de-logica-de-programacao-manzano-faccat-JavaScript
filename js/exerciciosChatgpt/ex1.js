// 1. Calcular o fatorial de um número

const prompt = require("prompt-sync")();

let numero = parseInt(prompt("Digite um número: "));
let fatorial = 1;

for (let contador = 1; contador <= numero; contador++) {
  fatorial *= contador;
}

console.log("O fatorial de", numero, "é", fatorial);
