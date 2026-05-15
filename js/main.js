/**
 * Main JavaScript file for Rotana Studios UI
 */

// Import data if needed (for specific pages)
// Note: In a real app without a bundler, you might need full paths or a different approach,
// but since we are using ES modules in the browser, these relative paths should work if served correctly.
// import { films } from '../data/films.js';
// import { news } from '../data/news.js';

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    renderHeader();
    renderFooter();
    setupMobileMenu();
    setupScrollEffect();
    detectActiveLink();
    setupScrollReveal();
}

/**
 * Shared Header Markup
 */
function renderHeader() {
    const header = document.getElementById('header');
    if (!header) return;
    
    header.innerHTML = `
        <header class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 lg:px-12 flex justify-between items-center" id="main-header">
            <!-- Logo -->
            <div class="flex items-center space-x-4 space-x-reverse">
                <a href="index.html" class="text-primary font-extrabold text-2xl tracking-tighter flex items-center">
                    <span class="ml-2 uppercase">Rotana</span>
                    <span class="text-white font-light uppercase">Studios</span>
                </a>
            </div>

            <!-- Desktop Nav -->
            <nav class="hidden lg:flex items-center space-x-8 space-x-reverse text-sm font-bold uppercase tracking-widest" id="main-nav">
                <a href="index.html" class="nav-link hover:text-primary transition-colors py-2">الرئيسية</a>
                <a href="about.html" class="nav-link hover:text-primary transition-colors py-2">عن الشركة</a>
                <a href="services.html" class="nav-link hover:text-primary transition-colors py-2">خدماتنا</a>
                <a href="library.html" class="nav-link hover:text-primary transition-colors py-2">مكتبة الأفلام</a>
                <a href="news.html" class="nav-link hover:text-primary transition-colors py-2">الأخبار</a>
                <a href="contact.html" class="nav-link hover:text-primary transition-colors py-2">اتصل بنا</a>
            </nav>

            <!-- Actions -->
            <div class="flex items-center space-x-6 space-x-reverse">
                <button class="hidden md:block text-white hover:text-primary transition-colors">
                    <i class="fas fa-search text-xl"></i>
                </button>
                <button class="lg:hidden text-white" id="menu-toggle">
                    <i class="fas fa-bars text-2xl"></i>
                </button>
            </div>

            <!-- Mobile Menu Overlay -->
            <div id="mobile-menu" class="fixed inset-0 bg-black z-[60] flex flex-col items-center justify-center space-y-8 text-2xl font-bold transform translate-x-full transition-transform duration-500 lg:hidden">
                <button id="menu-close" class="absolute top-6 right-6 text-white hover:text-primary transition-colors">
                    <i class="fas fa-times text-4xl"></i>
                </button>
                <a href="index.html" class="mobile-nav-link hover:text-primary transition">الرئيسية</a>
                <a href="about.html" class="mobile-nav-link hover:text-primary transition">عن الشركة</a>
                <a href="services.html" class="mobile-nav-link hover:text-primary transition">خدماتنا</a>
                <a href="library.html" class="mobile-nav-link hover:text-primary transition">مكتبة الأفلام</a>
                <a href="news.html" class="mobile-nav-link hover:text-primary transition">الأخبار</a>
                <a href="contact.html" class="mobile-nav-link hover:text-primary transition">اتصل بنا</a>
            </div>
        </header>
    `;
}

/**
 * Shared Footer Markup
 */
