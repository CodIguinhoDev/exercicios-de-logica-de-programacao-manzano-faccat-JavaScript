// Apresentar o total da soma obtida dos cem primeiros números inteiros (1+2+3+4+...+98+99+100)
let soma_total = 0;
let numero = 1;

while (numero <= 100) {
  soma_total = soma_total + numero;
  numero++;
}

console.log("Soma total dos 100 primeiros números: " + soma_total);
