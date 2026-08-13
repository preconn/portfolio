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


        function animateGlow() {

            glowX +=
                (mouseX - glowX) * .08;

            glowY +=
                (mouseY - glowY) * .08;


            gsap.set(
                glow,
                {
                    x: glowX,
                    y: glowY
                }
            );


            requestAnimationFrame(
                animateGlow
            );

        }


        animateGlow();

    }


    /* =====================================================
       HERO
    ===================================================== */

    gsap.fromTo(
        ".hero-title",
        {
            opacity: 0,
            y: 120
        },
        {
            opacity: 1,
            y: 0,

            duration: 1.3,

            ease:
                "power4.out"
        }
    );


    gsap.fromTo(
        ".hero-description",
        {
            opacity: 0,
            x: 50
        },
        {
            opacity: 1,
            x: 0,

            duration: .9,

            delay: .4,

            ease:
                "power3.out"
        }
    );


    gsap.to(
        ".hero-title",
        {
            y: -140,

            scrollTrigger: {

                trigger:
                    ".experience-hero",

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
            y: 100,

            scrollTrigger: {

                trigger:
                    ".experience-hero",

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
       INTRO
    ===================================================== */

    gsap.fromTo(
        ".intro-left",
        {
            opacity: 0,
            x: -80
        },
        {
            opacity: 1,
            x: 0,

            duration: 1,

            ease:
                "power3.out",

            scrollTrigger: {

                trigger:
                    ".experience-intro",

                start:
                    "top 70%",

                toggleActions:
                    "play none none reverse"

            }

        }
    );


    gsap.fromTo(
        ".intro-right",
        {
            opacity: 0,
            x: 80
        },
        {
            opacity: 1,
            x: 0,

            duration: 1,

            ease:
                "power3.out",

            scrollTrigger: {

                trigger:
                    ".experience-intro",

                start:
                    "top 70%",

                toggleActions:
                    "play none none reverse"

            }

        }
    );


    /* =====================================================
       EXPERIENCE CARDS
    ===================================================== */

    const cards =
        document.querySelectorAll(
            ".experience-card"
        );


    cards.forEach(
        (card, index) => {


            gsap.fromTo(
                card,
                {
                    opacity: 0,
                    y: 80
                },
                {
                    opacity: 1,
                    y: 0,

                    duration: .9,

                    delay:
                        index * .08,

                    ease:
                        "power3.out",

                    scrollTrigger: {

                        trigger:
                            card,

                        start:
                            "top 82%",

                        toggleActions:
                            "play none none reverse"

                    }

                }
            );


            ScrollTrigger.create({

                trigger:
                    card,

                start:
                    "top 55%",

                end:
                    "bottom 45%",

                onEnter: () => {

                    activateCard(
                        card
                    );

                },

                onEnterBack: () => {

                    activateCard(
                        card
                    );

                }

            });

        }
    );


    function activateCard(card) {

        cards.forEach(
            item => {

                item.classList.remove(
                    "active"
                );

            }
        );


        card.classList.add(
            "active"
        );


        const counter =
            document.querySelector(
                "#experienceCounter"
            );


        if (counter) {

            const number =
                card.dataset.index;

            counter.textContent =
                `${number} / 05`;

        }

    }


    /* =====================================================
       SKILLS
    ===================================================== */

    const skills =
        document.querySelectorAll(
            ".skill-box"
        );


    skills.forEach(
        (skill, index) => {

            gsap.fromTo(
                skill,
                {
                    opacity: 0,
                    y: 60
                },
                {
                    opacity: 1,
                    y: 0,

                    duration: .7,

                    delay:
                        index * .08,

                    ease:
                        "power3.out",

                    scrollTrigger: {

                        trigger:
                            skill,

                        start:
                            "top 85%",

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
        ".experience-final h2",
        {
            opacity: 0,
            y: 100
        },
        {
            opacity: 1,
            y: 0,

            duration: 1.2,

            ease:
                "power4.out",

            scrollTrigger: {

                trigger:
                    ".experience-final",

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

            duration: .7,

            stagger: .12,

            scrollTrigger: {

                trigger:
                    ".final-buttons",

                start:
                    "top 85%",

                toggleActions:
                    "play none none reverse"

            }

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