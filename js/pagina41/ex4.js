// Ler quatro valores referentes a quatro notas escolares de um aluno e imprimir uma mensagem
// dizendo que o aluno foi aprovado, se o valor da média escolar for maior ou igual a 7. Se o valor da
// média for menor que 7, solicitar a nota de exame, somar com o valor da média e obter nova média.
// Se a nova média for maior ou igual a 5, apresentar uma mensagem dizendo que o aluno foi
// aprovado em exame. Se o aluno não foi aprovado, indicar uma mensagem informando esta
// condição. Apresentar com as mensagens o valor da média do aluno, para qualquer condição.

const prompt = require("prompt-sync")();

let nota_um = parseFloat(prompt("Digite a primeira nota: "));
let nota_dois = parseFloat(prompt("Digite a segunda nota: "));
let nota_tres = parseFloat(prompt("Digite a terceira nota: "));
let nota_quatro = parseFloat(prompt("Digite a quarta nota: "));

let soma = nota_um + nota_dois + nota_tres + nota_quatro;
let media_escolar = soma / 4;

if (media_escolar >= 7) {
  console.log("Aluno aprovado com média: " + media_escolar);
} else {
  let nota_exame = parseFloat(prompt("Digite a nota do exame: "));
  let nova_soma = nota_exame + media_escolar;
  let nova_media = nova_soma / 2;

  if (nova_media >= 5) {
    console.log("Aluno aprovado em exame com média: " + nova_media);
  } else {
    console.log("Aluno reprovado com média: " + nova_media);
  }
}
