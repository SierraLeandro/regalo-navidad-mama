
const openGift = document.getElementById("openGift");
const message = document.getElementById("message");
const gift = document.getElementById("gift");
const snow = document.getElementById("snow");

const envelope = document.getElementById("envelope");
const openLetter = document.getElementById("openLetter");
const letter = document.getElementById("letter");
const letterText = document.getElementById("letterText");

const memoriesIntro = document.getElementById("memoriesIntro");
const gallery = document.getElementById("gallery");
const showPhotos = document.getElementById("showPhotos");

const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");

let musicShouldResume = false;

openGift.addEventListener("click", () => {
    message.classList.remove("hidden");
    openGift.style.display = "none";
    gift.style.display = "none";
});

const carta = `Hola, mami. ❤️

Te amo con todo mi corazón. Este año ha sido maravilloso y, aunque sé que te he sacado tantas rabias, te he hecho renegar y probablemente te he quitado varios años de vida con mis ocurrencias, quiero que sepas que estoy muy agradecido de tenerte.

Esta Navidad te preparé este pequeño regalo. Sé que quizás no sea suficiente para todo lo que te mereces, porque, siendo sinceros, tu mayor regalo fui yo, tu hermoso hijo, y está difícil ganarle a semejante obra de arte JAJAJA. Bueno, tal vez hasta que te dé una nieta, pero entre tú y yo... eso está como difícil por ahora. Así que por el momento te toca conformarte conmigo, que tampoco estoy tan mal.

Fuera de bromas, hice esto con muchísimo cariño. Quería darte algo diferente, algo que pudieras guardar y recordar, porque a veces siento que no encuentro las palabras suficientes para agradecerte todo lo que haces por mí.

Sé que no siempre soy el hijo más fácil, que a veces me cuesta expresar lo que siento y que probablemente todavía me falta muchísimo por aprender. Pero quiero que tengas presente que te amo, que valoro cada esfuerzo, cada consejo, cada regaño (aunque a veces no lo parezca) y cada cosa que haces por mí.

Y quiero hacerte una promesa silenciosa: mis primeros 7 pagos irán para usted, mi viejita hermosa. No es una promesa por quedar bien, es algo que realmente quiero hacer. Quiero empezar a devolverte, aunque sea un poquito, todo lo que has hecho por mí. Quiero que algún día puedas ver que todo ese esfuerzo valió la pena y que tu hijo está saliendo adelante.

Espero que te guste este pequeño regalo. Tal vez no sea el regalo más caro ni el más grande, pero está hecho con todo mi corazón y con muchísimo amor para ti.

Gracias por aguantarme, por quererme incluso cuando soy un dolor de cabeza y por estar ahí.

Te amo muchísimo, mami. Nunca lo olvides.

Feliz Navidad, viejita hermosa. 🎄❤️`;

openLetter.addEventListener("click", () => {
    envelope.classList.add("open");
    openLetter.style.display = "none";

    backgroundMusic.volume = 0.35;

    backgroundMusic.play().then(() => {
        musicToggle.classList.remove("hidden");
    }).catch(() => {
        musicToggle.classList.remove("hidden");
        console.log("No se pudo iniciar la música.");
    });

    setTimeout(() => {
        letter.classList.remove("hidden");

        let i = 0;

        function escribir() {
            if (i < carta.length) {
                letterText.textContent += carta.charAt(i);
                i++;

                setTimeout(escribir, 22);
            } else {
                memoriesIntro.classList.remove("hidden");

                memoriesIntro.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }
        }

        escribir();
    }, 700);
});

showPhotos.addEventListener("click", () => {
    gallery.classList.remove("hidden");

    gallery.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

musicToggle.addEventListener("click", () => {
    backgroundMusic.muted = !backgroundMusic.muted;

    musicToggle.textContent = backgroundMusic.muted
        ? "🔇 Música desactivada"
        : "🔊 Música activada";
});

document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        musicShouldResume = !backgroundMusic.paused;
        backgroundMusic.pause();
    } else if (musicShouldResume) {
        backgroundMusic.play().catch(() => {});
    }
});

window.addEventListener("pagehide", () => {
    musicShouldResume = !backgroundMusic.paused;
    backgroundMusic.pause();
});

function createSnowflake() {
    const flake = document.createElement("span");

    flake.classList.add("snowflake");
    flake.textContent = "❄";
    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = (Math.random() * 12 + 8) + "px";
    flake.style.animationDuration = (Math.random() * 5 + 5) + "s";

    snow.appendChild(flake);

    setTimeout(() => {
        flake.remove();
    }, 10000);
}

setInterval(createSnowflake, 300);

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .catch(error => {
                console.error("Error al registrar la aplicación:", error);
            });
    });
}
