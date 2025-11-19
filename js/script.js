// ===========================
// MENU MOBILE (caso você queira ativar depois)
// ===========================
const mobileBtn = document.querySelector(".mobile-btn");
const navLinks = document.querySelector(".nav-links");

if (mobileBtn) {
    mobileBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// ===========================
// ANIMAÇÃO SUAVE NO SCROLL
// ===========================
const scrollElements = document.querySelectorAll(".section, .card, .hero-content");

const elementInView = (el, offset = 150) => {
    const elementTop = el.getBoundingClientRect().top;
    return elementTop <= (window.innerHeight - offset);
};

const displayScrollElement = (element) => {
    element.classList.add("active-scroll");
};

const hideScrollElement = (element) => {
    element.classList.remove("active-scroll");
};

const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
        if (elementInView(el, 200)) {
            displayScrollElement(el);
        } else {
            hideScrollElement(el);
        }
    });
};

window.addEventListener("scroll", () => {
    handleScrollAnimation();
});

// Deixa animado assim que iniciar
handleScrollAnimation();

// ===========================
// EFEITO NA NAVBAR AO ROLAR
// ===========================
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
        header.classList.add("small");
    } else {
        header.classList.remove("small");
    }
});

// ===========================
// BOTÃO "SAIBA MAIS" DO HERO
// ===========================
const btn = document.querySelector(".btn");

if (btn) {
    btn.addEventListener("click", () => {
        document.querySelector("#sobre").scrollIntoView({ behavior: "smooth" });
    });
}

// ===========================
// ANIMAÇÃO DE SURGIR
// ===========================
const style = document.createElement("style");
style.innerHTML = `
    .active-scroll {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
    .section, .card, .hero-content {
        opacity: 0;
        transform: translateY(40px);
        transition: all 0.8s ease-out;
    }
`;
document.head.appendChild(style);

// ===========================
// LOG FINAL (APENAS ESTILO)
// ===========================
console.log("%cSite Cerrado carregado com sucesso! 🌿🔥", "color: green; font-size: 18px;");
