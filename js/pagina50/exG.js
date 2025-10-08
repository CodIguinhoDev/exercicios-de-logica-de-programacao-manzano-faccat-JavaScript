// Fatorial dos números ímpares de 1 a 10

for (let numero = 1; numero <= 10; numero++) {
  if (numero % 2 === 1) {
    let fatorial = 1;
    for (let contador = 1; contador <= numero; contador++) {
      fatorial *= contador;
    }
    console.log("Fatorial de", numero, "=", fatorial);
  }
}
