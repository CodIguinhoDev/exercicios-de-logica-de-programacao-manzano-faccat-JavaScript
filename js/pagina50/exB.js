// Somatório dos pares de 1 até 500

let soma_pares = 0;

for (let numero = 1; numero <= 500; numero++) {
  if (numero % 2 === 0) {
    console.log(`Números divisiveis => ${numero}`);
    soma_pares += numero;
  }
}

console.log("Soma dos números pares de 1 a 500:", soma_pares);
