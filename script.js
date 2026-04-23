/**
 * DÜŞLER BAHÇESİ ÇİÇEKÇİ - ANA JAVASCRIPT DOSYASI
 * Modern, Etkileşimli ve Animasyonlu İşlevler
 */

// ==================== DOM YÜKLENDİĞİNDE ÇALIŞTIR ====================
document.addEventListener('DOMContentLoaded', function() {
    // Tüm modülleri başlat
    initHeader();
    initMobileMenu();
    initScrollAnimations();
    initCounters();
    initTestimonialSlider();
    initProductFilters();
    initContactForm();
    initScrollTop();
    initSmoothScroll();
    initParallax();
});

// ==================== HEADER SCROLL EFEKTİ ====================
function initHeader() {
    const header = document.getElementById('header');
    
    if (!header) return;
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Scroll durumuna göre header'a class ekle/çıkar
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// ==================== MOBİL MENÜ ====================
function initMobileMenu() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = navMenu ? navMenu.querySelectorAll('.nav-link') : [];
    
    if (!mobileToggle || !navMenu) return;
    
    // Menü aç/kapat
    mobileToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });
    
    // Link tıklayınca menüyü kapat
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });
    
    // Dışarı tıklayınca menüyü kapat
    document.addEventListener('click', function(e) {
        if (!mobileToggle.contains(e.target) && !navMenu.contains(e.target)) {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    });
}

// ==================== SCROLL ANIMATION ====================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    if (animatedElements.length === 0) return;
    
    // Intersection Observer ayarları
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const delay = element.getAttribute('data-delay') || 0;
                
                setTimeout(() => {
                    element.classList.add('animated');
                }, delay);
                
                // Bir kez çalıştır
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(el => observer.observe(el));
}

// ==================== SAYAÇ ANİMASYONU ====================
function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    
    if (counters.length === 0) return;
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    const duration = 2000; // 2 saniye
    const step = target / (duration / 16); // 60fps
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        
        if (current >= target) {
            element.textContent = formatNumber(target);
            clearInterval(timer);
        } else {
            element.textContent = formatNumber(Math.floor(current));
        }
    }, 16);
}

function formatNumber(num) {
    return num.toLocaleString('tr-TR');
}

// ==================== YORUM SLIDER ====================
function initTestimonialSlider() {
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.slider-dots .dot');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    
    if (cards.length === 0) return;
    
    let currentIndex = 0;
    const totalCards = cards.length;
    let autoSlideInterval;
    
    // Kart göster
    function showCard(index) {
        cards.forEach((card, i) => {
            card.classList.remove('active');
            if (dots[i]) dots[i].classList.remove('active');
        });
        
        cards[index].classList.add('active');
        if (dots[index]) dots[index].classList.add('active');
        
        currentIndex = index;
    }
    
    // Sonraki kart
    function nextCard() {
        const next = (currentIndex + 1) % totalCards;
        showCard(next);
    }
    
    // Önceki kart
    function prevCard() {
        const prev = (currentIndex - 1 + totalCards) % totalCards;
        showCard(prev);
    }
    
    // Otomatik slide
    function startAutoSlide() {
        autoSlideInterval = setInterval(nextCard, 5000); // 5 saniyede bir
    }
    
    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }
    
    // Event listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            prevCard();
            stopAutoSlide();
            startAutoSlide();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            nextCard();
            stopAutoSlide();
            startAutoSlide();
        });
    }
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            showCard(index);
            stopAutoSlide();
            startAutoSlide();
        });
    });
    
    // Başlat
    startAutoSlide();
    
    // Hover durumunda durdur
    const slider = document.querySelector('.testimonials-slider');
    if (slider) {
        slider.addEventListener('mouseenter', stopAutoSlide);
        slider.addEventListener('mouseleave', startAutoSlide);
    }
}

// ==================== ÜRÜN FİLTRELEME ====================
function initProductFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    if (filterBtns.length === 0) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Aktif buton stili
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Ürünleri filtrele
            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    // Animasyon için
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        card.style.transition = 'all 0.4s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ==================== İLETİŞİM FORMU ====================
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Form verilerini al
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Validasyon
        if (!data.name || !data.phone || !data.message) {
            showNotification('Lütfen zorunlu alanları doldurun.', 'error');
            return;
        }
        
        if (!data.privacy) {
            showNotification('Lütfen KVKK onayını işaretleyin.', 'error');
            return;
        }
        
        // Telefon validasyonu (Türkiye formatı)
        const phoneRegex = /^(05|5)[0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9]$/;
        const cleanPhone = data.phone.replace(/\s/g, '').replace(/^0/, '');
        
        if (!phoneRegex.test('0' + cleanPhone)) {
            showNotification('Lütfen geçerli bir telefon numarası girin.', 'error');
            return;
        }
        
        // Başarılı mesaj
        showNotification('Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.', 'success');
        
        // Formu temizle
        form.reset();
        
        // Gerçek uygulamada burada AJAX/Fetch isteği gönderilir
        console.log('Form verileri:', data);
    });
}

