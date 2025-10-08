// Ler quatro valores referentes a quatro notas escolares de um aluno e imprimir uma mensagem
// dizendo que o aluno foi aprovado, se o valor da média escolar for maior ou igual a 5. Se o aluno não
// foi aprovado, indicar uma mensagem informando esta condição. Apresentar junto das mensagens o
// valor da média do aluno para qualquer condição

const prompt = require("prompt-sync")();

let nota_um = parseFloat(prompt("Digite a primeira nota: "));
let nota_dois = parseFloat(prompt("Digite a segunda nota: "));
let nota_tres = parseFloat(prompt("Digite a terceira nota: "));
let nota_quatro = parseFloat(prompt("Digite a quarta nota: "));

let media_escolar = (nota_um + nota_dois + nota_tres + nota_quatro) / 4;

if (media_escolar >= 5) {
  console.log("Aluno aprovado com média: " + media_escolar);
} else {
  console.log("Aluno reprovado com média: " + media_escolar);
}
