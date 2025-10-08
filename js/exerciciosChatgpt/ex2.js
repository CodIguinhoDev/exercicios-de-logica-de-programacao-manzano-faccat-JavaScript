// Calcular o desconto de um produto

const prompt = require("prompt-sync")();

let preco = parseFloat(prompt("Digite o preço do produto: "));
let desconto = parseFloat(prompt("Digite o percentual de desconto: "));

let valor_final = preco - (preco * desconto) / 100;

console.log("O valor com desconto é:", valor_final);
