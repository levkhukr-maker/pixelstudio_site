
document.addEventListener("DOMContentLoaded", () => {
    const loader = document.getElementById("loader");
    const nav = document.getElementById("nav");
    const menuToggle = document.getElementById("menuToggle");
    const themeToggle = document.getElementById("themeToggle");
    const backToTop = document.getElementById("backToTop");

    // Loading screen
    window.addEventListener("load", () => {
        setTimeout(() => {
            loader?.classList.add("hidden");
        }, 450);
    });

    // Fallback in case the load event already happened
    if (document.readyState === "complete") {
        setTimeout(() => loader?.classList.add("hidden"), 450);
    }

    // Mobile navigation
    menuToggle?.addEventListener("click", () => {
        nav?.classList.toggle("open");
        menuToggle.textContent = nav?.classList.contains("open") ? "×" : "☰";
    });

    nav?.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
            if (menuToggle) menuToggle.textContent = "☰";
        });
    });

    // Theme switcher
    const savedTheme = localStorage.getItem("pixel-studio-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
        if (themeToggle) themeToggle.textContent = "☾";
    }

    themeToggle?.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");

        const isLight = document.body.classList.contains("light-theme");
        themeToggle.textContent = isLight ? "☾" : "☀";
        localStorage.setItem("pixel-studio-theme", isLight ? "light" : "dark");
    });

    // Reveal animations
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealElements.forEach(element => revealObserver.observe(element));
    } else {
        revealElements.forEach(element => element.classList.add("visible"));
    }

    // Animated statistics
    const counters = document.querySelectorAll(".counter");

    if ("IntersectionObserver" in window) {
        const counterObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const counter = entry.target;
                const target = Number(counter.dataset.target) || 0;
                const duration = 1100;
                const startTime = performance.now();

                function updateCounter(now) {
                    const progress = Math.min((now - startTime) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    counter.textContent = Math.round(target * eased);

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    }
                }

                requestAnimationFrame(updateCounter);
                counterObserver.unobserve(counter);
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => counterObserver.observe(counter));
    } else {
        counters.forEach(counter => {
            counter.textContent = counter.dataset.target || "0";
        });
    }

    // CPS demo
    const clickTest = document.getElementById("clickTest");
    const demoCps = document.getElementById("demoCps");
    let demoClicks = [];

    clickTest?.addEventListener("click", () => {
        const now = Date.now();

        demoClicks.push(now);
        demoClicks = demoClicks.filter(time => now - time < 1000);

        if (demoCps) {
            demoCps.textContent = demoClicks.length;
        }

        clickTest.classList.add("clicked");
        setTimeout(() => clickTest.classList.remove("clicked"), 100);
    });

    setInterval(() => {
        const now = Date.now();
        demoClicks = demoClicks.filter(time => now - time < 1000);

        if (demoCps) {
            demoCps.textContent = demoClicks.length;
        }
    }, 100);

    // FPS demo (browser animation frames)
    const demoFps = document.getElementById("demoFps");
    let frameCount = 0;
    let lastFpsUpdate = performance.now();

    function countFrames(now) {
        frameCount++;

        if (now - lastFpsUpdate >= 1000) {
            if (demoFps) {
                demoFps.textContent = frameCount;
            }

            frameCount = 0;
            lastFpsUpdate = now;
        }

        requestAnimationFrame(countFrames);
    }

    requestAnimationFrame(countFrames);

    // Back to top
    window.addEventListener("scroll", () => {
        backToTop?.classList.toggle("visible", window.scrollY > 450);
    });

    backToTop?.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Screenshot preview
    const modal = document.getElementById("imageModal");
    const modalImage = document.getElementById("modalImage");
    const modalClose = document.getElementById("modalClose");

    document.querySelectorAll(".preview-image").forEach(image => {
        image.addEventListener("click", () => {
            if (!modal || !modalImage) return;

            modalImage.src = image.src;
            modal.classList.add("open");
        });
    });

    function closeModal() {
        modal?.classList.remove("open");
    }

    modalClose?.addEventListener("click", closeModal);

    modal?.addEventListener("click", event => {
        if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeModal();
    });

    // Custom cursor
    const cursorDot = document.getElementById("cursorDot");
    const cursorOutline = document.getElementById("cursorOutline");

    if (window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener("mousemove", event => {
            if (cursorDot) {
                cursorDot.style.left = `${event.clientX}px`;
                cursorDot.style.top = `${event.clientY}px`;
            }

            if (cursorOutline) {
                cursorOutline.style.left = `${event.clientX}px`;
                cursorOutline.style.top = `${event.clientY}px`;
            }
        });

        document.querySelectorAll("a, button").forEach(element => {
            element.addEventListener("mouseenter", () => {
                if (cursorOutline) {
                    cursorOutline.style.width = "42px";
                    cursorOutline.style.height = "42px";
                }
            });

            element.addEventListener("mouseleave", () => {
                if (cursorOutline) {
                    cursorOutline.style.width = "28px";
                    cursorOutline.style.height = "28px";
                }
            });
        });
    }

    // Highlight active navigation section
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = nav?.querySelectorAll("a[href^='#']") || [];

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                navLinks.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${entry.target.id}`
                    );
                });
            });
        }, { rootMargin: "-35% 0px -55% 0px" });

        sections.forEach(section => sectionObserver.observe(section));
    }
});
