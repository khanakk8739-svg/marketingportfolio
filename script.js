// -----------------------------------------------------------------
// Digital Marketing Portfolio - Micro-Interactions & Animations
// -----------------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. TYPING EFFECT IN HERO SECTION
    const typingText = document.querySelector(".typing-text");
    const roles = ["Paid Ads Expert", "SEO Strategist", "Social Media Marketer"];
    
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeWriterEffect() {
        if (!typingText) return; // safety check
        
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            // Remove a character
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Add a character
            typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        // Determine typing speed (erasing is faster)
        let typeSpeed = isDeleting ? 40 : 100;

        // Word completed entirely
        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = 2000; // Pause at the end before erasing
            isDeleting = true;
        } 
        // Word erased entirely
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length; // Move to next word
            typeSpeed = 500; // Small pause before new word starts
        }

        setTimeout(typeWriterEffect, typeSpeed);
    }
    
    // Start typing effect
    typeWriterEffect();


    // 2. STICKY NAVBAR WITH BLUR SCROLL EFFECT
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });


    // 3. MOBILE HAMBURGER MENU TOGGLE
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");
    
    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            
            // Toggle FontAwesome Icon inside Menu Hamburger
            const icon = hamburger.querySelector("i");
            if (navLinks.classList.contains("active")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark"); // close icon
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");  // menu icon
            }
        });
    }

    // Close menu when link is clicked on mobile
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            if (navLinks.classList.contains("active")) {
                hamburger.click();
            }
        });
    });


    // 4. SCROLL REVEAL ANIMATIONS USING INTERSECTION OBSERVER
    const revealElements = document.querySelectorAll(
        ".reveal-up, .reveal-left, .reveal-right, .reveal-scale"
    );
    
    const revealOptions = {
        threshold: 0.15,               // Trigger when 15% of element is visible
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before hitting the bottom
    };
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            // Add 'active' class to trigger CSS transition
            entry.target.classList.add("active");
            
            // Stop observing once animated
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));


    // 5. ANIMATED STATS COUNTER ON SCROLL
    const counters = document.querySelectorAll(".counter");
    
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetEl = entry.target;
                const finalTarget = parseInt(targetEl.getAttribute("data-target"), 10);
                
                let currentValue = 0;
                // Determine increment step based on total difference
                const increment = finalTarget / 50; 

                const updateCounter = () => {
                    currentValue += increment;
                    
                    if (currentValue < finalTarget) {
                        targetEl.innerText = Math.ceil(currentValue);
                        requestAnimationFrame(updateCounter); // smooth framerate loop
                    } else {
                        targetEl.innerText = finalTarget; // Cap exactly at target
                    }
                };
                
                updateCounter();
                observer.unobserve(targetEl); // only run once
            }
        });
    }, { threshold: 0.5 }); // Trigger when 50% visible

    counters.forEach(counter => counterObserver.observe(counter));


    // 6. SMOOTH SCROLLING FOR IN-PAGE ANCHORS
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === "#") return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                const headerOffset = 80; // offset for fixed sticky nav
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // 7. BASIC FORM VALIDATION & UI FEEDBACK
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault(); // Prevent actual submission refresh
            
            const submitBtn = contactForm.querySelector("button[type='submit']");
            const btnTextContainer = submitBtn.querySelector(".btn-text");
            const originalTextHTML = btnTextContainer.innerHTML;
            
            // Loading State
            btnTextContainer.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
            submitBtn.style.opacity = "0.8";
            submitBtn.disabled = true;

            // Simulate Network Request
            setTimeout(() => {
                // Success State
                btnTextContainer.innerHTML = 'Sent Successfully <i class="fa-solid fa-check"></i>';
                submitBtn.style.background = "#22c55e"; // Success green
                submitBtn.style.opacity = "1";
                
                // Reset form fields
                contactForm.reset();
                
                // Revert to normal state after 3.5s
                setTimeout(() => {
                    btnTextContainer.innerHTML = originalTextHTML;
                    submitBtn.style.background = ""; // Reset to CSS default
                    submitBtn.disabled = false;
                }, 3500);
            }, 1800);
        });
    }
});
