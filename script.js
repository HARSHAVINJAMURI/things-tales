/* =========================================================
   THINGS & TALES
   PREMIUM INTERACTION ENGINE
========================================================= */
/* =========================================================
   GSAP
========================================================= */
gsap.registerPlugin(ScrollTrigger);
/* =========================================================
   LENIS SMOOTH SCROLL
========================================================= */
const lenis = new Lenis({
    duration: 1.15,
    smoothWheel: true,
    smoothTouch: false
});
function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);
/* =========================================================
   CUSTOM CURSOR
========================================================= */
const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let ringX = mouseX;
let ringY = mouseY;
window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    if (cursorDot) {
        gsap.to(cursorDot, {
            x: mouseX,
            y: mouseY,
            duration: 0.1
        });
    }
});
function cursorLoop() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    if (cursorRing) {
        cursorRing.style.left = `${ringX}px`;
        cursorRing.style.top = `${ringY}px`;
    }
    requestAnimationFrame(cursorLoop);
}
cursorLoop();
const interactiveElements = document.querySelectorAll(
    "a, button, .service-card, .work, .modal-close, .modal-nav-button, .modal-contact"
);
interactiveElements.forEach((element) => {
    element.addEventListener("mouseenter", () => {
        if (cursorRing) {
            cursorRing.classList.add("hover");
        }
    });
    element.addEventListener("mouseleave", () => {
        if (cursorRing) {
            cursorRing.classList.remove("hover");
        }
    });
});
/* =========================================================
   MAGNETIC BUTTONS
========================================================= */
const magneticElements = document.querySelectorAll(".magnetic");
magneticElements.forEach((element) => {
    element.addEventListener("mousemove", (event) => {
        const rect = element.getBoundingClientRect();
        const x =
            event.clientX -
            rect.left -
            rect.width / 2;
        const y =
            event.clientY -
            rect.top -
            rect.height / 2;
        gsap.to(element, {
            x: x * 0.18,
            y: y * 0.18,
            duration: 0.4,
            ease: "power3.out"
        });
    });
    element.addEventListener("mouseleave", () => {
        gsap.to(element, {
            x: 0,
            y: 0,
            duration: 0.7,
            ease: "elastic.out(1,.5)"
        });
    });
});
/* =========================================================
   SCROLL REVEALS
========================================================= */
const revealElements =
    document.querySelectorAll(".reveal");
revealElements.forEach((element) => {
    gsap.from(element, {
        scrollTrigger: {
            trigger: element,
            start: "top 85%",
            toggleActions:
                "play none none reverse"
        },
        y: 70,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out"
    });
});
/* =========================================================
   SERVICE CARDS REVEAL
========================================================= */
gsap.from(".service-card", {
    scrollTrigger: {
        trigger: ".services-grid",
        start: "top 80%"
    },
    y: 70,
    opacity: 0,
    stagger: 0.08,
    duration: 1,
    ease: "power4.out"
});
/* =========================================================
   SERVICE CARDS
========================================================= */
const serviceCards =
    document.querySelectorAll(".service-card");
serviceCards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
        if (window.innerWidth < 900) {
            return;
        }
        const rect =
            card.getBoundingClientRect();
        const x =
            (event.clientX - rect.left) /
            rect.width;
        const y =
            (event.clientY - rect.top) /
            rect.height;
        card.style.setProperty(
            "--mouse-x",
            `${x * 100}%`
        );
        card.style.setProperty(
            "--mouse-y",
            `${y * 100}%`
        );
        gsap.to(card, {
            rotateX: (0.5 - y) * 7,
            rotateY: (x - 0.5) * 7,
            y: -10,
            transformPerspective: 1100,
            duration: 0.45,
            ease: "power3.out",
            overwrite: true
        });
    });
    card.addEventListener("mouseleave", () => {
        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            overwrite: true
        });
    });
});
/* =========================================================
   SERVICE FILTER
========================================================= */
const filters =
    document.querySelectorAll(".filter");
