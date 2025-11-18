/**
 Escreva um programa que peça ao usuário para digitar sua altura em metros e converta-a para
 número de ponto flutuante usando parseFloat(). Em seguida, exiba a altura convertida no
 console.
 */



 export function converteAltura(){
     let alturaUsuario = prompt("digite sua idade em m:");
     let alturaConvertida = parseFloat(alturaUsuario);

     return alturaConvertida;
 }

 console.log(converteAltura())
