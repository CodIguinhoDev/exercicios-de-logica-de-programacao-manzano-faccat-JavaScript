// Efetuar o cálculo da quantidade de litros de combustível gasta em uma viagem, utilizando um
// automóvel que faz 12 Km por litro. Para obter o cálculo, o usuário deve fornecer o tempo gasto
// (TEMPO) e a velocidade média (VELOCIDADE) durante a viagem. Desta forma, será possível obter a
// distância percorrida com a fórmula DISTANCIA ← TEMPO * VELOCIDADE. Possuindo o valor da
// distância, basta calcular a quantidade de litros de combustível utilizada na viagem com a fórmula
// LITROS_USADOS ← DISTANCIA / 12. Ao final, o programa deve apresentar os valores da velocidade
// média (VELOCIDADE), tempo gasto na viagem (TEMPO), a distancia percorrida (DISTANCIA) e a
// quantidade de litros (LITROS_USADOS) utilizada na viagem

const prompt = require("prompt-sync")();

let tempo_gasto = parseFloat(
  prompt("Digite o tempo gasto na viagem (em horas): ")
);
let velocidade_media = parseFloat(
  prompt("Digite a velocidade média durante a viagem (em km/h): ")
);

let distancia_percorrida = tempo_gasto * velocidade_media;
let litros_utilizados = distancia_percorrida / 12;

console.log("Velocidade média: " + velocidade_media + " km/h");
console.log("Tempo gasto: " + tempo_gasto + " horas");
console.log("Distância percorrida: " + distancia_percorrida + " km");
console.log("Litros de combustível utilizados: " + litros_utilizados + " L");
