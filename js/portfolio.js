document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       SELİN ATEŞ — PORTFOLIO
       PROJECT DATA
    ===================================================== */

    const projects = [

        {
            id: 1,
            title: "Portfolio Site",
            titleItalic: "",
            category: "WEB / DIGITAL DESIGN",
            filter: "digital",
            year: "2026",
            image: "../assets/portfolio/01-portfolio-site.png",
            link: "https://www.behance.net/gallery/253375173/Portfolio-Site"
        },

        {
            id: 2,
            title: "Social Media",
            titleItalic: "Posts",
            category: "SOCIAL MEDIA DESIGN",
            filter: "social",
            year: "2026",
            image: "../assets/portfolio/02-social-media-posts.png",
            link: "https://www.behance.net/gallery/246064935/Social-Media-Posts"
        },

        {
            id: 3,
            title: "Product Packaging",
            titleItalic: "Design",
            category: "PACKAGING / LABEL DESIGN",
            filter: "packaging",
            year: "2026",
            image: "../assets/portfolio/03-packaging-01.png",
            link: "https://www.behance.net/gallery/245807967/Product-Packaging-Label-Design"
        },

        {
            id: 4,
            title: "Product Packaging",
            titleItalic: "Design",
            category: "PACKAGING / LABEL DESIGN",
            filter: "packaging",
            year: "2026",
            image: "../assets/portfolio/04-packaging-02.png",
            link: "https://www.behance.net/gallery/245807119/Product-Packaging-Label-Design"
        },

        {
            id: 5,
            title: "Brand Identity",
            titleItalic: "Animated Logo",
            category: "BRAND IDENTITY / LOGO",
            filter: "branding",
            year: "2026",
            image: "../assets/portfolio/05-brand-identity.png",
            link: "https://www.behance.net/gallery/232022431/Brand-Identity-Animated-Logo-Design"
        },

        {
            id: 6,
            title: "Creative",
            titleItalic: "Motion",
            category: "MOTION / VIDEO",
            filter: "motion",
            year: "2026",
            image: "../assets/portfolio/06-creative-motion.png",
            link: "https://www.behance.net/gallery/240071519/Creative-Motion-Videos"
        },

        {
            id: 7,
            title: "Animation",
            titleItalic: "Video",
            category: "ANIMATION / VIDEO",
            filter: "motion",
            year: "2026",
            image: "../assets/portfolio/07-animation-video.png",
            link: "https://www.behance.net/gallery/240086539/Animation-Video"
        },

        {
            id: 8,
            title: "Window",
            titleItalic: "Wrap Design",
            category: "WINDOW / APPLICATION DESIGN",
            filter: "print",
            year: "2026",
            image: "../assets/portfolio/08-window-wrap.png",
            link: "https://www.behance.net/gallery/240086811/Window-Wrap-Design"
        },

        {
            id: 9,
            title: "Graphic Design",
            titleItalic: "Portfolio",
            category: "GRAPHIC DESIGN",
            filter: "branding",
            year: "2026",
            image: "../assets/portfolio/09-graphic-design.png",
            link: "https://www.behance.net/gallery/230989063/Graphic-Design-Portfolio"
        },

        {
            id: 10,
            title: "Social Media",
            titleItalic: "Design",
            category: "SOCIAL MEDIA DESIGN",
            filter: "social",
            year: "2026",
            image: "../assets/portfolio/10-social-media-01.png",
            link: "https://www.behance.net/gallery/240086241/Social-Media-Design"
        },

        {
            id: 11,
            title: "Social Media",
            titleItalic: "Design",
            category: "SOCIAL MEDIA DESIGN",
            filter: "social",
            year: "2026",
            image: "../assets/portfolio/11-social-media-02.png",
            link: "https://www.behance.net/gallery/240084929/Social-Media-Design"
        },

        {
            id: 12,
            title: "Trailer",
            titleItalic: "",
            category: "TRAILER / MOTION DESIGN",
            filter: "motion",
            year: "2026",
            image: "../assets/portfolio/12-trailer.png",
            link: "https://www.behance.net/gallery/219422573/Trailer"
        },

        {
            id: 13,
            title: "Logo",
            titleItalic: "Design",
            category: "LOGO / BRANDING",
            filter: "branding",
            year: "2026",
            image: "../assets/portfolio/13-logo-design-01.png",
            link: "https://www.behance.net/gallery/219762169/Logo-Design"
        },

        {
            id: 14,
            title: "Cover",
            titleItalic: "Design",
            category: "COVER / GRAPHIC DESIGN",
            filter: "print",
            year: "2026",
            image: "../assets/portfolio/14-cover-design.png",
            link: "https://www.behance.net/gallery/219426743/Cover-Design"
        },

        {
            id: 15,
            title: "Logo",
            titleItalic: "Design",
            category: "LOGO / BRANDING",
            filter: "branding",
            year: "2026",
            image: "../assets/portfolio/15-logo-design-02.png",
            link: "https://www.behance.net/gallery/219754753/Logo-Design"
        },

        {
            id: 16,
            title: "Social Media",
            titleItalic: "Design",
            category: "SOCIAL MEDIA DESIGN",
            filter: "social",
            year: "2026",
            image: "../assets/portfolio/16-social-media-03.png",
            link: "https://www.behance.net/gallery/240085963/Social-Media-Design"
        },

        {
            id: 17,
            title: "Social Media",
            titleItalic: "Design",
            category: "SOCIAL MEDIA DESIGN",
            filter: "social",
            year: "2026",
            image: "../assets/portfolio/17-social-media-04.png",
            link: "https://www.behance.net/gallery/240084777/Social-Media-Design"
        },

        {
            id: 18,
            title: "Social Media",
            titleItalic: "Design",
            category: "SOCIAL MEDIA DESIGN",
            filter: "social",
            year: "2026",
            image: "../assets/portfolio/18-social-media-05.png",
            link: "https://www.behance.net/gallery/240082867/Social-Media-Design"
        },

        {
            id: 19,
            title: "Patisev",
            titleItalic: "Flyer Series",
            category: "FLYER / SOCIAL RESPONSIBILITY",
            filter: "print",
            year: "2026",
            image: "../assets/portfolio/19-patisev-flyer.png",
            link: "https://www.behance.net/gallery/231707841/Flyer-Design-Series-for-Patisev-Animal-Shelter"
        },

        {
            id: 20,
            title: "Logo",
            titleItalic: "Design",
            category: "LOGO / BRANDING",
            filter: "branding",
            year: "2026",
            image: "../assets/portfolio/20-logo-design-03.png",
            link: "https://www.behance.net/gallery/219759577/Logo-Design"
        },

        {
            id: 21,
            title: "Logo",
            titleItalic: "Design",
            category: "LOGO / BRANDING",
            filter: "branding",
            year: "2026",
            image: "../assets/portfolio/21-logo-design-04.png",
            link: "https://www.behance.net/gallery/219755783/Logo-Design"
        },

    

        {
            id: 23,
            title: "Logo",
            titleItalic: "Design",
            category: "LOGO / BRANDING",
            filter: "branding",
            year: "2026",
            image: "../assets/portfolio/23-logo-design-06.png",
            link: "https://www.behance.net/gallery/219760045/Logo-Design"
        },

        {
            id: 24,
            title: "Business",
            titleItalic: "Card",
            category: "CORPORATE / PRINT DESIGN",
            filter: "print",
            year: "2026",
            image: "../assets/portfolio/24-business-card.png",
            link: "https://www.behance.net/gallery/219749937/Business-Card"
        }

    ];


    /* =====================================================
       ELEMENTS
    ===================================================== */

    const container =
        document.getElementById("portfolioProjects");

    const visibleCount =
        document.getElementById("visibleProjectCount");

    const filterButtons =
        document.querySelectorAll(".filter-button");


    if (!container) {

        console.error(
            "portfolioProjects elementi bulunamadı."
        );

        return;

    }


    /* =====================================================
       RENDER
    ===================================================== */

    function renderProjects(filter = "all") {

        container.innerHTML = "";


        const filteredProjects =
            filter === "all"
                ? projects
                : projects.filter(
                    project =>
                        project.filter === filter
                );


        if (visibleCount) {

            visibleCount.textContent =
                String(
                    filteredProjects.length
                ).padStart(2, "0");

        }


        filteredProjects.forEach(
            (project, index) => {

                const card =
                    createProjectCard(
                        project,
                        index
                    );

                container.appendChild(card);

            }
        );


        animateProjects();

    }


    /* =====================================================
       CREATE PROJECT
    ===================================================== */

    function createProjectCard(
        project,
        index
    ) {

        const article =
            document.createElement("article");


        article.className =
            "portfolio-project";


        article.dataset.category =
            project.filter;


        article.dataset.project =
            project.id;


        /* =================================================
           LINK
        ================================================= */

        const link =
            document.createElement("a");


        link.className =
            "project-link";


        link.href =
            project.link;


        link.target =
            "_blank";


        link.rel =
            "noopener noreferrer";


        /* =================================================
           IMAGE WRAP
        ================================================= */

        const imageWrap =
            document.createElement("div");


        imageWrap.className =
            "project-image-wrap";


        /* =================================================
           IMAGE
        ================================================= */

        const image =
            document.createElement("img");


        image.className =
            "project-image";


        image.src =
            project.image;


        image.alt =
            project.title +
            " " +
            project.titleItalic;


        image.loading =
            index < 3
                ? "eager"
                : "lazy";


        image.decoding =
            "async";


        /* =================================================
           IMAGE ERROR
        ================================================= */

        image.addEventListener(
            "error",
            () => {

                console.error(
                    "Görsel yüklenemedi:",
                    project.image
                );


                imageWrap.classList.add(
                    "image-load-error"
                );


                image.alt =
                    "Görsel bulunamadı: " +
                    project.image;

            }
        );


        imageWrap.appendChild(
            image
        );


        /* =================================================
           INFO
        ================================================= */

        const info =
            document.createElement("div");


        info.className =
            "project-info";


        /* NUMBER */

        const number =
            document.createElement("div");


        number.className =
            "project-number";


        number.textContent =
            String(project.id)
                .padStart(2, "0");


        /* MAIN */

        const main =
            document.createElement("div");


        main.className =
            "project-main";


        const heading =
            document.createElement("h3");


        if (project.titleItalic) {

            heading.innerHTML =
                `${escapeHTML(project.title)}
                <span>
                    ${escapeHTML(project.titleItalic)}
                </span>`;

        } else {

            heading.textContent =
                project.title;

        }


        /* CATEGORY */

        const category =
            document.createElement("div");


        category.className =
            "project-category";


        category.textContent =
            project.category;


        main.appendChild(
            heading
        );


        main.appendChild(
            category
        );


        /* ARROW */

        const arrow =
            document.createElement("div");


        arrow.className =
            "project-arrow";


        arrow.textContent =
            "↗";


        /* INFO APPEND */

        info.appendChild(
            number
        );


        info.appendChild(
            main
        );


        info.appendChild(
            arrow
        );


        /* =================================================
           LINK APPEND
        ================================================= */

        link.appendChild(
            imageWrap
        );


        link.appendChild(
            info
        );


        article.appendChild(
            link
        );


        return article;

    }


    /* =====================================================
       FILTERS
    ===================================================== */

    filterButtons.forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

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


                    renderProjects(
                        button.dataset.filter
                    );


                    window.scrollTo({

                        top:
                            document.querySelector(
                                ".portfolio-controls"
                            ).offsetTop,

                        behavior:
                            "smooth"

                    });

                }
            );

        }
    );


    /* =====================================================
       GSAP
    ===================================================== */

    function animateProjects() {

        const cards =
            document.querySelectorAll(
                ".portfolio-project"
            );


        if (
            typeof gsap ===
            "undefined"
        ) {

            cards.forEach(
                card => {

                    card.style.opacity =
                        "1";

                    card.style.transform =
                        "none";

                }
            );

            return;

        }


        gsap.set(
            cards,
            {
                opacity: 0,
                y: 50
            }
        );


        if (
            typeof ScrollTrigger !==
            "undefined"
        ) {

            cards.forEach(
                card => {

                    gsap.to(
                        card,
                        {

                            opacity: 1,

                            y: 0,

                            duration: 1,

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

        } else {

            gsap.to(
                cards,
                {

                    opacity: 1,

                    y: 0,

                    duration: .9,

                    stagger: .08,

                    ease:
                        "power4.out"

                }
            );

        }

    }


    /* =====================================================
       SCROLL PROGRESS
    ===================================================== */

    const progress =
        document.querySelector(
            ".portfolio-scroll-progress"
        );


    function updateScrollProgress() {

        if (!progress) {
            return;
        }


        const scrollTop =
            window.scrollY;


        const documentHeight =
            document.documentElement
                .scrollHeight -
            window.innerHeight;


        if (documentHeight <= 0) {

            progress.style.transform =
                "scaleY(0)";

            return;

        }


        const percentage =
            scrollTop /
            documentHeight;


        progress.style.transform =
            `scaleY(${percentage})`;

    }


    window.addEventListener(
        "scroll",
        updateScrollProgress,
        {
            passive: true
        }
    );


    updateScrollProgress();


    /* =====================================================
       CURSOR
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

        window.addEventListener(
            "mousemove",
            event => {

                cursor.style.left =
                    `${event.clientX}px`;

                cursor.style.top =
                    `${event.clientY}px`;


                cursorGlow.style.left =
                    `${event.clientX}px`;

                cursorGlow.style.top =
                    `${event.clientY}px`;

            }
        );

    }


    /* =====================================================
       IMAGE PRELOAD CHECK
    ===================================================== */

    projects.forEach(
        project => {

            const testImage =
                new Image();


            testImage.onload =
                () => {

                    console.log(
                        "Görsel OK:",
                        project.image
                    );

                };


            testImage.onerror =
                () => {

                    console.error(
                        "GÖRSEL BULUNAMADI:",
                        project.image
                    );

                };


            testImage.src =
                project.image;

        }
    );


    /* =====================================================
       ESCAPE HTML
    ===================================================== */

    function escapeHTML(value) {

        return String(value)
            .replace(
                /&/g,
                "&amp;"
            )
            .replace(
                /</g,
                "&lt;"
            )
            .replace(
                />/g,
                "&gt;"
            )
            .replace(
                /"/g,
                "&quot;"
            )
            .replace(
                /'/g,
                "&#039;"
            );

    }


    /* =====================================================
       START
    ===================================================== */

    renderProjects("all");

});