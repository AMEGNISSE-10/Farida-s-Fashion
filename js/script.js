// ==========================================
// NAVIGATION MOBILE
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animation du bouton hamburger
            const spans = navToggle.querySelectorAll('span');
            spans.forEach(span => span.classList.toggle('active'));
        });
        
        // Fermer le menu au clic sur un lien
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        });
    }
});

// ==========================================
// ANIMATIONS AU SCROLL
// ==========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer tous les éléments avec animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.service-card, .portfolio-item, .testimonial-card, .value-card, .gallery-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
});

// ==========================================
// PORTFOLIO FILTER
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Retirer la classe active de tous les boutons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Ajouter la classe active au bouton cliqué
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                galleryItems.forEach(item => {
                    if (filterValue === 'all') {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        if (item.getAttribute('data-category') === filterValue) {
                            item.style.display = 'block';
                            setTimeout(() => {
                                item.style.opacity = '1';
                                item.style.transform = 'scale(1)';
                            }, 10);
                        } else {
                            item.style.opacity = '0';
                            item.style.transform = 'scale(0.8)';
                            setTimeout(() => {
                                item.style.display = 'none';
                            }, 300);
                        }
                    }
                });
            });
        });
    }
});

// ==========================================
// MODAL IMAGE GALLERY
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const viewButtons = document.querySelectorAll('.btn-view');
    const closeBtn = document.querySelector('.modal-close');
    
    if (modal) {
        // Ouvrir le modal
        viewButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.stopPropagation();
                const imageSrc = this.getAttribute('data-image');
                modal.style.display = 'block';
                modalImg.src = imageSrc;
                document.body.style.overflow = 'hidden';
            });
        });
        
        // Fermer le modal
        if (closeBtn) {
            closeBtn.addEventListener('click', function() {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }
        
        // Fermer au clic en dehors de l'image
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
        
        // Fermer avec la touche Échap
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.style.display === 'block') {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
});

// ==========================================
// FORMULAIRE DE CONTACT
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validation
            let isValid = true;
            
            // Reset des messages d'erreur
            document.querySelectorAll('.error-message').forEach(msg => {
                msg.textContent = '';
            });
            
            // Validation du nom
            const name = document.getElementById('name');
            if (name.value.trim().length < 2) {
                document.getElementById('nameError').textContent = 'Veuillez entrer un nom valide';
                isValid = false;
            }
            
            // Validation de l'email
            const email = document.getElementById('email');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value)) {
                document.getElementById('emailError').textContent = 'Veuillez entrer un email valide';
                isValid = false;
            }
            
            // Validation du téléphone
            const phone = document.getElementById('phone');
            if (phone.value.trim().length < 8) {
                document.getElementById('phoneError').textContent = 'Veuillez entrer un numéro valide';
                isValid = false;
            }
            
            // Validation du service
            const service = document.getElementById('service');
            if (service.value === '') {
                document.getElementById('serviceError').textContent = 'Veuillez sélectionner un service';
                isValid = false;
            }
            
            // Validation du message
            const message = document.getElementById('message');
            if (message.value.trim().length < 10) {
                document.getElementById('messageError').textContent = 'Veuillez entrer un message plus détaillé';
                isValid = false;
            }
            
            // Validation du consentement
            const consent = document.getElementById('consent');
            if (!consent.checked) {
                document.getElementById('consentError').textContent = 'Vous devez accepter les conditions';
                isValid = false;
            }
            
            if (isValid) {
                // Afficher l'état de chargement
                const btnText = document.querySelector('.btn-text');
                const btnLoading = document.querySelector('.btn-loading');
                const submitBtn = document.querySelector('.btn-submit');
                
                btnText.style.display = 'none';
                btnLoading.style.display = 'inline';
                submitBtn.disabled = true;
                
                // Simulation d'envoi (à remplacer par un vrai envoi)
                setTimeout(() => {
                    // Afficher le message de succès
                    const formMessage = document.getElementById('formMessage');
                    formMessage.className = 'form-message success';
                    formMessage.textContent = 'Votre message a été envoyé avec succès ! Je vous répondrai dans les plus brefs délais.';
                    
                    // Réinitialiser le formulaire
                    contactForm.reset();
                    
                    // Réinitialiser le bouton
                    btnText.style.display = 'inline';
                    btnLoading.style.display = 'none';
                    submitBtn.disabled = false;
                    
                    // Faire défiler vers le message
                    formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    
                    // Cacher le message après 5 secondes
                    setTimeout(() => {
                        formMessage.style.display = 'none';
                    }, 5000);
                }, 1500);
            }
        });
        
        // Validation en temps réel
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    }
});

