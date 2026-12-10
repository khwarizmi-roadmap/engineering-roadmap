
document.addEventListener("DOMContentLoaded", function () {

    // 1. Interactive background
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


    // 2. Mouse spotlight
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


    // 3. Scroll reveal
    const elements = document.querySelectorAll(
        ".department-roadmap, .skill-card"
    );

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });

    }, { threshold: 0.1 });

    elements.forEach(function (element) {
        element.classList.add("reveal");
        observer.observe(element);
    });


    // 4. 3D card effect
    const cards = document.querySelectorAll(".skill-card");

    cards.forEach(function (card) {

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
                 translateY(-5px)`;
        });

        card.addEventListener("mouseleave", function () {
            card.style.transform = "";
        });
    });


    // 5. Scroll progress
    const progress = document.createElement("div");
    progress.id = "scroll-progress";
    document.body.prepend(progress);


    // 6. Back to top button
    const backToTop = document.createElement("button");

    backToTop.id = "back-to-top";
    backToTop.type = "button";
    backToTop.textContent = "↑";
    backToTop.setAttribute("aria-label", "Back to top");

    document.body.appendChild(backToTop);

    window.addEventListener("scroll", function () {

        const scrollTop = window.scrollY;

        const height =
            document.documentElement.scrollHeight -
            window.innerHeight;

        progress.style.width =
            (height > 0 ? scrollTop / height * 100 : 0) + "%";

        backToTop.classList.toggle("show", scrollTop > 400);
    });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });


    // 7. Display selected department
    const departments = document.querySelectorAll(
        ".department-roadmap"
    );

    const names = [
        "ice",
        "mechatronics",
        "biomedical",
        "biochemical",
        "automated-manufacturing"
    ];

    const params = new URLSearchParams(window.location.search);
    const selected = params.get("major");

    if (names.includes(selected)) {

        departments.forEach(function (department, index) {
            department.hidden = names[index] !== selected;
        });
    }

});
