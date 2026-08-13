/* =====================================================
   NAVIGATION
===================================================== */

document.addEventListener("DOMContentLoaded", () => {


    const menuButton =
        document.querySelector(
            ".menu-button"
        );


    const mobileMenu =
        document.querySelector(
            ".mobile-menu"
        );


    if (
        !menuButton ||
        !mobileMenu
    ) {

        return;

    }


    /* =================================================
       OPEN
    ================================================= */

    function openMenu() {

        menuButton.classList.add(
            "active"
        );

        mobileMenu.classList.add(
            "active"
        );

        document.body.classList.add(
            "menu-open"
        );

    }


    /* =================================================
       CLOSE
    ================================================= */

    function closeMenu() {

        menuButton.classList.remove(
            "active"
        );

        mobileMenu.classList.remove(
            "active"
        );

        document.body.classList.remove(
            "menu-open"
        );

    }


    /* =================================================
       BUTTON
    ================================================= */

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


    /* =================================================
       MOBILE LINKS
    ================================================= */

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


    /* =================================================
       ESC
    ================================================= */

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

});