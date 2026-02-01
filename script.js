let messageIndex = 0;

const messages = [
  "nooo😭",
  "sei sicura?",
  "Isaaaa",
  "Isa PD",
  "eddaiiii...",
  "mi spezzi il cuore💔",
  "ultima possibilità😤",
  "ora ti picchio",
  "guarda che ti sto fissando 👀",
  "lo sai che vuoi dire sì",
  "sto venendo a prenderti",
  "Non farmi diventare cattivo 😤",
  "Ora ti vengo a cercare",
  "Attenta che ti mordo...forte",
  "Un altro NO e scateno il caos",
  "Sto contando fino a 3…",
  "Non farmi usare lo sguardo del gattino che abbiamo come sticker",
  "Questo NO verrà ricordato",
  "Dai, siamo onesti",
  "Il bottone YES è molto carino",
  "Guarda come cresce",
  "Ricorda qualcos'altro 👀"
];


const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const hint = document.getElementById("hint");
const playground = document.getElementById("playground");

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function moveNoButton() {
  const pad = 10;
  const area = playground.getBoundingClientRect();
  const btn = noBtn.getBoundingClientRect();

  const maxX = Math.max(pad, area.width - btn.width - pad);
  const maxY = Math.max(pad, area.height - btn.height - pad);

  const x = randomInt(pad, Math.floor(maxX));
  const y = randomInt(pad, Math.floor(maxY));

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  noBtn.style.right = "auto";
  noBtn.style.bottom = "auto";
}

function growYesButton() {
  const style = window.getComputedStyle(yesBtn);
  const currentSize = parseFloat(style.fontSize);
  yesBtn.style.fontSize = `${currentSize * 1.15}px`;
}

noBtn.addEventListener("click", () => {
  hint.textContent = messages[messageIndex];
  noBtn.textContent = messages[messageIndex];

  messageIndex = (messageIndex + 1) % messages.length;

  growYesButton();
  moveNoButton();
});

yesBtn.addEventListener("click", () => {
  window.location.href = "yes_page.html";
});
