/* =========================================================
   SELİN ATEŞ — PORTFOLIO JS
========================================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       GSAP
    ===================================================== */

    if (
        typeof gsap === "undefined" ||
        typeof ScrollTrigger === "undefined"
    ) {

        console.error(
            "GSAP veya ScrollTrigger yüklenemedi."
        );

        return;

    }


    gsap.registerPlugin(
        ScrollTrigger
    );



    /* =====================================================
       PROJECT DATA
       
       40 PROJE
       
       image1 / image2 şimdilik boş.
       
       Daha sonra:
       
       image1:
       "../assets/images/proje-01-1.jpg"
       
       image2:
       "../assets/images/proje-01-2.jpg"
    ===================================================== */

    const projects = [


        {
            id: 1,
            title: "PROJECT ONE",
            category: "branding",
            categoryName: "MARKA KİMLİĞİ",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-01.html"
        },


        {
            id: 2,
            title: "PROJECT TWO",
            category: "digital",
            categoryName: "DİJİTAL TASARIM",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-02.html"
        },


        {
            id: 3,
            title: "PROJECT THREE",
            category: "social",
            categoryName: "SOSYAL MEDYA",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-03.html"
        },


        {
            id: 4,
            title: "PROJECT FOUR",
            category: "packaging",
            categoryName: "AMBALAJ",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-04.html"
        },


        {
            id: 5,
            title: "PROJECT FIVE",
            category: "uiux",
            categoryName: "UI / UX",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-05.html"
        },


        {
            id: 6,
            title: "PROJECT SIX",
            category: "print",
            categoryName: "BASKI",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-06.html"
        },


        {
            id: 7,
            title: "PROJECT SEVEN",
            category: "branding",
            categoryName: "MARKA KİMLİĞİ",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-07.html"
        },


        {
            id: 8,
            title: "PROJECT EIGHT",
            category: "digital",
            categoryName: "DİJİTAL TASARIM",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-08.html"
        },


        {
            id: 9,
            title: "PROJECT NINE",
            category: "social",
            categoryName: "SOSYAL MEDYA",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-09.html"
        },


        {
            id: 10,
            title: "PROJECT TEN",
            category: "packaging",
            categoryName: "AMBALAJ",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-10.html"
        },


        {
            id: 11,
            title: "PROJECT ELEVEN",
            category: "uiux",
            categoryName: "UI / UX",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-11.html"
        },


        {
            id: 12,
            title: "PROJECT TWELVE",
            category: "print",
            categoryName: "BASKI",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-12.html"
        },


        {
            id: 13,
            title: "PROJECT THIRTEEN",
            category: "branding",
            categoryName: "MARKA KİMLİĞİ",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-13.html"
        },


        {
            id: 14,
            title: "PROJECT FOURTEEN",
            category: "digital",
            categoryName: "DİJİTAL TASARIM",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-14.html"
        },


        {
            id: 15,
            title: "PROJECT FIFTEEN",
            category: "social",
            categoryName: "SOSYAL MEDYA",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-15.html"
        },


        {
            id: 16,
            title: "PROJECT SIXTEEN",
            category: "packaging",
            categoryName: "AMBALAJ",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-16.html"
        },


        {
            id: 17,
            title: "PROJECT SEVENTEEN",
            category: "uiux",
            categoryName: "UI / UX",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-17.html"
        },


        {
            id: 18,
            title: "PROJECT EIGHTEEN",
            category: "print",
            categoryName: "BASKI",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-18.html"
        },


        {
            id: 19,
            title: "PROJECT NINETEEN",
            category: "branding",
            categoryName: "MARKA KİMLİĞİ",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-19.html"
        },


        {
            id: 20,
            title: "PROJECT TWENTY",
            category: "digital",
            categoryName: "DİJİTAL TASARIM",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-20.html"
        },


        {
            id: 21,
            title: "PROJECT TWENTY ONE",
            category: "social",
            categoryName: "SOSYAL MEDYA",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-21.html"
        },


        {
            id: 22,
            title: "PROJECT TWENTY TWO",
            category: "packaging",
            categoryName: "AMBALAJ",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-22.html"
        },


        {
            id: 23,
            title: "PROJECT TWENTY THREE",
            category: "uiux",
            categoryName: "UI / UX",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-23.html"
        },


        {
            id: 24,
            title: "PROJECT TWENTY FOUR",
            category: "print",
            categoryName: "BASKI",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-24.html"
        },


        {
            id: 25,
            title: "PROJECT TWENTY FIVE",
            category: "branding",
            categoryName: "MARKA KİMLİĞİ",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-25.html"
        },


        {
            id: 26,
            title: "PROJECT TWENTY SIX",
            category: "digital",
            categoryName: "DİJİTAL TASARIM",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-26.html"
        },


        {
            id: 27,
            title: "PROJECT TWENTY SEVEN",
            category: "social",
            categoryName: "SOSYAL MEDYA",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-27.html"
        },


        {
            id: 28,
            title: "PROJECT TWENTY EIGHT",
            category: "packaging",
            categoryName: "AMBALAJ",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-28.html"
        },


        {
            id: 29,
            title: "PROJECT TWENTY NINE",
            category: "uiux",
            categoryName: "UI / UX",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-29.html"
        },


        {
            id: 30,
            title: "PROJECT THIRTY",
            category: "print",
            categoryName: "BASKI",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-30.html"
        },


        {
            id: 31,
            title: "PROJECT THIRTY ONE",
            category: "branding",
            categoryName: "MARKA KİMLİĞİ",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-31.html"
        },


        {
            id: 32,
            title: "PROJECT THIRTY TWO",
            category: "digital",
            categoryName: "DİJİTAL TASARIM",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-32.html"
        },


        {
            id: 33,
            title: "PROJECT THIRTY THREE",
            category: "social",
            categoryName: "SOSYAL MEDYA",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-33.html"
        },


        {
            id: 34,
            title: "PROJECT THIRTY FOUR",
            category: "packaging",
            categoryName: "AMBALAJ",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-34.html"
        },


        {
            id: 35,
            title: "PROJECT THIRTY FIVE",
            category: "uiux",
            categoryName: "UI / UX",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-35.html"
        },


        {
            id: 36,
            title: "PROJECT THIRTY SIX",
            category: "print",
            categoryName: "BASKI",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-36.html"
        },


        {
            id: 37,
            title: "PROJECT THIRTY SEVEN",
            category: "branding",
            categoryName: "MARKA KİMLİĞİ",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-37.html"
        },


        {
            id: 38,
            title: "PROJECT THIRTY EIGHT",
            category: "digital",
            categoryName: "DİJİTAL TASARIM",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-38.html"
        },


        {
            id: 39,
            title: "PROJECT THIRTY NINE",
            category: "social",
            categoryName: "SOSYAL MEDYA",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-39.html"
        },


        {
            id: 40,
            title: "PROJECT FORTY",
            category: "branding",
            categoryName: "YARATICI TASARIM",
            description: "Proje açıklaması buraya gelecek.",
            image1: "",
            image2: "",
            caseStudy: "../case-study/project-40.html"
        }

    ];



    /* =====================================================
       DOM
    ===================================================== */

    const container =
        document.querySelector(
            "#portfolioProjects"
        );


    const counter =
        document.querySelector(
            "#projectCounter"
        );



    /* =====================================================
       EMPTY IMAGE
    ===================================================== */

    function createImage(
        image,
        label
    ) {

        if (image) {

            return `
                <img
                    src="${image}"
                    alt="${label}"
                    loading="lazy"
                >
            `;

        }


        return `

            <div class="empty-image">

                <span>
                    ${label}
                </span>

            </div>

        `;

    }



    /* =====================================================
       CREATE PROJECT
    ===================================================== */

    function createProject(
        project
    ) {

        const article =
            document.createElement(
                "article"
            );


        article.className =
            "portfolio-project";


        article.dataset.id =
            project.id;


        article.dataset.category =
            project.category;


        const number =
            String(
                project.id
            ).padStart(
                2,
                "0"
            );


        article.innerHTML = `

            <div class="project-bg-number">
                ${number}
            </div>


            <div class="project-meta">

                <span>
                    ${number}
                </span>

                <span>
                    ${project.categoryName}
                </span>

            </div>


            <div class="project-visuals">


                <!-- GÖRSEL 01 -->

                <div
                    class="
                        project-visual
                        project-visual-one
                    "
                >

                    ${createImage(
                        project.image1,
                        "GÖRSEL 01"
                    )}

                    <div class="visual-glow"></div>

                    <div class="visual-corner">
                        IMAGE 01
                    </div>

                </div>



                <!-- GÖRSEL 02 -->

                <div
                    class="
                        project-visual
                        project-visual-two
                    "
                >

                    ${createImage(
                        project.image2,
                        "GÖRSEL 02"
                    )}

                    <div class="visual-glow"></div>

                    <div class="visual-corner">
                        IMAGE 02
                    </div>

                </div>


            </div>



            <!-- PROJECT INFO -->

            <div class="project-info">


                <div>

                    <span class="project-category">

                        ${project.categoryName}

                    </span>


                    <h2>

                        ${project.title}

                    </h2>


                    <p>

                        ${project.description}

                    </p>

                </div>



                <!-- CASE STUDY -->

                <a
                    href="${project.caseStudy}"
                    class="case-study-link"
                >

                    <span>
                        CASE STUDY
                    </span>

                    <span>
                        ↗
                    </span>

                </a>


            </div>



            <!-- RED LINE -->

            <div class="project-line">

                <span></span>

            </div>

        `;


        return article;

    }



    /* =====================================================
       RENDER
    ===================================================== */

    function renderProjects(
        filter = "all"
    ) {


        container.innerHTML =
            "";


        const filtered =
            projects.filter(
                project => {

                    return (
                        filter === "all" ||
                        project.category === filter
                    );

                }
            );


        filtered.forEach(
            project => {

                container.appendChild(
                    createProject(
                        project
                    )
                );

            }
        );


        initAnimations();

    }



    /* =====================================================
       ACTIVE PROJECT
    ===================================================== */

    function activateProject(
        project
    ) {

        document
            .querySelectorAll(
                ".portfolio-project"
            )
            .forEach(
                item => {

                    item.classList.remove(
                        "is-active"
                    );

                }
            );


        project.classList.add(
            "is-active"
        );


        const id =
            project.dataset.id;


        if (counter) {

            counter.textContent =
                `${String(id).padStart(2, "0")} / 40`;

        }

    }



    /* =====================================================
       ANIMATIONS
    ===================================================== */

    function initAnimations() {


        const projectElements =
            document.querySelectorAll(
                ".portfolio-project"
            );


        projectElements.forEach(
            project => {


                const imageOne =
                    project.querySelector(
                        ".project-visual-one"
                    );


                const imageTwo =
                    project.querySelector(
                        ".project-visual-two"
                    );


                const bgNumber =
                    project.querySelector(
                        ".project-bg-number"
                    );


                const info =
                    project.querySelector(
                        ".project-info"
                    );



                /* -----------------------------------------
                   PROJECT REVEAL
                ----------------------------------------- */

                gsap.fromTo(
                    project,
                    {
                        opacity: 0,
                        y: 100
                    },
                    {
                        opacity: 1,
                        y: 0,

                        duration: 1.1,

                        ease:
                            "power4.out",

                        scrollTrigger: {

                            trigger:
                                project,

                            start:
                                "top 90%",

                            toggleActions:
                                "play none none reverse"

                        }

                    }
                );



                /* -----------------------------------------
                   IMAGE 01 MOTION
                ----------------------------------------- */

                if (imageOne) {

                    gsap.to(
                        imageOne,
                        {
                            y: -80,

                            scrollTrigger: {

                                trigger:
                                    project,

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



                /* -----------------------------------------
                   IMAGE 02 MOTION
                ----------------------------------------- */

                if (imageTwo) {

                    gsap.to(
                        imageTwo,
                        {
                            y: 100,

                            scrollTrigger: {

                                trigger:
                                    project,

                                start:
                                    "top bottom",

                                end:
                                    "bottom top",

                                scrub:
                                    1.6

                            }

                        }
                    );

                }



                /* -----------------------------------------
                   BIG NUMBER
                ----------------------------------------- */

                if (bgNumber) {

                    gsap.to(
                        bgNumber,
                        {
                            y: -120,

                            scrollTrigger: {

                                trigger:
                                    project,

                                start:
                                    "top bottom",

                                end:
                                    "bottom top",

                                scrub:
                                    1.8

                            }

                        }
                    );

                }



                /* -----------------------------------------
                   INFO
                ----------------------------------------- */

                if (info) {

                    gsap.fromTo(
                        info,
                        {
                            y: 50,
                            opacity: 0
                        },
                        {
                            y: 0,
                            opacity: 1,

                            duration: .8,

                            ease:
                                "power3.out",

                            scrollTrigger: {

                                trigger:
                                    project,

                                start:
                                    "top 65%",

                                toggleActions:
                                    "play none none reverse"

                            }

                        }
                    );

                }



                /* -----------------------------------------
                   ACTIVE
                ----------------------------------------- */

                ScrollTrigger.create({

                    trigger:
                        project,

                    start:
                        "top center",

                    end:
                        "bottom center",


                    onEnter:
                        () => {

                            activateProject(
                                project
                            );

                        },


                    onEnterBack:
                        () => {

                            activateProject(
                                project
                            );

                        }

                });


            }
        );


        ScrollTrigger.refresh();

    }



    /* =====================================================
       FILTER
    ===================================================== */

    document
        .querySelectorAll(
            ".filter-button"
        )
        .forEach(
            button => {


                button.addEventListener(
                    "click",
                    () => {


                        document
                            .querySelectorAll(
                                ".filter-button"
                            )
                            .forEach(
                                item => {

                                    item.classList.remove(
                                        "active"
                                    );

                                }
                            );


                        button.classList.add(
                            "active"
                        );


                        const filter =
                            button.dataset.filter;


                        renderProjects(
                            filter
                        );


                        window.scrollTo({

                            top: 0,

                            behavior:
                                "smooth"

                        });

                    }
                );

            }
        );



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
            "(pointer:fine)"
        ).matches
    ) {


        let mouseX = 0;
        let mouseY = 0;

        let glowX = 0;
        let glowY = 0;


        window.addEventListener(
            "mousemove",
            event => {


                mouseX =
                    event.clientX;


                mouseY =
                    event.clientY;


                gsap.to(
                    cursor,
                    {
                        x:
                            mouseX,

                        y:
                            mouseY,

                        duration:
                            .08,

                        ease:
                            "power2.out"

                    }
                );


            }
        );


        function animateGlow() {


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


            gsap.set(
                cursorGlow,
                {
                    x:
                        glowX,

                    y:
                        glowY
                }
            );


            requestAnimationFrame(
                animateGlow
            );

        }


        animateGlow();

    }



    /* =====================================================
       CASE STUDY HOVER
    ===================================================== */

    document.addEventListener(
        "mouseenter",
        event => {

            const link =
                event.target.closest(
                    ".case-study-link"
                );


            if (!link) {
                return;
            }


            gsap.to(
                link,
                {
                    scale:
                        1.04,

                    y:
                        -4,

                    duration:
                        .3,

                    ease:
                        "power2.out"
                }
            );

        },
        true
    );


    document.addEventListener(
        "mouseleave",
        event => {

            const link =
                event.target.closest(
                    ".case-study-link"
                );


            if (!link) {
                return;
            }


            gsap.to(
                link,
                {
                    scale:
                        1,

                    y:
                        0,

                    duration:
                        .3
                }
            );

        },
        true
    );



    /* =====================================================
       INITIALIZE
    ===================================================== */

    renderProjects(
        "all"
    );


});