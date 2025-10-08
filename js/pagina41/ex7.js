// Efetuar a leitura de quatro números inteiros e apresentar os números que são divisíveis por 2 e 3

const prompt = require("prompt-sync")();

let numeros = [];
for (let contador = 1; contador <= 4; contador++) {
  numeros.push(parseInt(prompt(`Digite o ${contador}º número inteiro: `)));
}

console.log("Números divisíveis por 2 e 3:");
for (let numero of numeros) {
  if (numero % 2 === 0 && numero % 3 === 0) {
    console.log(numero);
  }
}
