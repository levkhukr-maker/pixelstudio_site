
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

/* MOBILE MENU */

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
