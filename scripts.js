/*
DEVELOPER INSTRUCTIONS FOR UPDATING SITE CONTENT:

1. Service List Updates:
   - Modify the services array below to add/remove/edit services
   - Update corresponding HTML in services.html
   - Adjust pricing in pricing.html

2. Service Areas Updates:
   - Update the serviceAreas array below
   - Modify area lists in areas.html and index.html
   - Update contact form dropdowns

3. Pricing Updates:
   - Update pricing displays in pricing.html
   - Modify service cards in services.html
   - Adjust package descriptions

4. Contact Information:
   - Phone number and email are used throughout
   - Update in HTML files and any JavaScript references
   - Verify tel: and mailto: links

5. Business Hours and Policies:
   - Update booking policies in FAQ
   - Modify service area descriptions
   - Adjust appointment scheduling notes
*/

// Configuration
const CONFIG = {
    version: '16',
    phone: '206-650-1544',
    email: 'rayemerald@hotmail.com',
    services: [
        'Haircut',
        'Beard Trim', 
        'Hair Coloring',
        'Hair Styling',
        'Perm',
        'Other'
    ],
    serviceAreas: [
        'Arlington',
        'North Seattle',
        'Shoreline', 
        'West Seattle',
        'Eastside',
        'South Seattle',
        'Federal Way',
        'Tacoma'
    ]
};

// Fresh Navigation System
document.addEventListener('DOMContentLoaded', function() {
    const V = CONFIG.version;
    
    function bump(href) {
        const url = new URL(href, location.origin);
        if (url.origin !== location.origin) return href;
        if (url.pathname === '/') url.pathname = '/index.html';
        if (!url.pathname.endsWith('.html')) return href;
        url.searchParams.set('v', V);
        url.searchParams.set('t', Date.now());
        return url.pathname + '?' + url.searchParams.toString();
    }
    
    document.querySelectorAll('a[href]').forEach(a => {
        a.addEventListener('click', () => {
            a.href = bump(a.href);
        });
    });
    
    // FAQ Toggle Functionality - Set up after a small delay to ensure elements are ready
    setTimeout(() => {
        console.log('Setting up FAQ toggles...');
        const faqToggles = document.querySelectorAll('.faq-toggle');
        console.log('Found FAQ toggles:', faqToggles.length);
        
        faqToggles.forEach((toggle, index) => {
            console.log(`Adding listener to FAQ ${index + 1}`);
            toggle.addEventListener('click', function(e) {
                console.log('FAQ toggle clicked!');
                e.preventDefault();
                e.stopPropagation();
                
                const content = this.nextElementSibling;
                const icon = this.querySelector('.faq-icon');
                
                console.log('Content element:', content);
                console.log('Icon element:', icon);
                
                if (content && content.classList.contains('hidden')) {
                    // Expand
                    content.classList.remove('hidden');
                    if (icon) icon.textContent = '−';
                    console.log('Expanded FAQ');
                } else if (content) {
                    // Collapse
                    content.classList.add('hidden');
                    if (icon) icon.textContent = '+';
                    console.log('Collapsed FAQ');
                }
            });
        });
    }, 100);
});

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileMenuToggle && mobileMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            
            // Update aria-expanded for accessibility
            const isExpanded = !mobileMenu.classList.contains('hidden');
            mobileMenuToggle.setAttribute('aria-expanded', isExpanded);
            
            // Update icon
            const icon = mobileMenuToggle.querySelector('svg');
            if (isExpanded) {
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />';
            } else {
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />';
            }
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!mobileMenuToggle.contains(event.target) && !mobileMenu.contains(event.target)) {
                mobileMenu.classList.add('hidden');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
                const icon = mobileMenuToggle.querySelector('svg');
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />';
            }
        });
        
        // Close mobile menu on escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
                mobileMenuToggle.focus();
            }
        });
    }
});

