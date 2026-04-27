document.addEventListener("DOMContentLoaded", () => {
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    if (!mobileToggle || !navLinks) return; // prevent errors

    const spans = mobileToggle.querySelectorAll('span');

    mobileToggle.addEventListener('click', () => {
        const isOpened = navLinks.classList.toggle('active');

        // Accessibility
        mobileToggle.setAttribute('aria-expanded', isOpened);

        // Animate hamburger
        if (isOpened) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
        } else {
            spans.forEach(s => s.style.transform = 'none');
            spans[1].style.opacity = '1';
        }
    });

    // Close menu on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');

            spans.forEach(s => s.style.transform = 'none');
            spans[1].style.opacity = '1';

            mobileToggle.setAttribute('aria-expanded', false);
        });
    });
});
// Timeline Scroll Animation
document.addEventListener("DOMContentLoaded", function() {
    const observerOptions = {
        threshold: 0.15, // Triggers when 15% of the item is visible
        rootMargin: "0px 0px -50px 0px" // Slight offset for better feel
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                // Optional: Stop observing after it shows once
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const items = document.querySelectorAll('.timeline-item');
    items.forEach(item => {
        observer.observe(item);
    });
});

const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    aboutObserver.observe(el);
});
document.addEventListener("DOMContentLoaded", function() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add a small delay for each item in the grid for a "wave" effect
                setTimeout(() => {
                    entry.target.classList.add('show');
                }, index * 50); 
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-item').forEach(el => {
        observer.observe(el);
    });
});