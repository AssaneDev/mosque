// Constantes et variables globales
const navbar = document.querySelector('.navbar');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const scrollIndicator = document.querySelector('.scroll-indicator');

// Variables pour la galerie
const galleryItems = document.querySelectorAll('.gallery-item');
const modal = document.getElementById('galleryModal');
const modalImage = document.getElementById('modalImage');
const modalVideo = document.getElementById('modalVideo');
const modalClose = document.querySelector('.modal-close');
const modalPrev = document.querySelector('.modal-prev');
const modalNext = document.querySelector('.modal-next');
let currentGalleryIndex = 0;

// Variables pour le formulaire
const donationForm = document.querySelector('.contact-form');
const montantSelect = document.getElementById('montant');
const montantAutre = document.getElementById('montant-autre');
const montantPersonnalise = document.getElementById('montant-personnalise');

// Variables pour la gestion des langues (maintenant géré par translations.js)
const languageToggle = document.querySelector('#langToggle');

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    initializeComponents();
    setupEventListeners();
    startAnimations();
});

// Fonction d'initialisation des composants
function initializeComponents() {
    // Navbar au scroll
    setupNavbarScroll();

    // Menu mobile
    setupMobileMenu();

    // Smooth scroll
    setupSmoothScroll();

    // Animations au scroll
    setupScrollAnimations();

    // Galerie
    setupGallery();

    // Formulaire
    setupForm();

    // Progress bar
    animateProgressBar();

    // Statistiques counter
    animateCounters();
}

// Configuration des event listeners
function setupEventListeners() {
    // Scroll events
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    // Navigation mobile
    navToggle.addEventListener('click', toggleMobileMenu);

    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Galerie modal
    modalClose.addEventListener('click', closeModal);
    modalPrev.addEventListener('click', () => changeGalleryImage(-1));
    modalNext.addEventListener('click', () => changeGalleryImage(1));

    // Fermeture modal avec ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });

    // Formulaire
    if (montantSelect) {
        montantSelect.addEventListener('change', handleMontantChange);
    }

    if (donationForm) {
        donationForm.addEventListener('submit', handleFormSubmit);
    }

    // Le bouton de langue est maintenant géré par translations.js

    // Boutons de copie des numéros
    setupCopyButtons();
}

// Gestion du scroll de la navbar
function setupNavbarScroll() {
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        if (currentScrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(45, 90, 45, 0.15)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 10px rgba(45, 90, 45, 0.1)';
        }

        // Cacher/montrer la navbar
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }

        lastScrollY = currentScrollY;
    });
}

// Menu mobile
function setupMobileMenu() {
    // Pas d'action supplémentaire nécessaire, les event listeners sont déjà configurés
}

function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');

    // Empêcher le scroll quand le menu est ouvert
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

function closeMobileMenu() {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Smooth scroll
function setupSmoothScroll() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }

            closeMobileMenu();
        });
    });

    // Scroll indicator dans le hero
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const projectSection = document.getElementById('projet');
            if (projectSection) {
                projectSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
}

// Animations au scroll
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Animation spéciale pour les cartes de projet
                if (entry.target.classList.contains('project-card')) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, Math.random() * 300);
                }
            }
        });
    }, observerOptions);

    // Observer tous les éléments à animer
    const animatedElements = document.querySelectorAll(`
        .project-card,
        .progress-item,
        .bio-item,
        .gallery-item,
        .donation-benefits li,
        .contact-item
    `);

    animatedElements.forEach((el, index) => {
        el.classList.add('fade-in');
        el.style.animationDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
}

// Configuration de la galerie
function setupGallery() {
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            currentGalleryIndex = index;
            openModal();
        });
    });
}

function openModal() {
    const currentItem = galleryItems[currentGalleryIndex];
    const img = currentItem.querySelector('img');
    const video = currentItem.querySelector('video');

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';

    if (img) {
        modalImage.src = img.src;
        modalImage.style.display = 'block';
        modalVideo.style.display = 'none';
    } else if (video) {
        modalVideo.querySelector('source').src = video.querySelector('source').src;
        modalVideo.load();
        modalVideo.style.display = 'block';
        modalImage.style.display = 'none';
    }
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';

    // Pause video si en cours
    if (!modalVideo.paused) {
        modalVideo.pause();
    }
}

