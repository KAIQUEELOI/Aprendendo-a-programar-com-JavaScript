/**Utilize a lista de filmes do exercício 9 e exiba no console cada um dos filmes informados usando
 umfor tradicional. */

 // Lista de filmes criada no exercício anterior
let nomesFilmes = [];

// Solicita os nomes dos 5 filmes
for (let i = 0; i < 5; i++) {
  let nome = prompt(`Digite o nome do filme ${i + 1}: `);
  nomesFilmes.push(nome);

  //.puhs  armazena os "dados"
}

// Exibe todos os filmes de uma vez (array completo)
console.log("Os filmes digitados foram: ");
console.log(nomesFilmes);

// Exibe cada filme individualmente 
console.log("Filmes listados individualmente:");
for (let i = 0; i < nomesFilmes.length; i++) {
  console.log(nomesFilmes[i]);
}