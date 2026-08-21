document.addEventListener('DOMContentLoaded', () => {
    // Glow Orb tracking mouse movement
    const orb = document.getElementById('glow-orb');
    
    document.addEventListener('mousemove', (e) => {
        // Request animation frame for smoother performance
        requestAnimationFrame(() => {
            orb.style.left = `${e.clientX}px`;
            orb.style.top = `${e.clientY}px`;
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Perfectly match image height to text content height
    const heroContent = document.querySelector('.hero-content');
    const heroImg = document.querySelector('.hero-image img');
    if (heroContent && heroImg) {
        const matchHeight = () => {
            if (window.innerWidth > 900) {
                heroImg.style.height = `${heroContent.offsetHeight}px`;
            } else {
                heroImg.style.height = 'auto'; // Reset on mobile layout
            }
        };
        // Run once on load and on every window resize
        matchHeight();
        window.addEventListener('resize', matchHeight);
    }
});