filters.forEach((filter) => {
    filter.addEventListener("click", () => {
        filters.forEach((item) => {
            item.classList.remove("active");
        });
        filter.classList.add("active");
        const category =
            filter.dataset.filter;
        serviceCards.forEach((card) => {
            const show =
                category === "all" ||
                card.dataset.category === category;
            gsap.to(card, {
                opacity: show ? 1 : 0,
                scale: show ? 1 : 0.96,
                duration: 0.3,
                ease: "power2.out",
                onStart: () => {
                    if (show) {
                        card.style.display = "flex";
                    }
                },
                onComplete: () => {
                    if (!show) {
                        card.style.display = "none";
                    }
                }
            });
        });
    });
});
/* =========================================================
   SERVICE DATA
========================================================= */
const serviceData = {
    "Signature Bouquets": {
        category: "Floral Stories",
        description:
            "Thoughtfully arranged bouquets created around your occasion, recipient and preferred aesthetic.",
        prices: [
            ["Essential", "₹699"],
            ["Signature", "₹1,199"],
            ["Luxe", "₹1,999+"]
        ]
    },
    "Occasion Cards": {
        category: "Personalized Stationery",
        description:
            "Birthday, wedding, best-friend, housewarming and celebration cards customized with your message.",
        prices: [
            ["Essential", "₹249"],
            ["Premium", "₹399"],
            ["Luxury", "₹599+"]
        ]
    },
    "Handwritten Letters": {
        category: "Personalized Stationery",
        description:
            "A handwritten keepsake created for parents, friends, partners and anyone you want to write something meaningful to.",
        prices: [
            ["Single Letter", "₹299"],
            ["Premium Letter", "₹449"],
            ["Letter + Keepsake", "₹699+"]
        ]
    },
    "Miniature Clay Creations": {
        category: "Clay Art",
        description:
            "Handcrafted miniature cups, vases, objects and custom clay creations made around your idea.",
        prices: [
            ["Single Miniature", "₹399"],
            ["Pair", "₹699"],
            ["Custom Set", "₹999+"]
        ]
    },
    "Clay Polaroid Keepsakes": {
        category: "Clay Art",
        description:
            "Turn a favorite photograph into a handcrafted clay-style memory piece.",
        prices: [
            ["Single", "₹499"],
            ["Set of 2", "₹899"],
            ["Custom Set", "₹1,299+"]
        ]
    },
    "Polaroid Memory Sets": {
        category: "Memory Collection",
        description:
            "Printed photographs arranged into beautiful themed polaroid collections with custom captions.",
        prices: [
            ["6 Photos", "₹349"],
            ["12 Photos", "₹549"],
            ["20 Photos", "₹799"]
        ]
    },
    "Mini Gallery Books": {
        category: "Memory Collection",
        description:
            "A compact photo book designed like your own miniature personal gallery.",
        prices: [
            ["Mini", "₹599"],
            ["Classic", "₹899"],
            ["Premium", "₹1,299+"]
        ]
    },
    "Curated Gift Hampers": {
        category: "Curated Gifting",
        description:
            "Personalized hampers combining meaningful little objects, photographs, notes and surprises.",
        prices: [
            ["Classic", "₹999"],
            ["Signature", "₹1,499"],
            ["Luxe", "₹2,499+"]
        ]
    },
    "Celebration Chocolate Hampers": {
        category: "Curated Gifting",
        description:
            "Chocolate hampers combined with personalized cards, photographs and keepsakes.",
        prices: [
            ["Classic", "₹799"],
            ["Signature", "₹1,199"],
            ["Luxe", "₹1,799+"]
        ]
    },
    "Custom Memory Frames": {
        category: "Framed Memories",
        description:
            "Personalized frames combining photographs, messages, dates and meaningful details.",
        prices: [
            ["Classic", "₹699"],
            ["Premium", "₹999"],
            ["Large Custom", "₹1,499+"]
        ]
    },
    "Car Memory Frames": {
        category: "Framed Memories",
        description:
            "Vehicle-themed personalized frames designed around your car, journey or milestone.",
        prices: [
            ["Classic", "₹599"],
            ["Premium", "₹899"],
            ["Custom", "₹1,299+"]
        ]
    },
    "Resin Keepsakes": {
        category: "Keepsakes",
        description:
            "Small personalized resin pieces including keychains, photo inserts and memory tokens.",
        prices: [
            ["Single", "₹299"],
            ["Pair", "₹499"],
            ["Custom", "₹799+"]
        ]
    },
    "Handcrafted Photo Diaries": {
        category: "Memory Collection",
        description:
            "A handcrafted diary combining photographs, handwritten messages, dates and memories.",
        prices: [
            ["Mini", "₹899"],
            ["Classic", "₹1,299"],
            ["Premium", "₹1,999+"]
        ]
    },
    "Personalized Mini Calendars": {
        category: "Personalized Stationery",
        description:
            "Compact personalized calendars featuring photographs, dates and memories.",
        prices: [
            ["Single", "₹299"],
            ["Pair", "₹499"],
            ["Custom", "₹699+"]
        ]
    }
};
/* =========================================================
   SERVICE DETAIL MODAL
========================================================= */
const serviceModal =
    document.querySelector(".service-modal");
