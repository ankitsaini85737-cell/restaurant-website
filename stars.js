
const container = document.createElement("div");
container.className = "stars-container";
document.body.appendChild(container);

function createStar() {
    const star = document.createElement("span");

    star.innerHTML = "✦";
    star.className = "falling-star";

    star.style.left = Math.random() * 100 + "vw";
    star.style.fontSize = (10 + Math.random() * 15) + "px";
    star.style.animationDuration = (4 + Math.random() * 5) + "s";

    container.appendChild(star);

    setTimeout(() => star.remove(), 9000);
}

setInterval(createStar, 300);
