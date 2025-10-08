// Efetuar a leitura de três valores (variáveis A, B e C) e apresentá-los dispostos em ordem crescente

const prompt = require("prompt-sync")();

let valor_um = parseFloat(prompt("Digite o primeiro valor: "));
let valor_dois = parseFloat(prompt("Digite o segundo valor: "));
let valor_tres = parseFloat(prompt("Digite o terceiro valor: "));

let lista_valores = [valor_um, valor_dois, valor_tres];
lista_valores.sort((a, b) => a - b);

console.log("Valores em ordem crescente: " + lista_valores.join(", "));
