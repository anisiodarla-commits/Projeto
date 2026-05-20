document.getElementById('1').onclick = () => {
    let nome = prompt("Nome:");
    alert("Olá " + nome + ", bem vindo!");
};

document.getElementById('2').onclick = () => {
    let n1 = Number(prompt("N1:"));
    let n2 = Number(prompt("N2:"));
    alert("Soma: " + (n1 + n2));
};

document.getElementById('3').onclick = () => {
    let ano = prompt("Ano nascimento:");
    alert("Idade: " + (2026 - ano));
};

document.getElementById('4').onclick = () => {
    let a = Number(prompt("Nota 1:"));
    let b = Number(prompt("Nota 2:"));
    let c = Number(prompt("Nota 3:"));
    let m = (a + b + c) / 3;
    alert("Média: " + m.toFixed(1) + (m >= 7 ? " - Aprovado" : " - Reprovado"));
};

document.getElementById('5').onclick = () => {
    let n = prompt("Número:");
    alert(n % 2 === 0 ? "Par" : "Ímpar");
};

document.getElementById('6').onclick = () => {
    let p = prompt("Peso:");
    let a = prompt("Altura:");
    alert("IMC: " + (p / (a * a)).toFixed(2));
};

document.getElementById('7').onclick = () => {
    let c = prompt("Celsius:");
    alert("Fahrenheit: " + (c * 1.8 + 32));
};