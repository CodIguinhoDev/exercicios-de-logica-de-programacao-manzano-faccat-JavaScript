// Efetuar a leitura de três valores (variáveis A, B e C) e efetuar o cálculo da equação completa de
// segundo grau, apresentando as duas raízes, se para os valores informados for possível efetuar o
// referido cálculo. Lembre-se de que a variável A deve ser diferente de zero.

const prompt = require("prompt-sync")();

let valor_a = parseFloat(prompt("Digite o valor de A: "));
let valor_b = parseFloat(prompt("Digite o valor de B: "));
let valor_c = parseFloat(prompt("Digite o valor de C: "));

if (valor_a === 0) {
  console.log("Não é uma equação de segundo grau.");
} else {
  let delta = valor_b ** 2 - 4 * valor_a * valor_c;

  if (delta < 0) {
    console.log("Não existem raízes reais.");
  } else {
    let raiz_um = (-valor_b + Math.sqrt(delta)) / (2 * valor_a);
    let raiz_dois = (-valor_b - Math.sqrt(delta)) / (2 * valor_a);
    console.log("Raiz 1: " + raiz_um);
    console.log("Raiz 2: " + raiz_dois);
  }
}
