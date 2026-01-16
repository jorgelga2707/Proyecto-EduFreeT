const icons = ["❄", "❅", "❆", "🎄", "🎁", "⭐"];
const colors = ["#ffffff", "#ff3b3b", "#2ecc71", "#f1c40f"];

function createSnow() {
    const efecto = document.createElement("div");
    efecto.className = "snowflake";
    efecto.innerText = icons[Math.floor(Math.random() * icons.length)];
    efecto.style.left = Math.random() * window.innerWidth + "px";
    efecto.style.fontSize = Math.random() * 18 + 12 + "px";
    efecto.style.color = colors[Math.floor(Math.random() * colors.length)];
    efecto.style.opacity = Math.random();
    efecto.style.animationDuration = Math.random() * 4 + 6 + "s";
    document.body.appendChild(efecto);
    setTimeout(() => efecto.remove(), 10000);
}

setInterval(createSnow, 180);