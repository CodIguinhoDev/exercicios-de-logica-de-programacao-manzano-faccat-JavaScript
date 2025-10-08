// Escreva um programa que apresente a série de Fibonacci até o décimo quinto termo. A série de
// Fibonacci é formada pela seqüência: 1, 1, 2, 3, 5, 8, 13, 21, 34, ..., etc. Esta série se caracteriza
// pela soma de um termo atual com o seu anterior subseqüente, para que seja formado o próximo
// valor da seqüência. Portanto começando com os números 1, 1 o próximo termo é 1+1=2, o próximo
// é 1+2=3, o próximo é 2+3=5, o próximo 3+5=8, etc

let termo_anterior = 1;
let termo_atual = 1;
let contador = 3;

console.log(termo_anterior);
console.log(termo_atual);

while (contador <= 15) {
  let proximo_termo = termo_anterior + termo_atual;
  console.log(proximo_termo);
  termo_anterior = termo_atual;
  termo_atual = proximo_termo;
  contador++;
}
