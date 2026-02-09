// GoClean Mobile-First Landing Page Script - UPDATED
document.addEventListener('DOMContentLoaded', function() {
    console.log('GoClean Mobile-First Page Loaded 🧹');
    
    // ===== LOADING ANIMATION =====
    function initLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        const mainContent = document.querySelector('main');
        
        if (!loadingScreen) {
            // Create loading screen if not exists
            const loadingHTML = `
                <div id="loading-screen">
                    <div class="loading-logo">
                        <span>GC</span>
                    </div>
                    <div class="loading-spinner"></div>
                    <p class="text-white mt-4 font-medium text-lg">Loading GoClean...</p>
                </div>
            `;
            document.body.insertAdjacentHTML('afterbegin', loadingHTML);
        }
        
        // Hide loading screen after page loads
        window.addEventListener('load', function() {
            setTimeout(() => {
                loadingScreen.classList.add('fade-out');
                mainContent.classList.add('page-transition');
                
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 500);
            }, 1000); // Minimum loading time for better UX
        });
    }
    
    // ===== FLOATING WHATSAPP BUTTON =====
    function initWhatsAppFloat() {
        // Create WhatsApp float container
        const whatsappHTML = `
            <div id="whatsapp-float">
                <a href="tel:+6281234567890" class="whatsapp-btn call" aria-label="Hubungi GoClean">
                    <i class="fas fa-phone"></i>
                </a>
                <a href="https://wa.me/6281234567890" target="_blank" class="whatsapp-btn chat" aria-label="Chat via WhatsApp">
                    <i class="fab fa-whatsapp"></i>
                    <div class="whatsapp-badge">!</div>
                </a>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', whatsappHTML);
        
        const whatsappFloat = document.getElementById('whatsapp-float');
        const callBtn = document.querySelector('.whatsapp-btn.call');
        
        // Show/hide call button based on scroll
        let lastScrollTop = 0;
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > lastScrollTop) {
                // Scrolling down
                callBtn.classList.remove('show');
            } else {
                // Scrolling up
                if (scrollTop > 300) {
                    callBtn.classList.add('show');
                }
            }
            
            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        });
        
        // Add click animation
        document.querySelectorAll('.whatsapp-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                this.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);
                
                // Track conversion (simulated)
                if (this.classList.contains('chat')) {
                    console.log('WhatsApp conversion tracked');
                }
            });
        });
    }
    
    // ===== SMOOTH SCROLLING ENHANCEMENT =====
    function initSmoothScrolling() {
        // Override default smooth scroll for better control
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    // Calculate offset based on device
                    const offset = window.innerWidth < 768 ? 80 : 100;
                    
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;
                    
                    // Smooth scroll with easing
                    const startPosition = window.pageYOffset;
                    const distance = targetPosition - startPosition;
                    const duration = 800;
                    let startTime = null;
                    
                    function animation(currentTime) {
                        if (startTime === null) startTime = currentTime;
                        const timeElapsed = currentTime - startTime;
                        const run = ease(timeElapsed, startPosition, distance, duration);
                        window.scrollTo(0, run);
                        
                        if (timeElapsed < duration) {
                            requestAnimationFrame(animation);
                        }
                    }
                    
                    // Easing function (easeOutCubic)
                    function ease(t, b, c, d) {
                        t /= d;
                        t--;
                        return c * (t * t * t + 1) + b;
                    }
                    
                    requestAnimationFrame(animation);
                }
            });
        });
    }
    
    // ===== PARALLAX EFFECT =====
    function initParallax() {
        const heroSection = document.querySelector('#hero');
        if (!heroSection) return;
        
        // Create parallax background
        const parallaxHTML = `
            <div class="parallax-bg">
                <div class="parallax-element parallax-1"></div>
                <div class="parallax-element parallax-2"></div>
                <div class="parallax-element parallax-3"></div>
            </div>
        `;
        
        heroSection.insertAdjacentHTML('afterbegin', parallaxHTML);
        
        // Add subtle parallax on scroll
        const parallaxElements = document.querySelectorAll('.parallax-element');
        
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach((element, index) => {
                const speed = 0.2 + (index * 0.1);
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }
    
    // ===== BACK TO TOP BUTTON =====
    function initBackToTop() {
        const backToTopHTML = `
            <div id="back-to-top" aria-label="Kembali ke atas">
                <i class="fas fa-chevron-up"></i>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', backToTopHTML);
        
        const backToTopBtn = document.getElementById('back-to-top');
        
        // Show/hide button based on scroll
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });
        
        // Scroll to top on click
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ===== SCROLL PROGRESS INDICATOR =====
    function initScrollProgress() {
        const progressHTML = `<div class="scroll-progress"></div>`;
        document.body.insertAdjacentHTML('afterbegin', progressHTML);
        
        const progressBar = document.querySelector('.scroll-progress');
        
        window.addEventListener('scroll', function() {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.pageYOffset / windowHeight) * 100;
            progressBar.style.width = scrolled + '%';
        });
    }
    
    // ===== ENHANCE EXISTING FUNCTIONS =====
    
    // Enhanced Mobile Navigation Scroll Spy
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    function updateActiveNavLink() {
        let scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('text-blue-500');
                    link.classList.add('text-gray-500');
                    
                    // For bottom navigation
                    const icon = link.querySelector('i');
                    const text = link.querySelector('span');
                    
                    if (icon) icon.classList.remove('text-blue-500');
                    if (text) text.classList.remove('text-blue-500');
                    
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.remove('text-gray-500');
                        link.classList.add('text-blue-500');
                        if (icon) icon.classList.add('text-blue-500');
                        if (text) text.classList.add('text-blue-500');
                    }
                });
            }
        });
    }
    
    // Enhanced Booking Form Submission
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const service = this.querySelector('select').value;
            const date = this.querySelector('input[type="date"]').value;
            const address = this.querySelector('input[type="text"]').value;
            const notes = this.querySelector('textarea').value;
            
            // Simulate form submission
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Memproses...';
            submitBtn.disabled = true;
            
            // Add loading animation to form
            this.classList.add('opacity-75');
            
            // Simulate API call
            setTimeout(() => {
                // Create WhatsApp message
                const message = `Halo GoClean! Saya ingin booking jasa cleaning:\n\n` +
                               `Layanan: ${getServiceName(service)}\n` +
                               `Tanggal: ${date}\n` +
                               `Alamat: ${address}\n` +
                               (notes ? `Catatan: ${notes}\n` : '') +
                               `\nSaya dapat info dari website.`;
                
                const encodedMessage = encodeURIComponent(message);
                const whatsappUrl = `https://wa.me/6281234567890?text=${encodedMessage}`;
                
                // Redirect to WhatsApp
                window.open(whatsappUrl, '_blank');
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                this.classList.remove('opacity-75');
                
                // Reset form
                bookingForm.reset();
                
                // Show success notification
                showNotification('Booking berhasil! Anda akan diarahkan ke WhatsApp.', 'success');
                
            }, 1500);
        });
    }
    
    function getServiceName(value) {
        const services = {
            'home': 'Home Cleaning',
            'office': 'Office Cleaning',
            'deep': 'Deep Cleaning',
            'move': 'Move-in/out Cleaning'
        };
        return services[value] || value;
    }
    
    // Enhanced Notification System
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 p-4 rounded-xl shadow-xl transform transition-all duration-300 ${
            type === 'success' ? 'bg-green-500 text-white' : 
            type === 'error' ? 'bg-red-500 text-white' : 
            'bg-blue-500 text-white'
        } animate__animated animate__fadeInRight`;
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'} mr-3 text-lg"></i>
                <span>${message}</span>
                <button class="ml-4 text-white opacity-75 hover:opacity-100" onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 5000);
    }
    
    // ===== INITIALIZE ALL FEATURES =====
    function initAllFeatures() {
        initLoadingScreen();
        initWhatsAppFloat();
        initSmoothScrolling();
        initParallax();
        initBackToTop();
        initScrollProgress();
        
        // Initialize other existing features
        initExistingFeatures();
    }
    
    function initExistingFeatures() {
        // Mobile Navigation Scroll Spy
        window.addEventListener('scroll', updateActiveNavLink);
        
        // Before/After Slider (Mobile)
        const beforeAfterContainer = document.querySelector('#beforeAfter');
        if (beforeAfterContainer && window.innerWidth < 768) {
            initTouchSlider(beforeAfterContainer);
        }
        
        // Testimonial Auto Scroll
        const testimonialContainer = document.querySelector('#testimonials');
        if (testimonialContainer && window.innerWidth < 768) {
            initTestimonialScroll(testimonialContainer);
        }
        
        // Lazy Loading Images
        initLazyLoading();
        
        // Mobile Viewport Height Fix
        initVHFix();
        
        // Add micro-interactions
        initMicroInteractions();
    }
    
    // Helper functions
    function initTouchSlider(container) {
        let isDragging = false;
        let startX = 0;
        let scrollLeft = 0;
        
        container.addEventListener('mousedown', (e) => {
            isDragging = true;
            startX = e.pageX - container.offsetLeft;
            scrollLeft = container.scrollLeft;
            container.style.cursor = 'grabbing';
        });
        
        container.addEventListener('mouseleave', () => {
            isDragging = false;
            container.style.cursor = 'grab';
        });
        
        container.addEventListener('mouseup', () => {
            isDragging = false;
            container.style.cursor = 'grab';
        });
        
        container.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
            const x = e.pageX - container.offsetLeft;
            const walk = (x - startX) * 2;
            container.scrollLeft = scrollLeft - walk;
        });
        
        // Touch support
        container.addEventListener('touchstart', (e) => {
            isDragging = true;
            startX = e.touches[0].pageX - container.offsetLeft;
            scrollLeft = container.scrollLeft;
        });
        
        container.addEventListener('touchend', () => {
            isDragging = false;
        });
        
        container.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            const x = e.touches[0].pageX - container.offsetLeft;
            const walk = (x - startX) * 2;
            container.scrollLeft = scrollLeft - walk;
        });
    }
    
    function initTestimonialScroll(container) {
        let scrollPosition = 0;
        const scrollSpeed = 1;
        const scrollDelay = 3000;
        
        function autoScrollTestimonials() {
            const gridContainer = container.querySelector('.grid');
            if (!gridContainer) return;
            
            scrollPosition += scrollSpeed;
            
            if (scrollPosition >= gridContainer.scrollWidth / 2) {
                scrollPosition = 0;
            }
            
            gridContainer.scrollLeft = scrollPosition;
            
            setTimeout(autoScrollTestimonials, 30);
        }
        
        setTimeout(autoScrollTestimonials, scrollDelay);
    }
    
    function initLazyLoading() {
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.add('loaded');
                        imageObserver.unobserve(img);
                    }
                });
            }, {
                rootMargin: '50px 0px',
                threshold: 0.1
            });
            
            lazyImages.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback
            lazyImages.forEach(img => {
                img.src = img.dataset.src;
            });
        }
    }
    
    function initVHFix() {
        function setVH() {
            let vh = window.innerHeight * 0.01;
            document.documentElement.style.setProperty('--vh', `${vh}px`);
        }
        
        setVH();
        window.addEventListener('resize', setVH);
    }
    
    function initMicroInteractions() {
        document.querySelectorAll('.card-hover, button, a[role="button"]').forEach(element => {
            element.addEventListener('touchstart', function() {
                this.classList.add('active');
            });
            
            element.addEventListener('touchend', function() {
                this.classList.remove('active');
            });
        });
        
        // Prevent zoom on double-tap for iOS
        let lastTouchEnd = 0;
        document.addEventListener('touchend', function(event) {
            const now = Date.now();
            if (now - lastTouchEnd <= 300) {
                event.preventDefault();
            }
            lastTouchEnd = now;
        }, false);
    }
    
    // ===== PERFORMANCE MONITORING =====
    window.addEventListener('load', function() {
        const loadTime = window.performance.timing.domContentLoadedEventEnd - 
                        window.performance.timing.navigationStart;
        console.log(`🚀 Page loaded in ${loadTime}ms`);
        
        // Send performance data to analytics (simulated)
        if (loadTime > 2000) {
            console.log('⚠️ Consider optimizing images and scripts');
        }
    });
    
    // ===== INITIALIZE EVERYTHING =====
    initAllFeatures();
    
    // Expose some functions globally for easy access
    window.showNotification = showNotification;
});