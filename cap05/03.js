/**Crie um programa que receba três notas, calcula a média e informe se o aluno foi aprovado
 (média maior ou igual a 7) ou reprovado (média menor que 7). */

 const entrada4 = prompt("digite a 1 nota =>");
const entrada5 = prompt("digite a 2 nota =>");
const entrada6 = prompt("digite a 3 nota =>");


const n1 = Number(entrada4);
const n2 = Number(entrada5);
const n3 = Number(entrada6);


const media1 = (n1 + n2 + n3)/3


if (media >= 7){
    console.log("PARABÉNS VOCE FOI APROVADO");
} else {
    console.log("VOCE FOI REPROVADPO (´-´) ");
}