function renderFooter() {
    const footer = document.getElementById('footer');
    if (!footer) return;

    footer.innerHTML = `
        <footer class="bg-[#050505] pt-24 pb-12 px-6 lg:px-24 border-t border-gray-900">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
                <!-- Brand & Description -->
                <div class="space-y-8">
                    <div class="text-primary font-extrabold text-3xl tracking-tighter uppercase">
                        Rotana <span class="text-white font-light">Studios</span>
                    </div>
                    <p class="text-gray-400 leading-relaxed text-lg">
                        رؤية سينمائية عربية رائدة، تدمج بين الأصالة والابتكار لتقديم محتوى إبداعي يتخطى الحدود.
                    </p>
                    <div class="flex space-x-6 space-x-reverse">
                        <a href="#" class="text-gray-500 hover:text-primary transition-all text-xl"><i class="fab fa-facebook-f"></i></a>
                        <a href="#" class="text-gray-500 hover:text-primary transition-all text-xl"><i class="fab fa-twitter"></i></a>
                        <a href="#" class="text-gray-500 hover:text-primary transition-all text-xl"><i class="fab fa-instagram"></i></a>
                        <a href="#" class="text-gray-500 hover:text-primary transition-all text-xl"><i class="fab fa-youtube"></i></a>
                    </div>
                </div>

                <!-- Navigation -->
                <div>
                    <h4 class="text-white font-bold text-xl mb-10 relative inline-block">
                        تصفح الموقع
                        <span class="absolute -bottom-3 right-0 w-12 h-1 bg-primary"></span>
                    </h4>
                    <ul class="space-y-5 text-gray-400 text-lg">
                        <li><a href="index.html" class="hover:text-primary transition">الرئيسية</a></li>
                        <li><a href="about.html" class="hover:text-primary transition">من نحن</a></li>
                        <li><a href="library.html" class="hover:text-primary transition">مكتبة الأفلام</a></li>
                        <li><a href="services.html" class="hover:text-primary transition">خدماتنا</a></li>
                    </ul>
                </div>

                <!-- Support -->
                <div>
                    <h4 class="text-white font-bold text-xl mb-10 relative inline-block">
                        الدعم الفني
                        <span class="absolute -bottom-3 right-0 w-12 h-1 bg-primary"></span>
                    </h4>
                    <ul class="space-y-5 text-gray-400 text-lg">
                        <li><a href="contact.html" class="hover:text-primary transition">اتصل بنا</a></li>
                        <li><a href="privacy.html" class="hover:text-primary transition">سياسة الخصوصية</a></li>
                        <li><a href="terms.html" class="hover:text-primary transition">الشروط والأحكام</a></li>
                    </ul>
                </div>

                <!-- Contact Info Placeholder -->
                <div>
                    <h4 class="text-white font-bold text-xl mb-10 relative inline-block">
                        تواصل معنا
                        <span class="absolute -bottom-3 right-0 w-12 h-1 bg-primary"></span>
                    </h4>
                    <ul class="space-y-5 text-gray-400 text-lg">
                        <li class="flex items-center space-x-3 space-x-reverse">
                            <i class="fas fa-map-marker-alt text-primary"></i>
                            <span>دبي، الإمارات العربية المتحدة</span>
                        </li>
                        <li class="flex items-center space-x-3 space-x-reverse">
                            <i class="fas fa-envelope text-primary"></i>
                            <span>info@rotanastudios.com</span>
                        </li>
                        <li class="flex items-center space-x-3 space-x-reverse">
                            <i class="fas fa-phone-alt text-primary"></i>
                            <span>+971 4 XXX XXXX</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div class="pt-10 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
                <p>© 2024 روتانا ستوديوز. جميع الحقوق محفوظة.</p>
                <div class="mt-6 md:mt-0 flex space-x-6 space-x-reverse">
                    <span class="hover:text-white transition cursor-pointer">العربية</span>
                    <span class="hover:text-white transition cursor-pointer">English</span>
                </div>
            </div>
        </footer>
    `;
}

/**
 * Mobile Menu Logic
 */
function setupMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const close = document.getElementById('menu-close');
    const menu = document.getElementById('mobile-menu');
    
    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            menu.classList.remove('translate-x-full');
            document.body.style.overflow = 'hidden';
        });
    }
    
    if (close && menu) {
        close.addEventListener('click', () => {
            menu.classList.add('translate-x-full');
            document.body.style.overflow = 'auto';
        });
    }

    // Close menu on link click
    const links = document.querySelectorAll('.mobile-nav-link');
    links.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.add('translate-x-full');
            document.body.style.overflow = 'auto';
        });
    });
}

/**
 * Header Scroll Effect
 */
function setupScrollEffect() {
    const header = document.getElementById('main-header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('glass', 'py-3');
            header.classList.remove('py-4');
        } else {
            header.classList.remove('glass', 'py-3');
            header.classList.add('py-4');
        }
    });
}

/**
 * Active Navigation Link Detection
 */
function detectActiveLink() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.classList.add('text-primary');
            link.classList.remove('text-gray-400');
        }
    });
}

/**
 * Scroll Reveal using IntersectionObserver
 */
function setupScrollReveal() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));
}
