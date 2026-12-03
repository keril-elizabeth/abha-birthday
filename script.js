// ===================================
// 1. BIRTHDAY SURPRISE BUTTON
// ===================================

const surpriseButton = document.getElementById("surpriseButton");
const surpriseSection = document.getElementById("surpriseSection");

if (surpriseButton && surpriseSection) {
    surpriseButton.addEventListener("click", () => {
        surpriseSection.classList.add("show");

        surpriseSection.scrollIntoView({
            behavior: "smooth"
        });

        createConfetti();
    });
}


// ===================================
// 2. CONFETTI EFFECT
// ===================================

function createConfetti() {
    const emojis = ["💗", "🎀", "✨", "🍓", "🍒", "💕"];

    for (let i = 0; i < 45; i++) {
        const confetti = document.createElement("div");

        confetti.classList.add("confetti");
        confetti.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.fontSize = (15 + Math.random() * 18) + "px";
        confetti.style.animationDuration = (2 + Math.random() * 3) + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}


// ===================================
// 3. FLOATING DECORATIONS
// ===================================

const floatingContainer =
    document.getElementById("floating-decorations");

const floatingItems = [
    "♡", "♥", "✨", "🎀", "🍓", "🍒", "💗"
];

function createFloatingDecoration() {
    if (!floatingContainer) return;

    const item = document.createElement("span");

    item.classList.add("floating-item");

    item.textContent =
        floatingItems[Math.floor(Math.random() * floatingItems.length)];

    item.style.left = Math.random() * 100 + "vw";
    item.style.fontSize = (15 + Math.random() * 20) + "px";
    item.style.animationDuration = (7 + Math.random() * 7) + "s";

    floatingContainer.appendChild(item);

    setTimeout(() => {
        item.remove();
    }, 15000);
}

setInterval(createFloatingDecoration, 700);


// ===================================
// 4. BACKGROUND MUSIC BUTTON
// ===================================

const musicButton = document.getElementById("musicButton");
const birthdayMusic = document.getElementById("birthdayMusic");

if (musicButton && birthdayMusic) {
    musicButton.addEventListener("click", async () => {
        if (birthdayMusic.paused) {
            try {
                await birthdayMusic.play();
                musicButton.textContent = "⏸ Pause Music";
            } catch (error) {
                musicButton.textContent = "🎵 Music unavailable";
                console.log("Music could not be played:", error);
            }
        } else {
            birthdayMusic.pause();
            musicButton.textContent = "🎵 Play Music";
        }
    });
}


// ===================================
// 5. BIRTHDAY LETTER OPEN AND CLOSE
// ===================================

const letterButton = document.getElementById("letterButton");
const letterOverlay = document.getElementById("letterOverlay");
const closeLetter = document.getElementById("closeLetter");

function openLetter() {
    if (!letterOverlay) return;

    letterOverlay.classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function hideLetter() {
    if (!letterOverlay) return;

    letterOverlay.classList.add("hidden");
    document.body.style.overflow = "";
}

if (letterButton) {
    letterButton.addEventListener("click", openLetter);
}

if (closeLetter) {
    closeLetter.addEventListener("click", hideLetter);
}

// Close the letter by clicking outside it

if (letterOverlay) {
    letterOverlay.addEventListener("click", (event) => {
        if (event.target === letterOverlay) {
            hideLetter();
        }
    });
}

// Close the letter using the Escape key

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        hideLetter();
    }
});


// ===================================
// 6. BIRTHDAY CAKE AND CANDLES
// ===================================

const cake = document.querySelector(".cake");
const cakeMessage = document.querySelector(".cake-message");

if (cake) {
    cake.addEventListener("click", () => {
        const flames = cake.querySelectorAll(".flame");

        flames.forEach((flame) => {
            flame.style.display = "none";
        });

        if (cakeMessage) {
            cakeMessage.textContent =
                "Your wish is on its way! 💗✨";
        }

        createConfetti();
    });
}


// ===================================
// 7. CUSTOM BOW CURSOR
// ===================================

const customCursor = document.getElementById("custom-cursor");

if (customCursor) {
    document.addEventListener("mousemove", (event) => {
        customCursor.style.left = event.clientX + "px";
        customCursor.style.top = event.clientY + "px";
    });
}