document.addEventListener('DOMContentLoaded', () => {
    // --- Page Load Sequence Animation (Hero Section) ---
    const initAnimations = () => {
        const header = document.querySelector('header');
        const locationLabel = document.querySelector('.location-label');
        const headingLines = document.querySelectorAll('.main-heading span.line-content');
        const description = document.querySelector('.hero-description');
        const ctaGroup = document.querySelector('.cta-group');
        const videoWrapper = document.querySelector('.video-wrapper');
        const founderCard = document.querySelector('.founder-card');
        const statItems = document.querySelectorAll('.hero-container .stat-item');
        const scrollIndicator = document.querySelector('.scroll-indicator');

        // Staggered trigger timings (ms)
        setTimeout(() => header?.classList.add('animate-in'), 100);
        setTimeout(() => locationLabel?.classList.add('animate-in'), 300);
        
        headingLines.forEach((line, index) => {
            setTimeout(() => line?.classList.add('animate-in'), 450 + (index * 150));
        });

        setTimeout(() => description?.classList.add('animate-in'), 800);
        setTimeout(() => ctaGroup?.classList.add('animate-in'), 950);
        setTimeout(() => videoWrapper?.classList.add('animate-in'), 1100);
        setTimeout(() => founderCard?.classList.add('animate-in'), 1250);
        
        statItems.forEach((stat, index) => {
            setTimeout(() => {
                stat.classList.add('animate-in');
            }, 1400 + (index * 100));
        });

        setTimeout(() => scrollIndicator?.classList.add('animate-in'), 1800);
    };

    // --- Header Scroll Behavior ---
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Video Controls & Interactions ---
    const video = document.getElementById('promo-video');
    const videoContainer = document.querySelector('.video-wrapper');
    const playBtn = document.getElementById('play-btn');
    const muteBtn = document.getElementById('mute-btn');

    // SVG icons for swapping
    const playIcon = `<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>`;
    const pauseIcon = `<svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;
    const muteIcon = `<svg viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM12 4L9.91 6.09 12 8.18V4zm-8 4v8h4l5 5V3L8 8H4zm17.5 4c0 3.32-2.11 6.16-5.08 7.22l1.42 1.42C21.08 19.16 23 15.81 23 12c0-4.74-2.85-8.81-6.92-10.58l-1.42 1.42C18.15 4.09 21.5 7.66 21.5 12z"/></svg>`;
    const unmuteIcon = `<svg viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM4 9v6h4l5 5V4L8 9H4z"/></svg>`;

    const togglePlay = (e) => {
        if (e) e.stopPropagation(); 
        if (video.paused) {
            video.play()
                .then(() => {
                    playBtn.innerHTML = pauseIcon;
                    playBtn.setAttribute('title', 'Pause Reel');
                })
                .catch(err => console.log("Video play blocked: ", err));
        } else {
            video.pause();
            playBtn.innerHTML = playIcon;
            playBtn.setAttribute('title', 'Play Reel');
        }
    };

    const toggleMute = (e) => {
        if (e) e.stopPropagation();
        video.muted = !video.muted;
        if (video.muted) {
            muteBtn.innerHTML = unmuteIcon;
            muteBtn.setAttribute('title', 'Unmute Reel');
        } else {
            muteBtn.innerHTML = muteIcon;
            muteBtn.setAttribute('title', 'Mute Reel');
        }
    };

    if (playBtn && video) playBtn.addEventListener('click', togglePlay);
    if (muteBtn && video) muteBtn.addEventListener('click', toggleMute);
    if (videoContainer && video) {
        videoContainer.addEventListener('click', (e) => {
            if (!e.target.closest('.control-btn')) {
                togglePlay(e);
            }
        });
    }

    // --- Universal Scroll Reveal system ---
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Reveal once
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- Unified Stats Counter Logic ---
    const counterElements = document.querySelectorAll('.stat-number, .stat-num');
    const animatedElements = new Set();

    const startCounterAnimation = (counter) => {
        if (animatedElements.has(counter)) return;
        animatedElements.add(counter);

        const targetVal = parseInt(counter.getAttribute('data-target'), 10);
        const suffix = counter.getAttribute('data-suffix') || '';
        const duration = 2000; // 2 seconds
        const frameRate = 50; 
        const totalFrames = duration / (1000 / frameRate);
        const increment = targetVal / totalFrames;
        let currentVal = 0;

        const timer = setInterval(() => {
            currentVal += increment;
            if (currentVal >= targetVal) {
                counter.textContent = targetVal + suffix;
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(currentVal) + suffix;
            }
        }, 1000 / frameRate);
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounterAnimation(entry.target);
            }
        });
    }, { threshold: 0.1 });

    counterElements.forEach(counter => counterObserver.observe(counter));

    // --- Section 6: Project Categorized Filtering ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active style from all filter buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const categoryFilter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (categoryFilter === 'all' || cardCategory === categoryFilter) {
                    card.classList.remove('hide');
                    // Add micro-animation for reveal
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(15px)';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                    }, 50);
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    // --- Section 8: Timeline Scroll-in Activations ---
    const processSection = document.querySelector('.process-timeline-container');
    const processSteps = document.querySelectorAll('.process-step');
    const lineFill = document.querySelector('.process-line-fill');

    if (processSection) {
        const processObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                // Fill connecting horizontal line
                if (lineFill) lineFill.style.width = '100%';

                // Activate steps sequentially
                processSteps.forEach((step, index) => {
                    setTimeout(() => {
                        step.classList.add('active');
                    }, index * 250); // Stagger step indicators
                });
                processObserver.unobserve(processSection);
            }
        }, { threshold: 0.3 });

        processObserver.observe(processSection);
    }


    // --- Section 11: FAQ Accordions ---
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        const answer = item.querySelector('.faq-answer');

        header.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');

            // Close all open FAQs
            faqItems.forEach(i => {
                i.classList.remove('open');
                i.querySelector('.faq-answer').style.maxHeight = '0px';
            });

            if (!isOpen) {
                item.classList.add('open');
                // Dynamically allocate scrollHeight for fluid animations
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // --- Section 13: Forms Submission Actions ---
    const contactForm = document.getElementById('company-contact-form');
    const formSuccessMsg = document.querySelector('.form-success-msg');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop standard redirect

            const submitBtn = document.getElementById('btn-submit-inquiry');
            const originalBtnText = submitBtn ? submitBtn.innerText : "Submit Inquiry";

            if (submitBtn) {
                submitBtn.innerText = "SENDING...";
                submitBtn.disabled = true;
            }

            // Get form values
            const name = document.getElementById('form-name').value;
            const phone = document.getElementById('form-phone').value;
            const email = document.getElementById('form-email').value;
            const projectType = document.getElementById('form-type').value;
            const budget = document.getElementById('form-budget').value;
            const location = document.getElementById('form-loc').value;
            const message = document.getElementById('form-desc').value;

            // Submit via FormSubmit AJAX
            fetch("https://formsubmit.co/ajax/rakeshvanjara2000@gmail.com", {
                method: "POST",
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    "Full Name": name,
                    "Phone Number": phone,
                    "Email Address": email,
                    "Project Type": projectType,
                    "Budget Range": budget,
                    "Project Location": location,
                    "Message / Project Parameters": message,
                    "_subject": "New Inquiry - O'Mishti Infrastructure"
                })
            })
            .then(response => response.json())
            .then(data => {
                if (submitBtn) {
                    submitBtn.innerText = originalBtnText;
                    submitBtn.disabled = false;
                }
                
                // Show Success window
                if (formSuccessMsg) {
                    formSuccessMsg.style.display = 'block';
                }
                contactForm.reset(); // Clear inputs

                // Auto-hide success message after 7 seconds
                setTimeout(() => {
                    if (formSuccessMsg) {
                        formSuccessMsg.style.display = 'none';
                    }
                }, 7000);
            })
            .catch(error => {
                console.error("Error submitting form:", error);
                if (submitBtn) {
                    submitBtn.innerText = originalBtnText;
                    submitBtn.disabled = false;
                }
                alert("There was an error sending your inquiry. Please try again or contact us directly at rakeshvanjara2000@gmail.com.");
            });
        });
    }

    // --- Section 14: Career Apply Button Actions ---
    const applyButtons = document.querySelectorAll('.btn-job-apply');
    const projectDescField = document.getElementById('form-desc');
    const projectTypeField = document.getElementById('form-type');

    applyButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const jobTitle = btn.getAttribute('data-job');
            if (projectDescField) {
                projectDescField.value = `Hello, I am interested in applying for the "${jobTitle}" position. Please find my credentials attached during our initial call.`;
            }
            if (projectTypeField) {
                const option = Array.from(projectTypeField.options).find(opt => opt.value === 'management' || opt.value === 'other');
                if (option) {
                    projectTypeField.value = option.value;
                }
            }
            // Scroll smoothly to contact form
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // --- Mobile Menu Toggle & Navigation Drawer ---
    const mainHeader = document.getElementById('main-header');
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const navBackdrop = document.getElementById('nav-backdrop');
    const dropdownTriggers = document.querySelectorAll('.dropdown-trigger');

    if (mobileNavToggle) {
        mobileNavToggle.addEventListener('click', () => {
            const isOpened = mainHeader.classList.toggle('nav-open');
            mobileNavToggle.setAttribute('aria-expanded', isOpened);
            
            // Prevent body scrolling when menu is open
            if (isOpened) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }

    if (navBackdrop) {
        navBackdrop.addEventListener('click', () => {
            mainHeader.classList.remove('nav-open');
            if (mobileNavToggle) {
                mobileNavToggle.setAttribute('aria-expanded', 'false');
            }
            document.body.style.overflow = '';
            
            // Collapse any active dropdowns inside the menu
            document.querySelectorAll('.nav-dropdown-wrapper').forEach(wrapper => {
                wrapper.classList.remove('active');
            });
        });
    }

    // Handle parent dropdown toggle on mobile
    dropdownTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            // Only run on mobile viewport
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const parent = trigger.parentElement;
                
                // Toggle active class on parent
                const isActive = parent.classList.toggle('active');
                
                // Close other dropdowns
                dropdownTriggers.forEach(otherTrigger => {
                    if (otherTrigger !== trigger) {
                        otherTrigger.parentElement.classList.remove('active');
                    }
                });
            }
        });
    });

    // Close nav drawer on link click
    const navItems = document.querySelectorAll('.nav-links a:not(.dropdown-trigger)');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                mainHeader.classList.remove('nav-open');
                if (mobileNavToggle) {
                    mobileNavToggle.setAttribute('aria-expanded', 'false');
                }
                document.body.style.overflow = '';
                
                // Collapse any active dropdowns
                document.querySelectorAll('.nav-dropdown-wrapper').forEach(wrapper => {
                    wrapper.classList.remove('active');
                });
            }
        });
    });

    // Start Hero load sequence
    initAnimations();
});
