// Espera a pagina carregar por completo
window.onload = function() {

    // 1. Alternar entre Tema Claro e Escuro
    var botaoTema = document.getElementById("btn-tema");
    
    botaoTema.onclick = function() {
        // Liga/desliga a classe css no body
        document.body.classList.toggle("modo-escuro");
    };

    // 2. Validacao e Simulacao do Formulario
    var formulario = document.getElementById("meuFormulario");

    formulario.onsubmit = function(evento) {
        // Impede a pagina de recarregar ao clicar em enviar
        evento.preventDefault();

        // Pega os valores digitados pelo usuario
        var campoNome = document.getElementById("nome").value;
        var campoEmail = document.getElementById("email").value;
        var campoMensagem = document.getElementById("mensagem").value;

        // Validacao de campos vazios
        if (campoNome == "" || campoEmail == "" || campoMensagem == "") {
            alert("Erro: Preencha todos os campos do formulário!");
            return; // Interrompe o envio
        }

        // Validacao manual de formato de e-mail (precisa ter @ e um ponto)
        if (campoEmail.indexOf("@") == -1 || campoEmail.indexOf(".") == -1) {
            alert("Erro: Digite um e-mail válido!");
            return; // Interrompe o envio
        }

        // Se passar por todas as validacoes, simula o sucesso
        alert("Mensagem enviada com sucesso!");
        
        // Limpa os campos apos o envio
        formulario.reset();
    };
};