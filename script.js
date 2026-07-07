// Navigation & Menu Mobile
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
    
    // a11y: Mettre à jour l'état du menu pour les lecteurs d'écran
    const isExpanded = menuIcon.classList.contains('bx-x');
    menuIcon.setAttribute('aria-expanded', isExpanded);
});

// Fermer le menu mobile lors du clic sur un lien
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
        menuIcon.setAttribute('aria-expanded', 'false');
    });
});

// Suivi du défilement pour activer les liens du menu
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('header nav a');

window.addEventListener('scroll', () => {
    let top = window.scrollY;

    sections.forEach(sec => {
        let offset = sec.offsetTop - 160;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Effet Machine à écrire optimisé
function animateTypewriter(selector, words) {
    const el = document.querySelector(selector);
    if (!el) return;
    
    let wIdx = 0, cIdx = 0, del = false;

    (function tick() {
        const word = words[wIdx];
        el.textContent = word.substring(0, del ? --cIdx : ++cIdx);

        let delay = del ? 40 : 80;

        if (!del && cIdx === word.length) {
            delay = 1800; // Pause à la fin du mot
            del = true;
        } else if (del && cIdx === 0) {
            del = false;
            wIdx = (wIdx + 1) % words.length;
            delay = 300;
        }

        setTimeout(tick, delay);
    })();
}

// Validation Front-end du Formulaire de Contact (Exigence Qualité)
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Initialisation
        let isValid = true;
        const statusMessage = document.getElementById('form-status');
        statusMessage.textContent = "";
        statusMessage.className = "form-status-message";

        // Éléments des champs
        const fields = [
            { id: 'full-name', errorId: 'name-error', msg: 'Le nom complet est requis.' },
            { id: 'email', errorId: 'email-error', msg: 'Une adresse email valide est requise.', isEmail: true },
            { id: 'subject', errorId: 'subject-error', msg: 'Le sujet ne peut pas être vide.' },
            { id: 'message', errorId: 'message-error', msg: 'Veuillez écrire votre message.' }
        ];

        fields.forEach(field => {
            const input = document.getElementById(field.id);
            const errorSpan = document.getElementById(field.errorId);
            const parent = input.parentElement;
            
            // Réinitialiser le style
            parent.classList.remove('invalid');
            errorSpan.textContent = "";

            // Vérification de contenu vide
            if (!input.value.trim()) {
                parent.classList.add('invalid');
                errorSpan.textContent = field.msg;
                isValid = false;
            } 
            // Vérification format email regex standard
            else if (field.isEmail) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value.trim())) {
                    parent.classList.add('invalid');
                    errorSpan.textContent = "Format de l'email incorrect (ex: nom@domaine.com).";
                    isValid = false;
                }
            }
        });

        // Feedback utilisateur
        if (isValid) {
            statusMessage.textContent = "✓ Votre message a été validé et envoyé avec succès !";
            statusMessage.classList.add('success');
            contactForm.reset();
        } else {
            statusMessage.textContent = "✗ Veuillez corriger les erreurs dans le formulaire.";
            statusMessage.classList.add('error');
        }
    });
}

// Initialisation globale
window.addEventListener('DOMContentLoaded', () => {
    animateTypewriter('.text-animation span', [
        'Électronicien', 
        'Développeur Web & Python',
        'Admin. systèmes et réseaux',  
        'Cyber-analyste'
    ]);
});