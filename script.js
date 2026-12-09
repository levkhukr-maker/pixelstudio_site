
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

const cursor = document.querySelector(".custom-cursor");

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

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(element => observer.observe(element));
} else {
    revealElements.forEach(element => element.classList.add("visible"));
}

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
    if (event.target === previewOverlay) closePreview();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && previewOverlay.classList.contains("active")) {
        closePreview();
    }
});
