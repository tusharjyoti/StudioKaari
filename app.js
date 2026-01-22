/* --- Configuration --- */
const CONFIG = {
    whatsappNumber: "919999999999", // Placeholder
    whatsappMessage: "Hi Studio Kaari, I’m interested in your collection.",
};

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Initial Loader
    setTimeout(() => {
        document.querySelector('.loader').classList.add('hidden');
    }, 1200);

    // 2. Navigation Logic
    const menuBtn = document.querySelector('.menu-btn');
    const fsMenu = document.querySelector('.fs-menu');
    const fsLinks = document.querySelectorAll('.fs-link');
    const menuText = document.querySelector('.menu-text');

    menuBtn.addEventListener('click', () => {
        fsMenu.classList.toggle('active');
        if(fsMenu.classList.contains('active')) {
            menuText.textContent = "Close";
            // Disable scroll
            document.body.style.overflow = 'hidden';
        } else {
            menuText.textContent = "Menu";
            document.body.style.overflow = 'auto';
        }
    });

    fsLinks.forEach(link => {
        link.addEventListener('click', () => {
            fsMenu.classList.remove('active');
            menuText.textContent = "Menu";
            document.body.style.overflow = 'auto';
        });
    });

    // 3. Scroll Reveal Animation (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal, .reveal-text, .reveal-card, .reveal-delay');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Add simple fade up inline style if class logic isn't enough
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        // Initial state set in JS to ensure grace degradation if JS fails
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.5, 0, 0, 1)';
        revealObserver.observe(el);
    });

    // 4. WhatsApp Integration
    const messageEncoded = encodeURIComponent(CONFIG.whatsappMessage);
    const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${messageEncoded}`;
    
    const waButtons = [
        document.getElementById('nav-whatsapp-btn'),
        document.getElementById('footer-whatsapp-btn'),
        document.getElementById('floating-whatsapp')
    ];

    waButtons.forEach(btn => {
        if(btn) {
            btn.onclick = (e) => {
                e.preventDefault();
                window.open(waUrl, '_blank');
            };
        }
    });

    // 5. Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const triggers = document.querySelectorAll('[data-caption]');
    const closeLb = document.querySelector('.lightbox-close');

    triggers.forEach(img => {
        img.parentElement.addEventListener('click', () => {
            lightbox.classList.add('active');
            lightboxImg.src = img.src;
            lightboxCaption.textContent = img.dataset.caption;
        });
    });

    const closeLightbox = () => { lightbox.classList.remove('active'); };
    closeLb.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeLightbox(); });

    // 6. Contact Form
    const form = document.getElementById('contact-form');
    const toast = document.getElementById('toast');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulating data save
        const formData = {
            name: document.getElementById('name').value,
            date: new Date().toLocaleDateString()
        };
        const subs = JSON.parse(localStorage.getItem('kaariSubmissions') || '[]');
        subs.push(formData);
        localStorage.setItem('kaariSubmissions', JSON.stringify(subs));

        // Toast UI
        toast.classList.add('active');
        setTimeout(() => toast.classList.remove('active'), 3000);
        form.reset();
    });

    // Copyright Year
    document.getElementById('year').textContent = new Date().getFullYear();
});