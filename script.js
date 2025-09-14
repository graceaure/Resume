document.addEventListener('DOMContentLoaded', () => {
    // Modal functionality
    const contactBtn = document.getElementById('contactBtn');
    const contactModal = document.getElementById('contactModal');
    const closeModal = document.querySelector('.close-modal');

    if (contactBtn && contactModal && closeModal) {
        contactBtn.addEventListener('click', () => {
            contactModal.style.display = 'flex';
        });

        closeModal.addEventListener('click', () => {
            contactModal.style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            if (e.target === contactModal) {
                contactModal.style.display = 'none';
            }
        });
    }

    // Form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! I will get back to you soon.');
            contactForm.reset();
            if (contactModal) {
                contactModal.style.display = 'none';
            }
        });
    }

    // Smooth scroll to About section when About button is clicked
    const aboutBtn = document.getElementById('aboutBtn');
    const aboutSection = document.getElementById('about');

    if (aboutBtn && aboutSection) {
        aboutBtn.addEventListener('click', () => {
            aboutSection.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Smooth scroll for nav buttons (Work Exp, Education, Skills, Projects, Contact)
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Animate skills on scroll
    const skills = document.querySelectorAll('.skill');

    function animateSkills() {
        skills.forEach((skill, index) => {
            setTimeout(() => {
                skill.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    skill.style.transform = 'scale(1)';
                }, 300);
            }, index * 100);
        });
    }

    // Animate skills when they come into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkills();
            }
        });
    }, { threshold: 0.5 });

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        observer.observe(skillsSection);
    }
});
