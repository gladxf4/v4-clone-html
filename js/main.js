document.addEventListener('DOMContentLoaded', () => {

    // Mobile Menu Toggle
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIconLines = menuBtn?.querySelectorAll('div');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');

            // Animate hamburger to close icon
            const isOpen = !mobileMenu.classList.contains('hidden');
            if (isOpen) {
                if (menuIconLines) {
                    menuIconLines[0].classList.add('rotate-45', 'translate-y-1.5');
                    menuIconLines[1].classList.add('opacity-0');
                    menuIconLines[2].classList.add('-rotate-45', '-translate-y-1.5');
                }
                menuBtn.classList.add('bg-purple-500');
            } else {
                if (menuIconLines) {
                    menuIconLines[0].classList.remove('rotate-45', 'translate-y-1.5');
                    menuIconLines[1].classList.remove('opacity-0');
                    menuIconLines[2].classList.remove('-rotate-45', '-translate-y-1.5');
                }
                menuBtn.classList.remove('bg-purple-500');
            }
        });
    }

    // Sidenav Toggle (for contact, etc.)
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const sidenav = document.getElementById('sidenav');
    const sidenavOverlay = document.getElementById('sidenav-overlay');
    const closeSidenavBtn = document.getElementById('close-sidenav-btn');

    function openSidenav() {
        if (sidenav && sidenavOverlay) {
            sidenav.classList.add('active');
            sidenavOverlay.classList.add('active');
        }
    }

    function closeSidenav() {
        if (sidenav && sidenavOverlay) {
            sidenav.classList.remove('active');
            sidenavOverlay.classList.remove('active');
        }
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', openSidenav);
    }

    if (closeSidenavBtn) {
        closeSidenavBtn.addEventListener('click', closeSidenav);
    }

    if (sidenavOverlay) {
        sidenavOverlay.addEventListener('click', closeSidenav);
    }

    // Typewriter Effect
    const typewriterElement = document.getElementById('typewriter-text');
    if (typewriterElement) {
        const textToType = "Snipe. Win!";
        let i = 0;
        let isDeleting = false;

        function typeWriter() {
            const currentSpeed = isDeleting ? 50 : 70;

            if (!isDeleting && i < textToType.length) {
                typewriterElement.textContent += textToType.charAt(i);
                i++;
                setTimeout(typeWriter, currentSpeed);
            } else if (!isDeleting && i === textToType.length) {
                return;
            }
        }

        typeWriter();
    }

    const faqButtons = document.querySelectorAll('.faq-button');
    faqButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const content = btn.nextElementSibling;
            const icon = btn.querySelector('svg');

            if (content.style.maxHeight) {
                content.style.maxHeight = null;
                if (icon) icon.style.transform = 'rotate(0deg)';
            } else {
                document.querySelectorAll('.faq-content').forEach(el => el.style.maxHeight = null);
                document.querySelectorAll('.faq-button svg').forEach(el => el.style.transform = 'rotate(0deg)');

                content.style.maxHeight = content.scrollHeight + "px";
                if (icon) icon.style.transform = 'rotate(180deg)';
            }
        });
    });
});
