// ============================================
// INITIALISATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initThemeToggle();
    initSmoothScroll();
    initActiveNav();
    initAnimations();
    initContactForm();
});

// ============================================
// TOGGLE MODE SOMBRE / CLAIR
// ============================================

function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Vérifier si un thème est déjà sauvegardé
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    }
    
    // Événement de clic sur le bouton
    themeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-mode');
        
        // Sauvegarder la préférence
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
        
        // Animation du bouton
        this.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            this.style.transform = 'rotate(0deg)';
        }, 300);
    });
}

// ============================================
// SMOOTH SCROLL POUR LES ANCRES
// ============================================

function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// NAVIGATION ACTIVE AU SCROLL
// ============================================

function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// ============================================
// ANIMATIONS
// ============================================

function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll('.skill-card, .cert-card, .doc-card, .trend-card, .contact-card, .tool-card, .alert-card-link');
    animatedElements.forEach(el => observer.observe(el));
}

// ============================================
// EFFET DE PARALLAXE SUR LES FORMES FLOTTANTES
// ============================================

document.addEventListener('mousemove', function(e) {
    const shapes = document.querySelectorAll('.floating-shape');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 20;
        const x = mouseX * speed;
        const y = mouseY * speed;
        
        shape.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
    });
});

// ============================================
// NAVBAR AU SCROLL
// ============================================

let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// ============================================
// FORMULAIRE DE CONTACT
// ============================================

function initContactForm() {
    const form = document.getElementById('contact-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Créer le lien mailto
            const subject = 'Message de ' + name + ' via le portfolio';
            const body = 'De: ' + name + '%0D%0A' +
                        'Email: ' + email + '%0D%0A%0D%0A' +
                        'Message:%0D%0A' + message;
            
            const mailtoLink = 'mailto:metahrilithicia@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + body;
            
            // Ouvrir le client mail
            window.location.href = mailtoLink;
            
            // Afficher une notification
            showNotification('Votre client mail va s\'ouvrir pour envoyer le message.');
            
            // Réinitialiser le formulaire
            form.reset();
        });
    }
}

// ============================================
// NOTIFICATION
// ============================================

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = 
        'position: fixed; ' +
        'bottom: 30px; ' +
        'right: 30px; ' +
        'background: var(--primary-color); ' +
        'color: white; ' +
        'padding: 1rem 2rem; ' +
        'border-radius: 8px; ' +
        'box-shadow: var(--shadow-lg); ' +
        'z-index: 10000; ' +
        'animation: slideIn 0.3s ease;';
    
    document.body.appendChild(notification);
    
    setTimeout(function() {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(function() {
            notification.remove();
        }, 300);
    }, 3000);
}

// Animations pour les notifications
const style = document.createElement('style');
style.textContent = 
    '@keyframes slideIn { ' +
    '    from { transform: translateX(400px); opacity: 0; } ' +
    '    to { transform: translateX(0); opacity: 1; } ' +
    '} ' +
    '@keyframes slideOut { ' +
    '    from { transform: translateX(0); opacity: 1; } ' +
    '    to { transform: translateX(400px); opacity: 0; } ' +
    '}';
document.head.appendChild(style);

// ============================================
// LOG DE PERFORMANCE
// ============================================

window.addEventListener('load', function() {
    console.log('Portfolio chargé avec succès !');
    console.log('Version: 1.0.0');
    console.log('Thème actif:', document.body.classList.contains('dark-mode') ? 'Sombre' : 'Clair');
}); 