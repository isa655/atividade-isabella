//Isabella Pinheiro
// - Arrays em JavaScript

// Nível 1 — Básico
//1. Lista de nomes
let alunos = ["Sarah", "Elisa", "Anabelle", "Ana", "Manuella"];
console.log(alunos);
console.log(alunos[0]);
console.log(alunos[4]);

//2. Lista de frutas
let frutas = [Maçã, Banana, Laranja, Abacaxi];
console.log(frutas[0]);
console.log(frutas[1]);
console.log(frutas[2]);
console.log(frutas[3]);

//3. Acessando posições
let cores = ["Vermelho", "Roxo", "Amarelo", "Verde", "Azul"];
console.log(cores[0]);
console.log(cores[2]);
console.log(cores[4]);

//4. Alterando um valor
let produtos = ["Pastel", "Suco", "Coxinha"];
produtos[1] = "Refrigerante";
console.log(produtos);

//5. Quantidade de elementos
let cidades = ["Valinhos", "Vinhedo", "Campinas", "Sorocaba", "Itanhaém"];
console.log(cidades.length);


//Nível 2 — Manipulação de arrays
//6. Adicionando no final
let jogos = ["Destiny", "The Sims", "Minecraft"];
jogos.push("Roblox");
console.log(jogos);

//7. Adicionando no início
let matérias = ["Matemática", "Ciências", "História"];
matérias.unshift("Geografia");
console.log(matérias);

//8. Removendo o último item
let cantina = ("Salgado", "Refrigerante", "Broownie", "Suco");
cantina.pop();
console.log(cantina);

//9. Removendo o primeiro item
let nomesAlunos = ["Vinícius", "Stéfan", "Gustavo", "Caio"]
nomesAlunos.shift();
console.log(nomesAlunos)

//10. Lista atualizada
let comidas = ["Pastel", "Suco", "Coxinha", "Chocolate"];
comidas.push("Pão de Queijo");
comidas.shift();
comidas[2] = "Esfirra";
console.log(comidas);
console.log(comidas.length);


//Nível 3 — Percorrendo arrays com for
//11. Mostrando todos os alunos
let alunos2 = ["Julia", "Maria", "Camila", "Amanda", "Melissa"];
for (let i = 0; i <alunos2.length; i++) {
    console.log(alunos2[i])
}

//12. Lista numerada
let filmes = ["Avatar", "Vingadores", "Titanic", "Star Wars", "O Senhor dos Anéis"];
for (let i = 0; i < filmes.length; i++) {
console.log((i + 1) + "- " + bandas[i]);
}

//13. Produtos da cantina
let produtosCantina = ["Pastel", "Suco", "Coxinha", "Chocolate", "Pão"];
for (let i = 0; i < produtosCantina.length; i++) {
    console.log("Produto " + (i + 1) + ": " + produtosCantina[i]);
}

//14. Notas dos alunos
let notas = [8.5, 7.0, 9.5, 6.0, 10.0];
for (let i = 0; i < notas.length; i++) {
    console.log(notas[i])
}

//15. Verificando presença
let alunosPresentes = ["Ananda", "Bruno", "Carlos", "Diana", "Eduardo"];
for (let i = 0; i < alunosPresentes.length; i++) {
    console.log(alunosPresentes[i] + " está presente.");
}
//Exercício 16

const numeros = [1, 2, 3, 4, 5];
let soma = 0;
for (let i = 0; i < numeros.length; i++){
soma = soma + numeros[i];
}
console.log('A soma é: ' + soma);

//Exercício 17
const notas = [7.5, 8, 6, 9.5];
let soma = 0;

for (let i = 0; i < notas.length; i++) {
soma = soma + notas[i];
}
const media = soma / notas.length;
console.log('A média é: ' + media);

//Exercício 18

const numeros = [1, 2, 3, 4, 5];
let maior = numeros[0];
for (let i = 1; i < numeros.length; i++) {
if (numeros[i] > maior) {
maior = numeros[i];
}
}
console.log('O maior número é: ' + maior);

//Exercício 19

const numeros = [17, 23, 5, 42, 9];
let menor = numeros[0];
for (let i = 1; i < numeros.length; i++) {
if (numeros[i] < menor) {
menor = numeros[i];
}
}
console.log('O menor número é: ' + menor);

//Exercício 20

const numeros = [4,7,12,9,6,3,20,15];
let contador = 0;
for (let i = 0; i < numeros.length; i++) {
if (numeros[i] % 2 === 0) {
contador++;
}
}
console.log('a quantidade de números pares é: ' + contador);
//Exercício 21

let notas = [7.5, 8, 6, 9.5];
for (let i = 0; i < notas.length; i++) {
if (notas[i] >= 6) {
console.log('aprovado');
} else {
console.log('reprovado');
}
}

//Exercício 22

let produtos = ["Pastel", "Suco", "Coxinha", "Chocolate"];
let produtoBuscado = "Coxinha";
let encontrado = false;
for (let i = 0; i < produtos.length; i++) {
if (produtos[i] === produtoBuscado) {
encontrado = true;
}
}
if (encontrado) {
console.log('produto encontrado');
} else {
console.log('produto não encontrado');
}

//Exercício 23

let notas = [7.5, 8, 6, 9.5];
let notabaixa = false;
for (let i = 0; i < notas.length; i++) {
if (notas[i] < 6) {
notabaixa = true;
}
}
if (notabaixa) {
console.log('existe nota baixa');
} else {
console.log('não existe nota baixa');
}

//Exercício 24 

const notas = [9, 5, 7, 8, 4, 7];
let contador = 0;

for (let i = 0; i < notas.length; i++) {
if (notas[i] >= 7) {
contador = contador + 1;
}
}
console.log("notas boas: " + contador);

//Exercício 25

let tarefas = [
"Falar bem do Mamprim",
"Falar bem do Eduardo",
"Falar bem do Thiago",
"Falar bem do Marcelo",
"Falar bem da Lidia"
];
console.log("===Lista original===");
for (let i = 0; i < tarefas.length; i++) {
console.log(tarefas[i]);
}
tarefas.push("Tomar água");
console.log("===Lista atualizada===");
for (let i = 0; i < tarefas.length; i++) {
  console.log(tarefas[i]);
}

//Desafio

let produtos = ["Pastel","Suco","Coxinha","Chocolate","Pão de Queijo"];
console.log("===Lista original===");
for (let i = 0; i < produtos.length; i++) {
console.log(produtos[i]);
}
produtos.push("Refrigerante");
let remover = produtos.shift();
produtos[1] = "Leite";
console.log("===Lista atualizada===");
for (let i = 0; i < produtos.length; i++) {
console.log(produtos[i]);
}
console.log("Quantidade de produtos: " + produtos.length);
letprodutoBuscado = "Coxinha";
let encontrado = false;
for (let i = 0; i < produtos.length; i++) {
if (produtos[i] === produtoBuscado) {
encontrado = true;
} 
}
if (encontrado) {
console.log('produto encontrado');
} else {
console.log('produto não encontrado');
}
