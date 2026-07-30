const yesBtn = document.getElementById("yesBtn");
const hugBtn = document.getElementById("hugBtn");
const message = document.getElementById("message");

yesBtn.addEventListener("click", () => {

    // Confetti burst
    confetti({
        particleCount: 180,
        spread: 90,
        origin: { y: 0.6 }
    });

    // Final message
message.innerHTML = `
❤️<br><br>

Forever Begins Here<br><br>

I Love You,<br>
Vavachiye ❤️<br><br>

- Chikku
`;

    // Smooth appearance
    message.style.opacity = "0";
    message.style.transform = "translateY(20px)";

    setTimeout(() => {
        message.style.transition = "all 0.8s ease";
        message.style.opacity = "1";
        message.style.transform = "translateY(0)";
    }, 50);

});

hugBtn.addEventListener("click", () => {

    message.innerHTML = "Iyy ee option nthina choose cheythe, nan kamb edukkano maakri 😉😘";
});
// ==============================
// Create Animated Stars
// ==============================

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 150; i++) {

    const star = document.createElement("div");
    star.classList.add("star");

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    const size = Math.random() * 3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.animationDelay = (Math.random() * 5) + "s";
    star.style.animationDuration = (2 + Math.random() * 4) + "s";

    starsContainer.appendChild(star);
}