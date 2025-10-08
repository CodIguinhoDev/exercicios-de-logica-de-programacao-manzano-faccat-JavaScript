// Apresentar o total da soma obtida dos cem primeiros números inteiros (1+2+3+4+...+98+99+100)


let totalSoma = 0;
let limite = 100;
let contador = 1; 


while(contador <= limite){
    
    totalSoma = totalSoma + contador; 
    
    contador = contador + 1; 
}

console.log("O total da soma é: " + totalSoma);