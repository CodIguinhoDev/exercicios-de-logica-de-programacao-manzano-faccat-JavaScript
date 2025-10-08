// Efetuar a leitura de cinco números inteiros e identificar o maior e o menor valores

const prompt = require("prompt-sync")();

let primeiro_numero = parseInt(prompt("Digite o primeiro número: "));
let maior_valor = primeiro_numero;
let menor_valor = primeiro_numero;

let segundo_numero = parseInt(prompt("Digite o segundo número: "));
if (segundo_numero > maior_valor) {
  maior_valor = segundo_numero;
}
if (segundo_numero < menor_valor) {
  menor_valor = segundo_numero;
}

let terceiro_numero = parseInt(prompt("Digite o terceiro número: "));
if (terceiro_numero > maior_valor) {
  maior_valor = terceiro_numero;
}
if (terceiro_numero < menor_valor) {
  menor_valor = terceiro_numero;
}

let quarto_numero = parseInt(prompt("Digite o quarto número: "));
if (quarto_numero > maior_valor) {
  maior_valor = quarto_numero;
}
if (quarto_numero < menor_valor) {
  menor_valor = quarto_numero;
}

let quinto_numero = parseInt(prompt("Digite o quinto número: "));
if (quinto_numero > maior_valor) {
  maior_valor = quinto_numero;
}
if (quinto_numero < menor_valor) {
  menor_valor = quinto_numero;
}

console.log("Maior valor: " + maior_valor);
console.log("Menor valor: " + menor_valor);
