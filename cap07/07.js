/*Crie uma função que recebe um nome completo do usuário e imprime somente o primeiro
 nome. */

 const nomeCompleto = 'mario alencar sousa'

 function primeiroNome(nomeCompleto){
    let partes = nomeCompleto.split(' ');
    let primeiroNome = partes[0];
    return [primeiroNome]
 }

 console.log(primeiroNome('mario alencar sousa'))