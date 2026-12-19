
/* GOLDEN FLOATING PARTICLES */

function createGoldenParticle() {
    const particle = document.createElement("div");

    particle.className = "golden-particle";

    particle.style.left = Math.random() * 100 + "vw";

    const size = Math.random() * 5 + 2;
    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particle.style.animationDuration =
        (Math.random() * 8 + 6) + "s";

    document.body.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 15000);
}

setInterval(createGoldenParticle, 400);
