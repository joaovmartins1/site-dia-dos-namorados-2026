// 💖 CRIAR CORAÇÃO
function criarCoracao() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💖";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (Math.random() * 20 + 10) + "px";

  document.querySelector(".hearts").appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 4000);
}

setInterval(criarCoracao, 300);

// 💌 ABRIR / FECHAR ENVELOPE
function abrirCarta() {
  document.querySelector('.envelope').classList.toggle('aberto');
}

// 📸 CARROSSEL
let imagens = [
  "img/foto1.jpg",
  "img/foto2.jpg",
  "img/foto3.jpg"
];

let index = 0;

function atualizarImagem() {
  document.getElementById("imagem").src = imagens[index];
}

// 🔥 IMPORTANTE: inicia a primeira imagem
atualizarImagem();

function avancar() {
  index = (index + 1) % imagens.length;
  atualizarImagem();
}

function voltar() {
  index = (index - 1 + imagens.length) % imagens.length;
  atualizarImagem();
}