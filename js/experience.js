/* =====================================================
   SELİN ATEŞ — EXPERIENCE JS
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    if (typeof gsap === "undefined") {
        console.warn("GSAP bulunamadı.");
        return;
    }

    if (typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
    }


    /* =================================================
       REDUCED MOTION
    ================================================= */

    const reduceMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

    if (reduceMotion) {
        return;
    }


    /* =================================================
       CURSOR
    ================================================= */

    const cursor =
        document.querySelector(".cursor");

    const cursorGlow =
        document.querySelector(".cursor-glow");


    if (cursor && cursorGlow) {

        let mouseX = innerWidth / 2;
        let mouseY = innerHeight / 2;

        let currentX = mouseX;
        let currentY = mouseY;

        let glowX = mouseX;
        let glowY = mouseY;


        window.addEventListener(
            "mousemove",
            (event) => {

                mouseX = event.clientX;
                mouseY = event.clientY;

            },
            { passive: true }
        );


        function animateCursor() {

            currentX +=
                (mouseX - currentX) * .35;

            currentY +=
                (mouseY - currentY) * .35;


            glowX +=
                (mouseX - glowX) * .08;

            glowY +=
                (mouseY - glowY) * .08;


            cursor.style.transform =
                `translate3d(
                    ${currentX}px,
                    ${currentY}px,
                    0
                )`;


            cursorGlow.style.transform =
                `translate3d(
                    ${glowX - 60}px,
                    ${glowY - 60}px,
                    0
                )`;


            requestAnimationFrame(
                animateCursor
            );
        }


        animateCursor();


        document
            .querySelectorAll("a, button, .experience-card, .experience-values-grid article")
            .forEach((element) => {

                element.addEventListener(
                    "mouseenter",
                    () => {

                        cursor.classList.add(
                            "cursor-active"
                        );

                        cursorGlow.classList.add(
                            "cursor-glow-active"
                        );

                    }
                );


                element.addEventListener(
                    "mouseleave",
                    () => {

                        cursor.classList.remove(
                            "cursor-active"
                        );

                        cursorGlow.classList.remove(
                            "cursor-glow-active"
                        );

                    }
                );

            });

    }


    /* =================================================
       HERO
    ================================================= */

    const hero =
        document.querySelector(
            ".experience-hero"
        );


    const heroLabel =
        document.querySelector(
            ".experience-hero-label"
        );


    const heroTitle =
        document.querySelector(
            ".experience-hero h1"
        );


    const heroText =
        document.querySelector(
            ".experience-hero-content p"
        );


    const heroNumber =
        document.querySelector(
            ".experience-hero-number"
        );


    const heroBottom =
        document.querySelector(
            ".experience-hero-bottom"
        );


    const heroScroll =
        document.querySelector(
            ".experience-scroll"
        );


    if (heroTitle) {

        gsap.fromTo(
            heroTitle,

            {
                opacity: 0,
                y: 100,
                scale: .92
            },

            {
                opacity: 1,
                y: 0,
                scale: 1,

                duration: 1.25,

                ease:
                    "power4.out"
            }
        );

    }


    if (heroLabel) {

        gsap.fromTo(
            heroLabel,

            {
                opacity: 0,
                y: 25
            },

            {
                opacity: 1,
                y: 0,

                duration: .7,

                delay: .1,

                ease:
                    "power3.out"
            }
        );

    }


    if (heroText) {

        gsap.fromTo(
            heroText,

            {
                opacity: 0,
                y: 35
            },

            {
                opacity: 1,
                y: 0,

                duration: .8,

                delay: .45,

                ease:
                    "power3.out"
            }
        );

    }


    if (heroNumber) {

        gsap.fromTo(
            heroNumber,

            {
                opacity: 0,
                x: -30
            },

            {
                opacity: 1,
                x: 0,

                duration: .7,

                ease:
                    "power3.out"
            }
        );

    }


    if (heroBottom) {

        gsap.fromTo(
            heroBottom,

            {
                opacity: 0
            },

            {
                opacity: 1,

                duration: .7,

                delay: .8
            }
        );

    }


    if (heroScroll) {

        gsap.fromTo(
            heroScroll,

            {
                opacity: 0,
                y: 15
            },

            {
                opacity: 1,
                y: 0,

                duration: .7,

                delay: 1,

                ease:
                    "power3.out"
            }
        );

    }


    /* =================================================
       HERO PARALLAX
    ================================================= */

    if (
        hero &&
        typeof ScrollTrigger !== "undefined"
    ) {

        if (heroTitle) {

            gsap.to(
                heroTitle,
                {
                    y: 180,
                    scale: .88,
                    opacity: .12,

                    ease: "none",

                    scrollTrigger: {

                        trigger: hero,

                        start: "top top",

                        end: "bottom top",

                        scrub: 1.5
                    }

                }
            );

        }


        if (heroText) {

            gsap.to(
                heroText,
                {
                    y: 100,
                    opacity: 0,

                    ease: "none",

                    scrollTrigger: {

                        trigger: hero,

                        start: "20% top",

                        end: "bottom top",

                        scrub: 1
                    }

                }
            );

        }

    }


    /* =================================================
       GLASS SECTIONS REVEAL
    ================================================= */

    const sections =
        document.querySelectorAll(
            ".experience-glass-section, " +
            ".experience-work-section, " +
            ".experience-skills, " +
            ".experience-values, " +
            ".experience-final"
        );


    sections.forEach((section) => {

        gsap.fromTo(
            section,

            {
                opacity: 0,
                y: 80,
                scale: .97
            },

            {
                opacity: 1,
                y: 0,
                scale: 1,

                duration: 1,

                ease:
                    "power4.out",

                scrollTrigger: {

                    trigger: section,

                    start: "top 88%",

                    once: true
                }

            }
        );

    });


    /* =================================================
       INTRO
    ================================================= */

    const introTitle =
        document.querySelector(
            ".experience-intro h2"
        );


    const introText =
        document.querySelector(
            ".experience-intro-text"
        );


    if (introTitle) {

        gsap.fromTo(
            introTitle,

            {
                opacity: 0,
                y: 90,
                clipPath:
                    "inset(100% 0 0 0)"
            },

            {
                opacity: 1,
                y: 0,
                clipPath:
                    "inset(0% 0 0 0)",

                duration: 1.1,

                ease:
                    "power4.out",

                scrollTrigger: {

                    trigger:
                        ".experience-intro",

                    start: "top 78%",

                    once: true
                }

            }
        );

    }


    if (introText) {

        gsap.fromTo(
            introText.querySelectorAll("p"),

            {
                opacity: 0,
                x: 50
            },

            {
                opacity: 1,
                x: 0,

                stagger: .12,

                duration: .7,

                ease:
                    "power3.out",

                scrollTrigger: {

                    trigger:
                        ".experience-intro",

                    start: "top 75%",

                    once: true
                }

            }
        );

    }


    /* =================================================
       EXPERIENCE CARDS
    ================================================= */

    const experienceCards =
        document.querySelectorAll(
            ".experience-card"
        );


    experienceCards.forEach(
        (card, index) => {

            const year =
                card.querySelector(
                    ".experience-card-year"
                );


            const main =
                card.querySelector(
                    ".experience-card-main"
                );


            const arrow =
                card.querySelector(
                    ".experience-card-arrow"
                );


            const tags =
                card.querySelectorAll(
                    ".experience-tags span"
                );


            /* Year data */

            if (main) {

                main.setAttribute(
                    "data-year",
                    card.dataset.year || ""
                );

            }


            /* Reveal */

            const tl =
                gsap.timeline({

                    scrollTrigger: {

                        trigger: card,

                        start: "top 82%",

                        once: true

                    }

                });


            if (year) {

                tl.fromTo(
                    year,

                    {
                        opacity: 0,
                        x: -40
                    },

                    {
                        opacity: 1,
                        x: 0,

                        duration: .7,

                        ease:
                            "power3.out"
                    },

                    0
                );

            }


            if (main) {

                tl.fromTo(
                    main,

                    {
                        opacity: 0,
                        x: 80
                    },

                    {
                        opacity: 1,
                        x: 0,

                        duration: .9,

                        ease:
                            "power4.out"
                    },

                    .1
                );

            }


            if (arrow) {

                tl.fromTo(
                    arrow,

                    {
                        opacity: 0,
                        scale: .5,
                        rotation: -30
                    },

                    {
                        opacity: 1,
                        scale: 1,
                        rotation: 0,

                        duration: .6,

                        ease:
                            "back.out(1.7)"
                    },

                    .35
                );

            }


            if (tags.length) {

                tl.fromTo(
                    tags,

                    {
                        opacity: 0,
                        y: 15,
                        scale: .9
                    },

                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,

                        stagger: .05,

                        duration: .4,

                        ease:
                            "back.out(1.4)"
                    },

                    .45
                );

            }


            /* 3D */

            card.addEventListener(
                "mousemove",
                (event) => {

                    const rect =
                        card.getBoundingClientRect();


                    const x =
                        event.clientX -
                        rect.left;


                    const y =
                        event.clientY -
                        rect.top;


                    const rotateY =
                        ((x / rect.width) - .5)
                        * 4;


                    const rotateX =
                        ((y / rect.height) - .5)
                        * -4;


                    gsap.to(
                        card,
                        {
                            rotateX,
                            rotateY,

                            transformPerspective:
                                1000,

                            duration: .35,

                            ease:
                                "power2.out",

                            overwrite: true
                        }
                    );

                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    gsap.to(
                        card,
                        {
                            rotateX: 0,
                            rotateY: 0,

                            duration: .6,

                            ease:
                                "power3.out"
                        }
                    );

                }
            );

        }
    );


    /* =================================================
       EXPERIENCE PROGRESS
    ================================================= */

    const workList =
        document.querySelector(
            ".experience-work-list"
        );


    if (
        workList &&
        experienceCards.length
    ) {

        function updateProgress() {

            const rect =
                workList.getBoundingClientRect();


            const point =
                window.innerHeight * .55;


            const progress =
                (
                    point - rect.top
                ) / rect.height;


            const value =
                Math.max(
                    0,
                    Math.min(
                        1,
                        progress
                    )
                );


            workList.style.setProperty(
                "--experience-progress",
                `${value * 100}%`
            );


            let closest = null;

            let distance =
                Infinity;


            experienceCards.forEach(
                (card) => {

                    const cardRect =
                        card.getBoundingClientRect();


                    const center =
                        cardRect.top +
                        cardRect.height / 2;


                    const difference =
                        Math.abs(
                            center - point
                        );


                    if (
                        difference <
                        distance
                    ) {

                        distance =
                            difference;

                        closest =
                            card;

                    }

                }
            );


            experienceCards.forEach(
                (card) => {

                    card.classList.remove(
                        "active"
                    );

                }
            );


            if (closest) {

                closest.classList.add(
                    "active"
                );

            }

        }


        window.addEventListener(
            "scroll",
            updateProgress,
            { passive: true }
        );


        window.addEventListener(
            "resize",
            updateProgress
        );


        updateProgress();

    }


    /* =================================================
       WHAT I DO
    ================================================= */

    const skillWords =
        document.querySelectorAll(
            ".experience-skills-title > *"
        );


    if (skillWords.length) {

        gsap.fromTo(
            skillWords,

            {
                opacity: 0,
                x: -80,
                y: 50
            },

            {
                opacity: 1,
                x: 0,
                y: 0,

                stagger: .12,

                duration: .9,

                ease:
                    "power4.out",

                scrollTrigger: {

                    trigger:
                        ".experience-skills",

                    start: "top 72%",

                    once: true
                }

            }
        );

    }


    /* =================================================
       VALUES
    ================================================= */

    const valueCards =
        document.querySelectorAll(
            ".experience-values-grid article"
        );


    valueCards.forEach(
        (card, index) => {

            gsap.fromTo(
                card,

                {
                    opacity: 0,
                    y: 70,
                    scale: .93
                },

                {
                    opacity: 1,
                    y: 0,
                    scale: 1,

                    duration: .75,

                    delay:
                        index * .1,

                    ease:
                        "power4.out",

                    scrollTrigger: {

                        trigger: card,

                        start: "top 88%",

                        once: true
                    }

                }
            );


            card.addEventListener(
                "mousemove",
                (event) => {

                    const rect =
                        card.getBoundingClientRect();


                    const x =
                        event.clientX -
                        rect.left;


                    const y =
                        event.clientY -
                        rect.top;


                    card.style.background =
                        `
                        radial-gradient(
                            circle at
                            ${x}px ${y}px,
                            rgba(255,255,255,.065),
                            rgba(255,255,255,.018) 45%
                        )
                        `;

                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    card.style.background =
                        "rgba(255,255,255,.018)";

                }
            );

        }
    );


    /* =================================================
       FINAL
    ================================================= */

    const finalSection =
        document.querySelector(
            ".experience-final"
        );


    const finalTitle =
        document.querySelector(
            ".experience-final h2"
        );


    const finalText =
        document.querySelector(
            ".experience-final-content p"
        );


    const finalLinks =
        document.querySelectorAll(
            ".experience-final-links a"
        );


    if (finalTitle) {

        gsap.fromTo(
            finalTitle,

            {
                opacity: 0,
                y: 100
            },

            {
                opacity: 1,
                y: 0,

                duration: 1.1,

                ease:
                    "power4.out",

                scrollTrigger: {

                    trigger: finalSection,

                    start: "top 70%",

                    once: true
                }

            }
        );

    }


    if (finalText) {

        gsap.fromTo(
            finalText,

            {
                opacity: 0,
                y: 35
            },

            {
                opacity: 1,
                y: 0,

                duration: .8,

                scrollTrigger: {

                    trigger: finalSection,

                    start: "top 65%",

                    once: true
                }

            }
        );

    }


    if (finalLinks.length) {

        gsap.fromTo(
            finalLinks,

            {
                opacity: 0,
                y: 30,
                scale: .9
            },

            {
                opacity: 1,
                y: 0,
                scale: 1,

                stagger: .1,

                duration: .6,

                ease:
                    "back.out(1.5)",

                scrollTrigger: {

                    trigger: finalSection,

                    start: "top 60%",

                    once: true
                }

            }
        );

    }


    /* =================================================
       SCROLL PROGRESS BAR
    ================================================= */

    const progress =
        document.createElement("div");


    progress.className =
        "experience-scroll-progress";


    progress.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 2px;
        background: #ff2020;
        transform: scaleX(0);
        transform-origin: left center;
        z-index: 9999;
        box-shadow: 0 0 12px rgba(255,32,32,.7);
        pointer-events: none;
    `;


    document.body.appendChild(
        progress
    );


    if (
        typeof ScrollTrigger !== "undefined"
    ) {

        ScrollTrigger.create({

            start: "top top",

            end: "max",

            onUpdate: (self) => {

                progress.style.transform =
                    `scaleX(${self.progress})`;

            }

        });

    }


    /* =================================================
       REFRESH
    ================================================= */

    window.addEventListener(
        "load",
        () => {

            if (
                typeof ScrollTrigger !== "undefined"
            ) {

                ScrollTrigger.refresh();

            }

        }
    );

});