const modalImage =
    document.querySelector("#modalImage");
const modalMediaNumber =
    document.querySelector("#modalMediaNumber");
const modalNumber =
    document.querySelector("#modalNumber");
const modalCurrent =
    document.querySelector("#modalCurrent");
const modalTotal =
    document.querySelector("#modalTotal");
const modalTitle =
    document.querySelector("#modalTitle");
const modalDescription =
    document.querySelector("#modalDescription");
const modalCategory =
    document.querySelector("#modalCategory");
const modalPriceList =
    document.querySelector("#modalPriceList");
const modalClose =
    document.querySelector(".modal-close");
const modalPrev =
    document.querySelector("#modalPrev");
const modalNext =
    document.querySelector("#modalNext");
const serviceList =
    Array.from(serviceCards);
let currentServiceIndex = 0;
/* =========================================================
   MODAL TOTAL
========================================================= */
if (modalTotal) {
    modalTotal.textContent =
        String(serviceList.length)
            .padStart(2, "0");
}
/* =========================================================
   MODAL CURSOR
========================================================= */
function setModalCursor(active) {
    if (!cursorDot || !cursorRing) {
        return;
    }
    cursorDot.style.background =
        active
            ? "var(--cream)"
            : "var(--ink)";
    cursorRing.style.borderColor =
        active
            ? "var(--cream)"
            : "var(--ink)";
}
/* =========================================================
   UPDATE MODAL
========================================================= */
function updateServiceModal() {
    const card =
        serviceList[currentServiceIndex];
    if (!card) {
        return;
    }
    const serviceName =
        card.dataset.service;
    const data =
        serviceData[serviceName];
    const image =
        card.querySelector(
            ".service-image img"
        );
    if (!data) {
        return;
    }
    const number =
        String(currentServiceIndex + 1)
            .padStart(2, "0");
    if (modalNumber) {
        modalNumber.textContent =
            number;
    }
    if (modalCurrent) {
        modalCurrent.textContent =
            number;
    }
    if (modalMediaNumber) {
        modalMediaNumber.textContent =
            number;
    }
    if (modalTitle) {
        modalTitle.textContent =
            serviceName;
    }
    if (modalCategory) {
        modalCategory.textContent =
            data.category;
    }
    if (modalDescription) {
        modalDescription.textContent =
            data.description;
    }
    if (image && modalImage) {
        modalImage.src =
            image.src;
        modalImage.alt =
            image.alt ||
            serviceName;
    }
    if (modalPriceList) {
        modalPriceList.innerHTML =
            data.prices
                .map(
                    ([label, price]) => `
                        <div>
                            <span>${label}</span>
                            <strong>${price}</strong>
                        </div>
                    `
                )
                .join("");
    }
    if (modalPrev) {
        modalPrev.disabled =
            currentServiceIndex === 0;
    }
    if (modalNext) {
        modalNext.disabled =
            currentServiceIndex ===
            serviceList.length - 1;
    }
}
/* =========================================================
   OPEN SERVICE
========================================================= */
function openService(index) {
    currentServiceIndex = index;
    updateServiceModal();
    if (!serviceModal) {
        return;
    }
    serviceModal.classList.add("active");
    serviceModal.setAttribute(
        "aria-hidden",
        "false"
    );
    document.body.classList.add(
        "modal-open"
    );
    if (typeof lenis !== "undefined") {
        lenis.stop();
    }
    setModalCursor(true);
    requestAnimationFrame(() => {
        if (modalClose) {
            modalClose.focus();
        }
    });
}
/* =========================================================
   CLOSE SERVICE
========================================================= */
function closeServiceModal() {
    if (!serviceModal) {
        return;
    }
    serviceModal.classList.remove(
        "active"
    );
    serviceModal.setAttribute(
        "aria-hidden",
        "true"
    );
    document.body.classList.remove(
        "modal-open"
    );
    if (typeof lenis !== "undefined") {
        lenis.start();
    }
    setModalCursor(false);
}
/* =========================================================
   CHANGE SERVICE
========================================================= */
function changeService(direction) {
    const nextIndex =
        currentServiceIndex + direction;
    if (
        nextIndex < 0 ||
        nextIndex >= serviceList.length
    ) {
        return;
    }
    gsap.to(
        [modalImage, ".modal-content"],
        {
            opacity: 0,
            x:
                direction > 0
                    ? -20
                    : 20,
            duration: 0.18,
            ease: "power2.in",
            overwrite: true,
            onComplete: () => {
                currentServiceIndex =
                    nextIndex;
                updateServiceModal();
                gsap.fromTo(
                    [modalImage, ".modal-content"],
                    {
                        opacity: 0,
                        x:
                            direction > 0
                                ? 20
                                : -20
                    },
                    {
                        opacity: 1,
                        x: 0,
                        duration: 0.35,
                        ease: "power3.out",
                        overwrite: true
                    }
                );
            }
        }
    );
}
/* =========================================================
   SERVICE OPEN BUTTONS
========================================================= */
serviceList.forEach((card, index) => {
    const button =
        card.querySelector(".service-open");
    if (button) {
        button.addEventListener(
            "click",
            (event) => {
                event.stopPropagation();
                openService(index);
            }
        );
    }
    card.addEventListener(
        "click",
        (event) => {
            if (
                event.target.closest(
                    ".service-open"
                )
            ) {
                return;
            }
            openService(index);
        }
    );
});
/* =========================================================
   PREVIOUS
========================================================= */
if (modalPrev) {
    modalPrev.addEventListener(
        "click",
        () => {
            changeService(-1);
        }
    );
}
/* =========================================================
   NEXT
========================================================= */
if (modalNext) {
    modalNext.addEventListener(
        "click",
        () => {
            changeService(1);
        }
    );
}
/* =========================================================
   CLOSE BUTTON
========================================================= */
if (modalClose) {
    modalClose.addEventListener(
        "click",
        closeServiceModal
    );
}
/* =========================================================
   BACKDROP CLOSE
========================================================= */
const modalBackdrop =
    document.querySelector(
        ".modal-backdrop"
    );
