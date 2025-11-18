/*Faça um programa que converte uma temperatura de Celsius para Fahrenheit ou vice-versa,
 dependendo da escolha do usuário. */
 
 const entrada8 = prompt("digite: 1 para Celcius => Faherenheit e 2 para Fahrenheit => Celcius");
const escolha = Number(entrada8) ;
const entrada9 = prompt("digite a temperatura que voce deseja converter =>>");
const temp =Number(entrada9);


const conver1= temp + 273
const conver2= temp - 273


if (escolha === 1)
{
    console.log("sua nova temperatura é", conver1,"F");
} else {
    console.log("sua nova temperatura é", conver2,"C");
}