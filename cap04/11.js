/**
 * . Escreva um programa que solicite ao usuário um número e converta-o para número usando
 parseInt(). Em seguida, exiba o número convertido no console.

 OBS: SERÁ EXECUTADO NO BUN
 */

  
  export function converteEmNumero(){
    let numero = prompt("digite um número:");
    return parseInt(numero)
  }
  console.log(converteEmNumero());
