/* =====================================================
   SELİN ATEŞ — CASE STUDY
   NOVAE / SCROLL EXPERIENCE
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       GSAP CONTROL
    ===================================================== */

    const hasGSAP =
        typeof gsap !== "undefined" &&
        typeof ScrollTrigger !== "undefined";


    if (hasGSAP) {

        gsap.registerPlugin(ScrollTrigger);

    }


    /* =====================================================
       REDUCED MOTION
    ===================================================== */

    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;



    /* =====================================================
       PAGE INTRO
    ===================================================== */

    const header =
        document.querySelector(
            ".case-header"
        );


    const heroIndex =
        document.querySelector(
            ".case-hero-index"
        );


    const heroLabel =
        document.querySelector(
            ".case-label"
        );


    const heroTitle =
        document.querySelector(
            ".case-hero h1"
        );


    const heroDescription =
        document.querySelector(
            ".case-hero-description"
        );


    const heroMeta =
        document.querySelector(
            ".case-hero-meta"
        );


    if (
        hasGSAP &&
        !reducedMotion
    ) {

        const intro =
            gsap.timeline({
                defaults: {
                    ease: "power4.out"
                }
            });


        if (header) {

            intro.from(
                header,
                {
                    y: -30,
                    opacity: 0,
                    duration: 0.8
                }
            );

        }


        if (heroIndex) {

            intro.from(
                heroIndex,
                {
                    x: -30,
                    opacity: 0,
                    duration: 0.7
                },
                "-=.4"
            );

        }


        if (heroLabel) {

            intro.from(
                heroLabel,
                {
                    y: 30,
                    opacity: 0,
                    duration: 0.7
                },
                "-=.45"
            );

        }


        if (heroTitle) {

            intro.from(
                heroTitle,
                {
                    y: 120,
                    opacity: 0,
                    scale: 0.96,
                    duration: 1.2,
                    ease: "power4.out"
                },
                "-=.45"
            );

        }


        if (heroDescription) {

            intro.from(
                heroDescription,
                {
                    y: 40,
                    opacity: 0,
                    duration: 0.8
                },
                "-=.65"
            );

        }


        if (heroMeta) {

            intro.from(
                heroMeta,
                {
                    y: 30,
                    opacity: 0,
                    duration: 0.7
                },
                "-=.5"
            );

        }

    }



    /* =====================================================
       HERO PARALLAX
    ===================================================== */

    const hero =
        document.querySelector(
            ".case-hero"
        );


    if (
        hasGSAP &&
        !reducedMotion &&
        hero
    ) {

        if (heroTitle) {

            gsap.to(
                heroTitle,
                {

                    yPercent: -18,

                    ease: "none",

                    scrollTrigger: {

                        trigger: hero,

                        start: "top top",

                        end: "bottom top",

                        scrub: 1.2

                    }

                }
            );

        }


        if (heroDescription) {

            gsap.to(
                heroDescription,
                {

                    yPercent: -8,

                    opacity: 0.55,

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


        gsap.to(
            ".case-hero::before",
            {
                rotation: 20
            }
        );

    }



    /* =====================================================
       HERO IMAGE REVEAL
    ===================================================== */

    const heroImage =
        document.querySelector(
            ".case-hero-image"
        );


    const heroImageElement =
        heroImage
            ? heroImage.querySelector("img")
            : null;


    if (
        hasGSAP &&
        !reducedMotion &&
        heroImage &&
        heroImageElement
    ) {

        gsap.fromTo(

            heroImage,

            {
                opacity: 0,
                y: 100
            },

            {
                opacity: 1,
                y: 0,

                duration: 1.2,

                ease: "power4.out",

                scrollTrigger: {

                    trigger:
                        heroImage,

                    start:
                        "top 90%",

                    once:
                        true

                }

            }

        );


        gsap.fromTo(

            heroImageElement,

            {
                scale: 1.12
            },

            {
                scale: 1,

                duration: 1.5,

                ease: "power3.out",

                scrollTrigger: {

                    trigger:
                        heroImage,

                    start:
                        "top 90%",

                    once:
                        true

                }

            }

        );

    }



    /* =====================================================
       IMAGE PARALLAX
    ===================================================== */

    const allImages =
        document.querySelectorAll(
            ".case-image-frame img, .case-full-image img"
        );


    if (
        hasGSAP &&
        !reducedMotion
    ) {

        allImages.forEach(
            image => {

                gsap.fromTo(

                    image,

                    {
                        yPercent: -4,
                        scale: 1.04
                    },

                    {
                        yPercent: 4,
                        scale: 1.08,

                        ease: "none",

                        scrollTrigger: {

                            trigger:
                                image.parentElement,

                            start:
                                "top bottom",

                            end:
                                "bottom top",

                            scrub:
                                1.2

                        }

                    }

                );

            }
        );

    }



    /* =====================================================
       SECTION REVEALS
    ===================================================== */

    const sections =
        document.querySelectorAll(
            ".case-section"
        );


    if (
        hasGSAP &&
        !reducedMotion
    ) {

        sections.forEach(
            section => {

                const number =
                    section.querySelector(
                        ".case-section-number"
                    );


                const label =
                    section.querySelector(
                        ".case-section-label"
                    );


                const title =
                    section.querySelector(
                        "h2"
                    );


                const paragraphs =
                    section.querySelectorAll(
                        "p"
                    );


                const timeline =
                    gsap.timeline({

                        scrollTrigger: {

                            trigger:
                                section,

                            start:
                                "top 78%",

                            once:
                                true

                        }

                    });


                if (number) {

                    timeline.from(
                        number,
                        {
                            x: -25,
                            opacity: 0,
                            duration: .6,
                            ease: "power3.out"
                        }
                    );

                }


                if (label) {

                    timeline.from(
                        label,
                        {
                            y: 25,
                            opacity: 0,
                            duration: .6,
                            ease: "power3.out"
                        },
                        "-=.3"
                    );

                }


                if (title) {

                    timeline.from(
                        title,
                        {
                            y: 90,
                            opacity: 0,
                            duration: 1,
                            ease: "power4.out"
                        },
                        "-=.4"
                    );

                }


                if (paragraphs.length) {

                    timeline.from(
                        paragraphs,
                        {
                            y: 35,
                            opacity: 0,
                            duration: .7,
                            stagger: .12,
                            ease: "power3.out"
                        },
                        "-=.55"
                    );

                }

            }
        );

    }



    /* =====================================================
       TWO IMAGE SECTION
    ===================================================== */

    const imageFigures =
        document.querySelectorAll(
            ".case-two-images figure"
        );


    if (
        hasGSAP &&
        !reducedMotion
    ) {

        imageFigures.forEach(
            (figure, index) => {

                gsap.from(
                    figure,
                    {

                        y: 100,

                        opacity: 0,

                        duration: 1.1,

                        delay:
                            index * .12,

                        ease:
                            "power4.out",

                        scrollTrigger: {

                            trigger:
                                figure,

                            start:
                                "top 85%",

                            once:
                                true

                        }

                    }
                );

            }
        );

    }



    /* =====================================================
       IDENTITY CARDS
    ===================================================== */

    const identityCards =
        document.querySelectorAll(
            ".identity-card"
        );


    if (
        hasGSAP &&
        !reducedMotion
    ) {

        identityCards.forEach(
            (card, index) => {

                gsap.from(
                    card,
                    {

                        y: 70,

                        opacity: 0,

                        rotateX: 8,

                        duration: .9,

                        delay:
                            index * .12,

                        ease:
                            "power4.out",

                        scrollTrigger: {

                            trigger:
                                card,

                            start:
                                "top 88%",

                            once:
                                true

                        }

                    }
                );

            }
        );

    }



    /* =====================================================
       IDENTITY CARD HOVER
    ===================================================== */

    identityCards.forEach(
        card => {

            card.addEventListener(
                "mousemove",
                event => {

                    if (
                        reducedMotion ||
                        window.innerWidth <= 800
                    ) {

                        return;

                    }


                    const rect =
                        card.getBoundingClientRect();


                    const x =
                        event.clientX -
                        rect.left;


                    const y =
                        event.clientY -
                        rect.top;


                    const rotateY =
                        (
                            x -
                            rect.width / 2
                        ) /
                        20;


                    const rotateX =
                        -(
                            y -
                            rect.height / 2
                        ) /
                        20;


                    if (hasGSAP) {

                        gsap.to(
                            card,
                            {

                                rotateX,
                                rotateY,

                                duration: .35,

                                ease:
                                    "power2.out",

                                overwrite:
                                    true

                            }
                        );

                    }

                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    if (
                        !hasGSAP
                    ) {

                        return;

                    }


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



    /* =====================================================
       FULL IMAGE REVEALS
    ===================================================== */

    const fullImages =
        document.querySelectorAll(
            ".case-full-image"
        );


    if (
        hasGSAP &&
        !reducedMotion
    ) {

        fullImages.forEach(
            section => {

                const image =
                    section.querySelector(
                        "img"
                    );


                const caption =
                    section.querySelector(
                        "span"
                    );


                if (image) {

                    gsap.fromTo(

                        image,

                        {
                            clipPath:
                                "inset(12% 8% 12% 8%)",

                            opacity: 0,

                            scale: 1.08

                        },

                        {
                            clipPath:
                                "inset(0% 0% 0% 0%)",

                            opacity: 1,

                            scale: 1,

                            duration: 1.3,

                            ease:
                                "power4.out",

                            scrollTrigger: {

                                trigger:
                                    section,

                                start:
                                    "top 82%",

                                once:
                                    true

                            }

                        }

                    );

                }


                if (caption) {

                    gsap.from(
                        caption,
                        {

                            x: -30,

                            opacity: 0,

                            duration: .7,

                            ease:
                                "power3.out",

                            scrollTrigger: {

                                trigger:
                                    section,

                                start:
                                    "top 70%",

                                once:
                                    true

                            }

                        }
                    );

                }

            }
        );

    }



    /* =====================================================
       NEXT PROJECT
    ===================================================== */

    const nextProject =
        document.querySelector(
            ".case-next"
        );


    if (
        hasGSAP &&
        !reducedMotion &&
        nextProject
    ) {

        const nextTitle =
            nextProject.querySelector(
                "h2"
            );


        const nextSmall =
            nextProject.querySelector(
                "small"
            );


        const nextButton =
            nextProject.querySelector(
                "strong"
            );


        if (nextSmall) {

            gsap.from(
                nextSmall,
                {

                    y: 30,

                    opacity: 0,

                    duration: .7,

                    ease:
                        "power3.out",

                    scrollTrigger: {

                        trigger:
                            nextProject,

                        start:
                            "top 80%",

                        once:
                            true

                    }

                }
            );

        }


        if (nextTitle) {

            gsap.from(
                nextTitle,
                {

                    y: 120,

                    opacity: 0,

                    duration: 1.1,

                    ease:
                        "power4.out",

                    scrollTrigger: {

                        trigger:
                            nextProject,

                        start:
                            "top 78%",

                        once:
                            true

                    }

                }
            );


            gsap.to(
                nextTitle,
                {

                    xPercent: -5,

                    ease: "none",

                    scrollTrigger: {

                        trigger:
                            nextProject,

                        start:
                            "top bottom",

                        end:
                            "bottom top",

                        scrub:
                            1.5

                    }

                }
            );

        }


        if (nextButton) {

            gsap.from(
                nextButton,
                {

                    y: 30,

                    opacity: 0,

                    duration: .7,

                    ease:
                        "power3.out",

                    scrollTrigger: {

                        trigger:
                            nextProject,

                        start:
                            "top 60%",

                        once:
                            true

                    }

                }
            );

        }

    }



    /* =====================================================
       HEADER SCROLL
    ===================================================== */

    if (
        hasGSAP &&
        !reducedMotion &&
        header
    ) {

        ScrollTrigger.create({

            start: "top -80",

            onEnter: () => {

                gsap.to(
                    header,
                    {

                        backgroundColor:
                            "rgba(5,5,5,.88)",

                        backdropFilter:
                            "blur(12px)",

                        duration: .3

                    }
                );

            },

            onLeaveBack: () => {

                gsap.to(
                    header,
                    {

                        backgroundColor:
                            "rgba(5,5,5,0)",

                        backdropFilter:
                            "blur(4px)",

                        duration: .3

                    }
                );

            }

        });

    }



    /* =====================================================
       SCROLL PROGRESS
    ===================================================== */

    if (
        hasGSAP &&
        !reducedMotion
    ) {

        const progress =
            document.createElement(
                "div"
            );


        progress.className =
            "case-scroll-progress";


        document.body.appendChild(
            progress
        );


        gsap.to(
            progress,
            {

                scaleY: 1,

                ease: "none",

                scrollTrigger: {

                    start:
                        "top top",

                    end:
                        "max",

                    scrub:
                        true

                }

            }
        );

    }



    /* =====================================================
       CUSTOM CURSOR
    ===================================================== */

    const cursor =
        document.querySelector(
            ".cursor"
        );


    const cursorGlow =
        document.querySelector(
            ".cursor-glow"
        );


    if (
        cursor &&
        cursorGlow &&
        !reducedMotion &&
        window.matchMedia(
            "(pointer: fine)"
        ).matches
    ) {

        let mouseX = 0;
        let mouseY = 0;

        let cursorX = 0;
        let cursorY = 0;

        let glowX = 0;
        let glowY = 0;


        window.addEventListener(
            "mousemove",
            event => {

                mouseX =
                    event.clientX;

                mouseY =
                    event.clientY;

            }
        );


        function animateCursor() {

            cursorX +=
                (
                    mouseX -
                    cursorX
                ) * .25;


            cursorY +=
                (
                    mouseY -
                    cursorY
                ) * .25;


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


            cursor.style.transform =
                `
                translate3d(
                    ${cursorX}px,
                    ${cursorY}px,
                    0
                )
                translate(-50%, -50%)
                `;


            cursorGlow.style.transform =
                `
                translate3d(
                    ${glowX}px,
                    ${glowY}px,
                    0
                )
                translate(-50%, -50%)
                `;


            requestAnimationFrame(
                animateCursor
            );

        }


        animateCursor();

    }



    /* =====================================================
       LINK HOVER
    ===================================================== */

    const links =
        document.querySelectorAll(
            "a"
        );


    links.forEach(
        link => {

            link.addEventListener(
                "mouseenter",
                () => {

                    if (
                        !hasGSAP ||
                        reducedMotion
                    ) {

                        return;

                    }


                    if (cursor) {

                        gsap.to(
                            cursor,
                            {

                                scale: 2,

                                duration: .3,

                                ease:
                                    "power3.out"

                            }
                        );

                    }

                }
            );


            link.addEventListener(
                "mouseleave",
                () => {

                    if (
                        !hasGSAP ||
                        reducedMotion
                    ) {

                        return;

                    }


                    if (cursor) {

                        gsap.to(
                            cursor,
                            {

                                scale: 1,

                                duration: .3,

                                ease:
                                    "power3.out"

                            }
                        );

                    }

                }
            );

        }
    );



    /* =====================================================
       IMAGE LOADING
    ===================================================== */

    const images =
        document.querySelectorAll(
            "img"
        );


    images.forEach(
        image => {

            image.addEventListener(
                "load",
                () => {

                    image.classList.add(
                        "loaded"
                    );

                }
            );


            image.addEventListener(
                "error",
                () => {

                    console.warn(
                        "Görsel yüklenemedi:",
                        image.src
                    );

                }
            );

        }
    );



    /* =====================================================
       REFRESH SCROLLTRIGGER
    ===================================================== */

    window.addEventListener(
        "load",
        () => {

            if (hasGSAP) {

                ScrollTrigger.refresh();

            }

        }
    );


    window.addEventListener(
        "resize",
        () => {

            if (hasGSAP) {

                ScrollTrigger.refresh();

            }

        }
    );

});