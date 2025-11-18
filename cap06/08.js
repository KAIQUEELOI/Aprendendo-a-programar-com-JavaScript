/**Crie um programa que simula um restaurante. O usuário escolhe um prato do menu (opções:
 pizza, hambúrguer, salada, macarrão) usando a instrução switch. Para cada prato escolhido,
 exiba o preço e a descrição do prato. */

 const entrada15 = prompt("Escolha um prato PIZZA;FEIJOADA;CHURRASCO");


 const P1 = Number(entrada15) ;


switch(entrada15){
 case "PIZZA":
    console.log("pizza = 35$");
    console.log("pizza feita com ingredientes frescos e de alata qualidade");
break;


case " FEIJOADA":
    console.log("FEIJOADA = 19,90$");
    console.log("feijoada com linguiça,pedaços de porco,torresmo,farofa,arroz..");
    break


    case "CHURRASCO":
        console.log("RODIZIO DE CHURRASCO = 37,90$");
        console.log("carnes de alto nivel e de varias variedades para atender o gosto de todos");
        break
}