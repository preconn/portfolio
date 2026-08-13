/* =========================================================
   SELİN ATEŞ — HİZMETLER JS
========================================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       GSAP KONTROL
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
       HİZMET VERİLERİ
    ===================================================== */

    const services = [

        {
            id: "01",
            title: "LOGO &",
            titleRed: "KURUMSAL KİMLİK",
            description:
                "Markanızın yalnızca logosunu değil, bütün görsel dilini oluşturuyorum.",
            related:
                "Marka projelerini gör",
            relatedLink:
                "../portfolio/"
        },

        {
            id: "02",
            title: "AMBALAJ &",
            titleRed: "ETİKET TASARIMI",
            description:
                "Ürününüzü yalnızca paketlemiyor, markanın görsel dünyasının bir parçasına dönüştürüyorum.",
            related:
                "Ambalaj projelerini gör",
            relatedLink:
                "../portfolio/"
        },

        {
            id: "03",
            title: "SOSYAL MEDYA",
            titleRed: "İÇERİK TASARIMI",
            description:
                "Markanızın dijital görünürlüğünü yaratıcı ve tutarlı içeriklerle güçlendiriyorum.",
            related:
                "Sosyal medya projelerini gör",
            relatedLink:
                "../portfolio/"
        },

        {
            id: "04",
            title: "WEB TASARIMI",
            titleRed: "& UI / UX",
            description:
                "Kullanıcıyı yormayan, markayı öne çıkaran dijital deneyimler tasarlıyorum.",
            related:
                "Dijital projelerini gör",
            relatedLink:
                "../portfolio/"
        },

        {
            id: "05",
            title: "WEB",
            titleRed: "GELİŞTİRME",
            description:
                "Tasarımı hızlı, responsive ve temiz kod yapısıyla çalışan dijital deneyimlere dönüştürüyorum.",
            related:
                "Web projelerini gör",
            relatedLink:
                "../portfolio/"
        },

        {
            id: "06",
            title: "3D",
            titleRed: "GÖRSELLEŞTİRME",
            description:
                "Fikirleri SketchUp ve Blender ile üç boyutlu görsel deneyimlere taşıyorum.",
            related:
                "3D projelerini gör",
            relatedLink:
                "../portfolio/"
        },

        {
            id: "07",
            title: "TABELA &",
            titleRed: "ARAÇ GİYDİRME",
            description:
                "Markaların fiziksel dünyadaki görünürlüğünü tabela, vitrin ve araç uygulamalarıyla güçlendiriyorum.",
            related:
                "Uygulama projelerini gör",
            relatedLink:
                "../portfolio/"
        },

        {
            id: "08",
            title: "VİDEO &",
            titleRed: "MOTION GRAPHICS",
            description:
                "Statik tasarımlara hareket kazandırıyor, markalar için kısa video ve motion içerikler üretiyorum.",
            related:
                "Motion projelerini gör",
            relatedLink:
                "../portfolio/"
        }

    ];



    /* =====================================================
       PACKAGE DATA
    ===================================================== */

    const packageData = [

        [

            {
                number: "01",
                name: "BAŞLANGIÇ",
                subtitle: "TEMEL",

                items: [
                    "Özgün logo tasarımı",
                    "2 farklı konsept sunumu",
                    "Belirlenen yönde revizyon",
                    "PNG / JPG / SVG teslim",
                    "Sosyal medya ve web kullanımına uygun dosyalar"
                ]
            },

            {
                number: "02",
                name: "GELİŞMİŞ",
                subtitle: "GÖRSEL SİSTEM",

                items: [
                    "Logo tasarımı",
                    "Renk paleti",
                    "Tipografi sistemi",
                    "Kartvizit",
                    "Antetli kağıt",
                    "Açık / koyu zemin kullanımları",
                    "Temel kullanım rehberi"
                ],
                featured: true
            },

            {
                number: "03",
                name: "SIGNATURE",
                subtitle: "KURUMSAL KİMLİK",

                items: [
                    "Logo",
                    "Renk & tipografi sistemi",
                    "Kartvizit",
                    "Antetli kağıt",
                    "Zarf",
                    "Sunum şablonu",
                    "Sosyal medya profil kiti",
                    "Marka kullanım kılavuzu"
                ]
            }

        ],


        [

            {
                number: "01",
                name: "BAŞLANGIÇ",
                subtitle: "TEK ÜRÜN",

                items: [
                    "Tek ürün etiket / ambalaj tasarımı",
                    "Baskıya hazır dosya",
                    "Kesim payı",
                    "Bleed ayarları",
                    "Teknik teslim"
                ]
            },

            {
                number: "02",
                name: "GELİŞMİŞ",
                subtitle: "ÜRÜN AİLESİ",

                items: [
                    "2–3 varyant",
                    "Tutarlı görsel sistem",
                    "Kutu / şişe / paket tasarımı",
                    "3D mockup sunumu"
                ],
                featured: true
            },

            {
                number: "03",
                name: "SIGNATURE",
                subtitle: "TAM SERİ",

                items: [
                    "4+ varyant",
                    "Raf düzeni simülasyonu",
                    "Farklı boyut / format uyarlamaları",
                    "Baskı öncesi teknik kontrol",
                    "Prepress desteği"
                ]
            }

        ],


        [

            {
                number: "01",
                name: "BAŞLANGIÇ",
                subtitle: "İÇERİK SETİ",

                items: [
                    "Düzenli post tasarımları",
                    "Marka renkleri",
                    "Tutarlı görsel sistem",
                    "Paylaşım şablonları"
                ]
            },

            {
                number: "02",
                name: "GELİŞMİŞ",
                subtitle: "İÇERİK PAKETİ",

                items: [
                    "Post",
                    "Story",
                    "Highlight kapakları",
                    "Aylık içerik paketi",
                    "İçerik takvimi planlaması"
                ],
                featured: true
            },

            {
                number: "03",
                name: "SIGNATURE",
                subtitle: "GÖRSEL YÖNETİM",

                items: [
                    "Post",
                    "Story",
                    "Reels kapakları",
                    "Kampanya görselleri",
                    "Reklam görselleri",
                    "Marka şablon kütüphanesi",
                    "Görsel strateji güncellemesi"
                ]
            }

        ],


        [

            {
                number: "01",
                name: "BAŞLANGIÇ",
                subtitle: "LANDING PAGE",

                items: [
                    "Tek sayfa tasarım",
                    "Mobil uyumlu arayüz",
                    "Kullanıcı odaklı yapı",
                    "Sade ve amaca yönelik tasarım"
                ]
            },

            {
                number: "02",
                name: "GELİŞMİŞ",
                subtitle: "ÇOK SAYFALI WEB",

                items: [
                    "Ana sayfa",
                    "Hakkımızda",
                    "Hizmetler / Ürünler",
                    "İletişim",
                    "Tıklanabilir Figma prototipi"
                ],
                featured: true
            },

            {
                number: "03",
                name: "SIGNATURE",
                subtitle: "UÇTAN UCA UI / UX",

                items: [
                    "Kullanıcı araştırması",
                    "Rakip analizi",
                    "Sitemap",
                    "Wireframe",
                    "High-fidelity tasarım",
                    "Tıklanabilir prototip",
                    "Developer teslim dosyaları"
                ]
            }

        ],


        [

            {
                number: "01",
                name: "BAŞLANGIÇ",
                subtitle: "HTML / CSS",

                items: [
                    "Hazır tasarımın kodlanması",
                    "Responsive yapı",
                    "Hızlı yükleme",
                    "Temiz kod"
                ]
            },

            {
                number: "02",
                name: "GELİŞMİŞ",
                subtitle: "İNTERAKTİF WEB",

                items: [
                    "Çok sayfalı yapı",
                    "Formlar",
                    "Animasyonlar",
                    "Geçiş efektleri",
                    "Responsive geliştirme",
                    "İsteğe bağlı WordPress entegrasyonu"
                ],
                featured: true
            },

            {
                number: "03",
                name: "SIGNATURE",
                subtitle: "REACT",

                items: [
                    "React tabanlı yapı",
                    "Component sistemi",
                    "Ölçeklenebilir mimari",
                    "Dinamik içerikler",
                    "Form entegrasyonu",
                    "Gerektiğinde Node.js backend"
                ]
            }

        ],


        [

            {
                number: "01",
                name: "BAŞLANGIÇ",
                subtitle: "TEK SAHNE",

                items: [
                    "Tek ürün veya mekan",
                    "3D modelleme",
                    "Tek açı render"
                ]
            },

            {
                number: "02",
                name: "GELİŞMİŞ",
                subtitle: "DETAYLI SAHNE",

                items: [
                    "İç mekan / ürün modelleme",
                    "3–4 açı",
                    "Farklı ışıklandırmalar",
                    "Gündüz / gece seçenekleri"
                ],
                featured: true
            },

            {
                number: "03",
                name: "SIGNATURE",
                subtitle: "TAM 3D SUNUM",

                items: [
                    "Modelleme",
                    "Fotogerçekçi render",
                    "Render seti",
                    "360° görünüm",
                    "Kısa tanıtım animasyonu"
                ]
            }

        ],


        [

            {
                number: "01",
                name: "BAŞLANGIÇ",
                subtitle: "TEK UYGULAMA",

                items: [
                    "Tabela",
                    "Vitrin yüzeyi",
                    "Üretime hazır dosya"
                ]
            },

            {
                number: "02",
                name: "GELİŞMİŞ",
                subtitle: "DIŞ CEPHE",

                items: [
                    "Tabela",
                    "Folyo",
                    "Vitrin uygulamaları",
                    "Bütünsel dış cephe tasarımı"
                ],
                featured: true
            },

            {
                number: "03",
                name: "SIGNATURE",
                subtitle: "TAM UYGULAMA",

                items: [
                    "Tabela",
                    "Vitrin",
                    "Folyo",
                    "Araç giydirme",
                    "Araç kaplama tasarımı",
                    "3D mockup sunumları"
                ]
            }

        ],


        [

            {
                number: "01",
                name: "BAŞLANGIÇ",
                subtitle: "KISA VİDEO",

                items: [
                    "15–30 saniye",
                    "Hazır görsel / video materyali",
                    "Kurgu",
                    "Sosyal medya formatları"
                ]
            },

            {
                number: "02",
                name: "GELİŞMİŞ",
                subtitle: "MOTION DESIGN",

                items: [
                    "Logo animasyonu",
                    "Motion graphics",
                    "Hareketli tipografi",
                    "Geçiş tasarımları",
                    "Marka kimliğine uygun animasyon"
                ],
                featured: true
            },

            {
                number: "03",
                name: "SIGNATURE",
                subtitle: "TANITIM / REKLAM FİLMİ",

                items: [
                    "Konsept geliştirme",
                    "Senaryo / storyboard",
                    "Kurgu",
                    "Motion graphics",
                    "Ses tasarımı",
                    "Reklam / tanıtım videosu"
                ]
            }

        ]

    ];



    /* =====================================================
       CONTAINER
    ===================================================== */

    const container =
        document.querySelector(
            "#servicesContainer"
        );


    const counter =
        document.querySelector(
            "#serviceCounter"
        );



    /* =====================================================
       CREATE PACKAGE
    ===================================================== */

    function createPackageCard(
        packageItem,
        service
    ) {

        const card =
            document.createElement(
                "article"
            );


        card.className =
            "package-card";


        if (
            packageItem.featured
        ) {

            card.classList.add(
                "featured"
            );

        }


        const list =
            packageItem.items
                .map(
                    item => `
                        <li>
                            ${item}
                        </li>
                    `
                )
                .join("");


        card.innerHTML = `

            <span class="package-index">
                ${packageItem.number}
            </span>


            <h3 class="package-name">
                ${packageItem.name}
            </h3>


            <span class="package-subtitle">
                ${packageItem.subtitle}
            </span>


            <ul class="package-list">
                ${list}
            </ul>


            <a
                href="../index.html#contact"
                class="package-button"
            >

                <span>
                    TEKLİF AL
                </span>

                <span>
                    ↗
                </span>

            </a>


            <div class="related-project">

                <a
                    href="${service.relatedLink}"
                >

                    ${service.related}
                    ↗

                </a>

            </div>

        `;


        return card;

    }



    /* =====================================================
       CREATE SERVICE
    ===================================================== */

    function createService(
        service,
        index
    ) {

        const section =
            document.createElement(
                "section"
            );


        section.className =
            "service-section";


        section.dataset.service =
            index + 1;


        const packages =
            packageData[index];


        section.innerHTML = `

            <div class="service-bg-number">
                ${service.id}
            </div>


            <div class="service-heading">

                <span class="service-number">
                    ${service.id}
                </span>


                <h2>

                    ${service.title}

                    <br>

                    <span>
                        ${service.titleRed}
                    </span>

                </h2>


                <p class="service-description">

                    ${service.description}

                </p>

            </div>


            <div class="package-grid"></div>

        `;


        const grid =
            section.querySelector(
                ".package-grid"
            );


        packages.forEach(
            packageItem => {

                grid.appendChild(
                    createPackageCard(
                        packageItem,
                        service
                    )
                );

            }
        );


        return section;

    }



    /* =====================================================
       RENDER
    ===================================================== */

    services.forEach(
        (service, index) => {

            container.appendChild(
                createService(
                    service,
                    index
                )
            );

        }
    );



    /* =====================================================
       SERVICE ANIMATIONS
    ===================================================== */

    const sections =
        document.querySelectorAll(
            ".service-section"
        );


    sections.forEach(
        (section, index) => {


            const heading =
                section.querySelector(
                    ".service-heading"
                );


            const number =
                section.querySelector(
                    ".service-bg-number"
                );


            const cards =
                section.querySelectorAll(
                    ".package-card"
                );


            /* ---------------------------------------------
               HEADING
            --------------------------------------------- */

            gsap.fromTo(
                heading,
                {
                    opacity: 0,
                    y: 100
                },
                {
                    opacity: 1,
                    y: 0,

                    duration:
                        1.1,

                    ease:
                        "power4.out",

                    scrollTrigger: {

                        trigger:
                            section,

                        start:
                            "top 75%",

                        toggleActions:
                            "play none none reverse"

                    }

                }
            );


            /* ---------------------------------------------
               GIANT NUMBER
            --------------------------------------------- */

            gsap.to(
                number,
                {
                    y: -130,

                    scrollTrigger: {

                        trigger:
                            section,

                        start:
                            "top bottom",

                        end:
                            "bottom top",

                        scrub:
                            1.5

                    }

                }
            );


            /* ---------------------------------------------
               PACKAGE CARDS
            --------------------------------------------- */

            gsap.fromTo(
                cards,
                {
                    opacity: 0,
                    y: 80
                },
                {
                    opacity: 1,
                    y: 0,

                    duration:
                        .8,

                    stagger:
                        .15,

                    ease:
                        "power3.out",

                    scrollTrigger: {

                        trigger:
                            section,

                        start:
                            "top 55%",

                        toggleActions:
                            "play none none reverse"

                    }

                }
            );


            /* ---------------------------------------------
               ACTIVE SERVICE
            --------------------------------------------- */

            ScrollTrigger.create({

                trigger:
                    section,

                start:
                    "top center",

                end:
                    "bottom center",

                onEnter:
                    () => {

                        updateCounter(
                            index + 1
                        );

                    },

                onEnterBack:
                    () => {

                        updateCounter(
                            index + 1
                        );

                    }

            });

        }
    );



    /* =====================================================
       COUNTER
    ===================================================== */

    function updateCounter(
        number
    ) {

        if (!counter) {
            return;
        }


        counter.textContent =
            `${String(number).padStart(2, "0")} / 08`;

    }



    /* =====================================================
       PROCESS ANIMATION
    ===================================================== */

    const processItems =
        document.querySelectorAll(
            ".process-item"
        );


    processItems.forEach(
        (item, index) => {


            gsap.fromTo(
                item,
                {
                    opacity: 0,
                    x: -70
                },
                {
                    opacity: 1,
                    x: 0,

                    duration:
                        .8,

                    delay:
                        index * .08,

                    ease:
                        "power3.out",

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



    /* =====================================================
       CTA ANIMATION
    ===================================================== */

    const cta =
        document.querySelector(
            ".services-cta"
        );


    if (cta) {

        const title =
            cta.querySelector(
                "h2"
            );


        const button =
            cta.querySelector(
                ".cta-button"
            );


        gsap.fromTo(
            title,
            {
                opacity: 0,
                y: 100
            },
            {
                opacity: 1,
                y: 0,

                duration:
                    1.2,

                ease:
                    "power4.out",

                scrollTrigger: {

                    trigger:
                        cta,

                    start:
                        "top 70%",

                    toggleActions:
                        "play none none reverse"

                }

            }
        );


        gsap.fromTo(
            button,
            {
                opacity: 0,
                y: 40
            },
            {
                opacity: 1,
                y: 0,

                duration:
                    .7,

                delay:
                    .25,

                scrollTrigger: {

                    trigger:
                        cta,

                    start:
                        "top 65%",

                    toggleActions:
                        "play none none reverse"

                }

            }
        );

    }



    /* =====================================================
       CURSOR
    ===================================================== */

    const cursor =
        document.querySelector(
            ".cursor"
        );


    const glow =
        document.querySelector(
            ".cursor-glow"
        );


    if (
        cursor &&
        glow &&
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


        function moveGlow() {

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
                glow,
                {
                    x:
                        glowX,

                    y:
                        glowY
                }
            );


            requestAnimationFrame(
                moveGlow
            );

        }


        moveGlow();

    }



    /* =====================================================
       CARD HOVER
    ===================================================== */

    document
        .querySelectorAll(
            ".package-card"
        )
        .forEach(
            card => {


                card.addEventListener(
                    "mousemove",
                    event => {


                        const rect =
                            card.getBoundingClientRect();


                        const x =
                            event.clientX -
                            rect.left;


                        const y =
                            event.clientY -
                            rect.top;


                        const rotateX =
                            (
                                y -
                                rect.height / 2
                            ) / 35;


                        const rotateY =
                            (
                                rect.width / 2 -
                                x
                            ) / 35;


                        gsap.to(
                            card,
                            {
                                rotateX:
                                    rotateX,

                                rotateY:
                                    rotateY,

                                duration:
                                    .35,

                                ease:
                                    "power2.out",

                                transformPerspective:
                                    800

                            }
                        );

                    }
                );


                card.addEventListener(
                    "mouseleave",
                    () => {

                        gsap.to(
                            card,
                            {
                                rotateX:
                                    0,

                                rotateY:
                                    0,

                                duration:
                                    .5,

                                ease:
                                    "power3.out"

                            }
                        );

                    }
                );

            }
        );



    /* =====================================================
       REFRESH
    ===================================================== */

    window.addEventListener(
        "load",
        () => {

            ScrollTrigger.refresh();

        }
    );

});