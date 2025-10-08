// Ler uma temperatura em graus Celsius e apresentá-la convertida em graus Fahrenheit. A fórmula de
// conversão é F ← (9 * C + 160) / 5, sendo F a temperatura em Fahrenheit e C a temperatura em Celsius

const prompt = require("prompt-sync")();

let temperatura_celsius = parseFloat(
  prompt("Digite a temperatura em graus Celsius: ")
);
let temperatura_fahrenheit = (9 * temperatura_celsius + 160) / 5;

console.log("A temperatura em Fahrenheit é: " + temperatura_fahrenheit);
