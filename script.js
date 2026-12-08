document.addEventListener('DOMContentLoaded', () => {
    function checkBusinessStatus() {
        const statusElement = document.getElementById('store-status');
        if (!statusElement) return;

        const now = new Date();
        const day = now.getDay();
        const hour = now.getHours();
        const minute = now.getMinutes();
        const currentTime = hour * 60 + minute;

        const openTime = 10 * 60;           
        const lastOrderTime = 18 * 60 + 30; 
        const closeTime = 19 * 60;          

        if (day === 2) {
            statusElement.innerHTML = '<span class="status-badge closed">🔴 今日公休 (每週二)</span>';
        } else if (currentTime >= openTime && currentTime < lastOrderTime) {
            statusElement.innerHTML = '<span class="status-badge open">🟢 營業中 (今日營業至 19:00)</span>';
        } else if (currentTime >= lastOrderTime && currentTime < closeTime) {
            statusElement.innerHTML = '<span class="status-badge warning">🟡 營業中 (已過最後點餐 18:30)</span>';
        } else {
            statusElement.innerHTML = '<span class="status-badge closed">🔴 休息中 (營業時間 10:00–19:00)</span>';
        }
    }
    checkBusinessStatus();

    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    const navLinks = document.querySelectorAll('.nav-links a, .hero .btn-primary');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            menuItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeIn 0.4s ease';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
