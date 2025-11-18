/*Crie um objeto produto com as propriedades nome, preco e quantidade. Em seguida, calcule e
 imprima o valor total do estoque (preço * quantidade). */

 const suplemento = {
    nome: 'Whey Protein',
    preco: 100,
    quantidade: 20,
 };

 let valorTotal = suplemento.quantidade * suplemento.preco

 console.log('O valor total da mercadoria é ',valorTotal+'$')