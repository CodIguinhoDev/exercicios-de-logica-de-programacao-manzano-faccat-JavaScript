// Cálculo da área total de uma residência

const prompt = require("prompt-sync")();

let area_total = 0;
let resposta = "SIM";

while (resposta.toUpperCase() === "SIM") {
  let nome_comodo = prompt("Digite o nome do cômodo: ");
  let largura = parseFloat(prompt("Digite a largura: "));
  let comprimento = parseFloat(prompt("Digite o comprimento: "));

  let area_comodo = largura * comprimento;
  area_total += area_comodo;

  console.log("Cômodo:", nome_comodo, "=> Área:", area_comodo, "m²");
  resposta = prompt("Deseja calcular outro cômodo? (SIM/NAO): ");
}

console.log("Área total da residência:", area_total, "m²");
