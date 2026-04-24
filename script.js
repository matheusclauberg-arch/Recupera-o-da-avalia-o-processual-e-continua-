// BOTÃO
let botao = document.getElementById("botaoMensagem");

function mostrarMensagem() {
    let msg = document.getElementById("mensagem");
    msg.textContent = "🔥 Você clicou!";
}

if (botao) {
    botao.addEventListener("click", mostrarMensagem);
}

// FORMULÁRIO
let form = document.getElementById("formContato");

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        let nome = document.getElementById("nome").value;
        let resposta = document.getElementById("resposta");

        resposta.innerHTML = `✅ Obrigado, ${nome}!`;
    });
}

// ANIMAÇÃO NO CLIQUE DOS ÍCONES
let icones = document.querySelectorAll(".icone");

function animarClique(e) {
    let icone = e.target;

    icone.style.transform = "scale(1.5) rotate(20deg)";

    setTimeout(() => {
        icone.style.transform = "";
    }, 300);
}

icones.forEach(function(icone) {
    icone.addEventListener("click", animarClique);
});