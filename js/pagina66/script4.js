// Apresentar todos os valores numéricos inteiros ímpares situados na faixa de 0 a 20. Para verificar
// se o número é ímpar, efetuar dentro da malha a verificação lógica desta condição com a instrução
// se, perguntando se o número é ímpar; sendo, mostre-o; não sendo, passe para o próximo passo

let contagem = 0;

alert("Números ímpares de 0 a 20:");

while (contagem <= 20) {
    if (contagem % 2 == 1) { 
        console.log(contagem);
    }
    contagem++; 
}
