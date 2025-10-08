// Calcular e apresentar o valor do volume de uma lata de óleo, utilizando a fórmula:
// volume π←*raio ² * altura

const prompt = require("prompt-sync")();

let valor_raio = parseFloat(prompt("Digite o valor do raio da lata: "));
let valor_altura = parseFloat(prompt("Digite o valor da altura da lata: "));
let volume_lata = 3.14 * valor_raio ** 2 * valor_altura;

console.log("O volume da lata de óleo é: " + volume_lata);
