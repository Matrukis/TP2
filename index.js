const prompt = require('prompt-sync')();

const nome = prompt('Digite um nome: ');
const letra = prompt('Digite uma letra para pesquisar: ');

const maiusculo = texto => texto.toUpperCase();
const minusculo = texto => texto.toLowerCase();

const posicao = nome.indexOf(letra);

console.log(
`O nome digitado foi: ${nome}
A letra pesquisada foi: ${letra}
A posição da letra pesquisada foi: ${posicao}
O nome possui ${nome.length} caracteres
Todo o texto em maiúsculo: ${maiusculo(nome)}
Todo o texto em minúsculo: ${minusculo(nome)}

Aluno: ${nome}!`
);