if (modalBackdrop) {
    modalBackdrop.addEventListener(
        "click",
        closeServiceModal
    );
}
/* =========================================================
   KEYBOARD CONTROLS
========================================================= */
document.addEventListener(
    "keydown",
    (event) => {
        if (
            !serviceModal ||
            !serviceModal.classList.contains(
                "active"
            )
        ) {
            return;
        }
        if (event.key === "Escape") {
            closeServiceModal();
        }
        if (event.key === "ArrowLeft") {
            changeService(-1);
        }
        if (event.key === "ArrowRight") {
            changeService(1);
        }
    }
);
/* =========================================================
   MODAL CURSOR INTERACTIONS
========================================================= */
document
    .querySelectorAll(
        ".modal-close, .modal-nav-button, .modal-contact"
    )
    .forEach((element) => {
        element.addEventListener(
            "mouseenter",
            () => {
                if (cursorRing) {
                    cursorRing.classList.add(
                        "hover"
                    );
                }
            }
        );
        element.addEventListener(
            "mouseleave",
            () => {
                if (cursorRing) {
                    cursorRing.classList.remove(
                        "hover"
                    );
                }
            }
        );
    });
/* =========================================================
   MOBILE MENU
========================================================= */
const menuButton =
    document.querySelector(".menu-btn");
const mobileMenu =
    document.querySelector(".mobile-menu");
if (menuButton && mobileMenu) {
    menuButton.addEventListener(
        "click",
        () => {
            mobileMenu.classList.toggle(
                "open"
            );
        }
    );
}
document
    .querySelectorAll(
        ".mobile-menu a"
    )
    .forEach((link) => {
        link.addEventListener(
            "click",
            () => {
                if (mobileMenu) {
                    mobileMenu.classList.remove(
                        "open"
                    );
                }
            }
        );
    });
