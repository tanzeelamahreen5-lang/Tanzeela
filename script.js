// Wait for the DOM to fully load

document.addEventListener('DOMContentLoaded', function() {

    // Initialize animations and effects

    initPortfolio();

});

function initPortfolio() {

    // Smooth scrolling for navigation links

    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {

        link.addEventListener('click', smoothScroll);

    });

    

    // Animate elements when they come into view

    const animatedElements = document.querySelectorAll('.project-card, .skill, .social-link');

    createObserver(animatedElements, 'fade-in');

    

    // Add hover effect to project cards

    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {

        card.addEventListener('mouseenter', enhanceCard);

        card.addEventListener('mouseleave', resetCard);

    });

    

    // Add typing effect to the hero text

    typeWriter();

    

    // Add pulse animation to CTA button

    const ctaButton = document.querySelector('.cta-button');

    setInterval(() => {

        ctaButton.classList.add('pulse');

        setTimeout(() => {

            ctaButton.classList.remove('pulse');

        }, 1000);

    }, 5000);

}

// Smooth scrolling function

function smoothScroll(e) {

    e.preventDefault();

    const targetId = this.getAttribute('href');

    const targetElement = document.querySelector(targetId);

    const navHeight = document.querySelector('.navbar').offsetHeight;

    const targetPosition = targetElement.offsetTop - navHeight;

    

    window.scrollTo({

        top: targetPosition,

        behavior: 'smooth'

    });

}

// Intersection Observer for scroll animations

function createObserver(elements, animationClass) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add(animationClass);

                observer.unobserve(entry.target);

            }

        });

    }, { threshold: 0.1 });

    

    elements.forEach(element => {

        observer.observe(element);

    });

}

// Card hover effects

function enhanceCard() {

    this.style.transform = 'translateY(-10px) scale(1.02)';

    this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.2)';

}

function resetCard() {

    this.style.transform = 'translateY(0) scale(1)';

    this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';

}

// Typewriter effect for the hero text

function typeWriter() {

    const textElement = document.querySelector('.animated-text');

    const originalText = textElement.textContent;

    textElement.textContent = '';

    let i = 0;

    

    function type() {

        if (i < originalText.length) {

            textElement.textContent += originalText.charAt(i);

            i++;

            setTimeout(type, 100);

        }

    }

    

    // Start typing after a short delay

    setTimeout(type, 500);

}

// Add CSS for fade-in animation

const style = document.createElement('style');

style.textContent = `

    .fade-in {

        animation: fadeIn 1s ease forwards;

    }

    

    @keyframes fadeIn {

        from {

            opacity: 0;

            transform: translateY(20px);

        }

        to {

            opacity: 1;

            transform: translateY(0);

        }

    }

    

    .pulse {

        animation: pulse 1s;

    }

    

    @keyframes pulse {

        0% { transform: scale(1); }

        50% { transform: scale(1.05); }

        100% { transform: scale(1); }

    }

`;

document.head.appendChild(style);