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


                cursor.style.transform =
                    `translate(
                        ${mouseX}px,
                        ${mouseY}px
                    )`;

            }
        );


        function animateGlow() {

            glowX +=
                (mouseX - glowX) * 0.08;

            glowY +=
                (mouseY - glowY) * 0.08;


            glow.style.transform =
                `translate(
                    ${glowX - 40}px,
                    ${glowY - 40}px
                )`;


            requestAnimationFrame(
                animateGlow
            );

        }


        animateGlow();

    }


    /* =====================================================
       SKILL ITEMS
    ===================================================== */

    const items =
        document.querySelectorAll(
            ".skill-item"
        );


    items.forEach(
        (item) => {


            /*
             * MOBİL
             *
             * Dokununca açılır.
             */

            item.addEventListener(
                "click",
                () => {

                    if (
                        window.innerWidth <= 700
                    ) {

                        const wasOpen =
                            item.classList.contains(
                                "open"
                            );


                        items.forEach(
                            (other) => {

                                other.classList.remove(
                                    "open"
                                );

                            }
                        );


                        if (!wasOpen) {

                            item.classList.add(
                                "open"
                            );

                        }

                    }

                }
            );


            /*
             * MASAÜSTÜ
             *
             * Mouse üzerine geldiğinde
             * aktif olur.
             */

            item.addEventListener(
                "mouseenter",
                () => {

                    if (
                        window.innerWidth > 700
                    ) {

                        items.forEach(
                            (other) => {

                                other.classList.remove(
                                    "open"
                                );

                            }
                        );


                        item.classList.add(
                            "open"
                        );

                    }

                }
            );

        }
    );


    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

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

                        }

                    }
                );

            },
            {
                threshold: 0.15
            }
        );


    items.forEach(
        (item, index) => {

            item.style.opacity = "0";

            item.style.transform =
                "translateY(35px)";


            item.style.transition =
                `
                opacity .7s ease ${index * .05}s,
                transform .7s ease ${index * .05}s,
                min-height .45s ease,
                padding .45s ease,
                background .45s ease,
                border-color .45s ease
                `;


            observer.observe(item);

        }
    );


    /*
     * visible sınıfı için JS tarafından
     * doğrudan stilleri değiştiriyoruz.
     */

    const visibleObserver =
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

                        }

                    }
                );

            },
            {
                threshold: 0.12
            }
        );


    items.forEach(
        item => {

            visibleObserver.observe(
                item
            );

        }
    );


    /* =====================================================
       COUNTER
    ===================================================== */

    const counter =
        document.querySelector(
            "#skillCounter"
        );


    if (counter) {

        const counterObserver =
            new IntersectionObserver(
                (entries) => {

                    entries.forEach(
                        (entry) => {

                            if (
                                entry.isIntersecting
                            ) {

                                const number =
                                    entry.target
                                        .dataset
                                        .number;


                                counter.textContent =
                                    `${number} / 11`;

                            }

                        }
                    );

                },
                {
                    threshold: 0.55
                }
            );


        items.forEach(
            item => {

                counterObserver.observe(
                    item
                );

            }
        );

    }


    /* =====================================================
       HERO ANIMATION
    ===================================================== */

    const title =
        document.querySelector(
            ".hero-title"
        );


    const description =
        document.querySelector(
            ".hero-description"
        );


    if (title) {

        title.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translateY(80px)"
                },

                {
                    opacity: 1,
                    transform:
                        "translateY(0)"
                }

            ],
            {
                duration: 1100,
                easing:
                    "cubic-bezier(.16,1,.3,1)",
                fill:
                    "forwards"
            }
        );

    }


    if (description) {

        description.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translateY(30px)"
                },

                {
                    opacity: 1,
                    transform:
                        "translateY(0)"
                }

            ],
            {
                duration: 900,
                delay: 350,
                easing:
                    "cubic-bezier(.16,1,.3,1)",
                fill:
                    "forwards"
            }
        );

    }


    /* =====================================================
       DIŞARI TIKLAYINCA MOBİL KAPAT
    ===================================================== */

    document.addEventListener(
        "click",
        (event) => {

            if (
                window.innerWidth > 700
            ) {
                return;
            }


            if (
                !event.target.closest(
                    ".skill-item"
                )
            ) {

                items.forEach(
                    item => {

                        item.classList.remove(
                            "open"
                        );

                    }
                );

            }

        }
    );


});