// Grãos de trigo no tabuleiro de xadrez

let graos_quadro = 1;
let total_graos = 1;

for (let quadro = 2; quadro <= 64; quadro++) {
  graos_quadro *= 2;
  total_graos += graos_quadro;
}

console.log("Total de grãos no tabuleiro:", total_graos);
