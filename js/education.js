/* =====================================================
   SELİN ATEŞ — EDUCATION JS
   CINEMATIC / LIQUID GLASS / SCROLL EXPERIENCE
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =================================================
       GSAP KONTROLÜ
    ================================================= */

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

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
        return;
    }


    /* =================================================
       CUSTOM CURSOR
    ================================================= */

    const cursor =
        document.querySelector(".cursor");

    const cursorGlow =
        document.querySelector(".cursor-glow");


    if (cursor && cursorGlow) {

        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;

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


        function cursorAnimation() {

            currentX +=
                (mouseX - currentX) * 0.35;

            currentY +=
                (mouseY - currentY) * 0.35;


            glowX +=
                (mouseX - glowX) * 0.09;

            glowY +=
                (mouseY - glowY) * 0.09;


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
                cursorAnimation
            );
        }


        cursorAnimation();


        /* Cursor hover */

        const interactiveElements =
            document.querySelectorAll(
                "a, button, .learning-card, .education-timeline-item"
            );


        interactiveElements.forEach(
            (element) => {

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

            }
        );
    }


    /* =================================================
       HERO INTRO
    ================================================= */

    const hero =
        document.querySelector(
            ".education-hero"
        );


    const heroNumber =
        document.querySelector(
            ".education-hero-number"
        );


    const heroLabel =
        document.querySelector(
            ".education-hero-label"
        );


    const heroTitle =
        document.querySelector(
            ".education-hero h1"
        );


    const heroDescription =
        document.querySelector(
            ".education-hero-description"
        );


    const heroBottom =
        document.querySelector(
            ".education-hero-bottom"
        );


    const heroScroll =
        document.querySelector(
            ".education-scroll"
        );


    /* =================================================
       HERO TIMELINE
    ================================================= */

    const heroTimeline =
        gsap.timeline({
            defaults: {
                ease: "power4.out"
            }
        });


    if (heroNumber) {

        heroTimeline.from(
            heroNumber,
            {
                opacity: 0,
                x: -30,
                duration: 0.7
            },
            0
        );

    }


    if (heroLabel) {

        heroTimeline.from(
            heroLabel,
            {
                opacity: 0,
                y: 25,
                duration: 0.7
            },
            0.15
        );

    }


    if (heroTitle) {

        heroTimeline.from(
            heroTitle,
            {
                opacity: 0,
                y: 110,
                scale: 0.92,
                duration: 1.25,
                ease: "power4.out"
            },
            0.25
        );

    }


    if (heroDescription) {

        heroTimeline.from(
            heroDescription,
            {
                opacity: 0,
                y: 35,
                duration: 0.8
            },
            0.75
        );

    }


    if (heroBottom) {

        heroTimeline.from(
            heroBottom,
            {
                opacity: 0,
                duration: 0.6
            },
            1
        );

    }


    if (heroScroll) {

        heroTimeline.from(
            heroScroll,
            {
                opacity: 0,
                y: 15,
                duration: 0.6
            },
            1.1
        );

    }


    /* =================================================
       HERO MOUSE PARALLAX
    ================================================= */

    if (hero) {

        hero.addEventListener(
            "mousemove",
            (event) => {

                const rect =
                    hero.getBoundingClientRect();


                const x =
                    (event.clientX - rect.left)
                    / rect.width
                    - 0.5;


                const y =
                    (event.clientY - rect.top)
                    / rect.height
                    - 0.5;


                if (heroTitle) {

                    gsap.to(
                        heroTitle,
                        {
                            x: x * 12,
                            y: y * 8,

                            duration: 1,

                            ease: "power3.out",

                            overwrite: true
                        }
                    );

                }

            }
        );


        hero.addEventListener(
            "mouseleave",
            () => {

                if (heroTitle) {

                    gsap.to(
                        heroTitle,
                        {
                            x: 0,
                            y: 0,

                            duration: 1,

                            ease: "power3.out"
                        }
                    );

                }

            }
        );

    }


    /* =================================================
       HERO SCROLL PARALLAX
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
                    scale: 0.90,
                    opacity: 0.15,

                    ease: "none",

                    scrollTrigger: {

                        trigger: hero,

                        start: "top top",

                        end: "bottom top",

                        scrub: 1.4

                    }
                }
            );

        }


        if (heroDescription) {

            gsap.to(
                heroDescription,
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
       GLASS SECTION REVEAL
    ================================================= */

    const glassSections =
        document.querySelectorAll(
            ".education-glass-section"
        );


    glassSections.forEach(
        (section, index) => {

            const label =
                section.querySelector(
                    ".education-section-label"
                );


            const number =
                section.querySelector(
                    ".education-section-number"
                );


            gsap.from(
                section,
                {
                    opacity: 0,
                    y: 80,
                    scale: 0.97,

                    duration: 1,

                    ease: "power4.out",

                    scrollTrigger: {

                        trigger: section,

                        start: "top 88%",

                        once: true

                    }
                }
            );


            if (label) {

                gsap.from(
                    label,
                    {
                        opacity: 0,
                        x: -30,

                        duration: 0.7,

                        delay: 0.15,

                        ease: "power3.out",

                        scrollTrigger: {

                            trigger: section,

                            start: "top 82%",

                            once: true

                        }
                    }
                );

            }


            if (number) {

                gsap.from(
                    number,
                    {
                        opacity: 0,

                        duration: 0.7,

                        scrollTrigger: {

                            trigger: section,

                            start: "top 82%",

                            once: true

                        }
                    }
                );

            }

        }
    );


    /* =================================================
       INTRO SECTION
    ================================================= */

    const introTitle =
        document.querySelector(
            ".education-intro-grid h2"
        );


    const introParagraphs =
        document.querySelectorAll(
            ".education-text p"
        );


    if (introTitle) {

        gsap.from(
            introTitle,
            {
                opacity: 0,
                y: 90,
                clipPath:
                    "inset(100% 0 0 0)",

                duration: 1.2,

                ease: "power4.out",

                scrollTrigger: {

                    trigger:
                        ".education-intro-grid",

                    start: "top 80%",

                    once: true

                }
            }
        );

    }


    introParagraphs.forEach(
        (paragraph, index) => {

            gsap.from(
                paragraph,
                {
                    opacity: 0,
                    x: 50,

                    duration: 0.75,

                    delay:
                        index * 0.12,

                    ease: "power3.out",

                    scrollTrigger: {

                        trigger:
                            ".education-text",

                        start: "top 82%",

                        once: true

                    }
                }
            );

        }
    );


    /* =================================================
       TIMELINE
    ================================================= */

    const timelineItems =
        document.querySelectorAll(
            ".education-timeline-item"
        );


    timelineItems.forEach(
        (item, index) => {

            const year =
                item.querySelector(
                    ".education-timeline-year"
                );


            const line =
                item.querySelector(
                    ".education-timeline-line"
                );


            const content =
                item.querySelector(
                    ".education-timeline-content"
                );


            const dot =
                item.querySelector(
                    ".education-timeline-line span"
                );


            const tags =
                item.querySelectorAll(
                    ".education-tags span"
                );


            const timeline =
                gsap.timeline({

                    scrollTrigger: {

                        trigger: item,

                        start: "top 82%",

                        once: true

                    }

                });


            /* YEAR */

            if (year) {

                timeline.from(
                    year,
                    {
                        opacity: 0,
                        x: -40,

                        duration: 0.7,

                        ease: "power3.out"
                    },
                    0
                );

            }


            /* LINE */

            if (line) {

                timeline.from(
                    line,
                    {
                        scaleY: 0,

                        transformOrigin:
                            "top center",

                        duration: 1,

                        ease: "power3.inOut"
                    },
                    0.1
                );

            }


            /* DOT */

            if (dot) {

                timeline.from(
                    dot,
                    {
                        opacity: 0,
                        scale: 0,

                        duration: 0.5,

                        ease: "back.out(2)"
                    },
                    0.25
                );


                timeline.to(
                    dot,
                    {
                        boxShadow:
                            "0 0 0 5px rgba(255,32,32,.06), 0 0 35px rgba(255,32,32,.7)",

                        duration: 0.4,

                        yoyo: true,

                        repeat: 1
                    },
                    0.7
                );

            }


            /* CONTENT */

            if (content) {

                timeline.from(
                    content,
                    {
                        opacity: 0,
                        x: 80,

                        duration: 0.9,

                        ease: "power4.out"
                    },
                    0.2
                );

            }


            /* TAGS */

            if (tags.length) {

                timeline.from(
                    tags,
                    {
                        opacity: 0,
                        y: 15,
                        scale: 0.9,

                        stagger: 0.06,

                        duration: 0.4,

                        ease: "back.out(1.4)"
                    },
                    0.65
                );

            }

        }
    );


    /* =================================================
       DESIGN × TECHNOLOGY
    ================================================= */

    const bridge =
        document.querySelector(
            ".education-bridge"
        );


    const bridgeTitle =
        document.querySelector(
            ".education-bridge-title"
        );


    const bridgeText =
        document.querySelector(
            ".education-bridge-text"
        );


    if (bridge) {

        gsap.from(
            bridge,
            {
                opacity: 0,
                scale: 0.94,
                y: 100,

                duration: 1.2,

                ease: "power4.out",

                scrollTrigger: {

                    trigger: bridge,

                    start: "top 85%",

                    once: true

                }
            }
        );

    }


    if (bridgeTitle) {

        gsap.from(
            bridgeTitle.children,
            {
                opacity: 0,
                x: -80,

                stagger: 0.14,

                duration: 0.9,

                ease: "power4.out",

                scrollTrigger: {

                    trigger: bridge,

                    start: "top 75%",

                    once: true

                }
            }
        );

    }


    if (bridgeText) {

        gsap.from(
            bridgeText.querySelectorAll("p"),
            {
                opacity: 0,
                y: 35,

                stagger: 0.12,

                duration: 0.7,

                ease: "power3.out",

                scrollTrigger: {

                    trigger: bridge,

                    start: "top 70%",

                    once: true

                }
            }
        );

    }


    /* =================================================
       LEARNING CARDS
    ================================================= */

    const learningCards =
        document.querySelectorAll(
            ".learning-card"
        );


    learningCards.forEach(
        (card, index) => {

            gsap.from(
                card,
                {
                    opacity: 0,
                    y: 80,
                    scale: 0.92,

                    duration: 0.8,

                    delay:
                        index * 0.10,

                    ease: "power4.out",

                    scrollTrigger: {

                        trigger: card,

                        start: "top 88%",

                        once: true

                    }
                }
            );


            /* 3D GLASS */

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
                        * 7;


                    const rotateX =
                        ((y / rect.height) - .5)
                        * -7;


                    gsap.to(
                        card,
                        {
                            rotateX,
                            rotateY,

                            transformPerspective:
                                800,

                            duration: .35,

                            ease: "power2.out",

                            overwrite: true
                        }
                    );


                    /* Mouse light */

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

                    gsap.to(
                        card,
                        {
                            rotateX: 0,
                            rotateY: 0,

                            duration: .7,

                            ease: "power3.out"
                        }
                    );


                    card.style.background =
                        "rgba(255,255,255,.018)";

                }
            );

        }
    );


    /* =================================================
       PHILOSOPHY
    ================================================= */

    const philosophy =
        document.querySelector(
            ".education-philosophy"
        );


    const philosophyTitle =
        document.querySelector(
            ".education-philosophy h2"
        );


    const philosophyText =
        document.querySelector(
            ".education-philosophy-text"
        );


    if (philosophy) {

        gsap.from(
            philosophy,
            {
                opacity: 0,
                y: 100,
                scale: .96,

                duration: 1.1,

                ease: "power4.out",

                scrollTrigger: {

                    trigger: philosophy,

                    start: "top 85%",

                    once: true

                }
            }
        );

    }


    if (philosophyTitle) {

        gsap.from(
            philosophyTitle,
            {
                opacity: 0,
                y: 100,

                duration: 1.1,

                ease: "power4.out",

                scrollTrigger: {

                    trigger: philosophy,

                    start: "top 75%",

                    once: true

                }
            }
        );

    }


    if (philosophyText) {

        gsap.from(
            philosophyText.querySelectorAll("p"),
            {
                opacity: 0,
                x: 50,

                stagger: .12,

                duration: .7,

                ease: "power3.out",

                scrollTrigger: {

                    trigger: philosophy,

                    start: "top 70%",

                    once: true

                }
            }
        );

    }


    /* =================================================
       FINAL SECTION
    ================================================= */

    const finalSection =
        document.querySelector(
            ".education-final"
        );


    const finalTitle =
        document.querySelector(
            ".education-final h2"
        );


    const finalText =
        document.querySelector(
            ".education-final p"
        );


    const finalLinks =
        document.querySelectorAll(
            ".education-final-links a"
        );


    if (finalSection) {

        gsap.from(
            finalSection,
            {
                opacity: 0,
                y: 100,
                scale: .95,

                duration: 1.2,

                ease: "power4.out",

                scrollTrigger: {

                    trigger: finalSection,

                    start: "top 85%",

                    once: true

                }
            }
        );

    }


    if (finalTitle) {

        gsap.from(
            finalTitle,
            {
                opacity: 0,
                y: 100,

                duration: 1.1,

                ease: "power4.out",

                scrollTrigger: {

                    trigger: finalSection,

                    start: "top 70%",

                    once: true

                }
            }
        );

    }


    if (finalText) {

        gsap.from(
            finalText,
            {
                opacity: 0,
                y: 35,

                duration: .8,

                ease: "power3.out",

                scrollTrigger: {

                    trigger: finalSection,

                    start: "top 65%",

                    once: true

                }
            }
        );

    }


    if (finalLinks.length) {

        gsap.from(
            finalLinks,
            {
                opacity: 0,
                y: 30,
                scale: .9,

                stagger: .1,

                duration: .6,

                ease: "back.out(1.5)",

                scrollTrigger: {

                    trigger: finalSection,

                    start: "top 60%",

                    once: true

                }
            }
        );

    }


    /* =================================================
       FINAL LINKS HOVER
    ================================================= */

    finalLinks.forEach(
        (link) => {

            link.addEventListener(
                "mouseenter",
                () => {

                    gsap.to(
                        link,
                        {
                            y: -5,

                            duration: .35,

                            ease: "power3.out"
                        }
                    );

                }
            );


            link.addEventListener(
                "mouseleave",
                () => {

                    gsap.to(
                        link,
                        {
                            y: 0,

                            duration: .5,

                            ease: "power3.out"
                        }
                    );

                }
            );

        }
    );


    /* =================================================
       GLASS LIGHT EFFECT
    ================================================= */

    const glassElements =
        document.querySelectorAll(
            ".education-glass-section, " +
            ".education-bridge, " +
            ".education-philosophy, " +
            ".education-final"
        );


    glassElements.forEach(
        (element) => {

            element.addEventListener(
                "mousemove",
                (event) => {

                    const rect =
                        element.getBoundingClientRect();


                    const x =
                        (
                            event.clientX -
                            rect.left
                        ) / rect.width * 100;


                    const y =
                        (
                            event.clientY -
                            rect.top
                        ) / rect.height * 100;


                    element.style.background =
                        `
                        radial-gradient(
                            circle at
                            ${x}% ${y}%,
                            rgba(255,255,255,.045),
                            rgba(255,255,255,.018) 40%,
                            rgba(255,255,255,.012)
                        )
                        `;

                }
            );


            element.addEventListener(
                "mouseleave",
                () => {

                    element.style.background =
                        "rgba(255,255,255,.018)";

                }
            );

        }
    );


    /* =================================================
       SCROLL PROGRESS
    ================================================= */

    const progress =
        document.createElement("div");


    progress.className =
        "education-scroll-progress";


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
    if (heroDescription) {

    gsap.fromTo(
        heroDescription,

        {
            opacity: 0,
            y: 35
        },

        {
            opacity: 1,
            y: 0,

            duration: 0.8,

            delay: 0.2,

            ease: "power3.out"
        }
    );

}

});

