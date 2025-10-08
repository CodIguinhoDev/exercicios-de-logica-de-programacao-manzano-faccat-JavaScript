// 7. Calcular a média de 5 números

const prompt = require("prompt-sync")();

let soma = 0;

for (let contagem = 1; contagem <= 5; contagem++) {
  let numero = parseFloat(prompt("Digite o " + contagem + "º número: "));
  soma += numero;
}

let media = soma / 5;
console.log("A média é:", media);
