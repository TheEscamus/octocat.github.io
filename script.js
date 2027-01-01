// Troque o caminho para escolher outra faixa dentro de assets/music.
const MUSIC_URL = "assets/music/natal.mpeg";
const MUSIC_VOLUME = 0.35;

const scene = document.querySelector(".scene");
const envelopeButton = document.querySelector("#envelope-button");
const envelopeLabel = document.querySelector(".envelope-label");
const letter = document.querySelector("#letter");
const closeButton = document.querySelector("#close-letter");
const music = document.querySelector("#background-music");

let isOpen = false;
music.volume = MUSIC_VOLUME;

function playMusic() {
    music.play().catch((error) => {
        if (error.name !== "AbortError" || isOpen) {
            console.error(`Não foi possível tocar ${MUSIC_URL}:`, error);
        }
    });
}

function openLetter() {
    if (isOpen) return;

    isOpen = true;
    scene.classList.add("is-open");
    envelopeButton.setAttribute("aria-expanded", "true");
    envelopeLabel.textContent = "Carta aberta! Feche no ×";
    letter.setAttribute("aria-hidden", "false");
    letter.removeAttribute("inert");
    closeButton.focus({ preventScroll: true });

    if (MUSIC_URL) {
        music.src = MUSIC_URL;
        music.currentTime = 0;
        playMusic();
    }
}

function closeLetter() {
    if (!isOpen) return;

    isOpen = false;
    scene.classList.remove("is-open");
    envelopeButton.setAttribute("aria-expanded", "false");
    envelopeLabel.textContent = "Clique no envelope para abrir";
    letter.setAttribute("aria-hidden", "true");
    letter.setAttribute("inert", "");
    music.pause();
    music.currentTime = 0;
    envelopeButton.focus({ preventScroll: true });
}

envelopeButton.addEventListener("click", openLetter);
closeButton.addEventListener("click", closeLetter);
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLetter();
});