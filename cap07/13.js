/**Crie uma nova lista a partir da lista de filmes do exercício 9, utilizando o método filter,
 para incluir apenas dois filmes que você recomendaria aos amigos. Exiba a lista de filmes
 recomendados no console. */
let filmes = [ "batman", "homen-aranha", "super-homen", "lanterna-verde", "robin"] 

let novaLista = filmes.filter(filme => filme === "batman" || filme === "super-homen")

console.log(novaLista)