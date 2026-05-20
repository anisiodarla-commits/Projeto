function saudarUsuario(nome) {
    return `Olá, ${nome}, seja bem vindo ao curso de Web Design!`;
}

function exercicio1() {
    let nome = prompt("Digite seu nome:");
    alert(saudarUsuario(nome));
}


let taxaConversao = 1.609;

function converterMilhasParaKm(milhas) {
    return milhas * taxaConversao;
}

function exercicio2() {
    let milhas = Number(prompt("Digite o valor em milhas:"));
    alert(`Resultado: ${converterMilhasParaKm(milhas)} km`);
}


function verificarMaioridade(idade) {
    if (idade >= 18) {
        return true;
    } else {
        return false;
    }
}

function exercicio3() {
    let idade = Number(prompt("Digite sua idade:"));

    if (verificarMaioridade(idade)) {
        alert("Você é maior de idade");
    } else {
        alert("Você é menor de idade");
    }
}


function calcularPrecoFinal(preco, desconto = 10) {
    let valorDesconto = preco * (desconto / 100);
    let precoFinal = preco - valorDesconto;

    return precoFinal;
}

function exercicio4() {
    let preco = Number(prompt("Digite o preço do produto:"));
    let desconto = Number(prompt("Digite o desconto (%):"));

    if (desconto === 0) {
        desconto = 10;
    }

    alert(`Preço final: R$ ${calcularPrecoFinal(preco, desconto)}`);
}


function manipularTexto(texto) {
    return {
        maiusculas: texto.toUpperCase(),
        minusculas: texto.toLowerCase(),
        totalCaracteres: texto.length
    };
}

function exercicio5() {
    let texto = prompt("Digite um texto:");

    let resultado = manipularTexto(texto);

    alert(
        `MAIÚSCULAS: ${resultado.maiusculas}
minúsculas: ${resultado.minusculas}
Total de caracteres: ${resultado.totalCaracteres}`
    );
}