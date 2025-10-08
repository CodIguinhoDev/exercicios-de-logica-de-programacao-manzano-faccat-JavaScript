// Apresentar os resultados de uma tabuada de multiplicar (de 1 até 10) de um número qualquer.


let contagem = 0 

let numero = parseInt(prompt("Digite um número: "))

while (contagem <= 10){
    // let multiplicar = numero * contagem
    console.log(numero + " x " + contagem + " = " + (numero * contagem))
    contagem ++
}