
                ////OBEJTOS////
// para solicitar a variavél e chamar apenas uma propiedade usa-se

let carro = {
    marca: 'corola',
    ano: 2020,
 }

 console.log(carro['ano']);


// para alterar algum valor de propiedade usa-se  variavel.propiedade = novo valor
 let pessoa = {
    nome: 'kaique',
    idade: 0.0,
 }

pessoa.nome= 'eloi';
 console.log(pessoa);


        ////ARRAYS////

       // array homogêneo com elementos do mesmo tipo: string
   const frutas = ['Maçã', 'Banana', 'Laranja'];
   // array homogêneo com elementos do mesmo tipo: número
   const numeros = [1, 2, 3, 4, 5];
   // array heterogêneo com elementos de tipos diferentes
   const misturado = ['Olá', 10, true];
   // array vazio com tamanho 0.
    const carros = [];

     const fruta1 = ['Maçã', 'Banana', 'Laranja'];

   // Acessando o primeiro elemento (índice 0)
   const primeiraFruta = fruta1[0];
    console.log(primeiraFruta); // "Maçã"
 
   // Acessando um elemento específico
   const segundaFruta = fruta1[1];
   console.log(segundaFruta); // "Banana"

    // Modificando o valor do segundo elemento
   fruta1[1] = 'Morango';
   console.log(fruta1); // ['Maçã', 'Morango', 'Laranja']

   // adicionando elementos a ultima posição  com .puhs//

   fruta1.push('laranja');

   console.log(fruta1)

   // removendo o ultimo elemento utilizando .pop//

   fruta1.pop()
   console.log(fruta1);


   // o metodo shift() remove o primeiro elemento e o retorna //
   const fruta1 = ['Maçã', 'Banana', 'Laranja'];
   let novasFrutas =fruta1.shift();
   console.log(novasFrutas);

   // .unishit() adicona um ou mais elemnetos no inicio do array//
   const fruta1 = ['Maçã', 'Banana', 'Laranja'];
   fruta1.unshift('uva', 'pera', 'kiwi');
   console.log(fruta1)

   //.slice( inicio,fim) acesssa o elemto 1 e penultimo excluindo o primeiro elemento[0] e ultimo [x]//

   fruta1.slice(1)
   console.log(fruta1) // retorna macã e banana

   //.splice() é utilizado para remover elemntos de um array e retornando eles //
   fruta1.splice(1,2) //retorna  apenas banana pois ele remove os elementos a partir do indice 1 e 2 significa a quantidade a ser removida após esse numero//

   //.concat(outro array) agrupa 2 array em um unico 
   //.sort() ordena os elemntos por padrão em crescente mas é preciso dar uma função de comparação como parametro para personalizar a ordenação//

    //arrayde objetos
   constpessoas=[
   {nome:'Ana',idade:30},
   {nome:'João',idade:25},
   {nome:'Maria',idade:35},
    ];

    /*Ordenaroarraydeobjetoscombasenaidade,domaisnovoaomaisvelho*/
  pessoas.sort((a,b)=>a.idade-b.idade);
 //Imprimeoarrayordenado
    console.log(pessoas);

    //.length percoore todo array e retorna a qauntidade de elementos presentes

    let frutas2 = [ 'maça', 'uva ', 'pera'];
    console.log(frutas2.length) //retorna 3


    //laço for of percorre o valor dos objetos iteravéis ou seja acessa cada valor de uma string,array etc

let frutas10 = ['banana', 'maçã', 'uva', 'kiwi' ]

for(frutasEmLinha of frutas10){
    console.log(frutasEmLinha)
}

// forEach() intera sobre cada elemnto do array e executta uma funçao de xamada sobre ele
const carros10 = ['Argo', 'Onix', 'Kwid', 'Gol'];

  carros10.forEach((carro) =>
 
 console.log(carro)
  );
