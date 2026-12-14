
/* =================================
   KONFIGURASI
================================= */

// Ganti dengan nomor WhatsApp kamu
const NOMOR_WA = "6282112577400":

/* =================================
   AMBIL ELEMEN HTML
================================= */

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openBtn");

const continueBtn = document.getElementById("continueBtn");

const answerButtons = document.querySelectorAll(".answer");

const whatsappBtn = document.getElementById("whatsappBtn");
const emailBtn = document.getElementById("emailBtn");
const replayBtn = document.getElementById("replayBtn");

let selectedAnswer = "";
let musicPlaying = false;
let opened = false;


/* =================================
   PINDAH HALAMAN
================================= */

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const target = document.getElementById(pageId);

    if (target) {
        target.classList.add("active");
    }

    window.scrollTo(0, 0);
}


/* =================================
   MUSIK
================================= */

async function playMusic() {

    try {
        await music.play();

        musicPlaying = true;
        musicBtn.textContent = "♫ Music ON";

    } catch (error) {

        musicPlaying = false;
        musicBtn.textContent = "♫ Music OFF";

    }

}

musicBtn.addEventListener("click", async () => {

    if (musicPlaying) {

        music.pause();
        musicPlaying = false;
        musicBtn.textContent = "♫ Music OFF";

    } else {

        await playMusic();

    }

});


/* =================================
   BUKA AMPLOP
================================= */

async function openEnvelope() {

    if (opened) return;

    opened = true;

    envelope.querySelector(".envelope")
        .classList.add("open");

    await playMusic();

    setTimeout(() => {

        showPage("letterPage");

    }, 1300);

}

openBtn.addEventListener("click", openEnvelope);

envelope.addEventListener("click", openEnvelope);


/* =================================
   LANJUT KE PERTANYAAN
================================= */

continueBtn.addEventListener("click", () => {

    showPage("questionPage");

});


/* =================================
   PILIH JAWABAN
================================= */

answerButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectedAnswer = button.dataset.answer;

        document.getElementById("chosenAnswer")
            .textContent = selectedAnswer;

        const title = document.getElementById("resultTitle");
        const message = document.getElementById("resultMessage");

        if (selectedAnswer.includes("Iya")) {

            title.textContent = "You Made My Day! ❤️";

            message.textContent =
                "Terima kasih sudah memberiku kesempatan. " +
                "Aku berharap kita bisa saling mengenal lebih jauh " +
                "dan membuat banyak kenangan indah bersama.";

        } else if (selectedAnswer.includes("pikir")) {

            title.textContent = "Take Your Time! 🤍";

            message.textContent =
                "Nggak perlu terburu-buru. Ambil waktu yang kamu " +
                "butuhkan. Aku akan menghargai keputusanmu.";

        } else {

            title.textContent = "Thank You For Being Honest 🤍";

            message.textContent =
                "Terima kasih sudah jujur. Aku menghargai " +
                "keputusanmu dan semoga kamu selalu bahagia.";

        }

        showPage("resultPage");

    });

});


/* =================================
   PESAN JAWABAN
================================= */

function createMessage() {

    return (
        "HALO! ADA JAWABAN BARU 💌\n\n" +
        "Jawaban: " + selectedAnswer + "\n\n" +
        "Website: A Letter For You\n\n" +
        "Terima kasih sudah mengisi website ini."
    );

}


/* =================================
   WHATSAPP
================================= */

whatsappBtn.addEventListener("click", () => {

    if (!selectedAnswer) return;

    const message = encodeURIComponent(createMessage());

    const url =
        "https://wa.me/" + NOMOR_WA + "?text=" + message;

    window.open(url, "_blank");

});


/* =================================
   EMAIL
================================= */

emailBtn.addEventListener("click", () => {

    if (!selectedAnswer) return;

    const subject = encodeURIComponent(
        "Jawaban A Letter For You"
    );

    const body = encodeURIComponent(createMessage());

    const url =
        "mailto:" + EMAIL +
        "?subject=" + subject +
        "&body=" + body;

    window.location.href = url;

});


/* =================================
   BACA ULANG
================================= */

replayBtn.addEventListener("click", () => {

    selectedAnswer = "";
    opened = false;

    envelope.querySelector(".envelope")
        .classList.remove("open");

    showPage("home");

});


/* =================================
   ANIMASI HATI
================================= */

const particles = document.getElementById("particles");

function createParticle() {

    const particle = document.createElement("span");

    const symbols = ["♥", "♡", "✦", "❤"];

    particle.className = "particle";

    particle.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    particle.style.left = Math.random() * 100 + "%";

    particle.style.fontSize =
        (12 + Math.random() * 20) + "px";

    particle.style.color = "#d9789e";

    particle.style.animationDuration =
        (5 + Math.random() * 6) + "s";

    particles.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 12000);

}

setInterval(createParticle, 700);
