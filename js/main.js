/* =========================================================
   SELİN ATEŞ
   MAIN.JS
========================================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       GSAP
    ===================================================== */

    const GSAP =
        typeof gsap !== "undefined";

    const ST =
        typeof ScrollTrigger !== "undefined";


    if (GSAP && ST) {

        gsap.registerPlugin(
            ScrollTrigger
        );

    }



    /* =====================================================
       CURSOR
    ===================================================== */

    const cursor =
        document.querySelector(".cursor");

    const cursorGlow =
        document.querySelector(".cursor-glow");


    if (
        cursor &&
        cursorGlow &&
        window.matchMedia(
            "(pointer:fine)"
        ).matches
    ) {

        let mouseX = 0;
        let mouseY = 0;

        let glowX = 0;
        let glowY = 0;


        window.addEventListener(
            "mousemove",
            (e) => {

                mouseX =
                    e.clientX;

                mouseY =
                    e.clientY;


                if (GSAP) {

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

            }
        );


        function cursorLoop() {

            glowX +=
                (mouseX - glowX)
                * .08;

            glowY +=
                (mouseY - glowY)
                * .08;


            if (GSAP) {

                gsap.set(
                    cursorGlow,
                    {
                        x: glowX,
                        y: glowY
                    }
                );

            }


            requestAnimationFrame(
                cursorLoop
            );

        }


        cursorLoop();

    }



    /* =====================================================
       MOBILE MENU
    ===================================================== */

    const menuButton =
        document.querySelector(
            ".menu-button"
        );

    const mobileMenu =
        document.querySelector(
            ".mobile-menu"
        );


    if (
        menuButton &&
        mobileMenu
    ) {

        menuButton.addEventListener(
            "click",
            () => {

                menuButton.classList.toggle(
                    "active"
                );

                mobileMenu.classList.toggle(
                    "active"
                );

                document.body.classList.toggle(
                    "menu-open"
                );

            }
        );


        mobileMenu
            .querySelectorAll("a")
            .forEach(
                (link) => {

                    link.addEventListener(
                        "click",
                        () => {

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
                    );

                }
            );

    }



    /* =====================================================
       HERO INTRO
    ===================================================== */

    if (
        GSAP &&
        document.querySelector(
            ".hero"
        )
    ) {

        const tl =
            gsap.timeline({
                defaults: {
                    ease:
                        "power4.out"
                }
            });


        if (
            document.querySelector(
                ".hero-info"
            )
        ) {

            tl.from(
                ".hero-info",
                {
                    x: -50,
                    opacity: 0,
                    duration: .8
                }
            );

        }


        if (
            document.querySelector(
                ".hero-image"
            )
        ) {

            tl.from(
                ".hero-image",
                {
                    y: 100,
                    opacity: 0,
                    scale: .9,
                    duration: 1
                },
                "-=.5"
            );

        }


        if (
            document.querySelector(
                ".hero-name span"
            )
        ) {

            tl.from(
                ".hero-name span",
                {
                    y: 80,
                    opacity: 0,
                    stagger: .1,
                    duration: .8
                },
                "-=.7"
            );

        }


        if (
            document.querySelector(
                ".hero-description"
            )
        ) {

            tl.from(
                ".hero-description",
                {
                    y: 30,
                    opacity: 0,
                    duration: .6
                },
                "-=.5"
            );

        }

    }



    /* =====================================================
       HERO SCROLL
    ===================================================== */

    if (
        GSAP &&
        ST
    ) {

        const hero =
            document.querySelector(
                ".hero"
            );


        if (hero) {


            const image =
                hero.querySelector(
                    ".hero-image"
                );

            const name =
                hero.querySelector(
                    ".hero-name"
                );

            const description =
                hero.querySelector(
                    ".hero-description"
                );


            if (image) {

                gsap.to(
                    image,
                    {
                        y: 120,
                        scale: .88,

                        scrollTrigger: {
                            trigger: hero,
                            start:
                                "top top",
                            end:
                                "bottom top",
                            scrub: 1
                        }
                    }
                );

            }


            if (name) {

                gsap.to(
                    name,
                    {
                        y: -100,
                        scale: .85,

                        scrollTrigger: {
                            trigger: hero,
                            start:
                                "top top",
                            end:
                                "bottom top",
                            scrub: 1
                        }
                    }
                );

            }


            if (description) {

                gsap.to(
                    description,
                    {
                        y: -60,
                        opacity: 0,

                        scrollTrigger: {
                            trigger: hero,
                            start:
                                "top top",
                            end:
                                "70% top",
                            scrub: 1
                        }
                    }
                );

            }

        }

    }



    /* =====================================================
       GENERIC REVEALS
    ===================================================== */

    if (
        GSAP &&
        ST
    ) {

        document
            .querySelectorAll(
                ".about-copy, .about-image"
            )
            .forEach(
                (element, index) => {

                    gsap.from(
                        element,
                        {
                            y: 60,
                            opacity: 0,
                            duration: .9,
                            delay:
                                index * .1,

                            scrollTrigger: {
                                trigger:
                                    element,
                                start:
                                    "top 80%",
                                toggleActions:
                                    "play none none reverse"
                            }
                        }
                    );

                }
            );


        document
            .querySelectorAll(
                ".project-card"
            )
            .forEach(
                (card, index) => {

                    gsap.from(
                        card,
                        {
                            y: 70,
                            opacity: 0,
                            duration: .8,
                            delay:
                                index * .08,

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


        document
            .querySelectorAll(
                ".service-card"
            )
            .forEach(
                (card, index) => {

                    gsap.from(
                        card,
                        {
                            y: 60,
                            opacity: 0,
                            duration: .7,
                            delay:
                                index * .08,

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


        document
            .querySelectorAll(
                ".package-card"
            )
            .forEach(
                (card, index) => {

                    gsap.from(
                        card,
                        {
                            y: 60,
                            opacity: 0,
                            duration: .7,
                            delay:
                                index * .08,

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

    }



    /* =====================================================
       EXPERIENCE SYSTEM
===================================================== */

    const experience =
        document.querySelector(
            ".sa-experience"
        );

    const cards =
        document.querySelectorAll(
            ".sa-exp-card"
        );

    const bigNumber =
        document.querySelector(
            ".sa-exp-bg-number"
        );

    const progress =
        document.querySelectorAll(
            ".sa-exp-progress span"
        );


    if (
        experience &&
        cards.length
    ) {


        let active =
            0;


        /* =================================================
           ACTIVATE
        ================================================= */

        function activate(index) {


            if (
                index < 0 ||
                index >= cards.length
            ) {

                return;

            }


            if (
                active === index &&
                cards[index].classList.contains(
                    "sa-exp-active"
                )
            ) {

                return;

            }


            active =
                index;


            cards.forEach(
                (card, i) => {

                    card.classList.toggle(
                        "sa-exp-active",
                        i === index
                    );

                }
            );


            /* Progress */

            progress.forEach(
                (item, i) => {

                    item.classList.toggle(
                        "active",
                        i === index
                    );

                }
            );


            /* Big number */

            if (bigNumber) {

                const number =
                    cards[index].dataset.number;


                if (GSAP) {

                    gsap.to(
                        bigNumber,
                        {
                            opacity: 0,
                            scale: .9,
                            duration: .15,

                            onComplete: () => {

                                bigNumber.textContent =
                                    number;


                                gsap.to(
                                    bigNumber,
                                    {
                                        opacity: 1,
                                        scale: 1,
                                        duration: .55,
                                        ease:
                                            "power4.out"
                                    }
                                );

                            }
                        }
                    );

                } else {

                    bigNumber.textContent =
                        number;

                }

            }

        }


        /* İlk kart */

        activate(0);



        /* =================================================
           DESKTOP SCROLL
        ================================================= */

        if (
            GSAP &&
            ST &&
            window.innerWidth > 700
        ) {


            ScrollTrigger.create({

                trigger:
                    experience,

                start:
                    "top top",

                end:
                    "+=2800",

                pin:
                    true,

                scrub:
                    .5,

                anticipatePin:
                    1,


                onUpdate:
                    (self) => {


                        const progressValue =
                            self.progress;


                        const index =
                            Math.min(
                                cards.length - 1,
                                Math.floor(
                                    progressValue *
                                    cards.length
                                )
                            );


                        activate(index);

                    }

            });

        }



        /* =================================================
           MOUSE HOVER
        ================================================= */

        cards.forEach(
            (card, index) => {


                card.addEventListener(
                    "mouseenter",
                    () => {

                        activate(index);

                    }
                );


                card.addEventListener(
                    "mousemove",
                    (event) => {

                        if (
                            window.innerWidth <=
                            700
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
                                x /
                                rect.width -
                                .5
                            ) * 4;


                        const rotateX =
                            (
                                y /
                                rect.height -
                                .5
                            ) * -3;


                        card.style.transform =
                            `
                            translateY(-18px)
                            scale(1.05)
                            perspective(900px)
                            rotateX(${rotateX}deg)
                            rotateY(${rotateY}deg)
                            `;

                    }
                );


                card.addEventListener(
                    "mouseleave",
                    () => {

                        card.style.transform =
                            "";

                    }
                );


            }
        );



        /* =================================================
           MOBILE EXPERIENCE
        ================================================= */

        if (
            GSAP &&
            ST &&
            window.innerWidth <= 700
        ) {

            cards.forEach(
                (card, index) => {

                    ScrollTrigger.create({

                        trigger:
                            card,

                        start:
                            "top 60%",

                        end:
                            "bottom 40%",


                        onEnter:
                            () => {

                                activate(index);

                            },


                        onEnterBack:
                            () => {

                                activate(index);

                            }

                    });

                }
            );

        }

    }



    /* =====================================================
       EDUCATION
    ===================================================== */

    if (
        GSAP &&
        ST
    ) {

        const educationItems =
            document.querySelectorAll(
                ".education-item"
            );


        educationItems.forEach(
            (item, index) => {

                gsap.from(
                    item,
                    {
                        x: -60,
                        opacity: 0,
                        duration: .8,
                        delay:
                            index * .1,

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

    }



    /* =====================================================
       CONTACT
    ===================================================== */

    if (
        GSAP &&
        ST
    ) {

        const contactCopy =
            document.querySelector(
                ".contact-copy"
            );


        if (contactCopy) {

            gsap.from(
                contactCopy,
                {
                    y: 70,
                    opacity: 0,
                    duration: 1,

                    scrollTrigger: {
                        trigger:
                            ".contact",
                        start:
                            "top 80%",
                        toggleActions:
                            "play none none reverse"
                    }
                }
            );

        }

    }



    /* =====================================================
       NAVIGATION
    ===================================================== */

    const navLinks =
        document.querySelectorAll(
            ".desktop-nav a"
        );

    const sections =
        document.querySelectorAll(
            "main section[id]"
        );


    if (
        navLinks.length &&
        sections.length
    ) {

        const observer =
            new IntersectionObserver(
                (entries) => {

                    entries.forEach(
                        (entry) => {

                            if (
                                !entry.isIntersecting
                            ) {

                                return;

                            }


                            navLinks.forEach(
                                (link) => {

                                    link.classList.remove(
                                        "active"
                                    );


                                    if (
                                        link.getAttribute(
                                            "href"
                                        ) ===
                                        "#" +
                                        entry.target.id
                                    ) {

                                        link.classList.add(
                                            "active"
                                        );

                                    }

                                }
                            );

                        }
                    );

                },
                {
                    threshold:
                        .3
                }
            );


        sections.forEach(
            (section) => {

                observer.observe(
                    section
                );

            }
        );

    }



    /* =====================================================
       LANGUAGE
    ===================================================== */

    document
        .querySelectorAll(
            ".language button"
        )
        .forEach(
            (button) => {

                button.addEventListener(
                    "click",
                    () => {

                        document
                            .querySelectorAll(
                                ".language button"
                            )
                            .forEach(
                                (item) => {

                                    item.classList.remove(
                                        "active"
                                    );

                                }
                            );


                        button.classList.add(
                            "active"
                        );

                    }
                );

            }
        );



    /* =====================================================
       SMOOTH LINKS
    ===================================================== */

    document
        .querySelectorAll(
            'a[href^="#"]'
        )
        .forEach(
            (link) => {

                link.addEventListener(
                    "click",
                    (event) => {

                        const id =
                            link.getAttribute(
                                "href"
                            );


                        if (
                            !id ||
                            id === "#"
                        ) {

                            return;

                        }


                        const target =
                            document.querySelector(
                                id
                            );


                        if (!target) {

                            return;

                        }


                        event.preventDefault();


                        target.scrollIntoView({
                            behavior:
                                "smooth"
                        });

                    }
                );

            }
        );



    /* =====================================================
       REFRESH
    ===================================================== */

    window.addEventListener(
        "resize",
        () => {

            if (ST) {

                ScrollTrigger.refresh();

            }

        }
    );


});