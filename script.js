// Initialize Lucide Icons
lucide.createIcons();

// ── Mobile Menu Toggle ──────────────────────────────
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
});

// ── Contact Form ────────────────────────────────────
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for reaching out! We will get back to you soon.');
        contactForm.reset();
    });
}

// ── Mouse Reactive Background ───────────────────────
const cursorGlow = document.getElementById('cursor-glow');
const orb1 = document.getElementById('orb-1');
const orb2 = document.getElementById('orb-2');
const orb3 = document.getElementById('orb-3');

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

// Lerp helper
function lerp(start, end, factor) {
    return start + (end - start) * factor;
}

// Current smoothed positions for each orb
let o1x = 0, o1y = 0;
let o2x = 0, o2y = 0;
let o3x = 0, o3y = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Cursor glow follows instantly
    cursorGlow.style.left = mouseX + 'px';
    cursorGlow.style.top = mouseY + 'px';
    cursorGlow.style.opacity = '1';
});

document.addEventListener('mouseleave', () => {
    cursorGlow.style.opacity = '0';
});

// Smooth orb animation loop
function animateOrbs() {
    const cx = (mouseX / window.innerWidth - 0.5);
    const cy = (mouseY / window.innerHeight - 0.5);

    // Each orb moves at a different depth/speed for parallax feel
    o1x = lerp(o1x, cx * 60, 0.04);
    o1y = lerp(o1y, cy * 60, 0.04);

    o2x = lerp(o2x, cx * -40, 0.03);
    o2y = lerp(o2y, cy * -40, 0.03);

    o3x = lerp(o3x, cx * 80, 0.025);
    o3y = lerp(o3y, cy * 80, 0.025);

    orb1.style.transform = `translate(${o1x}px, ${o1y}px)`;
    orb2.style.transform = `translate(${o2x}px, ${o2y}px)`;
    orb3.style.transform = `translate(${o3x}px, ${o3y}px)`;

    requestAnimationFrame(animateOrbs);
}

animateOrbs();
