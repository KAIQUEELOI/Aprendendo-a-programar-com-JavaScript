/*Desenvolva um programa que receba o ano de nascimento de uma pessoa e informe se ela já é
 maior de idade ou não */

const dataDeNascimento = prompt("digite a sua data de nascimento:");
const nasci = Number(dataDeNascimento);


const idade = 2025 - nasci;


if(idade >= 18){
    console.log("você é maior de idade [] ");
} else(console.log("você é menor de idade "));
