const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const loveScene = document.getElementById("loveScene");
const loveMessage = document.getElementById("loveMessage");
const canvas = document.getElementById("heartsCanvas");
const ctx = canvas.getContext("2d");
const music = document.getElementById("romanticMusic");

function randomPosition(btn) {
    const maxX = window.innerWidth - btn.offsetWidth;
    const maxY = window.innerHeight - btn.offsetHeight;
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
}

noBtn.addEventListener("mouseenter", () => {
    randomPosition(noBtn);
});

document.body.addEventListener("click", () => {
    if (music.paused) {
        music.play().catch(() => console.log("Autoplay bloqueado hasta interacción"));
    }
}, { once: true });

yesBtn.addEventListener("click", () => {
    loveScene.style.display = "flex";
    typeWriter(
        "Sabía que dirías que sí 💕\n\n" +
        "Desde hoy prometo llenarte de risas, abrazos y locuras.\n" +
        "Te cuidaré en tus días grises y celebraré contigo cada victoria 🌹\n" +
        "Eres mi lugar seguro, mi inspiración y mi razón para sonreír 💖\n" +
        "Esto apenas es el inicio... lo mejor aún está por venir ✨",
        loveMessage
    );
    startHearts();
});

function typeWriter(text, element) {
    let i = 0;
    element.textContent = "";
    const interval = setInterval(() => {
        element.textContent += text[i];
        i++;
        if (i >= text.length) clearInterval(interval);
    }, 50);
}

function startHearts() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const hearts = [];
    for (let i = 0; i < 50; i++) {
        hearts.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 8 + 2,
            speed: Math.random() * 1 + 0.5
        });
    }
    function drawHearts() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "rgba(255,0,0,0.8)";
        hearts.forEach(h => {
            ctx.beginPath();
            ctx.moveTo(h.x, h.y);
            ctx.bezierCurveTo(h.x - h.size/2, h.y - h.size/2, h.x - h.size, h.y + h.size/3, h.x, h.y + h.size);
            ctx.bezierCurveTo(h.x + h.size, h.y + h.size/3, h.x + h.size/2, h.y - h.size/2, h.x, h.y);
            ctx.fill();
            h.y -= h.speed;
            if (h.y < -10) h.y = canvas.height + 10;
        });
        requestAnimationFrame(drawHearts);
    }
    drawHearts();
}

randomPosition(noBtn);
window.addEventListener("resize", () => randomPosition(noBtn));
