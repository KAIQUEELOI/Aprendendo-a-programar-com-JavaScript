 //esse é um exemplo de exportaçao de funçao para realizar consulta acesse import.js 
 
 export function somarNumeros(n){
    let a = n * 5;
    let b = n + 5;

    return  [a,b];
}
console.log(somarNumeros());