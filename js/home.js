/* =====================================================
   HOME JS
   GSAP + SCROLLTRIGGER
===================================================== */

document.addEventListener("DOMContentLoaded", () => {


    if (
        typeof gsap === "undefined"
    ) {

        console.warn(
            "GSAP yüklenemedi."
        );

        return;

    }


    gsap.registerPlugin(
        ScrollTrigger
    );


    /* =================================================
       HERO INTRO
    ================================================= */

    const heroTimeline =
        gsap.timeline({

            defaults: {

                ease:
                    "power4.out"

            }

        });


    heroTimeline

        .from(
            ".hero-top",
            {

                opacity:
                    0,

                y:
                    -20,

                duration:
                    .8

            }
        )


        .from(
            ".hero-kicker",
            {

                opacity:
                    0,

                x:
                    -30,

                duration:
                    .8

            },
            "-=.4"
        )


        .from(
            ".hero-letter",
            {

                opacity:
                    0,

                y:
                    100,

                rotate:
                    index =>
                        index % 2 === 0
                            ? -5
                            : 5,

                stagger:
                    .04,

                duration:
                    1

            },
            "-=.5"
        )


        .from(
            ".hero-description",
            {

                opacity:
                    0,

                y:
                    25,

                duration:
                    .7

            },
            "-=.5"
        )


        .from(
            ".hero-scroll",
            {

                opacity:
                    0,

                duration:
                    .6

            },
            "-=.3"
        );



    /* =================================================
       HERO SCROLL
    ================================================= */

    const hero =
        document.querySelector(
            ".hero"
        );


    if (hero) {


        gsap.to(
            ".hero-name",
            {

                y:
                    -110,

                scale:
                    .82,

                scrollTrigger: {

                    trigger:
                        hero,

                    start:
                        "top top",

                    end:
                        "bottom top",

                    scrub:
                        1

                }

            }
        );


        gsap.to(
            ".hero-grid",
            {

                yPercent:
                    -15,

                xPercent:
                    4,

                scrollTrigger: {

                    trigger:
                        hero,

                    start:
                        "top top",

                    end:
                        "bottom top",

                    scrub:
                        1

                }

            }
        );


        gsap.to(
            ".hero-red-glow",
            {

                x:
                    -150,

                y:
                    180,

                scale:
                    1.4,

                scrollTrigger: {

                    trigger:
                        hero,

                    start:
                        "top top",

                    end:
                        "bottom top",

                    scrub:
                        1

                }

            }
        );


        gsap.to(
            ".hero-description",
            {

                y:
                    -100,

                opacity:
                    0,

                scrollTrigger: {

                    trigger:
                        hero,

                    start:
                        "top top",

                    end:
                        "60% top",

                    scrub:
                        1

                }

            }
        );


        gsap.to(
            ".hero-kicker",
            {

                y:
                    -80,

                opacity:
                    0,

                scrollTrigger: {

                    trigger:
                        hero,

                    start:
                        "top top",

                    end:
                        "55% top",

                    scrub:
                        1

                }

            }
        );


        gsap.to(
            ".hero-side-word",
            {

                x:
                    100,

                opacity:
                    0,

                scrollTrigger: {

                    trigger:
                        hero,

                    start:
                        "top top",

                    end:
                        "bottom top",

                    scrub:
                        1

                }

            }
        );


    }



    /* =================================================
       BRAND MARQUEE PARALLAX
    ================================================= */

    gsap.to(
        ".brand-track",
        {

            xPercent:
                -20,

            ease:
                "none",

            scrollTrigger: {

                trigger:
                    ".brand-marquee",

                start:
                    "top bottom",

                end:
                    "bottom top",

                scrub:
                    1

            }

        }
    );



    /* =================================================
       ABOUT
    ================================================= */

    const about =
        document.querySelector(
            ".about-section"
        );


    if (about) {


        gsap.from(
            ".about-title",
            {

                x:
                    -100,

                opacity:
                    0,

                duration:
                    1,

                scrollTrigger: {

                    trigger:
                        about,

                    start:
                        "top 70%",

                    toggleActions:
                        "play none none reverse"

                }

            }
        );


        gsap.from(
            ".about-text",
            {

                x:
                    80,

                opacity:
                    0,

                duration:
                    1,

                delay:
                    .15,

                scrollTrigger: {

                    trigger:
                        about,

                    start:
                        "top 70%",

                    toggleActions:
                        "play none none reverse"

                }

            }
        );


        gsap.to(
            ".about-background-text",
            {

                x:
                    -250,

                ease:
                    "none",

                scrollTrigger: {

                    trigger:
                        about,

                    start:
                        "top bottom",

                    end:
                        "bottom top",

                    scrub:
                        1

                }

            }
        );


        gsap.to(
            ".about-brand",
            {

                x:
                    100,

                ease:
                    "none",

                scrollTrigger: {

                    trigger:
                        about,

                    start:
                        "top bottom",

                    end:
                        "bottom top",

                    scrub:
                        1

                }

            }
        );

    }



    /* =================================================
       PROJECTS
    ================================================= */

    gsap.utils
        .toArray(
            ".project-card"
        )
        .forEach(
            (card, index) => {


                gsap.from(
                    card,
                    {

                        y:
                            100,

                        opacity:
                            0,

                        duration:
                            1,

                        delay:
                            index * .08,

                        ease:
                            "power4.out",

                        scrollTrigger: {

                            trigger:
                                card,

                            start:
                                "top 85%",

                            toggleActions:
                                "play none none reverse"

                        }

                    }
                );


            }
        );



    /* =================================================
       EXPERIENCE
    ================================================= */

    const experienceItems =
        gsap.utils.toArray(
            ".experience-item"
        );


    experienceItems.forEach(
        (item, index) => {


            gsap.from(
                item,
                {

                    x:
                        index % 2 === 0
                            ? -100
                            : 100,

                    opacity:
                        0,

                    duration:
                        .8,

                    scrollTrigger: {

                        trigger:
                            item,

                        start:
                            "top 85%",

                        toggleActions:
                            "play none none reverse"

                    }

                }
            );


        }
    );



    /* =================================================
       EDUCATION
    ================================================= */

    gsap.from(
        ".education-header",
        {

            y:
                80,

            opacity:
                0,

            duration:
                1,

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


    gsap.utils
        .toArray(
            ".education-item"
        )
        .forEach(
            (item, index) => {


                gsap.from(
                    item,
                    {

                        x:
                            100,

                        opacity:
                            0,

                        duration:
                            .8,

                        delay:
                            index * .15,

                        scrollTrigger: {

                            trigger:
                                item,

                            start:
                                "top 85%",

                            toggleActions:
                                "play none none reverse"

                        }

                    }
                );

            }
        );



    /* =================================================
       SERVICES
    ================================================= */

    gsap.utils
        .toArray(
            ".service-item"
        )
        .forEach(
            (item, index) => {


                gsap.from(
                    item,
                    {

                        x:
                            index % 2 === 0
                                ? -70
                                : 70,

                        opacity:
                            0,

                        duration:
                            .8,

                        scrollTrigger: {

                            trigger:
                                item,

                            start:
                                "top 90%",

                            toggleActions:
                                "play none none reverse"

                        }

                    }
                );

            }
        );



    /* =================================================
       CONTACT
    ================================================= */

    gsap.from(
        ".contact-title",
        {

            y:
                100,

            opacity:
                0,

            duration:
                1.2,

            scrollTrigger: {

                trigger:
                    ".contact-section",

                start:
                    "top 70%",

                toggleActions:
                    "play none none reverse"

            }

        }
    );


    gsap.from(
        ".contact-email",
        {

            y:
                40,

            opacity:
                0,

            duration:
                .8,

            scrollTrigger: {

                trigger:
                    ".contact-section",

                start:
                    "top 60%",

                toggleActions:
                    "play none none reverse"

            }

        }
    );


    /* =================================================
       CONTACT BACKGROUND
    ================================================= */

    gsap.to(
        ".contact-background",
        {

            x:
                -300,

            ease:
                "none",

            scrollTrigger: {

                trigger:
                    ".contact-section",

                start:
                    "top bottom",

                end:
                    "bottom top",

                scrub:
                    1

            }

        }
    );



    /* =================================================
       GENERAL SECTION BACKGROUND TEXT
    ================================================= */

    gsap.to(
        ".section-background-name",
        {

            x:
                300,

            ease:
                "none",

            scrollTrigger: {

                trigger:
                    ".experience-section",

                start:
                    "top bottom",

                end:
                    "bottom top",

                scrub:
                    1

            }

        }
    );


    gsap.to(
        ".education-brand",
        {

            x:
                -120,

            ease:
                "none",

            scrollTrigger: {

                trigger:
                    ".education-section",

                start:
                    "top bottom",

                end:
                    "bottom top",

                scrub:
                    1

            }

        }
    );


    /* =================================================
       REFRESH
    ================================================= */

    window.addEventListener(
        "load",
        () => {

            ScrollTrigger.refresh();

        }
    );

});