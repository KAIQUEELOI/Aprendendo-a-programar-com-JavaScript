/**Implementeumafunçãoquerecebeumtítulodefilmecomoparâmetroebuscanalistadefilmes
 do exercício 9. A função deve retornar uma mensagem informando se o filme foi encontrado
 ou não na lista. Exiba o resultado da busca no console.*/

let filmes = [ "super-homen","batman", "robin", "lanterna-verde","homen-aranha"] 
 let nomeBuscado = "batman"

 let resultado = filmes.filter(nome => nome.includes(nomeBuscado))

 console.log(resultado);