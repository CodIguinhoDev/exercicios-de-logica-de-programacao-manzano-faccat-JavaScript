// Elaborar um programa que apresente os resultados da soma e da média aritmética dos valores
// pares situados na faixa numérica de 50 a 70.

let numero = 50;
let soma_pares = 0;
let quantidade_pares = 0;

while (numero <= 70) {
  if (numero % 2 === 0) {
    soma_pares = soma_pares + numero;
    quantidade_pares++;
  }
  numero++;
}

let media_pares = soma_pares / quantidade_pares;

console.log("Soma dos números pares: " + soma_pares);
console.log("Média dos números pares: " + media_pares);