/* =====================================================
   TIMELINE SCROLL PROGRESS
===================================================== */

const educationTimeline =
    document.querySelector(".education-timeline");

const timelineItems =
    document.querySelectorAll(
        ".education-timeline-item"
    );


if (
    educationTimeline &&
    timelineItems.length &&
    typeof ScrollTrigger !== "undefined"
) {

    /* ---------------------------------------------
       YILLARI DATA ATTRIBUTE OLARAK EKLE
    --------------------------------------------- */

    timelineItems.forEach((item) => {

        const year =
            item.querySelector(
                ".education-timeline-year strong"
            );

        const content =
            item.querySelector(
                ".education-timeline-content"
            );

        if (year && content) {

            content.setAttribute(
                "data-year",
                year.textContent.trim()
            );

        }

    });


    /* ---------------------------------------------
       TIMELINE SCROLL
    --------------------------------------------- */

    ScrollTrigger.create({

        trigger: educationTimeline,

        start: "top 65%",

        end: "bottom 65%",

        scrub: true,

        onUpdate: (self) => {

            educationTimeline.style.setProperty(
                "--timeline-progress",
                `${self.progress * 100}%`
            );

        }

    });


    /* ---------------------------------------------
       AKTİF ITEM
    --------------------------------------------- */

    timelineItems.forEach((item) => {

        ScrollTrigger.create({

            trigger: item,

            start: "top 60%",

            end: "bottom 60%",

            onEnter: () => {

                timelineItems.forEach(
                    (other) => {

                        other.classList.remove(
                            "timeline-active"
                        );

                    }
                );

                item.classList.add(
                    "timeline-active"
                );

            },

            onEnterBack: () => {

                timelineItems.forEach(
                    (other) => {

                        other.classList.remove(
                            "timeline-active"
                        );

                    }
                );

                item.classList.add(
                    "timeline-active"
                );

            }

        });

    });

}
/* =====================================================
   EDUCATION TIMELINE — SCROLL SYSTEM
===================================================== */

