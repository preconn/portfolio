/* =====================================================
   SELİN ATEŞ — ABOUT
   LIQUID GLASS / CINEMATIC INTERACTIONS
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =================================================
       GSAP KONTROLÜ
    ================================================= */

    if (typeof gsap === "undefined") {
        console.warn("GSAP yüklenemedi.");
        return;
    }

    if (typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
    }


    /* =================================================
       REDUCED MOTION
    ================================================= */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
        document.documentElement.classList.add(
            "reduced-motion"
        );

        return;
    }


    /* =================================================
       CUSTOM CURSOR
    ================================================= */

    const cursor = document.querySelector(".cursor");
    const cursorGlow = document.querySelector(".cursor-glow");

    if (cursor && cursorGlow) {

        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;

        let cursorX = mouseX;
        let cursorY = mouseY;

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

            cursorX +=
                (mouseX - cursorX) * 0.35;

            cursorY +=
                (mouseY - cursorY) * 0.35;

            glowX +=
                (mouseX - glowX) * 0.10;

            glowY +=
                (mouseY - glowY) * 0.10;


            cursor.style.transform =
                `translate3d(
                    ${cursorX}px,
                    ${cursorY}px,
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
    }


    /* =================================================
       HERO INTRO
    ================================================= */

    const heroNumber =
        document.querySelector(
            ".about-hero-number"
        );

    const heroLabel =
        document.querySelector(
            ".about-label"
        );

    const heroTitle =
        document.querySelector(
            ".about-hero h1"
        );

    const heroDescription =
        document.querySelector(
            ".about-hero-description"
        );

    const heroScroll =
        document.querySelector(
            ".about-scroll"
        );


    const heroTimeline = gsap.timeline({
        defaults: {
            ease: "power4.out"
        }
    });


    if (heroNumber) {

        heroTimeline.from(
            heroNumber,
            {
                opacity: 0,
                x: -25,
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
                y: 20,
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
                y: 90,
                scale: 0.94,
                duration: 1.2,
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
                y: 30,
                duration: 0.8
            },
            0.7
        );
    }


    if (heroScroll) {

        heroTimeline.from(
            heroScroll,
            {
                opacity: 0,
                y: 20,
                duration: 0.6
            },
            1
        );
    }


    /* =================================================
       HERO PARALLAX
    ================================================= */

    if (
        heroTitle &&
        typeof ScrollTrigger !== "undefined"
    ) {

        gsap.to(
            heroTitle,
            {
                y: 130,
                opacity: 0.15,
                ease: "none",

                scrollTrigger: {
                    trigger: ".about-hero",

                    start: "top top",
                    end: "bottom top",

                    scrub: 1.2
                }
            }
        );
    }


    /* =================================================
       HERO BACKGROUND CIRCLES
    ================================================= */

    const hero = document.querySelector(
        ".about-hero"
    );

    if (hero) {

        const circle =
            hero.querySelector(
                "::before"
            );

        /*
            CSS pseudo element doğrudan
            seçilemediği için mouse hareketini
            hero üzerinde hafif parallax olarak
            uyguluyoruz.
        */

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


                gsap.to(
                    hero,
                    {
                        "--hero-x":
                            `${x * 20}px`,

                        "--hero-y":
                            `${y * 20}px`,

                        duration: 1,

                        ease: "power3.out"
                    }
                );

            }
        );
    }


    /* =================================================
       IMAGE REVEAL
    ================================================= */

    const imageFrame =
        document.querySelector(
            ".about-image-frame"
        );


    if (
        imageFrame &&
        typeof ScrollTrigger !== "undefined"
    ) {

        gsap.fromTo(
            imageFrame,
            {
                opacity: 0,
                y: 90,
                scale: 0.94
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,

                duration: 1.2,

                ease: "power4.out",

                scrollTrigger: {
                    trigger:
                        ".about-image-section",

                    start:
                        "top 85%",

                    once: true
                }
            }
        );


        /* Görsel parallax */

        const image =
            imageFrame.querySelector("img");


        if (image) {

            gsap.to(
                image,
                {
                    yPercent: 8,

                    ease: "none",

                    scrollTrigger: {
                        trigger:
                            ".about-image-section",

                        start:
                            "top bottom",

                        end:
                            "bottom top",

                        scrub: 1
                    }
                }
            );
        }
    }


    /* =================================================
       SECTION REVEAL
    ================================================= */

    const sections =
        document.querySelectorAll(
            ".about-section"
        );


    sections.forEach(
        (section) => {

            const number =
                section.querySelector(
                    ".about-section-number"
                );

            const label =
                section.querySelector(
                    ".about-section-label"
                );

            const title =
                section.querySelector(
                    "h2"
                );


            const timeline =
                gsap.timeline({

                    scrollTrigger: {
                        trigger: section,

                        start:
                            "top 80%",

                        once: true
                    }

                });


            if (number) {

                timeline.from(
                    number,
                    {
                        opacity: 0,
                        x: 20,
                        duration: 0.5
                    },
                    0
                );
            }


            if (label) {

                timeline.from(
                    label,
                    {
                        opacity: 0,
                        y: 15,
                        duration: 0.5
                    },
                    0.05
                );
            }


            if (title) {

                timeline.from(
                    title,
                    {
                        opacity: 0,
                        y: 70,
                        duration: 0.9,

                        ease:
                            "power4.out"
                    },
                    0.1
                );
            }
        }
    );


    /* =================================================
       TEXT REVEAL
    ================================================= */

    const paragraphs =
        document.querySelectorAll(
            ".about-text-grid p"
        );


    paragraphs.forEach(
        (paragraph) => {

            gsap.from(
                paragraph,
                {
                    opacity: 0,
                    y: 30,
                    duration: 0.8,

                    ease:
                        "power3.out",

                    scrollTrigger: {
                        trigger: paragraph,

                        start:
                            "top 88%",

                        once: true
                    }
                }
            );
        }
    );


    /* =================================================
       SERVICES
    ================================================= */

    const services =
        document.querySelectorAll(
            ".service-item"
        );


    services.forEach(
        (service, index) => {

            gsap.from(
                service,
                {
                    opacity: 0,
                    x: -35,

                    duration: 0.7,

                    delay:
                        index * 0.06,

                    ease:
                        "power3.out",

                    scrollTrigger: {
                        trigger: service,

                        start:
                            "top 90%",

                        once: true
                    }
                }
            );


            service.addEventListener(
                "mouseenter",
                () => {

                    gsap.to(
                        service,
                        {
                            x: 8,

                            duration: 0.35,

                            ease:
                                "power3.out"
                        }
                    );
                }
            );


            service.addEventListener(
                "mouseleave",
                () => {

                    gsap.to(
                        service,
                        {
                            x: 0,

                            duration: 0.5,

                            ease:
                                "power3.out"
                        }
                    );
                }
            );
        }
    );


    /* =================================================
       EXPERIENCE
    ================================================= */

    const experienceItems =
        document.querySelectorAll(
            ".experience-item"
        );


    experienceItems.forEach(
        (item, index) => {

            gsap.from(
                item,
                {
                    opacity: 0,
                    y: 40,

                    duration: 0.8,

                    delay:
                        index * 0.08,

                    ease:
                        "power3.out",

                    scrollTrigger: {
                        trigger: item,

                        start:
                            "top 90%",

                        once: true
                    }
                }
            );
        }
    );


    /* =================================================
       TOOLS
    ================================================= */

    const tools =
        document.querySelectorAll(
            ".tool"
        );


    tools.forEach(
        (tool, index) => {

            gsap.from(
                tool,
                {
                    opacity: 0,
                    y: 45,
                    scale: 0.94,

                    duration: 0.75,

                    delay:
                        index * 0.07,

                    ease:
                        "power4.out",

                    scrollTrigger: {
                        trigger: tool,

                        start:
                            "top 88%",

                        once: true
                    }
                }
            );


            /* 3D mouse effect */

            tool.addEventListener(
                "mousemove",
                (event) => {

                    const rect =
                        tool.getBoundingClientRect();


                    const x =
                        event.clientX -
                        rect.left;

                    const y =
                        event.clientY -
                        rect.top;


                    const rotateY =
                        (
                            x / rect.width
                            - 0.5
                        ) * 6;


                    const rotateX =
                        (
                            y / rect.height
                            - 0.5
                        ) * -6;


                    gsap.to(
                        tool,
                        {
                            rotateX,
                            rotateY,

                            transformPerspective:
                                700,

                            duration: 0.35,

                            ease:
                                "power2.out"
                        }
                    );
                }
            );


            tool.addEventListener(
                "mouseleave",
                () => {

                    gsap.to(
                        tool,
                        {
                            rotateX: 0,
                            rotateY: 0,

                            duration: 0.7,

                            ease:
                                "power3.out"
                        }
                    );
                }
            );
        }
    );


    /* =================================================
       EDUCATION
    ================================================= */

    const educationItems =
        document.querySelectorAll(
            ".education-item"
        );


    educationItems.forEach(
        (item, index) => {

            gsap.from(
                item,
                {
                    opacity: 0,
                    x: 35,

                    duration: 0.8,

                    delay:
                        index * 0.08,

                    ease:
                        "power3.out",

                    scrollTrigger: {
                        trigger: item,

                        start:
                            "top 90%",

                        once: true
                    }
                }
            );
        }
    );


    /* =================================================
       STATEMENT
    ================================================= */

    const statement =
        document.querySelector(
            ".about-statement"
        );


    if (statement) {

        const title =
            statement.querySelector("h2");

        const text =
            statement.querySelector("p");


        if (title) {

            gsap.from(
                title,
                {
                    opacity: 0,
                    y: 90,
                    scale: 0.96,

                    duration: 1.1,

                    ease:
                        "power4.out",

                    scrollTrigger: {
                        trigger: statement,

                        start:
                            "top 75%",

                        once: true
                    }
                }
            );
        }


        if (text) {

            gsap.from(
                text,
                {
                    opacity: 0,
                    y: 35,

                    duration: 0.8,

                    delay: 0.2,

                    ease:
                        "power3.out",

                    scrollTrigger: {
                        trigger: statement,

                        start:
                            "top 65%",

                        once: true
                    }
                }
            );
        }
    }


    /* =================================================
       CONTACT
    ================================================= */

    const contact =
        document.querySelector(
            ".about-contact"
        );


    if (contact) {

        const title =
            contact.querySelector("h2");

        const button =
            contact.querySelector(
                ".about-contact-button"
            );


        if (title) {

            gsap.from(
                title,
                {
                    opacity: 0,
                    y: 100,
                    scale: 0.95,

                    duration: 1.2,

                    ease:
                        "power4.out",

                    scrollTrigger: {
                        trigger: contact,

                        start:
                            "top 75%",

                        once: true
                    }
                }
            );
        }


        if (button) {

            gsap.from(
                button,
                {
                    opacity: 0,
                    y: 30,

                    duration: 0.8,

                    delay: 0.25,

                    ease:
                        "power3.out",

                    scrollTrigger: {
                        trigger: contact,

                        start:
                            "top 70%",

                        once: true
                    }
                }
            );
        }
    }


    /* =================================================
       GLASS MOUSE LIGHT
    ================================================= */

    const glassElements =
        document.querySelectorAll(
            ".about-section, " +
            ".about-statement, " +
            ".about-contact, " +
            ".tool"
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
                            circle at ${x}% ${y}%,
                            rgba(255,255,255,.055),
                            rgba(255,255,255,.018) 42%,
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
       CONTACT BUTTON
    ================================================= */

    const contactButtons =
        document.querySelectorAll(
            ".about-contact-button"
        );


    contactButtons.forEach(
        (button) => {

            button.addEventListener(
                "mouseenter",
                () => {

                    gsap.to(
                        button,
                        {
                            y: -4,
                            duration: 0.35,

                            ease:
                                "power3.out"
                        }
                    );
                }
            );


            button.addEventListener(
                "mouseleave",
                () => {

                    gsap.to(
                        button,
                        {
                            y: 0,
                            duration: 0.5,

                            ease:
                                "power3.out"
                        }
                    );
                }
            );
        }
    );


    /* =================================================
       REFRESH
    ================================================= */

    if (
        typeof ScrollTrigger !== "undefined"
    ) {

        window.addEventListener(
            "load",
            () => {

                ScrollTrigger.refresh();

            }
        );

    }

});