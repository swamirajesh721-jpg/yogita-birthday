
/* ==========================================
   YOGITA'S BIRTHDAY SURPRISE WEBSITE
   COMPLETE JAVASCRIPT
========================================== */


// ==========================================
// GENERAL PAGE NAVIGATION
// ==========================================

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

}


// ==========================================
// PAGE 1: PASSWORD
// ==========================================

const correctPassword = "YOGITA1220";

const passwordInput = document.getElementById("passwordInput");
const passwordMessage = document.getElementById("passwordMessage");
const unlockButton = document.getElementById("unlockButton");

unlockButton.addEventListener("click", checkPassword);

passwordInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkPassword();
    }
});

function checkPassword() {

    if (passwordInput.value === correctPassword) {

        passwordMessage.textContent = "Surprise unlocked! ❤️";

        setTimeout(() => {
            showPage("page2");
        }, 700);

    } else {

        passwordMessage.textContent =
            "Oops! Wrong password. Try again! 💗";

    }

}


// ==========================================
// PAGE 2: FIVE BALLOONS
// ==========================================

const reasons = [

    "Your friendship brings happiness into ordinary days. ❤️",

    "You have a special way of making people smile. 🌸",

    "Your kindness makes you an amazing person. ✨",

    "Every conversation with you can become a beautiful memory. 💗",

    "Because having you as my friend is something I truly appreciate. 🥹"

];

const balloons = document.querySelectorAll(".balloon");
const reasonDisplay = document.getElementById("reasonDisplay");
const balloonCounter = document.getElementById("balloonCounter");
const balloonNext = document.getElementById("balloonNext");

let poppedCount = 0;

balloons.forEach((balloon, index) => {

    balloon.addEventListener("click", function() {

        if (balloon.disabled) return;

        balloon.disabled = true;
        balloon.classList.add("popped");

        const reason = document.createElement("div");

        reason.className = "reason";
        reason.textContent = reasons[index];

        reasonDisplay.appendChild(reason);

        poppedCount++;

        const remaining = 5 - poppedCount;

        balloonCounter.textContent =
            remaining + " balloons remaining";

        if (poppedCount === 5) {

            balloonCounter.textContent =
                "All five balloons popped! ❤️";

            balloonNext.hidden = false;

        }

    });

});

balloonNext.addEventListener("click", function() {
    showPage("page3");
});


// ==========================================
// PAGE 3: BIRTHDAY CAKE
// ==========================================

const cake = document.getElementById("cake");
const lightButton = document.getElementById("lightButton");
const blowButton = document.getElementById("blowButton");
const birthdaySong = document.getElementById("birthdaySong");
const cakeSongStatus = document.getElementById("cakeSongStatus");

lightButton.addEventListener("click", function() {

    cake.classList.add("lit");

    lightButton.hidden = true;
    blowButton.hidden = false;

});

blowButton.addEventListener("click", async function() {

    cake.classList.remove("lit");

    blowButton.hidden = true;
    birthdaySong.hidden = false;

    cakeSongStatus.textContent =
        "🎵 Your birthday melody is playing...";

    await playBirthdayMelody();

    cakeSongStatus.textContent =
        "Happy Birthday, Yogita! ❤️";

    setTimeout(function() {
        showPage("page4");
    }, 1500);

});


// ORIGINAL INSTRUMENTAL BIRTHDAY MELODY

async function playBirthdayMelody() {

    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {

        cakeSongStatus.textContent =
            "Your birthday wishes are complete! ❤️";

        await new Promise(resolve => setTimeout(resolve, 4000));

        return;

    }

    const audio = new AudioContextClass();

    try {

        await audio.resume();

        const melody = [
            523.25, 659.25, 783.99, 659.25,
            587.33, 698.46, 880.00, 698.46,
            523.25, 659.25, 783.99, 880.00,
            783.99, 659.25, 523.25
        ];

        const noteDuration = 0.38;
        const startTime = audio.currentTime + 0.1;

        melody.forEach((frequency, index) => {

            const oscillator = audio.createOscillator();
            const gain = audio.createGain();

            const noteStart = startTime + index * noteDuration;

            oscillator.type = "sine";
            oscillator.frequency.value = frequency;

            gain.gain.setValueAtTime(0, noteStart);

            gain.gain.linearRampToValueAtTime(
                0.13,
                noteStart + 0.04
            );

            gain.gain.linearRampToValueAtTime(
                0,
                noteStart + noteDuration - 0.04
            );

            oscillator.connect(gain);
            gain.connect(audio.destination);

            oscillator.start(noteStart);
            oscillator.stop(noteStart + noteDuration);

        });

        await new Promise(resolve => {

            setTimeout(
                resolve,
                melody.length * noteDuration * 1000
            );

        });

    } finally {

        await audio.close();

    }

}


// ==========================================
// PAGE 4: FRIENDSHIP MEMORIES
// ==========================================

document.querySelectorAll(".photo-frame img").forEach(image => {

    image.addEventListener("error", function() {

        image.alt =
            "Please check that your photograph exists inside the assets folder.";

    });

});


// ==========================================
// PAGE 5: FRIENDSHIP LETTER
// ==========================================

const openLetter = document.getElementById("openLetter");
const letterContent = document.getElementById("letterContent");
const envelope = document.getElementById("envelope");
const letterNext = document.getElementById("letterNext");

openLetter.addEventListener("click", function() {

    envelope.hidden = true;

    letterContent.hidden = false;

    letterNext.hidden = false;

});


// ==========================================
// PAGE 6: FOUR FRIENDSHIP VOUCHERS
// ==========================================

const voucherCards = document.querySelectorAll(".voucher-card");

voucherCards.forEach(voucher => {

    voucher.addEventListener("click", function() {

        const message = voucher.querySelector(".voucher-message");
        const hint = voucher.querySelector(".voucher-hint");

        const isOpen = voucher.getAttribute("aria-expanded") === "true";

        if (isOpen) {

            message.hidden = true;
            hint.hidden = false;

            voucher.setAttribute("aria-expanded", "false");
            voucher.classList.remove("revealed");

        } else {

            message.hidden = false;
            hint.hidden = true;

            voucher.setAttribute("aria-expanded", "true");
            voucher.classList.add("revealed");

        }

    });

});


// ==========================================
// PAGE 7: PERSONAL VIDEO
// ==========================================

const personalVideo = document.getElementById("personalVideo");
const videoStatus = document.getElementById("videoStatus");
const videoNext = document.getElementById("videoNext");

personalVideo.addEventListener("ended", function() {

    videoStatus.textContent =
        "Hope you enjoyed your special video! ❤️";

    videoNext.hidden = false;

});

personalVideo.addEventListener("error", function() {

    videoStatus.textContent =
        "Your video could not be loaded. Please check the assets folder.";

});


// ==========================================
// GENERAL NEXT BUTTONS
// ==========================================

document.querySelectorAll(".next-page").forEach(button => {

    button.addEventListener("click", function() {

        if (button.hidden) return;

        const nextPage = button.dataset.next;

        if (nextPage) {
            showPage(nextPage);
        }

    });

});


// ==========================================
// WEBSITE LOADED
// ==========================================

console.log("Yogita's Birthday Website Loaded Successfully ❤️");
