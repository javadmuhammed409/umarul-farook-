/* ==========================================================================
   UMARUL FAROOKH PORTFOLIO - INTERACTIVE LOGIC (JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize all core systems
    initIntroLoader();
    initCustomCursor();
    initStickyHeader();
    initMobileMenu();
    initStatsCounter();
    initScrollReveal();
    initPortfolioFilter();
    initVideoLightbox();
    initTestimonialsCarousel();
    initContactForm();
    initScrollToTop();
});

/* ==========================================================================
   1. Cinematic Intro Loader Ticker
   ========================================================================== */
function initIntroLoader() {
    const loader = document.getElementById('intro-loader');
    const numberEl = loader.querySelector('.progress-number');
    const barEl = loader.querySelector('.progress-bar-fill');
    
    if (!loader || !numberEl) return;
    
    // Enable body locking initially
    document.body.style.overflow = 'hidden';
    
    let progress = 0;
    
    // Simulate real lifelike loading increments
    const interval = setInterval(() => {
        // Varying speed increments for realistic visual feel
        let increment = 1;
        if (progress < 20) {
            increment = Math.floor(Math.random() * 4) + 2; // Fast start
        } else if (progress >= 20 && progress < 45) {
            increment = Math.floor(Math.random() * 2) + 1; // Normal pacing
        } else if (progress >= 45 && progress < 70) {
            increment = Math.random() > 0.7 ? 0 : 1; // Subtle pause / buffer simulation
        } else if (progress >= 70 && progress < 90) {
            increment = Math.floor(Math.random() * 3) + 1; // Rushes near end
        } else {
            increment = 1; // Precise final count
        }
        
        progress = Math.min(progress + increment, 100);
        
        // Format to double digits
        numberEl.textContent = progress < 10 ? '0' + progress : progress;
        
        // Update bar fill
        if (barEl) {
            barEl.style.setProperty('--fill-width', progress + '%');
            // Directly update inline rule as fallback
            const styleNode = document.createElement('style');
            styleNode.innerHTML = `.progress-bar-fill::after { width: ${progress}% !important; }`;
            document.head.appendChild(styleNode);
        }
        
        if (progress === 100) {
            clearInterval(interval);
            
            // Wait shortly, then animate preloader fading away
            setTimeout(() => {
                loader.classList.add('fade-out');
                document.body.style.overflow = ''; // Unlock scrolling
                
                // Trigger an initial check of scroll elements
                setTimeout(() => {
                    window.dispatchEvent(new Event('scroll'));
                }, 200);
            }, 600);
        }
    }, 45);
}

/* ==========================================================================
   2. Custom Magnetic Glow Cursor
   ========================================================================== */
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const cursorText = document.querySelector('.cursor-text');
    
    if (!cursor) return;
    
    // Keep cursor positions
    let cursorX = 0, cursorY = 0;
    let targetX = 0, targetY = 0;
    
    // Follow mouse position with smooth animation frames
    window.addEventListener('mousemove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
    });
    
    // Render loop using requestAnimationFrame for 60fps performance
    function renderCursor() {
        // Smooth interpolation (lerp)
        cursorX += (targetX - cursorX) * 0.15;
        cursorY += (targetY - cursorY) * 0.15;
        
        cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
        requestAnimationFrame(renderCursor);
    }
    renderCursor();
    
    // Check if touch device, disable cursor to prevent glitches on mobiles
    if (window.matchMedia('(max-width: 768px)').matches) {
        cursor.style.display = 'none';
        return;
    }
    
    // Add hover states for interactive nodes
    const clickables = document.querySelectorAll('a, button, select, input, textarea, .filter-btn');
    clickables.forEach(node => {
        node.addEventListener('mouseenter', () => {
            cursor.classList.add('clickable');
        });
        node.addEventListener('mouseleave', () => {
            cursor.classList.remove('clickable');
        });
    });
    
    // Portfolio Card specific cursor details (PLAY indicator)
    const portCards = document.querySelectorAll('.portfolio-card');
    portCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            cursor.classList.add('hovered');
            if (cursorText) {
                cursorText.textContent = 'PLAY';
            }
        });
        card.addEventListener('mouseleave', () => {
            cursor.classList.remove('hovered');
            if (cursorText) {
                cursorText.textContent = '';
            }
        });
    });
    
    // Testimonials Carousel specific cursor details (SWIPE indicator)
    const carouselTrack = document.getElementById('testimonial-slider-track');
    if (carouselTrack) {
        carouselTrack.addEventListener('mouseenter', () => {
            cursor.classList.add('hovered');
            if (cursorText) {
                cursorText.textContent = 'SWIPE';
            }
        });
        carouselTrack.addEventListener('mouseleave', () => {
            cursor.classList.remove('hovered');
            if (cursorText) {
                cursorText.textContent = '';
            }
        });
    }
}

