// Meia-noite de 1º de janeiro de 2027, no horário do computador (mês 0 = janeiro)
// Para testar a virada, troque false por true (a contagem começa em 10 segundos)
const TESTE = false;
const anoNovo = TESTE
  ? new Date(Date.now() + 10000)
  : new Date(2027, 0, 1, 0, 0, 0);

function atualizarDigitos(id, valor) {
  const area = document.getElementById(id);
  const texto = String(valor).padStart(2, "0");

  // Cria ou remove casas conforme a quantidade de dígitos
  while (area.children.length < texto.length) {
    const casa = document.createElement("div");f
    casa.className = "casa";
    area.appendChild(casa);
  }
  while (area.children.length > texto.length) {
    area.firstChild.remove();
  }

  [...texto].forEach((digito, i) => {
    const casa = area.children[i];
    if (casa.dataset.valor === digito) return; // não mudou, não anima

    const antigo = casa.lastElementChild;
    casa.dataset.valor = digito;

    const novo = document.createElement("div");
    novo.className = "numero";
    novo.textContent = digito;
    casa.replaceChildren(novo);

    if (antigo) {
      antigo.className = "numero saindo";
      novo.classList.add("entrando");
      casa.prepend(antigo);
    }
  });
}

function atualizarContagem() {
  const falta = Math.max(0, anoNovo - new Date());
  const total = Math.ceil(falta / 1000);

  atualizarDigitos("ano", total === 0 ? 2027 : 2026);
  atualizarDigitos("dias", Math.floor(total / 86400));
  atualizarDigitos("horas", Math.floor(total / 3600) % 24);
  atualizarDigitos("minutos", Math.floor(total / 60) % 60);
  atualizarDigitos("segundos", total % 60);

  if (total === 0) {
    document.getElementById("titulo").textContent = "Feliz Ano Novo!";
    clearInterval(relogio);
    iniciarFogos();
  }
}

// ===== Fogos de artifício =====
const canvas = document.getElementById("fogos");
const ctx = canvas.getContext("2d");
let particulas = [];

function ajustarTela() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", ajustarTela);
ajustarTela();

function explodir() {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height * 0.6;
  const cor = `hsl(${Math.random() * 360}, 100%, 65%)`;

  for (let i = 0; i < 80; i++) {
    const angulo = Math.random() * Math.PI * 2;
    const forca = Math.random() * 5 + 1;
    particulas.push({
      x, y, cor,
      vx: Math.cos(angulo) * forca,
      vy: Math.sin(angulo) * forca,
      vida: 1
    });
  }
}

function animarFogos() {
  // Apaga aos poucos o quadro anterior, deixando um rastro
  ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.globalCompositeOperation = "source-over";

  particulas = particulas.filter((p) => p.vida > 0);

  particulas.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.98;
    p.vy = p.vy * 0.98 + 0.05; // gravidade
    p.vida -= 0.012;

    ctx.globalAlpha = Math.max(0, p.vida);
    ctx.fillStyle = p.cor;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.globalAlpha = 1;
  requestAnimationFrame(animarFogos);
}

function iniciarFogos() {
  explodir();
  setInterval(explodir, 600);
  animarFogos();
}

const relogio = setInterval(atualizarContagem, 250);
atualizarContagem();
