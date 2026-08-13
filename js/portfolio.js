/* =========================================================
   SELİN ATEŞ — PORTFOLIO
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       GSAP KONTROLÜ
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


    gsap.registerPlugin(ScrollTrigger);



    /* =====================================================
       PROJE VERİLERİ

       ŞU AN GERÇEK PROJELER:

       01 — NOVAE
       02 — PRODUCT PACKAGING

       Daha sonra yeni projeleri buraya ekleyeceğiz.
    ===================================================== */

    const projects = [


        /* =================================================
           PROJE 01 — NOVAE
        ================================================= */

        {
            id: 1,

            title: "NOVAE",

            category: "branding",

            categoryName: "MARKA KİMLİĞİ",

            description:
                "Modern ve teknoloji odaklı bir marka için geliştirilen görsel kimlik ve dijital tasarım çalışması.",

            /*
                Görselleri daha sonra ekleyeceğiz.

                Örnek:

                image1:
                "../assets/images/novae-01.jpg",

                image2:
                "../assets/images/novae-02.jpg"
            */

            image1: "",

            image2: "",

            /*
                NOVAE klasörü şu an "novae".
                Daha sonra canlıya almadan önce
                "proje-01" olarak değiştireceğiz.
            */

            caseStudy: "../novae/"
        },


        /* =================================================
           PROJE 02 — PRODUCT PACKAGING
        ================================================= */

        {
            id: 2,

            title: "PRODUCT PACKAGING",

            category: "packaging",

            categoryName: "AMBALAJ & ETİKET",

            description:
                "Ürünün görsel iletişimini güçlendirmek amacıyla geliştirilen ambalaj ve etiket tasarımı.",

            /*
                Görselleri daha sonra ekleyeceğiz.
            */

            image1: "",

            image2: "",

            /*
                Proje 02 klasörü:
                /proje-02/
            */

            caseStudy: "../proje-02/"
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
       KONTROL
    ===================================================== */

    if (!container) {

        console.error(
            "#portfolioProjects bulunamadı."
        );

        return;
    }



    /* =====================================================
       BOŞ GÖRSEL OLUŞTUR
    ===================================================== */

    function createImage(
        image,
        label
    ) {


        /*
            Eğer görsel varsa
            gerçek resmi göster.
        */

        if (image) {

            return `

                <img
                    src="${image}"
                    alt="${label}"
                    loading="lazy"
                >

            `;

        }


        /*
            Görsel henüz yoksa
            boş tasarım alanı göster.
        */

        return `

            <div class="empty-image">

                <span>
                    ${label}
                </span>

                <small>
                    GÖRSEL EKLENECEK
                </small>

            </div>

        `;

    }



    /* =====================================================
       PROJE OLUŞTUR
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


            <!-- =========================================
                 ARKA PLAN NUMARASI
            ========================================== -->

            <div class="project-bg-number">

                ${number}

            </div>



            <!-- =========================================
                 PROJE META
            ========================================== -->

            <div class="project-meta">


                <span>

                    ${number}

                </span>


                <span>

                    ${project.categoryName}

                </span>


            </div>



            <!-- =========================================
                 GÖRSELLER
            ========================================== -->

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



            <!-- =========================================
                 PROJE BİLGİLERİ
            ========================================== -->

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



                <!-- =====================================
                     CASE STUDY BUTONU
                ====================================== -->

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



            <!-- =========================================
                 ALT ÇİZGİ
            ========================================== -->

            <div class="project-line">

                <span></span>

            </div>


        `;


        return article;

    }



    /* =====================================================
       PROJELERİ RENDER ET
    ===================================================== */

    function renderProjects(
        filter = "all"
    ) {


        /*
            Eski projeleri temizle.
        */

        container.innerHTML = "";


        /*
            Filtreleme.
        */

        const filtered =
            projects.filter(
                project => {

                    return (
                        filter === "all" ||
                        project.category === filter
                    );

                }
            );


        /*
            Projeleri ekle.
        */

        filtered.forEach(
            project => {

                container.appendChild(
                    createProject(
                        project
                    )
                );

            }
        );


        /*
            Proje animasyonlarını
            yeniden başlat.
        */

        initAnimations();


        /*
            Sayaç.
        */

        updateCounter();

    }



    /* =====================================================
       SAYAÇ
    ===================================================== */

    function updateCounter(
        activeId = 1
    ) {


        if (!counter) {
            return;
        }


        const total =
            String(
                projects.length
            ).padStart(
                2,
                "0"
            );


        const current =
            String(
                activeId
            ).padStart(
                2,
                "0"
            );


        counter.textContent =
            `${current} / ${total}`;

    }



    /* =====================================================
       AKTİF PROJE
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


        updateCounter(
            Number(id)
        );

    }



    /* =====================================================
       ANİMASYONLAR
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



                /* =========================================
                   PROJE GİRİŞ ANİMASYONU
                ========================================== */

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



                /* =========================================
                   GÖRSEL 01 PARALLAX
                ========================================== */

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



                /* =========================================
                   GÖRSEL 02 PARALLAX
                ========================================== */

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



                /* =========================================
                   BÜYÜK NUMARA
                ========================================== */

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



                /* =========================================
                   PROJE BİLGİSİ
                ========================================== */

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



                /* =========================================
                   AKTİF PROJE
                ========================================== */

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
       FİLTRELER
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


                        /*
                            Aktif butonu değiştir.
                        */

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


                        /*
                            Filtreyi al.
                        */

                        const filter =
                            button.dataset.filter;


                        /*
                            Projeleri yeniden oluştur.
                        */

                        renderProjects(
                            filter
                        );


                        /*
                            Sayfanın üstüne dön.
                        */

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
       BAŞLAT
    ===================================================== */

    renderProjects(
        "all"
    );


});