// Scroll Animations with IntersectionObserver
document.addEventListener('DOMContentLoaded', function() {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!prefersReducedMotion) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger animation delay
                    setTimeout(() => {
                        entry.target.classList.add('animate-in');
                    }, index * 120);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observe all elements with animate-on-scroll class
        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });
    } else {
        // If reduced motion is preferred, just show all elements
        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
    }
});

// Request Visit Modal (from index.html)
document.addEventListener('DOMContentLoaded', function() {
    const requestVisitBtn = document.getElementById('request-visit-btn');
    const requestVisitModal = document.getElementById('request-visit-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const cancelFormBtn = document.getElementById('cancel-form');
    const visitRequestForm = document.getElementById('visit-request-form');
    const formContainer = document.getElementById('form-container');
    const successMessage = document.getElementById('success-message');
    const closeSuccessBtn = document.getElementById('close-success');
    
    // Show request visit modal
    if (requestVisitBtn && requestVisitModal) {
        requestVisitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            requestVisitModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            
            // Focus on first form field
            const firstInput = requestVisitModal.querySelector('input, select, textarea');
            if (firstInput) firstInput.focus();
        });
    }
    
    // Close modal functions
    function closeModal() {
        if (requestVisitModal) {
            requestVisitModal.classList.add('hidden');
            document.body.style.overflow = '';
            
            // Reset form and show form container
            if (visitRequestForm) visitRequestForm.reset();
            if (formContainer) formContainer.classList.remove('hidden');
            if (successMessage) successMessage.classList.add('hidden');
        }
    }
    
    // Close modal event listeners
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    if (cancelFormBtn) cancelFormBtn.addEventListener('click', closeModal);
    if (closeSuccessBtn) closeSuccessBtn.addEventListener('click', closeModal);
    
    // Close modal when clicking backdrop
    if (requestVisitModal) {
        requestVisitModal.addEventListener('click', function(e) {
            if (e.target === requestVisitModal) {
                closeModal();
            }
        });
    }
    
    // Close modal on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && requestVisitModal && !requestVisitModal.classList.contains('hidden')) {
            closeModal();
        }
    });
    
    // Handle form submission
    if (visitRequestForm) {
        visitRequestForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(visitRequestForm);
            const name = formData.get('name');
            const phone = formData.get('phone');
            const preferredTime = formData.get('preferred-time') || 'Not specified';
            const area = formData.get('area') || 'Not specified';
            
            // Create mailto link
            const subject = encodeURIComponent('Mobile Salon Service Request');
            const body = encodeURIComponent(
                `New service request from ${name}\n\n` +
                `Phone: ${phone}\n` +
                `Preferred Time: ${preferredTime}\n` +
                `Area: ${area}\n\n` +
                `Please contact me to schedule a mobile salon appointment.\n\n` +
                `Best regards,\n${name}`
            );
            
            const mailtoLink = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
            
            // Open email client
            window.location.href = mailtoLink;
            
            // Show success message
            if (formContainer && successMessage) {
                formContainer.classList.add('hidden');
                successMessage.classList.remove('hidden');
            }
        });
    }
});

