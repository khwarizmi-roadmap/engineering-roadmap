
// 1. Interactive Network Background

const canvas = document.createElement("canvas");
canvas.id = "network";
document.body.prepend(canvas);

const ctx = canvas.getContext("2d");
let particles = [];

function resize() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    particles = [];

    const count = window.innerWidth < 768 ? 40 : 100;

    for (let i = 0; i < count; i++) {

        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.6,
            vy: (Math.random() - 0.5) * 0.6
        });

    }
}

window.addEventListener("resize", resize);
resize();

function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(function (p) {

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width)
            p.vx *= -1;

        if (p.y < 0 || p.y > canvas.height)
            p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = "#B0BAFF";
        ctx.fill();

    });

    for (let i = 0; i < particles.length; i++) {

        for (let j = i + 1; j < particles.length; j++) {

            const a = particles[i];
            const b = particles[j];

            const distance = Math.hypot(
                a.x - b.x,
                a.y - b.y
            );

            if (distance < 120) {

                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);

                ctx.strokeStyle =
                    `rgba(102,102,255,${0.3 * (1 - distance / 120)})`;

                ctx.stroke();
            }
        }
    }

    requestAnimationFrame(animate);
}

animate();


// 2. Mouse Spotlight

const spotlight = document.createElement("div");

spotlight.id = "spotlight";

document.body.prepend(spotlight);

document.addEventListener("mousemove", function (e) {

    spotlight.style.background =
        `radial-gradient(
            450px circle at ${e.clientX}px ${e.clientY}px,
            rgba(102,102,255,0.13),
            transparent 80%
        )`;

});


// 3. Major Cards

const majorCards = document.querySelectorAll(".major-card");

majorCards.forEach(function (card, index) {

    // Entrance Animation

    card.style.animationDelay = `${index * 0.12}s`;
    card.classList.add("card-entrance");


    // 3D Hover Effect

    card.addEventListener("mousemove", function (e) {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateX = (rect.height / 2 - y) / 18;
        const rotateY = (x - rect.width / 2) / 18;

        card.style.transform =
            `perspective(800px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-8px)`;

    });

    card.addEventListener("mouseleave", function () {

        card.style.transform = "";

    });


    // Click Effect

    card.addEventListener("click", function () {

        card.classList.add("major-card-clicked");

        console.log("Opening: " + card.href);

    });

});


// 4. Scroll Progress

const progress = document.createElement("div");

progress.id = "scroll-progress";

document.body.prepend(progress);

window.addEventListener("scroll", function () {

    const height =
        document.documentElement.scrollHeight -
        window.innerHeight;

    progress.style.width =
        (height > 0 ? window.scrollY / height * 100 : 0) + "%";

});


// 5. Back To Home

const homeLink = document.createElement("a");

homeLink.href = "index.html";
homeLink.className = "back-home";
homeLink.textContent = "← Back to Home";

document.querySelector(".majors-page").prepend(homeLink);
