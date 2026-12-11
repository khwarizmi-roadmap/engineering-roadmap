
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
    ".about, .feature-card, .journey, " +
    ".how-it-works, .process-step, .home-contact"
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


// ==========================================
// NEW FEATURES
// Student Profile and Connect With Us
// ==========================================


// 13. Student Profile Elements

const profileKey = "engRoadmapLocalProfile";

const profileDialog = document.getElementById(
    "home-profile-dialog"
);

const profileOpen = document.getElementById(
    "profile-open"
);

const profileClose = document.getElementById(
    "profile-close"
);

const profileForm = document.getElementById(
    "home-profile-form"
);

const profileName = document.getElementById(
    "profile-name"
);

const profileMajor = document.getElementById(
    "profile-major"
);

const profileWelcome = document.getElementById(
    "profile-welcome"
);

const profileRoadmap = document.getElementById(
    "profile-roadmap"
);

const profileLogout = document.getElementById(
    "profile-logout"
);

const profileStatus = document.getElementById(
    "profile-status"
);


// 14. Engineering Departments

const validMajors = [

    "ice",
    "mechatronics",
    "biomedical",
    "biochemical",
    "automated-manufacturing"

];


// 15. Load Student Profile

function loadProfile() {

    try {

        const savedProfile = JSON.parse(
            localStorage.getItem(profileKey)
        );

        if (
            savedProfile &&
            typeof savedProfile.name === "string" &&
            savedProfile.name.trim().length > 0 &&
            savedProfile.name.length <= 30 &&
            validMajors.includes(savedProfile.major)
        ) {

            return savedProfile;

        }

    } catch (error) {

        console.warn("Could not load student profile.");

    }

    return null;

}

let studentProfile = loadProfile();


// 16. Update Student Profile Interface

function updateProfile() {

    if (studentProfile) {

        profileOpen.textContent =
            "Hi, " + studentProfile.name;

        profileWelcome.textContent =
            "Welcome, " + studentProfile.name +
            "! Continue your engineering journey.";

        profileName.value = studentProfile.name;

        profileMajor.value = studentProfile.major;

        profileRoadmap.href =
            "roadmap.html?major=" +
            encodeURIComponent(studentProfile.major);

        profileRoadmap.hidden = false;

        profileLogout.hidden = false;

    } else {

        profileOpen.textContent = "Student Profile";

        profileWelcome.textContent =
            "Create an optional local profile.";

        profileForm.reset();

        profileRoadmap.href = "majors.html";

        profileRoadmap.hidden = true;

        profileLogout.hidden = true;

    }

}


// 17. Open Student Profile

profileOpen.addEventListener("click", function () {

    closeMenu();

    profileStatus.textContent = "";

    updateProfile();

    if (!profileDialog.open) {

        profileDialog.showModal();

    }

});


// 18. Close Student Profile

profileClose.addEventListener("click", function () {

    profileDialog.close();

});

profileDialog.addEventListener("click", function (event) {

    if (event.target !== profileDialog)
        return;

    const rect = profileDialog.getBoundingClientRect();

    const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

    if (outside) {

        profileDialog.close();

    }

});

profileDialog.addEventListener("close", function () {

    if (window.innerWidth > 700) {

        profileOpen.focus();

    } else {

        menuToggle.focus();

    }

});


// 19. Save Student Profile

profileForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = profileName.value.trim();

    const major = profileMajor.value;

    if (
        name.length === 0 ||
        name.length > 30 ||
        !validMajors.includes(major)
    ) {

        profileStatus.textContent =
            "Please enter a valid nickname and department.";

        return;

    }

    const newProfile = {

        name: name,

        major: major

    };

    try {

        localStorage.setItem(
            profileKey,
            JSON.stringify(newProfile)
        );

        studentProfile = newProfile;

        updateProfile();

        profileStatus.textContent =
           document.getElementById("home-profile-dialog").close();

    } catch (error) {

        profileStatus.textContent =
            "Unable to save your profile in this browser.";

    }

});


// 20. Remove Local Profile

profileLogout.addEventListener("click", function () {

    try {

        localStorage.removeItem(profileKey);

        studentProfile = null;

        updateProfile();

        profileStatus.textContent =
            "Your local profile has been removed.";

    } catch (error) {

        profileStatus.textContent =
            "Unable to remove your profile.";

    }

});


// 21. Initialize Student Profile

updateProfile();

window.addEventListener("storage", function (event) {

    if (event.key === profileKey || event.key === null) {

        studentProfile = loadProfile();

        updateProfile();

    }

});


// 22. Connect With Us

const projectEmail = "engineeringroadmap11@gmail.com";

const contactEmail = document.getElementById(
    "contact-email"
);

const contactFeedback = document.getElementById(
    "contact-feedback"
);

const contactStatus = document.getElementById(
    "contact-status"
);


// 23. Open Email Application

function sendEmail(subject) {

    const emailLink =
        "mailto:" + projectEmail +
        "?subject=" + encodeURIComponent(subject);

    contactStatus.textContent =
        "Email us at: " + projectEmail;

    window.location.href = emailLink;

}


// 24. Email Us Button

contactEmail.addEventListener("click", function () {

    sendEmail("ENG.ROADMAP - Student Inquiry");

});


// 25. Share Feedback Button

contactFeedback.addEventListener("click", function () {

    sendEmail("ENG.ROADMAP - Student Feedback");

});


// 26. Display Project Email

contactStatus.textContent =
    "Contact us: " + projectEmail;
// Smart Start Your Journey Button

document.querySelectorAll(".start-btn").forEach(function(button) {

    button.addEventListener("click", function(event) {

        let profile = null;

        try {
            profile = JSON.parse(
                localStorage.getItem("engRoadmapLocalProfile")
            );
        } catch (error) {}

        if (profile && profile.major) {

            event.preventDefault();

            window.location.href =
                "roadmap.html?major=" +
                encodeURIComponent(profile.major);
        }

    });

});
