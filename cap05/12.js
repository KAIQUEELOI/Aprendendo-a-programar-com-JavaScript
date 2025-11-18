// Crie um programa que calcule o fatorial de um número fornecido pelo usuário. // 

const entrada19 = parseInt(prompt("Escreva um número natural ≥ 0:"), 10);

if (isNaN(entrada19) || entrada19 < 0) {
  console.log("Erro: por favor informe um número natural (0 ou maior).");
} else {
  const F = entrada19;
  let fatorial = 1;

  if (F === 0) {
    console.log(`O fatorial de ${F} é 1.`);
  } else {
    for (let i = 1; i <= F; i++) {
      fatorial *= i;
    }
    console.log(`O fatorial de ${F} é ${fatorial}.`);
  }
}