/* ==========================================================================
   3. Sticky Header & Scroll Progress bar
   ========================================================================== */
function initStickyHeader() {
    const header = document.querySelector('.navbar-header');
    const progressBar = document.getElementById('scroll-progress');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    
    if (!header) return;
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Dynamic header background solidifying
        if (scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
        
        // Scroll progress fill calculations
        if (progressBar && docHeight > 0) {
            const scrollPercent = (scrollY / docHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        }
        
        // Navigation highlighters tracking scroll sections
        let currentSectionId = '';
        sections.forEach(sec => {
            const secTop = sec.offsetTop - 120;
            const secHeight = sec.clientHeight;
            if (scrollY >= secTop && scrollY < secTop + secHeight) {
                currentSectionId = sec.getAttribute('id');
            }
        });
        
        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + currentSectionId) {
                    link.classList.add('active');
                }
            });
        }
    });
}

/* ==========================================================================
   4. Mobile Navigation Drawer menu
   ========================================================================== */
function initMobileMenu() {
    const toggle = document.getElementById('mobile-menu-toggle');
    const menu = document.getElementById('nav-menu-container');
    const links = document.querySelectorAll('.nav-link');
    
    if (!toggle || !menu) return;
    
    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        menu.classList.toggle('active');
    });
    
    // Close mobile overlay automatically on link clicks
    links.forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            menu.classList.remove('active');
        });
    });
}

/* ==========================================================================
   5. Interactive Counters (Stats)
   ========================================================================== */
function initStatsCounter() {
    const statCards = document.querySelector('.stats-grid');
    const numbers = document.querySelectorAll('.stat-number');
    
    if (!statCards || numbers.length === 0) return;
    
    let activated = false;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Trigger when visible and not yet ran
            if (entry.isIntersecting && !activated) {
                activated = true;
                
                numbers.forEach(num => {
                    const target = parseInt(num.getAttribute('data-target'), 10);
                    let count = 0;
                    
                    // Fine-tune timing based on size of values
                    const speed = target > 20 ? Math.ceil(2000 / target) : 80;
                    
                    const counter = setInterval(() => {
                        if (target > 50) {
                            count += Math.floor(Math.random() * 3) + 1; // Varying speeds for bigger counts
                        } else {
                            count++;
                        }
                        
                        if (count >= target) {
                            num.textContent = target;
                            clearInterval(counter);
                        } else {
                            num.textContent = count;
                        }
                    }, speed);
                });
                
                // Keep observing but stop counting duplicates
                observer.unobserve(statCards);
            }
        });
    }, { threshold: 0.15 });
    
    observer.observe(statCards);
}

/* ==========================================================================
   6. Scroll-Reveal Intersection Observer
   ========================================================================== */
function initScrollReveal() {
    const revealEls = document.querySelectorAll('.scroll-reveal');
    
    if (revealEls.length === 0) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Stop tracking once revealed to lock state
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    revealEls.forEach(el => observer.observe(el));
}

/* ==========================================================================
   7. Portfolio Grid Categories Filter
   ========================================================================== */
function initPortfolioFilter() {
    const buttons = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.portfolio-card');
    const grid = document.getElementById('portfolio-items-grid');
    
    if (buttons.length === 0 || items.length === 0) return;
    
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active states
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            
            // Adjust card placements
            items.forEach(card => {
                if (filter === 'all' || card.classList.contains(filter)) {
                    // Show item
                    card.classList.remove('fade-out-item');
                    card.classList.add('fade-in-item');
                    
                    // Maintain standard masonry display styles
                    setTimeout(() => {
                        card.style.display = '';
                    }, 400);
                } else {
                    // Hide item
                    card.classList.remove('fade-in-item');
                    card.classList.add('fade-out-item');
                    
                    // Completely remove from document flow to collapse grids properly
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 400);
                }
            });
            
            // Trigger visual resize/realignments across active layouts
            setTimeout(() => {
                window.dispatchEvent(new Event('resize'));
            }, 450);
        });
    });
}

/* ==========================================================================
   8. Video Lightbox & Simulated Cinematic Player fallback
   ========================================================================== */
