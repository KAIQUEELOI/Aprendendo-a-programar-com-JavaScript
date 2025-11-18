/* Escreva um programa que solicite dois números ao usuário e verifique se pelo menos um deles
 é múltiplo do outro. Se pelo menos um for múltiplo, exiba a mensagem “Pelo menos um dos
 números é múltiplo do outro”. Caso contrário, exiba a mensagem “Nenhum dos números é
 múltiplo do outro”. */

const entrada10 = prompt("digite o 1 numero:");
const entrada11 = prompt("digite o 2 numero:");


const n1= Number(entrada10);
const n2 = Number(entrada11);


if( n1 % n2 === 0 || num2 % num1 === 0 ) {
    console.log("esses numeros são multiplos");
} else {
    console.log("esses numeros NÃO são multiplos");
}
