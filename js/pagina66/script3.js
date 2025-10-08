// Elaborar um programa que apresente no final o somatório dos valores pares existentes na faixa de
// 1 até 500.

let contagem = 1;
let soma = 0;

while (contagem <= 500) {
    if (contagem % 2 == 0) { 
        soma += contagem;     
    }
    contagem++;        
}

console.log("Somatório dos números pares de 1 a 500:", soma);
