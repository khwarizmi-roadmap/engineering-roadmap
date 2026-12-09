// 1. Interactive Network Background

const canvas = document.getElementById("network");
const ctx = canvas.getContext("2d");

let particles = [];

const mouse = {
    x: -1000,
    y: -1000
};

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// 2. Create Particles

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    particles = [];

    const count = window.innerWidth < 600 ? 40 : 100;

    for (let i = 0; i < count; i++) {

        particles.push({

            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,

            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,

            size: Math.random() * 1.8 + 0.5

        });

    }

    if (reducedMotion) {
        animate();
    }
}


// 3. Mouse Interaction

window.addEventListener("pointermove", function (event) {

    mouse.x = event.clientX;
    mouse.y = event.clientY;

});

document.addEventListener("pointerleave", function () {

    mouse.x = -1000;
    mouse.y = -1000;

});


// 4. Draw Network Lines

function drawLine(x1, y1, x2, y2, opacity) {

    ctx.beginPath();

    ctx.strokeStyle =
        "rgba(102, 102, 255, " + opacity + ")";

    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);

    ctx.stroke();

}


// 5. Background Animation

function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {

        const p = particles[i];

        if (!reducedMotion) {

            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > canvas.width)
                p.vx *= -1;

            if (p.y < 0 || p.y > canvas.height)
                p.vy *= -1;

        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "#B0BAFF";
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {

            const q = particles[j];

            const distance = Math.hypot(
                p.x - q.x,
                p.y - q.y
            );

            if (distance < 120) {

                drawLine(
                    p.x, p.y,
                    q.x, q.y,
                    0.3 * (1 - distance / 120)
                );

            }

        }

        const mouseDistance = Math.hypot(
            p.x - mouse.x,
            p.y - mouse.y
        );

        if (mouseDistance < 160 && !reducedMotion) {

            drawLine(
                p.x, p.y,
                mouse.x, mouse.y,
                0.7 * (1 - mouseDistance / 160)
            );

        }

    }

    if (!reducedMotion) {
        requestAnimationFrame(animate);
    }
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

if (!reducedMotion) {
    animate();
}


// 6. 3D Card Interaction

const cards = document.querySelectorAll(".feature-card");

cards.forEach(function (card) {

    card.addEventListener("pointermove", function (event) {

        if (reducedMotion || event.pointerType === "touch")
            return;

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const rotateX = (rect.height / 2 - y) / 15;
        const rotateY = (x - rect.width / 2) / 15;

        card.style.transform =
            "rotateX(" + rotateX + "deg) " +
            "rotateY(" + rotateY + "deg)";

        card.style.setProperty("--mx", x + "px");
        card.style.setProperty("--my", y + "px");

    });

    card.addEventListener("pointerleave", function () {

        card.style.transform = "rotateX(0) rotateY(0)";

    });

});


// 7. Scroll Reveal Animation

const sections = document.querySelectorAll(
    ".about, .feature-card, .journey, .how-it-works, .process-step"
);

if (!reducedMotion && "IntersectionObserver" in window) {

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        { threshold: 0.1 }

    );

    sections.forEach(function (section) {

        section.classList.add("reveal");

        observer.observe(section);

    });

}


// 8. Mouse Spotlight

document.addEventListener("pointermove", function (event) {

    document.documentElement.style.setProperty(
        "--mouse-x",
        event.clientX + "px"
    );

    document.documentElement.style.setProperty(
        "--mouse-y",
        event.clientY + "px"
    );

});


// 9. Scroll Progress Indicator

const scrollProgress = document.getElementById(
    "scroll-progress"
);

function updateScrollProgress() {

    const scrollTop = window.scrollY;

    const pageHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = pageHeight > 0
        ? (scrollTop / pageHeight) * 100
        : 0;

    scrollProgress.style.width = progress + "%";
}

window.addEventListener("scroll", updateScrollProgress);
window.addEventListener("resize", updateScrollProgress);

updateScrollProgress();


// 10. Interactive FAQ

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function (item) {

    item.addEventListener("toggle", function () {

        if (item.open) {

            faqItems.forEach(function (other) {

                if (other !== item) {
                    other.open = false;
                }

            });

        }

    });

});


// 11. Back To Top

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    }
    else {
        backToTop.classList.remove("show");
    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "instant" : "smooth"
    });

});


// 12. Mobile Navigation Menu

const menuToggle = document.getElementById("menu-toggle");
const mobileNav = document.getElementById("nav-links");

function closeMenu() {

    menuToggle.classList.remove("active");
    mobileNav.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", function () {

    const isOpen = mobileNav.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", isOpen);

});

mobileNav.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", closeMenu);

});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeMenu();
    }

});

window.addEventListener("resize", function () {

    if (window.innerWidth > 700) {
        closeMenu();
    }

});