// Mostrar a tabuada de um número até 10

const prompt = require("prompt-sync")();

let numero = parseInt(prompt("Digite um número: "));

for (let contagem = 1; contagem <= 10; contagem++) {
  console.log(numero, "x", contagem, "=", numero * contagem);
}