function initVideoLightbox() {
    const lightbox = document.getElementById('video-lightbox');
    const triggerCards = document.querySelectorAll('.portfolio-card');
    const closeBtn = document.getElementById('lightbox-close');
    
    const videoPlayer = document.getElementById('lightbox-player');
    const simulatedPlayer = document.getElementById('simulated-player');
    const driveBtn = document.getElementById('lightbox-drive-cta');
    const lightboxIframe = document.getElementById('lightbox-iframe');
    
    // Details nodes
    const tagEl = document.getElementById('lightbox-video-tag');
    const titleEl = document.getElementById('lightbox-video-title');
    const descEl = document.getElementById('lightbox-video-desc');
    
    if (!lightbox || triggerCards.length === 0 || !closeBtn) return;
    
    // Simulated software player loops
    let simInterval = null;
    let simSeconds = 0;
    const simDuration = 75; // 01:15 length
    
    triggerCards.forEach(card => {
        card.addEventListener('click', (e) => {
            const videoUrl = card.getAttribute('href');
            
            // Check if it's a placeholder (empty, '#', or starts with '#')
            if (!videoUrl || videoUrl === '#' || videoUrl.startsWith('#')) {
                e.preventDefault();
                
                const category = card.querySelector('.card-cat').textContent;
                const title = card.querySelector('h3').textContent;
                
                showComingSoonToast(category, title);
                return;
            }
            
            // Otherwise, it's a valid link. We let it naturally open in a new tab!
            // No e.preventDefault() is called.
        });
    });
    
    // Activate Simulated Cinematic Shutter software loop
    function activateSimulation(title) {
        if (videoPlayer) videoPlayer.style.display = 'none';
        if (lightboxIframe) {
            lightboxIframe.setAttribute('src', '');
            lightboxIframe.classList.add('hidden');
        }
        if (!simulatedPlayer) return;
        
        simulatedPlayer.classList.remove('hidden');
        
        // Reset variables
        clearInterval(simInterval);
        simSeconds = 0;
        
        const simBar = simulatedPlayer.querySelector('.sim-progress-bar');
        const simTimer = simulatedPlayer.querySelector('#sim-timer');
        const simPlayBtn = simulatedPlayer.querySelector('#sim-play-btn');
        const titleLabel = simulatedPlayer.querySelector('.sim-title');
        
        if (titleLabel) titleLabel.textContent = `PREVIEW: ${title.toUpperCase()}`;
        
        // Format stopwatch time
        function formatTime(s) {
            const min = Math.floor(s / 60);
            const sec = s % 60;
            return `${min < 10 ? '0' + min : min}:${sec < 10 ? '0' + sec : sec}`;
        }
        
        // Simulate playing
        let isSimPlaying = true;
        if (simPlayBtn) {
            simPlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            
            // Play pause toggle click listener
            simPlayBtn.onclick = () => {
                isSimPlaying = !isSimPlaying;
                if (isSimPlaying) {
                    simPlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
                    runTimer();
                } else {
                    simPlayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
                    clearInterval(simInterval);
                }
            };
        }
        
        function runTimer() {
            simInterval = setInterval(() => {
                simSeconds++;
                if (simSeconds > simDuration) {
                    simSeconds = 0; // Loop simulation
                }
                
                // Update text counter
                if (simTimer) {
                    simTimer.textContent = `${formatTime(simSeconds)} / ${formatTime(simDuration)}`;
                }
                
                // Update fill percent
                if (simBar) {
                    const fillPercent = (simSeconds / simDuration) * 100;
                    simBar.style.width = fillPercent + '%';
                }
            }, 1000);
        }
        
        runTimer();
    }
    
    // Close functions
    function closeLightbox() {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Unlock scrolling
        
        // Stop standard video nodes
        if (videoPlayer) {
            videoPlayer.pause();
            const source = videoPlayer.querySelector('source');
            if (source) source.setAttribute('src', '');
            videoPlayer.load();
        }
        
        // Reset iframe source
        if (lightboxIframe) {
            lightboxIframe.setAttribute('src', '');
            lightboxIframe.classList.add('hidden');
        }
        
        // Clear software simulation intervals
        clearInterval(simInterval);
        if (simulatedPlayer) simulatedPlayer.classList.add('hidden');
        if (driveBtn) driveBtn.classList.add('hidden');
    }
    
    closeBtn.addEventListener('click', closeLightbox);
    
    // Close by tapping black background space
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Handle escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
}

/* ==========================================================================
   9. Testimonials Carousel
   ========================================================================== */
function initTestimonialsCarousel() {
    const track = document.getElementById('testimonial-slider-track');
    const slides = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.indicator-dot');
    
    if (!track || slides.length === 0 || dots.length === 0) return;
    
    let currentIndex = 0;
    let autoSlideInterval = null;
    
    function moveToSlide(index) {
        // Correct overflow boundaries
        if (index >= slides.length) index = 0;
        if (index < 0) index = slides.length - 1;
        
        currentIndex = index;
        
        // Shift track container horizontally
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // Update active class indicators
        slides.forEach((slide, idx) => {
            slide.classList.remove('active');
            if (idx === currentIndex) slide.classList.add('active');
        });
        
        // Update dots highlighter
        dots.forEach((dot, idx) => {
            dot.classList.remove('active');
            if (idx === currentIndex) dot.classList.add('active');
        });
    }
    
    // Attach dot click actions
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.getAttribute('data-index'), 10);
            moveToSlide(index);
            resetAutoSlide(); // Reset timers to prevent jumps on manually selected indices
        });
    });
    
    // Auto slider loop every 6 seconds
    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            moveToSlide(currentIndex + 1);
        }, 6000);
    }
    
    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }
    
    startAutoSlide();
    
    // Add touch swipe features for tablets & mobiles
    let startX = 0;
    let endX = 0;
    
    track.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    }, { passive: true });
    
    track.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        const diff = startX - endX;
        
        if (Math.abs(diff) > 50) { // Threshold for registers
            if (diff > 0) {
                // Swipe Left (Next)
                moveToSlide(currentIndex + 1);
            } else {
                // Swipe Right (Prev)
                moveToSlide(currentIndex - 1);
            }
            resetAutoSlide();
        }
    }, { passive: true });
}

