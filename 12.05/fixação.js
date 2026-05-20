window.onload = () => {
    
    // Exercício 1: Validador de Acesso
    document.getElementById('btnEx1').onclick = () => {
        // O prompt cria a caixa para digitar
        let idade = prompt("Digite a sua idade:");
        let possuiAutorizacao = false; // Você pode mudar para true para testar

        if (idade >= 18 || possuiAutorizacao) {
            alert("Acesso concedido para a idade: " + idade);
        } else {
            alert("Acesso negado");
        }
    };

    // Exercício 2: Calculadora de Desconto
    document.getElementById('btnEx2').onclick = () => {
        let valorCompra = prompt("Digite o valor da compra:");
        // Convertemos o texto digitado em número
        valorCompra = parseFloat(valorCompra);
        
        let valorFinal;
        if (valorCompra > 500) {
            valorFinal = valorCompra * 0.85;
        } else if (valorCompra >= 200) {
            valorFinal = valorCompra * 0.95;
        } else {
            valorFinal = valorCompra;
        }
        alert("O valor final com desconto é: R$ " + valorFinal.toFixed(2));
    };

    // Exercício 3: Sistema de Notas
    document.getElementById('btnEx3').onclick = () => {
        let n1 = parseFloat(prompt("Digite a nota 1:"));
        let n2 = parseFloat(prompt("Digite a nota 2:"));
        let n3 = parseFloat(prompt("Digite a nota 3:"));
        let media = (n1 + n2 + n3) / 3;

        if (media >= 7) alert("Aprovado! Média: " + media.toFixed(1));
        else if (media >= 5) alert("Recuperação! Média: " + media.toFixed(1));
        else alert("Reprovado! Média: " + media.toFixed(1));
    };

    // Exercício 4: Desafio do Tema
    document.getElementById('btnEx4').onclick = () => {
        let horaAtual = prompt("Que horas são? (0-23)");
        if (horaAtual >= 6 && horaAtual <= 12) alert("Bom dia! Tema Claro ativado");
        else if (horaAtual >= 13 && horaAtual <= 18) alert("Boa tarde! Tema Laranja ativado");
        else alert("Boa noite! Tema Escuro ativado");
    };
};