// Fonction de validation individuelle
function validateField(field) {
    const errorElement = document.getElementById(field.id + 'Error');
    if (!errorElement) return;
    
    errorElement.textContent = '';
    
    switch(field.id) {
        case 'name':
            if (field.value.trim().length < 2) {
                errorElement.textContent = 'Nom trop court';
            }
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                errorElement.textContent = 'Email invalide';
            }
            break;
        case 'phone':
            if (field.value.trim().length < 8) {
                errorElement.textContent = 'Numéro invalide';
            }
            break;
        case 'service':
            if (field.value === '') {
                errorElement.textContent = 'Sélectionnez un service';
            }
            break;
        case 'message':
            if (field.value.trim().length < 10) {
                errorElement.textContent = 'Message trop court';
            }
            break;
    }
}

// ==========================================
// SMOOTH SCROLL
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    // Créer le bouton
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '↑';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.setAttribute('aria-label', 'Retour en haut');
    document.body.appendChild(scrollBtn);
    
    // Ajouter les styles
    const style = document.createElement('style');
    style.textContent = `
        .scroll-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background-color: var(--color-accent);
            color: white;
            border: none;
            border-radius: 50%;
            font-size: 1.5rem;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 1000;
            box-shadow: 0 4px 10px rgba(0,0,0,0.2);
        }
        
        .scroll-to-top.visible {
            opacity: 1;
            visibility: visible;
        }
        
        .scroll-to-top:hover {
            background-color: var(--color-secondary);
            transform: translateY(-5px);
        }
    `;
    document.head.appendChild(style);
    
    // Afficher/masquer selon le scroll
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });
    
    // Retour en haut au clic
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// ==========================================
// ANIMATIONS COMPTEUR (pour les statistiques)
// ==========================================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// ==========================================
// LAZY LOADING IMAGES
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src; // Force le chargement
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
});

// ==========================================
// GESTION DES IMAGES MANQUANTES
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('error', function() {
            // Créer une image de placeholder
            this.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect width="400" height="300" fill="%23F8EDEB"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="20" fill="%23B5838D"%3EImage à venir%3C/text%3E%3C/svg%3E';
            this.alt = 'Image à venir';
        });
    });
});

// ==========================================
// WHATSAPP CLICK TRACKING
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    
    whatsappLinks.forEach(link => {
        link.addEventListener('click', function() {
            console.log('WhatsApp contact initiated');
            // Ici, vous pourriez ajouter un tracking analytics
        });
    });
});

// ==========================================
// PRÉCHARGEMENT DES IMAGES CRITIQUES
// ==========================================
function preloadImages(urls) {
    urls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Précharger les images importantes au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    const criticalImages = [
        'images/hero-bg.jpg'
        // Ajouter d'autres images critiques ici
    ];
    preloadImages(criticalImages);
});

// ==========================================
// DÉTECTION DE L'ACTIVITÉ UTILISATEUR
// ==========================================
let userIsActive = true;
let idleTimer;

function resetIdleTimer() {
    clearTimeout(idleTimer);
    userIsActive = true;
    
    idleTimer = setTimeout(() => {
        userIsActive = false;
        console.log('User is idle');
    }, 5 * 60 * 1000); // 5 minutes
}

document.addEventListener('mousemove', resetIdleTimer);
document.addEventListener('keypress', resetIdleTimer);
document.addEventListener('scroll', resetIdleTimer);

// ==========================================
// ACCESSIBILITÉ - Navigation au clavier
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    const focusableElements = document.querySelectorAll('a, button, input, textarea, select');
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid var(--color-accent)';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
});

console.log("Site Farida's Fashion - Tous les scripts chargés avec succès!");
