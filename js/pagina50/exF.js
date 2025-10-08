// Ler números positivos e mostrar soma, média e total

const prompt = require("prompt-sync")();

let soma = 0;
let contador = 0;
let numero = parseInt(prompt("Digite um número (negativo para parar): "));

while (numero >= 0) {
  soma += numero;
  contador++;
  numero = parseInt(prompt("Digite outro número: "));
}

if (contador > 0) {
  let media = soma / contador;
  console.log("Soma:", soma);
  console.log("Média:", media);
  console.log("Total de números lidos:", contador);
} else {
  console.log("Nenhum valor positivo foi digitado.");
}
