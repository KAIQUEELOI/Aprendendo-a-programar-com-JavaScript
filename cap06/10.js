/** Escreva um programa que solicite ao usuário um número positivo e exiba todos os números
 pares de 0 até o número informado (use o laço de repetição while). */

const entrada19 = parseInt(prompt("Escreva um número natural > 0:"), 10);

if (isNaN(entrada19) || entrada19 < 0) {
  console.log("Por favor, informe um número natural (>=0).");
} else {
  const M = entrada19;
  let contador = 0;

  while (contador <= M) {
    if (contador % 2 === 0) {
      console.log(contador);
    }
    contador++;
  }
}