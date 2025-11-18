//* Escreva um programa que solicite ao usuário um número positivo e exiba todos os números ímpares de 0 até o número informado (use o laço de repetição for). *// 
const entrada19 = parseInt(prompt("Escreva um número natural > 0:"), 10);

if (isNaN(entrada19) || entrada19 < 0) {
  console.log("Por favor, informe um número natural (>= 0).");
} else {
  const M = entrada19;
  
  for (let i = 1; i <= M; i++) {
    if (i % 2 !== 0) { 
      console.log(i);
    }
  }
}