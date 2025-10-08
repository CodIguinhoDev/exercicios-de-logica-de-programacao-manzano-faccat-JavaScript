// Ler dois valores numéricos inteiros e apresentar o resultado da diferença do maior pelo menor valor

const prompt = require("prompt-sync")();

let primeiro_valor_inteiro = parseInt(
  prompt("Digite o primeiro valor inteiro: ")
);
let segundo_valor_inteiro = parseInt(
  prompt("Digite o segundo valor inteiro: ")
);

let diferenca_valores;

if (primeiro_valor_inteiro > segundo_valor_inteiro) {
  diferenca_valores = primeiro_valor_inteiro - segundo_valor_inteiro;
} else {
  diferenca_valores = segundo_valor_inteiro - primeiro_valor_inteiro;
}

console.log("A diferença do maior pelo menor é: " + diferenca_valores);