// Bildirim göster
function showNotification(message, type = 'info') {
    // Mevcut bildirimleri temizle
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(n => n.remove());
    
    // Yeni bildirim oluştur
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // Stil ekle
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196f3'};
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 16px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideInRight 0.4s ease;
        max-width: 400px;
    `;
    
    // İçerik stili
    const content = notification.querySelector('.notification-content');
    content.style.cssText = `
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 0.95rem;
    `;
    
    // Kapat butonu stili
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 4px;
        opacity: 0.8;
        transition: opacity 0.3s;
    `;
    
    closeBtn.addEventListener('mouseenter', () => closeBtn.style.opacity = '1');
    closeBtn.addEventListener('mouseleave', () => closeBtn.style.opacity = '0.8');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.4s ease forwards';
        setTimeout(() => notification.remove(), 400);
    });
    
    // Animasyon keyframes ekle
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Otomatik kapat
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.4s ease forwards';
            setTimeout(() => notification.remove(), 400);
        }
    }, 5000);
}

// ==================== YUKARI ÇIK BUTONU ====================
function initScrollTop() {
    const scrollTopBtn = document.getElementById('scrollTop');
    
    if (!scrollTopBtn) return;
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==================== SMOOTH SCROLL ====================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==================== PARALLAX EFEKTİ ====================
function initParallax() {
    const hero = document.querySelector('.hero');
    
    if (!hero) return;
    
    // Sadece masaüstünde parallax
    if (window.matchMedia('(pointer: coarse)').matches) return;
    
    const flowers = hero.querySelectorAll('.floating-flowers .flower');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;
        
        flowers.forEach((flower, index) => {
            const speed = (index + 1) * 0.1;
            flower.style.transform = `translateY(${rate * speed}px) rotate(${scrolled * 0.05}deg)`;
        });
    });
}

// ==================== EK İNTERAKTİF ÖZELLİKLER ====================

// Sepete ekle butonları
document.addEventListener('click', function(e) {
    if (e.target.closest('.btn-add-cart')) {
        const btn = e.target.closest('.btn-add-cart');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<i class="fas fa-check"></i> Eklendi!';
        btn.style.background = '#4caf50';
        btn.style.color = 'white';
        
        showNotification('Ürün sepete eklendi!', 'success');
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.style.color = '';
        }, 2000);
    }
    
    // Favori butonları
    if (e.target.closest('.action-btn')) {
        const btn = e.target.closest('.action-btn');
        const icon = btn.querySelector('i');
        
        if (icon.classList.contains('far')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            btn.style.background = '#e91e63';
            btn.style.color = 'white';
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            btn.style.background = '';
            btn.style.color = '';
        }
    }
});

// Arama butonu
document.addEventListener('DOMContentLoaded', function() {
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const searchTerm = prompt('Ne aramak istiyorsunuz?');
            if (searchTerm && searchTerm.trim() !== '') {
                showNotification(`"${searchTerm}" için arama yapılıyor...`, 'info');
            }
        });
    }
});

// ==================== PERFORMANS OPTİMİZASYONU ====================

// Resim lazy loading
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
});

// Debounce fonksiyonu (performans için)
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Resize event'ini debounce et
const handleResize = debounce(function() {
    // Mobil menü açıkken resize olursa
    if (window.innerWidth > 768) {
        const mobileToggle = document.getElementById('mobileToggle');
        const navMenu = document.getElementById('navMenu');
        
        if (mobileToggle && navMenu) {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    }
}, 250);

window.addEventListener('resize', handleResize);

// ==================== ERİŞİLEBİLİRLİK ====================

// Klavye navigasyonu
document.addEventListener('keydown', function(e) {
    // Escape ile menüyü kapat
    if (e.key === 'Escape') {
        const mobileToggle = document.getElementById('mobileToggle');
        const navMenu = document.getElementById('navMenu');
        
        if (mobileToggle && navMenu && navMenu.classList.contains('active')) {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    }
});

// Focus trap için mobil menü
document.addEventListener('keydown', function(e) {
    const navMenu = document.getElementById('navMenu');
    
    if (navMenu && navMenu.classList.contains('active') && e.key === 'Tab') {
        const focusableElements = navMenu.querySelectorAll(
            'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
        );
        
        const firstFocusable = focusableElements[0];
        const lastFocusable = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey && document.activeElement === firstFocusable) {
            e.preventDefault();
            lastFocusable.focus();
        } else if (!e.shiftKey && document.activeElement === lastFocusable) {
            e.preventDefault();
            firstFocusable.focus();
        }
    }
});

// ==================== SERVICE WORKER KAYDI (PWA DESTEĞİ) ====================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Gerçek uygulamada service worker dosyası oluşturulmalı
        // navigator.serviceWorker.register('/sw.js');
    });
}

// ==================== CONSOLE LOG ====================
console.log('%c🌸 Düşler Bahçesi Çiçekçi', 'font-size: 24px; font-weight: bold; color: #e91e63;');
console.log('%cWeb sitemizi ziyaret ettiğiniz için teşekkür ederiz!', 'font-size: 14px; color: #666;');