const timeline = document.querySelector(".education-timeline");
const timelineItems = document.querySelectorAll(
    ".education-timeline-item"
);

if (timeline && timelineItems.length) {

    /* ---------------------------------------------
       YIL BİLGİLERİNİ EKLE
    --------------------------------------------- */

    timelineItems.forEach((item) => {

        const year = item.querySelector(
            ".education-timeline-year strong"
        );

        const content = item.querySelector(
            ".education-timeline-content"
        );

        if (year && content) {

            content.setAttribute(
                "data-year",
                year.textContent.trim()
            );

        }

    });


    /* ---------------------------------------------
       AKTİF ITEM KONTROLÜ
    --------------------------------------------- */

    function updateTimeline() {

        const viewportCenter =
            window.innerHeight * 0.52;

        let closestItem = null;
        let closestDistance = Infinity;


        timelineItems.forEach((item) => {

            const rect =
                item.getBoundingClientRect();

            const itemCenter =
                rect.top + rect.height / 2;

            const distance =
                Math.abs(
                    itemCenter - viewportCenter
                );


            if (distance < closestDistance) {

                closestDistance = distance;

                closestItem = item;

            }

        });


        timelineItems.forEach((item) => {

            item.classList.remove(
                "timeline-active"
            );

        });


        if (closestItem) {

            closestItem.classList.add(
                "timeline-active"
            );

        }


        /* -----------------------------------------
           ÇİZGİ İLERLEMESİ
        ----------------------------------------- */

        const timelineRect =
            timeline.getBoundingClientRect();


        const viewportPoint =
            viewportCenter -
            timelineRect.top;


        let progress =
            viewportPoint /
            timelineRect.height;


        progress =
            Math.max(
                0,
                Math.min(1, progress)
            );


        timeline.style.setProperty(
            "--timeline-progress",
            `${progress * 100}%`
        );

    }


    /* ---------------------------------------------
       SCROLL
    --------------------------------------------- */

    window.addEventListener(
        "scroll",
        updateTimeline,
        { passive: true }
    );


    window.addEventListener(
        "resize",
        updateTimeline
    );


    /* İlk çalıştır */
    updateTimeline();

}

