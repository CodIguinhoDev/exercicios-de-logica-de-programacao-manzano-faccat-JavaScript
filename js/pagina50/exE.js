// Somatório dos fatoriais de 15 números

const prompt = require("prompt-sync")();

let soma_fatoriais = 0;

for (let contador = 1; contador <= 15; contador++) {
  let numero = parseInt(prompt(`Digite o ${contador}º número: `));
  let fatorial = 1;

  for (let contador2 = 1; contador2 <= numero; contador2++) {
    fatorial *= contador2;
  }

  soma_fatoriais += fatorial;
}

console.log("Soma dos fatoriais:", soma_fatoriais);
