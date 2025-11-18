/*Crie uma função que recebe um nome completo do usuário e imprime o primeiro e último
 nome. */

 const nomeCompleto = 'jose silva pinheiro'

 function primeiroEultimoNome(nomeCompleto){
  let separaNome = nomeCompleto.split(" ");
  let primeiroNome = separaNome[0];
  const ultimoNome = separaNome[separaNome.length -1];

  return[primeiroNome, ultimoNome]
 }

 console.log(primeiroEultimoNome('jose silva pinheiro'));
