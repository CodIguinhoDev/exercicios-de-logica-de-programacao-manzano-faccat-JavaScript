// Converter horas em minutos e segundos

const prompt = require("prompt-sync")();

let horas = parseInt(prompt("Digite o número de horas: "));
let minutos = horas * 60;
let segundos = minutos * 60;

console.log(
  horas,
  "hora(s) equivalem a",
  minutos,
  "minuto(s) e",
  segundos,
  "segundo(s)."
);