function changeGalleryImage(direction) {
    currentGalleryIndex += direction;

    if (currentGalleryIndex >= galleryItems.length) {
        currentGalleryIndex = 0;
    } else if (currentGalleryIndex < 0) {
        currentGalleryIndex = galleryItems.length - 1;
    }

    openModal();
}

// Configuration du formulaire
function setupForm() {
    // Pas d'action supplémentaire nécessaire, les event listeners sont déjà configurés
}

function handleMontantChange() {
    const selectedValue = montantSelect.value;

    if (selectedValue === 'autre') {
        montantAutre.style.display = 'block';
        montantPersonnalise.required = true;
    } else {
        montantAutre.style.display = 'none';
        montantPersonnalise.required = false;
    }
}

function handleFormSubmit(e) {
    e.preventDefault();

    // Validation du formulaire
    const formData = new FormData(donationForm);
    const nom = formData.get('nom');
    const email = formData.get('email');
    const telephone = formData.get('telephone');
    const montant = formData.get('montant');
    const montantPersonnalise = formData.get('montant-personnalise');
    const message = formData.get('message');

    // Validation basique
    if (!nom || !email || !telephone || !montant) {
        showNotification('Veuillez remplir tous les champs obligatoires.', 'error');
        return;
    }

    if (montant === 'autre' && !montantPersonnalise) {
        showNotification('Veuillez spécifier le montant personnalisé.', 'error');
        return;
    }

    // Simulation d'envoi
    showNotification('Merci pour votre intérêt ! Nous vous contacterons bientôt.', 'success');

    // Reset du formulaire
    donationForm.reset();
    montantAutre.style.display = 'none';
}

// Animation de la barre de progression
function animateProgressBar() {
    const progressBar = document.querySelector('.progress-fill');

    if (progressBar) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const targetWidth = entry.target.getAttribute('data-progress') + '%';
                    entry.target.style.width = targetWidth;
                }
            });
        }, { threshold: 0.5 });

        observer.observe(progressBar);
    }
}

// Animation des compteurs
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');

    counters.forEach(counter => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(counter);
    });
}

function animateCounter(element) {
    const target = element.textContent.replace(/[^\d]/g, '');
    const suffix = element.textContent.replace(/[\d]/g, '');
    const increment = target / 50;
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + suffix;
    }, 30);
}

// Gestion des événements globaux
function handleScroll() {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;

    // Parallax effect pour le hero
    const hero = document.querySelector('.hero');
    if (hero && scrolled < hero.offsetHeight) {
        hero.style.backgroundPosition = `center ${rate}px`;
    }

    // Fade out du scroll indicator
    if (scrollIndicator) {
        const opacity = 1 - (scrolled / 300);
        scrollIndicator.style.opacity = Math.max(0, opacity);
    }
}

function handleResize() {
    // Fermer le menu mobile si on passe en desktop
    if (window.innerWidth > 768) {
        closeMobileMenu();
    }
}

// Démarrage des animations
function startAnimations() {
    // Animation d'entrée des éléments du hero
    const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-stats, .hero-buttons');

    heroElements.forEach((element, index) => {
        element.style.animationDelay = `${0.5 + index * 0.2}s`;
    });

    // Animation des icônes flottantes
    floatingIcons();
}

// Animation des icônes flottantes
function floatingIcons() {
    const icons = document.querySelectorAll('.card-icon i, .progress-icon i');

    icons.forEach((icon, index) => {
        icon.style.animationDelay = `${index * 0.1}s`;
        icon.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.6s ease';
        });

        icon.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    });
}