/* =========================================================
   PARALLAX WORK IMAGES
========================================================= */
gsap.utils
    .toArray(".work-image")
    .forEach((image) => {
        gsap.to(image, {
            backgroundPositionY: "30%",
            ease: "none",
            scrollTrigger: {
                trigger: image,
                scrub: true
            }
        });
    });
/* =========================================================
   PROCESS ANIMATION
========================================================= */
gsap.utils
    .toArray(".process-item")
    .forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 90%"
            },
            x:
                index % 2 === 0
                    ? -60
                    : 60,
            opacity: 0,
            duration: 1,
            ease: "power4.out"
        });
    });
/* =========================================================
   TESTIMONIAL ANIMATION
========================================================= */
gsap.from(".testimonial", {
    scrollTrigger: {
        trigger:
            ".testimonial-grid",
        start: "top 80%"
    },
    y: 60,
    opacity: 0,
    stagger: 0.15,
    duration: 1,
    ease: "power4.out"
});
/* =========================================================
   FEEDBACK FORM
========================================================= */
const feedbackForm =
    document.querySelector(
        "#feedbackForm"
    );
const formMessage =
    document.querySelector(
        "#formMessage"
    );
if (feedbackForm) {
    feedbackForm.addEventListener(
        "submit",
        (event) => {
            event.preventDefault();
            const formData =
                new FormData(
                    feedbackForm
                );
            const name =
                formData.get("name");
            if (formMessage) {
                formMessage.textContent =
                    `Thank you, ${name}. Your feedback matters to us.`;
            }
            feedbackForm.reset();
        }
    );
}
/* =========================================================
   ACTIVE NAVIGATION
========================================================= */
const sections =
    document.querySelectorAll(
        "section[id]"
    );
const navLinks =
    document.querySelectorAll(
        ".nav-links a"
    );
sections.forEach((section) => {
    ScrollTrigger.create({
        trigger: section,
        start: "top center",
        end: "bottom center",
        onEnter: () => {
            setActive(section.id);
        },
        onEnterBack: () => {
            setActive(section.id);
        }
    });
});
function setActive(id) {
    navLinks.forEach((link) => {
        link.classList.remove(
            "active"
        );
        if (
            link.getAttribute("href") ===
            `#${id}`
        ) {
            link.classList.add(
                "active"
            );
        }
    });
}
/* =========================================================
   CONTACT SMOOTH LINKS
========================================================= */
document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach((link) => {
        link.addEventListener(
            "click",
            (event) => {
                const target =
                    document.querySelector(
                        link.getAttribute(
                            "href"
                        )
                    );
                if (!target) {
                    return;
                }
                event.preventDefault();
                lenis.scrollTo(
                    target,
                    {
                        offset: -60,
                        duration: 1.4
                    }
                );
            }
        );
    });
/* =========================================================
   PAGE VISIBILITY
========================================================= */
document.addEventListener(
    "visibilitychange",
    () => {
        if (document.hidden) {
            document.title =
                "Come back — Things & Tales";
        } else {
            document.title =
                "Things & Tales — Made With Meaning";
        }
    }
);
/* =========================================================
   SMART NAVBAR — LIGHT / DARK SECTIONS
========================================================= */
const siteHeader =
    document.querySelector(".site-header");
const navSections =
    document.querySelectorAll(
        "section[data-nav-theme]"
    );
function updateNavbarTheme() {
    if (!siteHeader) return;
    const navCenter =
        siteHeader.getBoundingClientRect().bottom / 2;
    let currentTheme = "light";
    navSections.forEach((section) => {
        const rect =
            section.getBoundingClientRect();
        if (
            navCenter >= rect.top &&
            navCenter <= rect.bottom
        ) {
            currentTheme =
                section.dataset.navTheme;
        }
    });
    siteHeader.classList.toggle(
        "nav-dark",
        currentTheme === "dark"
    );
}
window.addEventListener(
    "scroll",
    updateNavbarTheme,
    { passive: true }
);
window.addEventListener(
    "resize",
    updateNavbarTheme
);
updateNavbarTheme();