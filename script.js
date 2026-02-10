const messages = [
"Sofía, eres mi lugar favorito ❤️",
"Amarte es lo más fácil que he hecho",
"Sofi, contigo todo tiene sentido ✨",
"Gracias por existir, amor",
"Tu sonrisa es mi paz 🌸",
"Elegirte todos los días es mi decisión favorita",
"Sofía, te amo profundamente",
"Contigo quiero todo, siempre 💖",
"Eres hogar, calma y amor",
"Prometo cuidarte siempre 🫶",
"Que la vida nos encuentre juntos",
"Mi corazón es tuyo, Sofi"
];

const poem = `
Sofía,
no llegaste a cambiar mi vida,
llegaste a darle sentido.

Eres la calma en mis días,
la sonrisa que siempre busco,
el amor que quiero cuidar.

Si el mundo se detiene,
yo sigo contigo.
Si todo cambia,
yo te elijo.

Siempre tú,
siempre nosotros.
❤️
`;


function createMessage() {
const msg = document.createElement("div");
msg.classList.add("message");
msg.innerText = messages[Math.floor(Math.random() * messages.length)];
msg.style.left = Math.random() * 80 + "vw";
msg.style.top = Math.random() * 70 + "vh";
document.getElementById("floating-messages").appendChild(msg);
setTimeout(() => msg.remove(), 6000);
}

function createHeart() {
const heart = document.createElement("div");
heart.classList.add("heart");
heart.innerText = "❤️";
heart.style.left = Math.random() * 100 + "vw";
heart.style.animationDuration = (5 + Math.random() * 4) + "s";
document.getElementById("hearts").appendChild(heart);
setTimeout(() => heart.remove(), 8000);
}

function showPoem(text, delay) {
setTimeout(() => {
const box = document.createElement("div");
box.classList.add("poem");
box.innerText = text;
document.body.appendChild(box);
setTimeout(() => box.classList.add("show"), 300);
}, delay);
}

/* Animaciones */
setInterval(createMessage, 900);
setInterval(createHeart, 500);

/* Secuencia emocional */
showPoem(poem, 4000);

/* Música con fade-in al primer clic */
document.addEventListener("click", () => {
const music = document.getElementById("music");
music.volume = 0;
music.play();

const fade = setInterval(() => {
if (music.volume < 0.4) {
music.volume += 0.02;
} else {
clearInterval(fade);
}
}, 200);
}, { once: true });