// Système de notifications
function showNotification(message, type = 'info') {
    // Créer l'élément notification s'il n'existe pas
    let notification = document.querySelector('.notification');

    if (!notification) {
        notification = document.createElement('div');
        notification.className = 'notification';
        document.body.appendChild(notification);

        // Ajouter les styles CSS pour la notification
        const style = document.createElement('style');
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 20px;
                border-radius: 10px;
                color: white;
                font-weight: 600;
                z-index: 3000;
                transform: translateX(400px);
                transition: transform 0.3s ease;
                max-width: 300px;
                word-wrap: break-word;
            }
            .notification.show {
                transform: translateX(0);
            }
            .notification.success {
                background: linear-gradient(135deg, #2d5a2d, #4a8f4a);
            }
            .notification.error {
                background: linear-gradient(135deg, #dc3545, #e74c3c);
            }
            .notification.info {
                background: linear-gradient(135deg, #17a2b8, #20c997);
            }
        `;
        document.head.appendChild(style);
    }

    notification.textContent = message;
    notification.className = `notification ${type}`;

    // Afficher la notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Masquer la notification après 4 secondes
    setTimeout(() => {
        notification.classList.remove('show');
    }, 4000);
}

// Utilitaires pour le debug
function logInfo(message) {
    console.log(`[Mosquée App] ${message}`);
}

// Gestion des erreurs globales
window.addEventListener('error', function(e) {
    logInfo(`Erreur détectée: ${e.error.message}`);
});

// Optimisation des performances
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimisation du scroll
const optimizedScroll = debounce(handleScroll, 10);
window.removeEventListener('scroll', handleScroll);
window.addEventListener('scroll', optimizedScroll);

// Préchargement des images pour une meilleure performance
function preloadImages() {
    const imageUrls = [
        'image/Khadim Sadiq Seck.jpeg',
        'image/WhatsApp Image 2025-12-19 at 14.09.58.jpeg',
        'image/WhatsApp Image 2025-12-19 at 14.09.59.jpeg',
        'image/WhatsApp Image 2025-12-19 at 14.09.59 (1).jpeg'
    ];

    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Démarrer le préchargement après le chargement de la page
window.addEventListener('load', preloadImages);

// Easter egg - Animation spéciale quand on clique 5 fois sur le logo
let logoClickCount = 0;
const logo = document.querySelector('.nav-logo');

if (logo) {
    logo.addEventListener('click', function() {
        logoClickCount++;

        if (logoClickCount === 5) {
            // Animation spéciale
            this.style.animation = 'pulse 0.5s ease 3';
            showNotification('بارك الله فيكم - Que Dieu vous bénisse !', 'success');
            logoClickCount = 0;
        }

        // Reset du compteur après 3 secondes
        setTimeout(() => {
            logoClickCount = 0;
        }, 3000);
    });
}

// Configuration des boutons de copie
function setupCopyButtons() {
    const copyButtons = document.querySelectorAll('.copy-btn');

    copyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const number = this.getAttribute('data-number');

            // Utiliser l'API Clipboard si disponible
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(number).then(() => {
                    showCopySuccess(this);
                }).catch(() => {
                    fallbackCopy(number, this);
                });
            } else {
                fallbackCopy(number, this);
            }
        });
    });
}

// Méthode de copie de fallback
function fallbackCopy(text, button) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
        document.execCommand('copy');
        showCopySuccess(button);
    } catch (err) {
        showNotification('Impossible de copier. Numéro: ' + text, 'error');
    }

    document.body.removeChild(textArea);
}

// Afficher l'animation de copie réussie
function showCopySuccess(button) {
    const originalIcon = button.innerHTML;
    button.innerHTML = '<i class="fas fa-check"></i>';
    button.style.background = '#28a745';

    showNotification('Numéro copié !', 'success');

    setTimeout(() => {
        button.innerHTML = originalIcon;
        button.style.background = '';
    }, 2000);
}

// Message de bienvenue dans la console
console.log(`
🕌 Bienvenue sur le site du projet Mosquée de l'Ami intime d'Allah Ibrahim (paix sur lui)
📱 Mobile-first design avec animations fluides
💚 Développé avec amour pour la communauté
🌐 Site bilingue français-arabe avec switch de langue
`);

logInfo('Application initialisée avec succès');