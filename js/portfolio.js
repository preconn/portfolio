/* =====================================================
   SELİN ATEŞ — PORTFOLIO
   PROJECT SYSTEM
===================================================== */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       GSAP
    ===================================================== */

    const useGSAP =
        typeof gsap !== "undefined" &&
        typeof ScrollTrigger !== "undefined";


    if (useGSAP) {

        gsap.registerPlugin(ScrollTrigger);

    }



    /* =====================================================
       PROJECT DATA
    ===================================================== */

    const projects = [

        /* =================================================
           01 — NOVAE
        ================================================= */

        {
            title: "NOVAE",

            category: "branding",

            categoryName:
                "MARKA KİMLİĞİ / DİJİTAL TASARIM",

            image:
                "../novae/images/hero.jpg",

            slug:
                "novae"
        },


        /* =================================================
           02
        ================================================= */

        {
            title: "PRODUCT PACKAGING",

            category: "packaging",

            categoryName:
                "AMBALAJ / ÜRÜN TASARIMI",

            image:
                "../assets/images/project-02.jpg",

            slug:
                "proje-02"
        },


        /* =================================================
           03
        ================================================= */

        {
            title: "PROJECT 03",

            category: "digital",

            categoryName:
                "DİJİTAL TASARIM",

            image:
                "../assets/images/project-03.jpg",

            slug:
                "proje-03"
        },


        /* =================================================
           04
        ================================================= */

        {
            title: "PROJECT 04",

            category: "social",

            categoryName:
                "SOSYAL MEDYA",

            image:
                "../assets/images/project-04.jpg",

            slug:
                "proje-04"
        },


        /* =================================================
           05
        ================================================= */

        {
            title: "PROJECT 05",

            category: "branding",

            categoryName:
                "MARKA KİMLİĞİ",

            image:
                "../assets/images/project-05.jpg",

            slug:
                "proje-05"
        },


        /* =================================================
           06
        ================================================= */

        {
            title: "PROJECT 06",

            category: "uiux",

            categoryName:
                "UI / UX",

            image:
                "../assets/images/project-06.jpg",

            slug:
                "proje-06"
        },


        /* =================================================
           07
        ================================================= */

        {
            title: "PROJECT 07",

            category: "print",

            categoryName:
                "BASKI / ÜRETİM",

            image:
                "../assets/images/project-07.jpg",

            slug:
                "proje-07"
        },


        /* =================================================
           08
        ================================================= */

        {
            title: "PROJECT 08",

            category: "digital",

            categoryName:
                "DİJİTAL TASARIM",

            image:
                "../assets/images/project-08.jpg",

            slug:
                "proje-08"
        },


        /* =================================================
           09
        ================================================= */

        {
            title: "PROJECT 09",

            category: "social",

            categoryName:
                "SOSYAL MEDYA",

            image:
                "../assets/images/project-09.jpg",

            slug:
                "proje-09"
        },


        /* =================================================
           10
        ================================================= */

        {
            title: "PROJECT 10",

            category: "branding",

            categoryName:
                "MARKA KİMLİĞİ",

            image:
                "../assets/images/project-10.jpg",

            slug:
                "proje-10"
        },


        /* =================================================
           11
        ================================================= */

        {
            title: "PROJECT 11",

            category: "packaging",

            categoryName:
                "AMBALAJ",

            image:
                "../assets/images/project-11.jpg",

            slug:
                "proje-11"
        },


        /* =================================================
           12
        ================================================= */

        {
            title: "PROJECT 12",

            category: "digital",

            categoryName:
                "DİJİTAL TASARIM",

            image:
                "../assets/images/project-12.jpg",

            slug:
                "proje-12"
        },


        /* =================================================
           13
        ================================================= */

        {
            title: "PROJECT 13",

            category: "branding",

            categoryName:
                "MARKA KİMLİĞİ",

            image:
                "../assets/images/project-13.jpg",

            slug:
                "proje-13"
        },


        /* =================================================
           14
        ================================================= */

        {
            title: "PROJECT 14",

            category: "uiux",

            categoryName:
                "UI / UX",

            image:
                "../assets/images/project-14.jpg",

            slug:
                "proje-14"
        },


        /* =================================================
           15
        ================================================= */

        {
            title: "PROJECT 15",

            category: "social",

            categoryName:
                "SOSYAL MEDYA",

            image:
                "../assets/images/project-15.jpg",

            slug:
                "proje-15"
        },


        /* =================================================
           16
        ================================================= */

        {
            title: "PROJECT 16",

            category: "print",

            categoryName:
                "BASKI",

            image:
                "../assets/images/project-16.jpg",

            slug:
                "proje-16"
        },


        /* =================================================
           17
        ================================================= */

        {
            title: "PROJECT 17",

            category: "digital",

            categoryName:
                "DİJİTAL TASARIM",

            image:
                "../assets/images/project-17.jpg",

            slug:
                "proje-17"
        },


        /* =================================================
           18
        ================================================= */

        {
            title: "PROJECT 18",

            category: "branding",

            categoryName:
                "MARKA KİMLİĞİ",

            image:
                "../assets/images/project-18.jpg",

            slug:
                "proje-18"
        },


        /* =================================================
           19
        ================================================= */

        {
            title: "PROJECT 19",

            category: "packaging",

            categoryName:
                "AMBALAJ",

            image:
                "../assets/images/project-19.jpg",

            slug:
                "proje-19"
        },


        /* =================================================
           20
        ================================================= */

        {
            title: "PROJECT 20",

            category: "social",

            categoryName:
                "SOSYAL MEDYA",

            image:
                "../assets/images/project-20.jpg",

            slug:
                "proje-20"
        },


        /* =================================================
           21
        ================================================= */

        {
            title: "PROJECT 21",

            category: "branding",

            categoryName:
                "MARKA KİMLİĞİ",

            image:
                "../assets/images/project-21.jpg",

            slug:
                "proje-21"
        },


        /* =================================================
           22
        ================================================= */

        {
            title: "PROJECT 22",

            category: "digital",

            categoryName:
                "DİJİTAL TASARIM",

            image:
                "../assets/images/project-22.jpg",

            slug:
                "proje-22"
        },


        /* =================================================
           23
        ================================================= */

        {
            title: "PROJECT 23",

            category: "uiux",

            categoryName:
                "UI / UX",

            image:
                "../assets/images/project-23.jpg",

            slug:
                "proje-23"
        },


        /* =================================================
           24
        ================================================= */

        {
            title: "PROJECT 24",

            category: "print",

            categoryName:
                "BASKI",

            image:
                "../assets/images/project-24.jpg",

            slug:
                "proje-24"
        },


        /* =================================================
           25
        ================================================= */

        {
            title: "PROJECT 25",

            category: "social",

            categoryName:
                "SOSYAL MEDYA",

            image:
                "../assets/images/project-25.jpg",

            slug:
                "proje-25"
        },


        /* =================================================
           26
        ================================================= */

        {
            title: "PROJECT 26",

            category: "branding",

            categoryName:
                "MARKA KİMLİĞİ",

            image:
                "../assets/images/project-26.jpg",

            slug:
                "proje-26"
        },


        /* =================================================
           27
        ================================================= */

        {
            title: "PROJECT 27",

            category: "packaging",

            categoryName:
                "AMBALAJ",

            image:
                "../assets/images/project-27.jpg",

            slug:
                "proje-27"
        },


        /* =================================================
           28
        ================================================= */

        {
            title: "PROJECT 28",

            category: "digital",

            categoryName:
                "DİJİTAL TASARIM",

            image:
                "../assets/images/project-28.jpg",

            slug:
                "proje-28"
        },


        /* =================================================
           29
        ================================================= */

        {
            title: "PROJECT 29",

            category: "branding",

            categoryName:
                "MARKA KİMLİĞİ",

            image:
                "../assets/images/project-29.jpg",

            slug:
                "proje-29"
        },


        /* =================================================
           30
        ================================================= */

        {
            title: "PROJECT 30",

            category: "social",

            categoryName:
                "SOSYAL MEDYA",

            image:
                "../assets/images/project-30.jpg",

            slug:
                "proje-30"
        },


        /* =================================================
           31
        ================================================= */

        {
            title: "PROJECT 31",

            category: "uiux",

            categoryName:
                "UI / UX",

            image:
                "../assets/images/project-31.jpg",

            slug:
                "proje-31"
        },


        /* =================================================
           32
        ================================================= */

        {
            title: "PROJECT 32",

            category: "print",

            categoryName:
                "BASKI",

            image:
                "../assets/images/project-32.jpg",

            slug:
                "proje-32"
        },


        /* =================================================
           33
        ================================================= */

        {
            title: "PROJECT 33",

            category: "digital",

            categoryName:
                "DİJİTAL TASARIM",

            image:
                "../assets/images/project-33.jpg",

            slug:
                "proje-33"
        },


        /* =================================================
           34
        ================================================= */

        {
            title: "PROJECT 34",

            category: "branding",

            categoryName:
                "MARKA KİMLİĞİ",

            image:
                "../assets/images/project-34.jpg",

            slug:
                "proje-34"
        },


        /* =================================================
           35
        ================================================= */

        {
            title: "PROJECT 35",

            category: "packaging",

            categoryName:
                "AMBALAJ",

            image:
                "../assets/images/project-35.jpg",

            slug:
                "proje-35"
        },


        /* =================================================
           36
        ================================================= */

        {
            title: "PROJECT 36",

            category: "social",

            categoryName:
                "SOSYAL MEDYA",

            image:
                "../assets/images/project-36.jpg",

            slug:
                "proje-36"
        },


        /* =================================================
           37
        ================================================= */

        {
            title: "PROJECT 37",

            category: "digital",

            categoryName:
                "DİJİTAL TASARIM",

            image:
                "../assets/images/project-37.jpg",

            slug:
                "proje-37"
        },


        /* =================================================
           38
        ================================================= */

        {
            title: "PROJECT 38",

            category: "branding",

            categoryName:
                "MARKA KİMLİĞİ",

            image:
                "../assets/images/project-38.jpg",

            slug:
                "proje-38"
        },


        /* =================================================
           39
        ================================================= */

        {
            title: "PROJECT 39",

            category: "uiux",

            categoryName:
                "UI / UX",

            image:
                "../assets/images/project-39.jpg",

            slug:
                "proje-39"
        },


        /* =================================================
           40
        ================================================= */

        {
            title: "PROJECT 40",

            category: "print",

            categoryName:
                "BASKI",

            image:
                "../assets/images/project-40.jpg",

            slug:
                "proje-40"
        }

    ];



    /* =====================================================
       ELEMENTS
    ===================================================== */

    const container =
        document.getElementById(
            "portfolioProjects"
        );


    const visibleCounter =
        document.getElementById(
            "visibleProjectCount"
        );


    const projectCounter =
        document.getElementById(
            "projectCounter"
        );


    const filterButtons =
        document.querySelectorAll(
            ".filter-button"
        );


    if (!container) {

        console.error(
            "portfolioProjects bulunamadı."
        );

        return;

    }



    /* =====================================================
       NUMBER FORMAT
    ===================================================== */

    function formatNumber(value) {

        return String(value)
            .padStart(2, "0");

    }



    /* =====================================================
       CREATE PROJECT CARD
    ===================================================== */

    function createProjectCard(
        project,
        index
    ) {

        const article =
            document.createElement(
                "article"
            );


        article.className =
            "portfolio-project";


        article.dataset.category =
            project.category;


        article.innerHTML = `

            <a
                href="../${project.slug}/"
                class="project-link"
                aria-label="${project.title}"
            >

                <div class="project-image-wrap">

                    <img
                        class="project-image"
                        src="${project.image}"
                        alt="${project.title}"
                        loading="${
                            index < 4
                                ? "eager"
                                : "lazy"
                        }"
                    >

                </div>


                <div class="project-info">


                    <span class="project-number">
                        ${formatNumber(index + 1)}
                    </span>


                    <div class="project-main">

                        <h3>
                            ${project.title}
                        </h3>


                        <div class="project-category">

                            ${project.categoryName}

                        </div>

                    </div>


                    <span class="project-arrow">
                        ↗
                    </span>


                </div>

            </a>

        `;


        return article;

    }



    /* =====================================================
       RENDER
    ===================================================== */

    function renderProjects(
        filter = "all"
    ) {

        container.innerHTML = "";


        let filteredProjects;


        if (filter === "all") {

            filteredProjects =
                projects;

        } else {

            filteredProjects =
                projects.filter(
                    project =>
                        project.category === filter
                );

        }


        filteredProjects.forEach(
            project => {

                const originalIndex =
                    projects.indexOf(
                        project
                    );


                const card =
                    createProjectCard(
                        project,
                        originalIndex
                    );


                container.appendChild(
                    card
                );

            }
        );


        /* =================================================
           COUNTERS
        ================================================= */

        if (visibleCounter) {

            visibleCounter.textContent =
                filteredProjects.length;

        }


        if (projectCounter) {

            projectCounter.textContent =
                `01 / ${formatNumber(projects.length)}`;

        }


        setupProjectAnimations();

    }



    /* =====================================================
       PROJECT ANIMATIONS
    ===================================================== */

    function setupProjectAnimations() {

        const cards =
            container.querySelectorAll(
                ".portfolio-project"
            );


        /* =================================================
           GSAP SCROLL REVEAL
        ================================================= */

        if (useGSAP) {

            cards.forEach(
                (card, index) => {

                    gsap.fromTo(

                        card,

                        {
                            opacity: 0,
                            y: 90,
                            scale: .97
                        },

                        {
                            opacity: 1,
                            y: 0,
                            scale: 1,

                            duration: 1,

                            delay:
                                (index % 2) * .08,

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



                    /* =====================================
                       IMAGE PARALLAX
                    ===================================== */

                    const image =
                        card.querySelector(
                            ".project-image"
                        );


                    if (image) {

                        gsap.fromTo(

                            image,

                            {
                                yPercent: -3,
                                scale: 1.03
                            },

                            {
                                yPercent: 4,
                                scale: 1.08,

                                ease:
                                    "none",

                                scrollTrigger: {

                                    trigger:
                                        card,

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

                }
            );

        }



        /* =================================================
           MOUSE HOVER
        ================================================= */

        cards.forEach(
            card => {

                const image =
                    card.querySelector(
                        ".project-image"
                    );


                const arrow =
                    card.querySelector(
                        ".project-arrow"
                    );


                card.addEventListener(
                    "mouseenter",
                    () => {

                        if (
                            window.innerWidth <= 700
                        ) {

                            return;

                        }


                        if (!useGSAP) {

                            return;

                        }


                        if (image) {

                            gsap.to(
                                image,
                                {

                                    scale: 1.09,

                                    duration: .8,

                                    ease:
                                        "power3.out",

                                    overwrite:
                                        "auto"

                                }
                            );

                        }


                        if (arrow) {

                            gsap.to(
                                arrow,
                                {

                                    x: 6,

                                    y: -6,

                                    duration: .45,

                                    ease:
                                        "power3.out",

                                    overwrite:
                                        "auto"

                                }
                            );

                        }

                    }
                );


                card.addEventListener(
                    "mouseleave",
                    () => {

                        if (
                            window.innerWidth <= 700
                        ) {

                            return;

                        }


                        if (!useGSAP) {

                            return;

                        }


                        if (image) {

                            gsap.to(
                                image,
                                {

                                    scale: 1.04,

                                    duration: .8,

                                    ease:
                                        "power3.out",

                                    overwrite:
                                        "auto"

                                }
                            );

                        }


                        if (arrow) {

                            gsap.to(
                                arrow,
                                {

                                    x: 0,

                                    y: 0,

                                    duration: .5,

                                    ease:
                                        "power3.out",

                                    overwrite:
                                        "auto"

                                }
                            );

                        }

                    }
                );

            }
        );



        /* =================================================
           IMAGE ERROR
        ================================================= */

        cards.forEach(
            card => {

                const image =
                    card.querySelector(
                        ".project-image"
                    );


                if (!image) {

                    return;

                }


                image.addEventListener(
                    "error",
                    () => {

                        image.style.opacity =
                            "0";


                        image.parentElement.style.background =
                            "linear-gradient(135deg, #101010, #181818)";

                    },
                    {
                        once: true
                    }
                );

            }
        );


        if (useGSAP) {

            ScrollTrigger.refresh();

        }

    }



    /* =====================================================
       FILTER SYSTEM
    ===================================================== */

    filterButtons.forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    const filter =
                        button.dataset.filter;


                    filterButtons.forEach(
                        item => {

                            item.classList.remove(
                                "active"
                            );

                        }
                    );


                    button.classList.add(
                        "active"
                    );


                    if (useGSAP) {

                        gsap.to(
                            container,
                            {

                                opacity: 0,

                                y: 20,

                                duration: .25,

                                ease:
                                    "power2.out",

                                onComplete: () => {

                                    renderProjects(
                                        filter
                                    );


                                    gsap.to(
                                        container,
                                        {

                                            opacity: 1,

                                            y: 0,

                                            duration: .7,

                                            ease:
                                                "power4.out"

                                        }
                                    );

                                }

                            }
                        );

                    } else {

                        renderProjects(
                            filter
                        );

                    }

                }
            );

        }
    );



    /* =====================================================
       SCROLL PROGRESS
    ===================================================== */

    if (useGSAP) {

        const progress =
            document.createElement(
                "div"
            );


        progress.className =
            "portfolio-scroll-progress";


        document.body.appendChild(
            progress
        );


        gsap.to(
            progress,
            {

                scaleY: 1,

                ease:
                    "none",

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
       BACKGROUND ELEMENTS
    ===================================================== */

    const backgroundText =
        document.querySelector(
            ".portfolio-bg-text"
        );


    const backgroundGlow =
        document.querySelector(
            ".portfolio-glow"
        );


    const backgroundGrid =
        document.querySelector(
            ".portfolio-grid"
        );



    if (useGSAP) {


        /* ================================================
           BIG BACKGROUND TEXT
        ================================================ */

        if (backgroundText) {

            gsap.to(
                backgroundText,
                {

                    xPercent: -8,

                    yPercent: 12,

                    rotation: -3,

                    ease:
                        "none",

                    scrollTrigger: {

                        start:
                            "top top",

                        end:
                            "max",

                        scrub:
                            1.5

                    }

                }
            );

        }



        /* ================================================
           GLOW
        ================================================ */

        if (backgroundGlow) {

            gsap.to(
                backgroundGlow,
                {

                    x: -150,

                    y: 300,

                    scale: 1.35,

                    ease:
                        "none",

                    scrollTrigger: {

                        start:
                            "top top",

                        end:
                            "max",

                        scrub:
                            2

                    }

                }
            );

        }



        /* ================================================
           GRID
        ================================================ */

        if (backgroundGrid) {

            gsap.to(
                backgroundGrid,
                {

                    backgroundPosition:
                        "0 180px",

                    ease:
                        "none",

                    scrollTrigger: {

                        start:
                            "top top",

                        end:
                            "max",

                        scrub:
                            1

                    }

                }
            );

        }

    }



    /* =====================================================
       HERO ANIMATION
    ===================================================== */

    const hero =
        document.querySelector(
            ".portfolio-hero"
        );


    const heroTitle =
        document.querySelector(
            ".portfolio-hero-title"
        );


    const heroLabel =
        document.querySelector(
            ".portfolio-hero-label"
        );


    const heroBottom =
        document.querySelector(
            ".portfolio-hero-bottom"
        );



    if (useGSAP) {

        const timeline =
            gsap.timeline();


        if (heroLabel) {

            timeline.from(
                heroLabel,
                {

                    opacity: 0,

                    y: 25,

                    duration: .7,

                    ease:
                        "power3.out"

                }
            );

        }


        if (heroTitle) {

            timeline.from(
                heroTitle,
                {

                    opacity: 0,

                    y: 100,

                    duration: 1.1,

                    ease:
                        "power4.out"

                },
                "-=.35"
            );

        }


        if (heroBottom) {

            timeline.from(
                heroBottom,
                {

                    opacity: 0,

                    y: 35,

                    duration: .7,

                    ease:
                        "power3.out"

                },
                "-=.45"
            );

        }


        if (
            hero &&
            heroTitle
        ) {

            gsap.to(
                heroTitle,
                {

                    yPercent: -13,

                    ease:
                        "none",

                    scrollTrigger: {

                        trigger:
                            hero,

                        start:
                            "top top",

                        end:
                            "bottom top",

                        scrub:
                            1.2

                    }

                }
            );

        }

    }



    /* =====================================================
       END SECTION
    ===================================================== */

    const endSection =
        document.querySelector(
            ".portfolio-end"
        );


    const endBackground =
        document.querySelector(
            ".portfolio-end-bg"
        );


    const endContent =
        document.querySelector(
            ".portfolio-end-content"
        );



    if (
        useGSAP &&
        endSection
    ) {


        if (endContent) {

            gsap.from(
                endContent,
                {

                    opacity: 0,

                    y: 80,

                    duration: 1,

                    ease:
                        "power4.out",

                    scrollTrigger: {

                        trigger:
                            endSection,

                        start:
                            "top 75%",

                        once:
                            true

                    }

                }
            );

        }


        if (endBackground) {

            gsap.to(
                endBackground,
                {

                    xPercent: 10,

                    yPercent: -8,

                    rotation: 4,

                    ease:
                        "none",

                    scrollTrigger: {

                        trigger:
                            endSection,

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
                ) * .28;


            cursorY +=
                (
                    mouseY -
                    cursorY
                ) * .28;


            glowX +=
                (
                    mouseX -
                    glowX
                ) * .10;


            glowY +=
                (
                    mouseY -
                    glowY
                ) * .10;


            cursor.style.transform =
                `translate(${cursorX}px, ${cursorY}px) translate(-50%, -50%)`;


            cursorGlow.style.transform =
                `translate(${glowX}px, ${glowY}px) translate(-50%, -50%)`;


            requestAnimationFrame(
                animateCursor
            );

        }


        animateCursor();

    }



    /* =====================================================
       INITIAL RENDER
    ===================================================== */

    renderProjects("all");



    /* =====================================================
       REFRESH
    ===================================================== */

    window.addEventListener(
        "load",
        () => {

            if (useGSAP) {

                ScrollTrigger.refresh();

            }

        }
    );


});