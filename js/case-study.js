document.addEventListener("DOMContentLoaded", () => {


    /* =================================================
       CURSOR
    ================================================= */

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


    /* =================================================
       SCROLL REVEAL
    ================================================= */

    const elements =
        document.querySelectorAll(
            ".case-section, .case-motion, .case-process, .case-tools, .case-behance"
        );


    const observer =
        new IntersectionObserver(
            (entries) => {

                entries.forEach(
                    (entry) => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "visible"
                            );

                            observer.unobserve(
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


    elements.forEach(
        (element) => {

            observer.observe(
                element
            );

        }
    );


    /* =================================================
       IMAGE HOVER
    ================================================= */

    const images =
        document.querySelectorAll(
            ".case-image, .case-cover"
        );


    images.forEach(
        (image) => {

            image.addEventListener(
                "mouseenter",
                () => {

                    image.style.transition =
                        "transform .5s ease";

                    image.style.transform =
                        "scale(.985)";

                }
            );


            image.addEventListener(
                "mouseleave",
                () => {

                    image.style.transform =
                        "scale(1)";

                }
            );

        }
    );


});