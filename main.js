/**
 * Rishi Shah Studio - Main Interaction Logic
 * Native JavaScript handling rendering, scroll animations, mobile menu, and form validation.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Render Portfolio Projects
    const projectsContainer = document.getElementById('projects-container');
    if (projectsContainer && typeof portfolioProjects !== 'undefined') {
        let htmlContent = '';
        
        portfolioProjects.forEach((project, index) => {
            htmlContent += `
                <article class="project-item reveal-item">
                    <div class="project-visual">
                        <span class="project-number">${project.id}</span>
                        <img src="${project.image}" alt="${project.alt}" loading="lazy">
                    </div>
                    <div class="project-info">
                        <span class="project-category">${project.category}</span>
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-desc">${project.description}</p>
                        <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="cta-button">VIEW PROJECT <span class="arrow">↗</span></a>
                    </div>
                </article>
            `;
        });
        
        projectsContainer.innerHTML = htmlContent;
    }

    // 2. IntersectionObserver for Scroll Reveals
    // Handles all elements with '.reveal-item' (fade up) and '.line.reveal-item' (mask reveal)
    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    const revealElements = document.querySelectorAll('.reveal-item');
    revealElements.forEach(el => revealObserver.observe(el));

    // 3. Header Scroll State
    const header = document.querySelector('.site-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }, { passive: true });

    // 4. Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', () => {
            const isActive = mobileMenu.classList.contains('active');
            mobileMenu.classList.toggle('active');
            mobileToggle.classList.toggle('active');
            mobileToggle.setAttribute('aria-expanded', !isActive);
            document.body.style.overflow = isActive ? '' : 'hidden'; // Prevent background scrolling
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    // 5. Dynamic Footer Year
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 6. Contact Form Validation & WhatsApp Generation
    const form = document.getElementById('project-form');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const fields = ['name', 'email', 'type', 'description'];
            const data = {};
            
            // Validate fields natively
            fields.forEach(fieldId => {
                const input = document.getElementById(fieldId);
                const formGroup = input.parentElement;
                
                if (!input.checkValidity() || input.value.trim() === '') {
                    formGroup.classList.add('invalid');
                    isValid = false;
                } else {
                    formGroup.classList.remove('invalid');
                    data[fieldId] = input.value.trim();
                }
            });
            
            // Clear validation error on input
            form.querySelectorAll('input, textarea').forEach(input => {
                input.addEventListener('input', () => {
                    input.parentElement.classList.remove('invalid');
                });
            });

            if (isValid) {
                // Generate WhatsApp Message
                const phone = "919106398581";
                const message = `Hello Rishi, I am interested in starting a project.\n\n*Name:* ${data.name}\n*Email:* ${data.email}\n*Project Type:* ${data.type}\n*Details:* ${data.description}`;
                
                const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
                
                // Open in new tab
                window.open(whatsappUrl, '_blank');
                
                // Optional: reset form
                form.reset();
            }
        });
    }
});