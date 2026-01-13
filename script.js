// EmailJS Initialization
        // Initialize EmailJS
        (function() {
            emailjs.init("94HcACrSqJiEGO-9w"); // GANTIKAN INI
        })();

        // Vanta Background
        VANTA.NET({
            el: "#vanta-bg",
            mouseControls: true,
            touchControls: true,
            color: 0x00f0ff,
            backgroundColor: 0x020617,
            points: 12.00,
            maxDistance: 22.00,
            spacing: 18.00
        });

        // Feather Icons
        feather.replace();

        // Mobile Menu Toggle
        const menuBtn = document.getElementById('menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // GSAP Animations
        gsap.registerPlugin(ScrollTrigger);
        gsap.utils.toArray('section').forEach(section => {
            gsap.from(section, {
                scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                    toggleActions: "play none none none"
                },
                opacity: 0,
                y: 50,
                duration: 1
            });
        });

        // Form Handling
        const contactForm = document.getElementById('contact-form');
        const btnText = document.getElementById('btn-text');
        const submitBtn = document.getElementById('submit-btn');

        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            btnText.innerText = 'Transmitting...';
            submitBtn.disabled = true;

            // EmailJS Send
            // GANTIKAN "YOUR_SERVICE_ID" dan "YOUR_TEMPLATE_ID"
            emailjs.sendForm('service_yrd4agn', 'template_q7ucofc', this)
                .then(() => {
                    alert('Message Sent Successfully! 🚀');
                    contactForm.reset();
                    btnText.innerText = 'Send Message';
                    submitBtn.disabled = false;
                }, (err) => {
                    alert('Send Failed. Error: ' + JSON.stringify(err));
                    btnText.innerText = 'Send Message';
                    submitBtn.disabled = false;
                });
        });