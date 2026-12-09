
"use strict";

/* LOADING SCREEN */

const loader = document.getElementById("loader");

window.addEventListener("load", () => {
    setTimeout(() => {
        loader.classList.add("hidden");
    }, 500);
});

/* MOBILE MENU */

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");

    menuBtn.textContent = nav.classList.contains("active")
        ? "✕"
        : "☰";
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

/* THEME SWITCHER */

const themeBtn = document.getElementById("themeBtn");

const savedTheme = localStorage.getItem("pixel-studio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light");
    themeBtn.textContent = "☾";
}

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    themeBtn.textContent = isLight ? "☾" : "☀";

    localStorage.setItem(
        "pixel-studio-theme",
        isLight ? "light" : "dark"
    );
});

/* PURPLE CURSOR */

const cursor = document.getElementById("customCursor");

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener("mousemove", event => {
        cursor.style.left = event.clientX + "px";
        cursor.style.top = event.clientY + "px";
        cursor.style.opacity = "1";
    });

    document.addEventListener("mouseleave", () => {
        cursor.style.opacity = "0";
    });
}

/* SCROLL REVEAL */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}

/* ANIMATED STATISTICS */

const counters = document.querySelectorAll(".counter");

function animateCounter(counter) {
    const target = Number(counter.dataset.target);
    const duration = 1200;
    const startTime = performance.now();

    function updateCounter(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        counter.textContent = Math.floor(target * eased);

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target;
        }
    }

    requestAnimationFrame(updateCounter);
}

if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
} else {
    counters.forEach(counter => {
        counter.textContent = counter.dataset.target;
    });
}

/* CPS DEMO */

const clickArea = document.getElementById("clickArea");
const demoCps = document.getElementById("demoCps");
const resetCps = document.getElementById("resetCps");

let demoClicks = [];

clickArea.addEventListener("click", () => {
    const now = Date.now();

    demoClicks.push(now);
    demoClicks = demoClicks.filter(time => now - time < 1000);

    demoCps.textContent = demoClicks.length;
});

setInterval(() => {
    const now = Date.now();

    demoClicks = demoClicks.filter(time => now - time < 1000);
    demoCps.textContent = demoClicks.length;
}, 100);

resetCps.addEventListener("click", () => {
    demoClicks = [];
    demoCps.textContent = "0";
});

/* FPS DEMO */

const demoFps = document.getElementById("demoFps");

let frames = 0;
let lastFrameTime = performance.now();

function countFPS(now) {
    frames++;

    if (now - lastFrameTime >= 1000) {
        const fps = Math.round(
            frames * 1000 / (now - lastFrameTime)
        );

        demoFps.textContent = fps;

        frames = 0;
        lastFrameTime = now;
    }

    requestAnimationFrame(countFPS);
}

requestAnimationFrame(countFPS);

/* BACK TO TOP */

const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backTop.classList.add("visible");
    } else {
        backTop.classList.remove("visible");
    }
});

backTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* SCREENSHOT PREVIEW */

const screenshot = document.getElementById("gameScreenshot");
const previewOverlay = document.getElementById("previewOverlay");
const previewImage = document.getElementById("previewImage");
const previewClose = document.getElementById("previewClose");

function openPreview() {
    previewImage.src = screenshot.src;
    previewOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
    previewClose.focus();
}

function closePreview() {
    previewOverlay.classList.remove("active");
    document.body.style.overflow = "";
    screenshot.focus();
}

screenshot.addEventListener("click", openPreview);

previewClose.addEventListener("click", closePreview);

previewOverlay.addEventListener("click", event => {
    if (event.target === previewOverlay) {
        closePreview();
    }
});

document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        previewOverlay.classList.contains("active")
    ) {
        closePreview();
    }
});
