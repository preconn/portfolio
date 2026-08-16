/* =====================================================
   SELİN ATEŞ
   HOME HERO
   VIDEO FADE SYSTEM + MOBILE MENU
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {


        /* =================================================
           VIDEO
        ================================================= */

        const video =
            document.querySelector(
                "#heroVideo"
            );


        if (video) {


            let fadeFrame = null;

            let fadingOut = false;


            /* =============================================
               CANCEL FADE
            ============================================== */

            function cancelFade() {

                if (fadeFrame !== null) {

                    cancelAnimationFrame(
                        fadeFrame
                    );

                    fadeFrame = null;

                }

            }


            /* =============================================
               ANIMATE OPACITY
            ============================================== */

            function animateOpacity(
                targetOpacity,
                duration = 500
            ) {

                cancelFade();


                const startOpacity =
                    parseFloat(
                        getComputedStyle(
                            video
                        ).opacity
                    ) || 0;


                const startTime =
                    performance.now();


                function frame(
                    currentTime
                ) {

                    const progress =
                        Math.min(
                            (
                                currentTime -
                                startTime
                            ) / duration,
                            1
                        );


                    const eased =
                        progress *
                        (2 - progress);


                    const opacity =
                        startOpacity +
                        (
                            targetOpacity -
                            startOpacity
                        ) *
                        eased;


                    video.style.opacity =
                        opacity;


                    if (progress < 1) {

                        fadeFrame =
                            requestAnimationFrame(
                                frame
                            );

                    } else {

                        fadeFrame = null;

                    }

                }


                fadeFrame =
                    requestAnimationFrame(
                        frame
                    );

            }


            /* =============================================
               FADE IN
            ============================================== */

            function fadeIn() {

                animateOpacity(
                    1,
                    500
                );

            }


            /* =============================================
               FADE OUT
            ============================================== */

            function fadeOut() {

                if (fadingOut) {
                    return;
                }


                fadingOut = true;


                animateOpacity(
                    0,
                    500
                );

            }


            /* =============================================
               INITIAL PLAY
            ============================================== */

            video.addEventListener(
                "loadeddata",
                () => {

                    video.style.opacity =
                        0;

                    video.play()
                        .then(
                            () => {

                                fadeIn();

                            }
                        )
                        .catch(
                            () => {

                                fadeIn();

                            }
                        );

                },
                {
                    once: true
                }
            );


            /* =============================================
               TIME UPDATE
            ============================================== */

            video.addEventListener(
                "timeupdate",
                () => {

                    if (
                        !video.duration ||
                        !isFinite(
                            video.duration
                        )
                    ) {
                        return;
                    }


                    const remaining =
                        video.duration -
                        video.currentTime;


                    if (
                        remaining <= .55 &&
                        !fadingOut
                    ) {

                        fadeOut();

                    }

                }
            );


            /* =============================================
               ENDED
            ============================================== */

            video.addEventListener(
                "ended",
                () => {

                    cancelFade();


                    video.style.opacity =
                        0;


                    setTimeout(
                        () => {

                            video.currentTime =
                                0;


                            fadingOut =
                                false;


                            const playPromise =
                                video.play();


                            if (
                                playPromise &&
                                typeof playPromise.then ===
                                "function"
                            ) {

                                playPromise
                                    .catch(
                                        () => {}
                                    );

                            }


                            fadeIn();

                        },
                        100
                    );

                }
            );


            /* =============================================
               FALLBACK
            ============================================== */

            video.addEventListener(
                "error",
                () => {

                    video.style.opacity =
                        1;

                }
            );

        }



        /* =================================================
           MOBILE MENU
        ================================================= */

        const menuButton =
            document.querySelector(
                ".glass-menu-button"
            );


        const mobileMenu =
            document.querySelector(
                ".glass-mobile-menu"
            );


        if (
            menuButton &&
            mobileMenu
        ) {


            function openMenu() {

                menuButton.classList.add(
                    "active"
                );

                mobileMenu.classList.add(
                    "active"
                );

                menuButton.setAttribute(
                    "aria-expanded",
                    "true"
                );

                document.body.classList.add(
                    "menu-open"
                );

            }


            function closeMenu() {

                menuButton.classList.remove(
                    "active"
                );

                mobileMenu.classList.remove(
                    "active"
                );

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

                document.body.classList.remove(
                    "menu-open"
                );

            }


            menuButton.addEventListener(
                "click",
                () => {

                    if (
                        mobileMenu.classList.contains(
                            "active"
                        )
                    ) {

                        closeMenu();

                    } else {

                        openMenu();

                    }

                }
            );


            mobileMenu
                .querySelectorAll("a")
                .forEach(
                    link => {

                        link.addEventListener(
                            "click",
                            closeMenu
                        );

                    }
                );


            document.addEventListener(
                "keydown",
                event => {

                    if (
                        event.key === "Escape"
                    ) {

                        closeMenu();

                    }

                }
            );

        }



        /* =================================================
           BUTTON HOVER
        ================================================= */

        const primaryButton =
            document.querySelector(
                ".glass-primary-button"
            );


        if (primaryButton) {

            primaryButton.addEventListener(
                "mouseenter",
                () => {

                    primaryButton
                        .classList
                        .add(
                            "hovered"
                        );

                }
            );


            primaryButton.addEventListener(
                "mouseleave",
                () => {

                    primaryButton
                        .classList
                        .remove(
                            "hovered"
                        );

                }
            );

        }


    }
);