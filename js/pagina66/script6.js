// Apresentar os quadrados dos números inteiros de 15 a 200

let contagem = 15
let quadrado = 0

do {
    quadrado = contagem * contagem
    console.log(quadrado)
    contagem ++
}while (contagem <= 200)