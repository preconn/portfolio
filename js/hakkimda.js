document.addEventListener("DOMContentLoaded", () => {

    if (
        typeof gsap === "undefined" ||
        typeof ScrollTrigger === "undefined"
    ) {

        console.error(
            "GSAP veya ScrollTrigger yüklenemedi."
        );

        return;

    }


    gsap.registerPlugin(
        ScrollTrigger
    );


    /* =====================================================
       CURSOR
    ===================================================== */

    const cursor =
        document.querySelector(".cursor");

    const glow =
        document.querySelector(".cursor-glow");


    if (
        cursor &&
        glow &&
        window.matchMedia("(pointer:fine)").matches
    ) {

        let mouseX = 0;
        let mouseY = 0;

        let glowX = 0;
        let glowY = 0;


        window.addEventListener(
            "mousemove",
            (event) => {

                mouseX =
                    event.clientX;

                mouseY =
                    event.clientY;


                gsap.to(
                    cursor,
                    {
                        x: mouseX,
                        y: mouseY,

                        duration: .08,

                        ease:
                            "power2.out"
                    }
                );

            }
        );


        function moveGlow() {

            glowX +=
                (
                    mouseX -
                    glowX
                ) * .08;


            glowY +=
                (
                    mouseY -
                    glowY
                ) * .08;


            gsap.set(
                glow,
                {
                    x: glowX,
                    y: glowY
                }
            );


            requestAnimationFrame(
                moveGlow
            );

        }


        moveGlow();

    }


    /* =====================================================
       HERO
    ===================================================== */

    gsap.fromTo(
        ".hero-title",
        {
            opacity: 0,
            y: 130
        },
        {
            opacity: 1,
            y: 0,

            duration:
                1.4,

            ease:
                "power4.out"
        }
    );


    gsap.fromTo(
        ".hero-label",
        {
            opacity: 0,
            y: -20
        },
        {
            opacity: 1,
            y: 0,

            duration:
                .8,

            delay:
                .4
        }
    );


    gsap.to(
        ".hero-title",
        {
            y: -130,

            scrollTrigger: {

                trigger:
                    ".about-hero",

                start:
                    "top top",

                end:
                    "bottom top",

                scrub:
                    1.2
            }

        }
    );


    gsap.to(
        ".hero-grid",
        {
            y: 120,

            scrollTrigger: {

                trigger:
                    ".about-hero",

                start:
                    "top top",

                end:
                    "bottom top",

                scrub:
                    2
            }

        }
    );


    /* =====================================================
       WORD SECTION
    ===================================================== */

    gsap.fromTo(
        ".words-heading",
        {
            opacity: 0,
            x: -100
        },
        {
            opacity: 1,
            x: 0,

            duration:
                1,

            ease:
                "power3.out",

            scrollTrigger: {

                trigger:
                    ".words-section",

                start:
                    "top 70%",

                toggleActions:
                    "play none none reverse"
            }

        }
    );


    const words =
        document.querySelectorAll(
            ".word-item"
        );


    words.forEach(
        (word, index) => {

            gsap.fromTo(
                word,
                {
                    opacity: 0,
                    x: -60
                },
                {
                    opacity: 1,
                    x: 0,

                    duration:
                        .7,

                    delay:
                        index * .08,

                    ease:
                        "power3.out",

                    scrollTrigger: {

                        trigger:
                            word,

                        start:
                            "top 88%",

                        toggleActions:
                            "play none none reverse"
                    }

                }
            );


            word.addEventListener(
                "mouseenter",
                () => {

                    gsap.to(
                        word.querySelector("h3"),
                        {
                            letterSpacing:
                                ".03em",

                            duration:
                                .3
                        }
                    );

                }
            );


            word.addEventListener(
                "mouseleave",
                () => {

                    gsap.to(
                        word.querySelector("h3"),
                        {
                            letterSpacing:
                                "-.02em",

                            duration:
                                .3
                        }
                    );

                }
            );

        }
    );


    /* =====================================================
       STATEMENT
    ===================================================== */

    const statementLines =
        document.querySelectorAll(
            ".statement-line"
        );


    statementLines.forEach(
        (line, index) => {

            gsap.fromTo(
                line,
                {
                    opacity: 0,
                    y: 100
                },
                {
                    opacity: 1,
                    y: 0,

                    duration:
                        .9,

                    delay:
                        index * .12,

                    ease:
                        "power4.out",

                    scrollTrigger: {

                        trigger:
                            ".statement-section",

                        start:
                            "top 65%",

                        toggleActions:
                            "play none none reverse"
                    }

                }
            );

        }
    );


    gsap.fromTo(
        ".statement-description",
        {
            opacity: 0,
            y: 50
        },
        {
            opacity: 1,
            y: 0,

            duration:
                .8,

            scrollTrigger: {

                trigger:
                    ".statement-description",

                start:
                    "top 85%",

                toggleActions:
                    "play none none reverse"
            }

        }
    );


    /* =====================================================
       DIGITAL DNA
    ===================================================== */

    gsap.to(
        ".ring-1",
        {
            rotation: 360,

            duration:
                18,

            repeat:
                -1,

            ease:
                "none"
        }
    );


    gsap.to(
        ".ring-2",
        {
            rotation: -360,

            duration:
                24,

            repeat:
                -1,

            ease:
                "none"
        }
    );


    gsap.to(
        ".ring-3",
        {
            rotation: 360,

            duration:
                30,

            repeat:
                -1,

            ease:
                "none"
        }
    );


    gsap.to(
        ".dna-center",
        {
            boxShadow:
                "0 0 80px rgba(255,32,24,.4)",

            repeat:
                -1,

            yoyo:
                true,

            duration:
                1.5,

            ease:
                "sine.inOut"
        }
    );


    gsap.fromTo(
        ".dna-left",
        {
            opacity: 0,
            x: -80
        },
        {
            opacity: 1,
            x: 0,

            duration:
                1,

            ease:
                "power3.out",

            scrollTrigger: {

                trigger:
                    ".dna-section",

                start:
                    "top 70%",

                toggleActions:
                    "play none none reverse"
            }

        }
    );


    gsap.fromTo(
        ".dna-visual",
        {
            opacity: 0,
            scale: .7,
            rotation: -20
        },
        {
            opacity: 1,
            scale: 1,
            rotation: 0,

            duration:
                1.3,

            ease:
                "power4.out",

            scrollTrigger: {

                trigger:
                    ".dna-section",

                start:
                    "top 70%",

                toggleActions:
                    "play none none reverse"
            }

        }
    );


    /* =====================================================
       EDUCATION
    ===================================================== */

    gsap.fromTo(
        ".education-heading",
        {
            opacity: 0,
            y: 80
        },
        {
            opacity: 1,
            y: 0,

            duration:
                1,

            ease:
                "power3.out",

            scrollTrigger: {

                trigger:
                    ".education-section",

                start:
                    "top 70%",

                toggleActions:
                    "play none none reverse"
            }

        }
    );


    const education =
        document.querySelectorAll(
            ".education-item"
        );


    education.forEach(
        (item, index) => {

            gsap.fromTo(
                item,
                {
                    opacity: 0,
                    x: -70
                },
                {
                    opacity: 1,
                    x: 0,

                    duration:
                        .8,

                    delay:
                        index * .15,

                    ease:
                        "power3.out",

                    scrollTrigger: {

                        trigger:
                            ".education-list",

                        start:
                            "top 75%",

                        toggleActions:
                            "play none none reverse"
                    }

                }
            );

        }
    );


    /* =====================================================
       FINAL
    ===================================================== */

    gsap.fromTo(
        ".about-final h2",
        {
            opacity: 0,
            y: 120
        },
        {
            opacity: 1,
            y: 0,

            duration:
                1.2,

            ease:
                "power4.out",

            scrollTrigger: {

                trigger:
                    ".about-final",

                start:
                    "top 70%",

                toggleActions:
                    "play none none reverse"
            }

        }
    );


    gsap.fromTo(
        ".final-button",
        {
            opacity: 0,
            y: 40
        },
        {
            opacity: 1,
            y: 0,

            duration:
                .7,

            stagger:
                .12,

            scrollTrigger: {

                trigger:
                    ".final-links",

                start:
                    "top 85%",

                toggleActions:
                    "play none none reverse"
            }

        }
    );


    /* =====================================================
       COUNTER
    ===================================================== */

    const counter =
        document.querySelector(
            "#aboutCounter"
        );


    const sections = [
        ".about-hero",
        ".words-section",
        ".statement-section",
        ".dna-section",
        ".education-section"
    ];


    sections.forEach(
        (selector, index) => {

            ScrollTrigger.create({

                trigger:
                    selector,

                start:
                    "top center",

                end:
                    "bottom center",

                onEnter: () => {

                    if (counter) {

                        counter.textContent =
                            `${String(index + 1).padStart(2, "0")} / 05`;

                    }

                },

                onEnterBack: () => {

                    if (counter) {

                        counter.textContent =
                            `${String(index + 1).padStart(2, "0")} / 05`;

                    }

                }

            });

        }
    );


    /* =====================================================
       REFRESH
    ===================================================== */

    window.addEventListener(
        "load",
        () => {

            ScrollTrigger.refresh();

        }
    );

});