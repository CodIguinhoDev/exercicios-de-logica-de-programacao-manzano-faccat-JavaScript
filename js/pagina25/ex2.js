// Ler uma temperatura em graus Fahrenheit e apresentá-la convertida em graus Celsius. A fórmula de
// conversão é C ← (F - 32) * (5/9) , sendo F a temperatura em Fahrenheit e C a temperatura em Celsius

const prompt = require("prompt-sync")();

let temperatura_fahrenheit = parseFloat(
  prompt("Digite a temperatura em graus Fahrenheit: ")
);
let temperatura_celsius = (temperatura_fahrenheit - 32) * (5 / 9);

console.log("A temperatura em Celsius é: " + temperatura_celsius);
