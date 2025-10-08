// Apresentar todos os números divisíveis por 4 que sejam menores que 200. Para verificar se o
// número é divisível por 4, efetuar dentro da malha a verificação lógica desta condição com a
// instrução se, perguntando se o número é divisível; sendo, mostre-o; não sendo, passe para o
// próximo passo. A variável que controlará o contador deve ser iniciada com o valor 1


let contagem = 1

do{
    if (contagem % 4 == 0){
        console.log("Numeros divisiveis por 4: " + contagem + "\n")
    }
    contagem++

} while (contagem <= 200)
