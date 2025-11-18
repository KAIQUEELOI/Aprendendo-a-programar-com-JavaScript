/** UsandoCommonJS,crieummóduloquecontémfunçõesmatemáticasbásicas(soma,subtração,
 multiplicação, divisão) e exponenciação. Em seguida, utilize essas funções em outro arquivo */

 function somaEmCinco(n){
    return n + 5

 }

 function subtraçãoEmCinco(n2){
    return n2 - 5
 }

 function multiplicaPorCinco(n3){
    return n3 * 5
 }

 function dividiPorDois(n4){
    if (n4 <= 0) return "erro: divisao por zero ou numero negativo"
    return n4/2
 }

 function exponeciar(base, exp){
    return Math.pow(base, exp)
 }

 module.exports = {
  somaEmCinco,
  subtracaoEmCinco,multiplicar,dividir,exponenciar
};