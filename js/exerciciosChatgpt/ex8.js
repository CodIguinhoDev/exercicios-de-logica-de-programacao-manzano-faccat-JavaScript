// Calcular o quadrado de números até que o usuário digite 0

const prompt = require("prompt-sync")();

let numero = parseInt(prompt("Digite um número (0 para sair): "));

while (numero !== 0) {
  console.log("O quadrado de", numero, "é", numero * numero);
  numero = parseInt(prompt("Digite outro número (0 para sair): "));
}
