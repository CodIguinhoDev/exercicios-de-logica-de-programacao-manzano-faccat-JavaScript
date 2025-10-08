// Elaborar um programa que apresente no final o somatório dos valores pares existentes na faixa de
// 1 até 500.

let soma_pares = 0;
let numero = 1;

while (numero <= 500) {
  if (numero % 2 === 0) {
    soma_pares = soma_pares + numero;
  }
  numero++;
}

console.log("Somatório dos valores pares de 1 até 500: " + soma_pares);