/* ==========================================================================
   10. Interactive Contact Form Mailto Compilation
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('portfolio-contact-form');
    const alertBubble = document.getElementById('form-status-alert');
    const submitBtn = document.getElementById('form-submit-btn');
    
    if (!form || !alertBubble) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop normal postbacks
        
        // Grab values
        const name = document.getElementById('form-name').value.trim();
        const email = document.getElementById('form-email').value.trim();
        const service = document.getElementById('form-service').value;
        const message = document.getElementById('form-message').value.trim();
        
        // Basic confirmation actions
        if (!name || !email || !message) return;
        
        // Disable button states during submission process
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Compiling Brief... <i class="fa-solid fa-spinner fa-spin"></i>';
        }
        
        // Trigger visual success bubble
        alertBubble.classList.remove('hidden');
        
        // Pre-compile details for a premium default Mail Client window routing
        const mailSubject = encodeURIComponent(`UF Films Brief: ${service} Request from ${name}`);
        const mailBody = encodeURIComponent(
            `Hi Umarul Farookh,\n\n` +
            `I visited your cinematic portfolio and would love to collaborate on a video project!\n\n` +
            `--- PROJECT DETAILS ---\n` +
            `• Client Name: ${name}\n` +
            `• Preferred Service: ${service}\n` +
            `• Contact Email: ${email}\n` +
            `• Message & Event Details:\n${message}\n\n` +
            `--- Compiled via Portfolio System ---`
        );
        
        const mailtoUrl = `mailto:umarulfarookh777@gmail.com?subject=${mailSubject}&body=${mailBody}`;
        
        // Simulate a smooth production timeline workflow processing wait
        setTimeout(() => {
            // Launch mail client
            window.location.href = mailtoUrl;
            
            // Clear form values
            form.reset();
            
            // Restore buttons
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Send Cinematic Brief <i class="fa-solid fa-arrow-right"></i>';
            }
            
            // Fade out alert after 5 seconds
            setTimeout(() => {
                alertBubble.classList.add('hidden');
            }, 5000);
            
        }, 1500);
    });
}

/* ==========================================================================
   11. Scroll to Top Floating Button
   ========================================================================== */
function initScrollToTop() {
    const btn = document.getElementById('float-scroll-top-btn');
    
    if (!btn) return;
    
    window.addEventListener('scroll', () => {
        // Toggle button presence on scrolling heights
        if (window.scrollY > 400) {
            btn.classList.remove('hidden');
        } else {
            btn.classList.add('hidden');
        }
    });
    
    btn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ==========================================================================
   12. Premium Glassmorphic "Coming Soon" Toast Notification
   ========================================================================== */
function showComingSoonToast(category, title) {
    // Check if an existing toast is present
    let existingToast = document.querySelector('.premium-toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create toast container
    const toast = document.createElement('div');
    toast.className = 'premium-toast';
    
    // Build internal HTML structure
    toast.innerHTML = `
        <div class="toast-glow"></div>
        <div class="toast-icon">
            <i class="fa-solid fa-clock-rotate-left"></i>
        </div>
        <div class="toast-content">
            <h4>${category.toUpperCase()} • COMING SOON</h4>
            <h3>${title}</h3>
            <p>Umarul Farookh is finalizing this cinematic edit. Stay tuned!</p>
        </div>
        <div class="toast-close">
            <i class="fa-solid fa-xmark"></i>
        </div>
    `;
    
    // Append to body
    document.body.appendChild(toast);
    
    // Trigger animation in the next tick
    setTimeout(() => {
        toast.classList.add('active');
    }, 10);
    
    // Close button handler
    const closeBtn = toast.querySelector('.toast-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            toast.classList.remove('active');
            setTimeout(() => {
                toast.remove();
            }, 500);
        });
    }
    
    // Auto-dismiss after 4.5 seconds
    setTimeout(() => {
        if (toast && toast.parentNode) {
            toast.classList.remove('active');
            setTimeout(() => {
                if (toast && toast.parentNode) {
                    toast.remove();
                }
            }, 500);
        }
    }, 4500);
}
