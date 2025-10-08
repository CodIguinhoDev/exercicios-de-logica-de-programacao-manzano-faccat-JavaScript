// Calcular o somatório dos números entre dois valores

const prompt = require("prompt-sync")();

let inicio = parseInt(prompt("Digite o primeiro número: "));
let fim = parseInt(prompt("Digite o segundo número: "));

let soma = inicio + fim;
console.log(`A soma dos números é ${soma}`);
