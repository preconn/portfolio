document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       CURSOR
    ====================================================== */

    const cursor =
        document.querySelector(".cursor");

    const cursorGlow =
        document.querySelector(".cursor-glow");


    if (
        cursor &&
        cursorGlow &&
        window.matchMedia("(pointer: fine)").matches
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
                (mouseX - glowX) * 0.12;

            glowY +=
                (mouseY - glowY) * 0.12;


            cursorGlow.style.left =
                `${glowX}px`;

            cursorGlow.style.top =
                `${glowY}px`;


            requestAnimationFrame(
                animateGlow
            );

        }


        animateGlow();

    }



    /* =====================================================
       CURSOR HOVER
    ====================================================== */

    const hoverElements =
        document.querySelectorAll(
            "a, button, input, textarea, select"
        );


    hoverElements.forEach(
        (element) => {


            element.addEventListener(
                "mouseenter",
                () => {

                    document.body.classList.add(
                        "cursor-hover"
                    );

                }
            );


            element.addEventListener(
                "mouseleave",
                () => {

                    document.body.classList.remove(
                        "cursor-hover"
                    );

                }
            );


        }
    );



    /* =====================================================
       CONTACT FORM
    ====================================================== */

    const form =
        document.getElementById(
            "contactForm"
        );


    const formMessage =
        document.getElementById(
            "formMessage"
        );


    if (!form) {
        return;
    }


    form.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();


            const name =
                document
                    .getElementById("name")
                    .value
                    .trim();


            const email =
                document
                    .getElementById("email")
                    .value
                    .trim();


            const subject =
                document
                    .getElementById("subject")
                    .value
                    .trim();


            const message =
                document
                    .getElementById("message")
                    .value
                    .trim();


            /* ---------------------------------------------
               VALIDATION
            --------------------------------------------- */

            if (
                !name ||
                !email ||
                !subject ||
                !message
            ) {

                if (formMessage) {

                    formMessage.textContent =
                        "Lütfen tüm alanları doldurun.";

                    formMessage.style.color =
                        "#ff2018";

                }

                return;

            }


            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (
                !emailPattern.test(email)
            ) {

                if (formMessage) {

                    formMessage.textContent =
                        "Geçerli bir e-posta adresi girin.";

                    formMessage.style.color =
                        "#ff2018";

                }

                return;

            }



            /* ---------------------------------------------
               MAIL
            --------------------------------------------- */

            const mailSubject =
                `Portfolio İletişim — ${subject}`;


            const mailBody =

                `Merhaba Selin,

` +

                `Ad Soyad:
${name}

` +

                `E-posta:
${email}

` +

                `Proje Türü:
${subject}

` +

                `Proje Detayı:
${message}`;


            const mailto =
                "mailto:selinateswork@gmail.com" +
                "?subject=" +
                encodeURIComponent(
                    mailSubject
                ) +
                "&body=" +
                encodeURIComponent(
                    mailBody
                );


            if (formMessage) {

                formMessage.textContent =
                    "E-posta uygulaman açılıyor...";

                formMessage.style.color =
                    "#42ff76";

            }


            window.location.href =
                mailto;

        }
    );



    /* =====================================================
       HERO ANIMATION
    ====================================================== */

    const label =
        document.querySelector(
            ".contact-label"
        );


    const title =
        document.querySelector(
            ".contact-title"
        );


    const info =
        document.querySelector(
            ".contact-info"
        );


    if (
        typeof gsap !== "undefined"
    ) {


        if (label) {

            gsap.from(
                label,
                {
                    opacity: 0,
                    y: 20,
                    duration: .7,
                    ease: "power3.out"
                }
            );

        }


        if (title) {

            gsap.from(
                title.children,
                {
                    opacity: 0,
                    y: 50,
                    duration: .9,
                    stagger: .08,
                    delay: .1,
                    ease: "power4.out"
                }
            );

        }


        if (info) {

            gsap.from(
                info,
                {
                    opacity: 0,
                    x: 30,
                    duration: .8,
                    delay: .4,
                    ease: "power3.out"
                }
            );

        }

    }


});