/* =====================================================
   DESIGN × CODE × EXPERIENCE
===================================================== */

const bridgeSection =
    document.querySelector(".education-bridge");

const bridgeTitle =
    document.querySelector(".education-bridge-title");

if (
    bridgeSection &&
    bridgeTitle
) {

    const bridgeElements =
        bridgeTitle.children;


    /* ---------------------------------------------
       BAŞLANGIÇ DURUMU
    --------------------------------------------- */

    gsap.set(
        bridgeElements,
        {
            opacity: 0,
            y: 80
        }
    );


    /* ---------------------------------------------
       SCROLL ANIMATION
    --------------------------------------------- */

    ScrollTrigger.create({

        trigger: bridgeSection,

        start: "top 72%",

        once: true,

        onEnter: () => {

            bridgeSection.classList.add(
                "bridge-active"
            );


            const animation =
                gsap.timeline();


            animation.to(
                bridgeElements[0],
                {
                    opacity: 1,
                    y: 0,

                    duration: .8,

                    ease:
                        "power4.out"
                }
            );


            if (bridgeElements[1]) {

                animation.to(
                    bridgeElements[1],
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1.2,

                        duration: .5,

                        ease:
                            "back.out(2)"
                    },
                    "-=.35"
                );

            }


            if (bridgeElements[2]) {

                animation.to(
                    bridgeElements[2],
                    {
                        opacity: 1,
                        y: 0,

                        duration: .8,

                        ease:
                            "power4.out"
                    },
                    "-=.2"
                );

            }


            if (bridgeElements[3]) {

                animation.to(
                    bridgeElements[3],
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1.2,

                        duration: .5,

                        ease:
                            "back.out(2)"
                    },
                    "-=.35"
                );

            }


            if (bridgeElements[4]) {

                animation.to(
                    bridgeElements[4],
                    {
                        opacity: 1,
                        y: 0,

                        duration: 1,

                        ease:
                            "power4.out"
                    },
                    "-=.15"
                );

            }

        }

    });


    /* ---------------------------------------------
       MOUSE PARALLAX
    --------------------------------------------- */

    bridgeSection.addEventListener(
        "mousemove",
        (event) => {

            const rect =
                bridgeSection.getBoundingClientRect();


            const x =
                (event.clientX - rect.left)
                / rect.width
                - .5;


            const y =
                (event.clientY - rect.top)
                / rect.height
                - .5;


            gsap.to(
                bridgeTitle,
                {
                    x: x * 12,
                    y: y * 8,

                    duration: .8,

                    ease:
                        "power3.out",

                    overwrite: true
                }
            );

        }
    );


    bridgeSection.addEventListener(
        "mouseleave",
        () => {

            gsap.to(
                bridgeTitle,
                {
                    x: 0,
                    y: 0,

                    duration: 1,

                    ease:
                        "power3.out"
                }
            );

        }
    );

}