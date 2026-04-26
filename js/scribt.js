// تغيير خلفية القائمة عند التمرير للأسفل
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = '#0f0f0f';
        navbar.style.padding = '10px 8%';
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
    } else {
        navbar.style.background = 'transparent';
        navbar.style.padding = '20px 8%';
    }
});

const observerOptions = {
    threshold: 0.2 // سيبدأ التأثير عندما يظهر 20% من القسم على الشاشة
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // إضافة فئة active للكروت بداخل القسم
            const cards = entry.target.querySelectorAll('.dest-card');
            cards.forEach(card => card.classList.add('active'));
        }
    });
}, observerOptions);

// نطلب من المراقب مراقبة قسم الوجهات
observer.observe(document.querySelector('.destinations'));


const counters = document.querySelectorAll('.counter');
const speed = 200; // سرعة العداد

const startCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target + "+";
            }
        };
        updateCount();
    });
};

// تفعيل العداد عند التمرير باستخدام Observer السابق
const statsSection = document.querySelector('.stats');
const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        startCounters();
        statsObserver.unobserve(statsSection); // يعمل مرة واحدة فقط
    }
}, { threshold: 0.5 });

statsObserver.observe(statsSection);