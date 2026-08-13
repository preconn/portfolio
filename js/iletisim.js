document.addEventListener("DOMContentLoaded", () => {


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
        window.innerWidth > 700
    ) {

        let mouseX = 0;
        let mouseY = 0;

        let glowX = 0;
        let glowY = 0;


        document.addEventListener(
            "mousemove",
            (event) => {

                mouseX =
                    event.clientX;

                mouseY =
                    event.clientY;

                cursor.style.left =
                    `${mouseX}px`;

                cursor.style.top =
                    `${mouseY}px`;

            }
        );


        function animateGlow() {

            glowX +=
                (mouseX - glowX) * .08;

            glowY +=
                (mouseY - glowY) * .08;


            glow.style.left =
                `${glowX}px`;

            glow.style.top =
                `${glowY}px`;


            requestAnimationFrame(
                animateGlow
            );

        }


        animateGlow();

    }


    /* =====================================================
       HERO ANIMATION
    ===================================================== */

    const heroLabel =
        document.querySelector(
            ".contact-hero-label"
        );

    const heroTitle =
        document.querySelector(
            ".contact-hero-title"
        );

    const heroText =
        document.querySelector(
            ".contact-hero-text"
        );


    if (heroLabel) {

        heroLabel.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translateY(20px)"
                },

                {
                    opacity: 1,
                    transform:
                        "translateY(0)"
                }

            ],
            {
                duration: 700,
                easing:
                    "cubic-bezier(.16,1,.3,1)",
                fill:
                    "forwards"
            }
        );

    }


    if (heroTitle) {

        heroTitle.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translateY(60px)"
                },

                {
                    opacity: 1,
                    transform:
                        "translateY(0)"
                }

            ],
            {
                duration: 1000,
                delay: 150,
                easing:
                    "cubic-bezier(.16,1,.3,1)",
                fill:
                    "forwards"
            }
        );

    }


    if (heroText) {

        heroText.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translateY(25px)"
                },

                {
                    opacity: 1,
                    transform:
                        "translateY(0)"
                }

            ],
            {
                duration: 800,
                delay: 450,
                easing:
                    "ease",
                fill:
                    "forwards"
            }
        );

    }


    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    const revealElements =
        document.querySelectorAll(
            ".contact-info-item, .form-group, .contact-final"
        );


    const revealObserver =
        new IntersectionObserver(
            (entries) => {

                entries.forEach(
                    (entry) => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.style.opacity =
                                "1";

                            entry.target.style.transform =
                                "translateY(0)";

                            revealObserver.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: .12
            }
        );


    revealElements.forEach(
        (element, index) => {

            element.style.opacity =
                "0";

            element.style.transform =
                "translateY(30px)";

            element.style.transition =
                `
                opacity .7s ease ${index * .04}s,
                transform .7s ease ${index * .04}s
                `;


            revealObserver.observe(
                element
            );

        }
    );


});