/* =====================================================
   SKILLS PAGE JS
   SELİN ATEŞ
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =================================================
       GSAP CONTROL
    ================================================== */

    if (typeof gsap === "undefined") {
        console.warn("GSAP yüklenemedi.");
        return;
    }


    if (typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
    }



    /* =================================================
       HERO ANIMATION
    ================================================== */

    const heroNumber = document.querySelector(".skills-hero-number");
    const heroLabel = document.querySelector(".skills-hero-label");
    const heroTitle = document.querySelector(".skills-hero h1");
    const heroText = document.querySelector(".skills-hero-content p");
    const heroBottom = document.querySelector(".skills-hero-bottom");
    const heroScroll = document.querySelector(".skills-scroll");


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
                x: -30,
                duration: 0.8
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
                duration: 0.8
            },
            0.15
        );

    }


    if (heroTitle) {

        heroTimeline.from(
            heroTitle,
            {
                opacity: 0,
                y: 100,
                skewY: 5,
                duration: 1.2
            },
            0.25
        );

    }


    if (heroText) {

        heroTimeline.from(
            heroText,
            {
                opacity: 0,
                y: 30,
                duration: 0.8
            },
            0.65
        );

    }


    if (heroBottom) {

        heroTimeline.from(
            heroBottom,
            {
                opacity: 0,
                duration: 0.8
            },
            0.9
        );

    }


    if (heroScroll) {

        heroTimeline.from(
            heroScroll,
            {
                opacity: 0,
                y: 15,
                duration: 0.7
            },
            1
        );

    }



    /* =================================================
       HERO PARALLAX
    ================================================== */

    if (typeof ScrollTrigger !== "undefined") {

        if (heroTitle) {

            gsap.to(
                heroTitle,
                {
                    y: -100,
                    opacity: 0.15,

                    scrollTrigger: {
                        trigger: ".skills-hero",
                        start: "top top",
                        end: "bottom top",
                        scrub: 1
                    }
                }
            );

        }


        if (heroText) {

            gsap.to(
                heroText,
                {
                    y: -45,
                    opacity: 0,

                    scrollTrigger: {
                        trigger: ".skills-hero",
                        start: "top top",
                        end: "65% top",
                        scrub: 1
                    }
                }
            );

        }

    }



    /* =================================================
       SKILLS SECTION
    ================================================== */

    const skillsSection = document.querySelector(".skills-section");

    if (skillsSection && typeof ScrollTrigger !== "undefined") {

        gsap.from(
            ".skills-section-top",
            {
                opacity: 0,
                y: 30,
                duration: 1,

                scrollTrigger: {
                    trigger: skillsSection,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );

    }



    /* =================================================
       SKILL ITEMS
    ================================================== */

    const skillItems = document.querySelectorAll(".skill-item");


    skillItems.forEach((item, index) => {

        const number = item.querySelector(".skill-number");
        const name = item.querySelector(".skill-name");
        const type = item.querySelector(".skill-type");
        const logo = item.querySelector(".skill-logo");
        const arrow = item.querySelector(".skill-arrow");


        /* =============================================
           SCROLL REVEAL
        ============================================== */

        if (typeof ScrollTrigger !== "undefined") {

            gsap.from(
                item,
                {
                    opacity: 0,
                    y: 70,
                    duration: 0.9,

                    ease: "power3.out",

                    delay: index * 0.02,

                    scrollTrigger: {
                        trigger: item,
                        start: "top 88%",
                        toggleActions: "play none none reverse"
                    }
                }
            );

        }



        /* =============================================
           HOVER
        ============================================== */

        item.addEventListener("mouseenter", () => {

            gsap.to(
                item,
                {
                    x: 8,
                    duration: 0.5,
                    ease: "power3.out"
                }
            );


            if (number) {

                gsap.to(
                    number,
                    {
                        x: 5,
                        duration: 0.4,
                        color: "#ff2020",
                        ease: "power3.out"
                    }
                );

            }


            if (name) {

                gsap.to(
                    name,
                    {
                        x: 12,
                        duration: 0.55,
                        ease: "power3.out"
                    }
                );

            }


            if (type) {

                gsap.to(
                    type,
                    {
                        x: 5,
                        duration: 0.45,
                        color: "rgba(255,255,255,.65)",
                        ease: "power3.out"
                    }
                );

            }


            if (logo) {

                gsap.to(
                    logo,
                    {
                        rotation: 0,
                        scale: 1.05,
                        duration: 0.6,
                        ease: "back.out(1.5)"
                    }
                );

            }


            if (arrow) {

                gsap.to(
                    arrow,
                    {
                        rotation: 45,
                        scale: 1.08,
                        duration: 0.45,
                        ease: "power3.out"
                    }
                );

            }

        });



        /* =============================================
           HOVER LEAVE
        ============================================== */

        item.addEventListener("mouseleave", () => {

            gsap.to(
                item,
                {
                    x: 0,
                    duration: 0.55,
                    ease: "power3.out"
                }
            );


            if (number) {

                gsap.to(
                    number,
                    {
                        x: 0,
                        color: "rgba(255,255,255,.25)",
                        duration: 0.45,
                        ease: "power3.out"
                    }
                );

            }


            if (name) {

                gsap.to(
                    name,
                    {
                        x: 0,
                        duration: 0.5,
                        ease: "power3.out"
                    }
                );

            }


            if (type) {

                gsap.to(
                    type,
                    {
                        x: 0,
                        color: "rgba(255,255,255,.28)",
                        duration: 0.4,
                        ease: "power3.out"
                    }
                );

            }


            if (logo) {

                gsap.to(
                    logo,
                    {
                        rotation: -5,
                        scale: 0.82,
                        duration: 0.5,
                        ease: "power3.out"
                    }
                );

            }


            if (arrow) {

                gsap.to(
                    arrow,
                    {
                        rotation: 0,
                        scale: 1,
                        duration: 0.4,
                        ease: "power3.out"
                    }
                );

            }

        });



        /* =============================================
           MOUSE PARALLAX ON LOGO
        ============================================== */

        item.addEventListener("mousemove", (event) => {

            if (!logo) {
                return;
            }


            const rect = item.getBoundingClientRect();


            const mouseX =
                event.clientX - rect.left;


            const mouseY =
                event.clientY - rect.top;


            const centerX =
                rect.width / 2;


            const centerY =
                rect.height / 2;


            const moveX =
                (mouseX - centerX) / 18;


            const moveY =
                (mouseY - centerY) / 18;


            gsap.to(
                logo,
                {
                    x: moveX,
                    y: moveY,
                    duration: 0.4,
                    ease: "power2.out"
                }
            );

        });



        item.addEventListener("mouseleave", () => {

            if (!logo) {
                return;
            }


            gsap.to(
                logo,
                {
                    x: 0,
                    y: 0,
                    duration: 0.5,
                    ease: "power3.out"
                }
            );

        });

    });



    /* =================================================
       SKILLS END REVEAL
    ================================================== */

    const skillsEnd = document.querySelector(".skills-end");


    if (
        skillsEnd &&
        typeof ScrollTrigger !== "undefined"
    ) {

        const endNumber =
            skillsEnd.querySelector(".skills-end-number");

        const endLabel =
            skillsEnd.querySelector(":scope > span");

        const endTitle =
            skillsEnd.querySelector("h2");

        const endText =
            skillsEnd.querySelector("p");


        const endTimeline =
            gsap.timeline({
                scrollTrigger: {
                    trigger: skillsEnd,
                    start: "top 75%",
                    toggleActions:
                        "play none none reverse"
                }
            });


        if (endNumber) {

            endTimeline.from(
                endNumber,
                {
                    opacity: 0,
                    y: 20,
                    duration: 0.5
                }
            );

        }


        if (endLabel) {

            endTimeline.from(
                endLabel,
                {
                    opacity: 0,
                    x: -25,
                    duration: 0.6
                },
                "-=.25"
            );

        }


        if (endTitle) {

            endTimeline.from(
                endTitle,
                {
                    opacity: 0,
                    y: 90,
                    skewY: 4,
                    duration: 1
                },
                "-=.2"
            );

        }


        if (endText) {

            endTimeline.from(
                endText,
                {
                    opacity: 0,
                    y: 25,
                    duration: 0.7
                },
                "-=.5"
            );

        }

    }



    /* =================================================
       CURSOR GLOW
    ================================================== */

    const cursorGlow =
        document.querySelector(".cursor-glow");


    if (cursorGlow) {

        document.addEventListener(
            "mousemove",
            (event) => {

                gsap.to(
                    cursorGlow,
                    {
                        x: event.clientX,
                        y: event.clientY,
                        duration: 0.35,
                        ease: "power3.out"
                    }
                );

            }
        );

    }



    /* =================================================
       REFRESH SCROLLTRIGGER
    ================================================== */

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