// Availability Badge Modal (from index.html)
document.addEventListener('DOMContentLoaded', function() {
    const availabilityBadge = document.getElementById('availability-badge');
    const availabilityModal = document.getElementById('availability-modal');
    const closeAvailabilityModal = document.getElementById('close-availability-modal');
    const showRequestForm = document.getElementById('show-request-form');
    const requestVisitModal = document.getElementById('request-visit-modal');
    
    // Show availability modal
    if (availabilityBadge && availabilityModal) {
        availabilityBadge.addEventListener('click', function() {
            availabilityModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Close availability modal
    function closeAvailabilityModalFunc() {
        if (availabilityModal) {
            availabilityModal.classList.add('hidden');
            document.body.style.overflow = '';
        }
    }
    
    if (closeAvailabilityModal) {
        closeAvailabilityModal.addEventListener('click', closeAvailabilityModalFunc);
    }
    
    // Close modal when clicking backdrop
    if (availabilityModal) {
        availabilityModal.addEventListener('click', function(e) {
            if (e.target === availabilityModal) {
                closeAvailabilityModalFunc();
            }
        });
    }
    
    // Show request form from availability modal
    if (showRequestForm && requestVisitModal) {
        showRequestForm.addEventListener('click', function(e) {
            e.preventDefault();
            closeAvailabilityModalFunc();
            
            // Small delay to ensure smooth transition
            setTimeout(() => {
                requestVisitModal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
                
                const firstInput = requestVisitModal.querySelector('input, select, textarea');
                if (firstInput) firstInput.focus();
            }, 100);
        });
    }
});

// Contact Form Handler (from contact.html)
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const phone = formData.get('phone');
            const email = formData.get('email') || 'Not provided';
            const service = formData.get('service') || 'Not specified';
            const area = formData.get('area') || 'Not specified';
            const preferredTime = formData.get('preferred-time') || 'Not specified';
            const message = formData.get('message') || 'No additional information provided';
            
            // Create mailto link
            const subject = encodeURIComponent('Mobile Salon Service Request');
            const body = encodeURIComponent(
                `New service request from ${name}\n\n` +
                `Contact Information:\n` +
                `Phone: ${phone}\n` +
                `Email: ${email}\n\n` +
                `Service Details:\n` +
                `Service Needed: ${service}\n` +
                `Area: ${area}\n` +
                `Preferred Time: ${preferredTime}\n\n` +
                `Additional Information:\n${message}\n\n` +
                `Please contact me to schedule a mobile salon appointment.\n\n` +
                `Best regards,\n${name}`
            );
            
            const mailtoLink = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
            
            // Open email client
            window.location.href = mailtoLink;
            
            // Show success message
            if (formSuccess) {
                formSuccess.classList.remove('hidden');
                contactForm.reset();
                
                // Scroll to success message
                formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                // Hide success message after 10 seconds
                setTimeout(() => {
                    formSuccess.classList.add('hidden');
                }, 10000);
            }
        });
    }
});

// Button Hover Effects
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                this.style.transform = 'translateY(-2px)';
            }
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Smooth Scroll for Anchor Links
document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('header')?.offsetHeight || 0;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Lazy Loading for Images
document.addEventListener('DOMContentLoaded', function() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
});

// Performance Monitoring
document.addEventListener('DOMContentLoaded', function() {
    // Log page load time for debugging
    if ('performance' in window) {
        window.addEventListener('load', function() {
            setTimeout(() => {
                const pageLoadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
                console.log(`Page load time: ${pageLoadTime}ms`);
            }, 0);
        });
    }
});

// Error Handling for Images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('error', function() {
            // Hide broken images gracefully
            this.style.display = 'none';
            
            // Log error for debugging
            console.warn('Failed to load image:', this.src);
        });
    });
});

// Accessibility Enhancements
document.addEventListener('DOMContentLoaded', function() {
    // Add keyboard navigation for cards
    const cards = document.querySelectorAll('.card-hover');
    
    cards.forEach(card => {
        if (!card.hasAttribute('tabindex')) {
            card.setAttribute('tabindex', '0');
        }
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                const link = this.querySelector('a');
                if (link) {
                    e.preventDefault();
                    link.click();
                }
            }
        });
    });
    
    // Announce page changes for screen readers
    const pageTitle = document.title;
    if (pageTitle) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = `Page loaded: ${pageTitle}`;
        document.body.appendChild(announcement);
        
        // Remove announcement after it's been read
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }
});

// Service Worker Registration (for future PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Service worker registration would go here
        // Currently commented out as no service worker is implemented
        // navigator.serviceWorker.register('/sw.js');
    });
}

// Export configuration for potential future use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
