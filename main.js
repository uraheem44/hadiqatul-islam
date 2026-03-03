// GSAP Animations
document.addEventListener('DOMContentLoaded', () => {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Initial Hero Animation
    const heroTl = gsap.timeline();
    heroTl.to('.reveal-text', {
        opacity: 1,
        y: 0,
        duration: 1.5,
        stagger: 0.3,
        ease: 'expo.out'
    }).from('.hero-btns', {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'expo.out'
    }, '-=1');

    // Floating Effect for Hero elements
    gsap.to('.hero-content', {
        y: 20,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    // Section Titles Reveal with Scale and Fade
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            scale: 0.8,
            y: 50,
            duration: 1.2,
            ease: 'expo.out'
        });
    });

    // Course Cards Animation with Stagged Reveal
    gsap.set('.course-card', { opacity: 0, y: 50 });
    gsap.to('.course-card', {
        scrollTrigger: {
            trigger: '.course-grid',
            start: 'top 85%'
        },
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out'
    });

    // Stats Counter Animation
    gsap.utils.toArray('.stat-num').forEach(num => {
        const target = parseInt(num.innerText);
        gsap.from(num, {
            scrollTrigger: {
                trigger: num,
                start: 'top 90%'
            },
            innerText: 0,
            duration: 2,
            snap: { innerText: 1 },
            ease: 'power3.out'
        });
    });

    // Feature Items Staggered Reveal
    gsap.from('.feature-item', {
        scrollTrigger: {
            trigger: '.features',
            start: 'top 80%'
        },
        opacity: 0,
        x: 50,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out'
    });

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
            gsap.to(nav, { backgroundColor: 'rgba(253, 253, 253, 0.95)', duration: 0.3 });
        } else {
            nav.classList.remove('scrolled');
            gsap.to(nav, { backgroundColor: 'transparent', duration: 0.3 });
        }
    });

    // Custom Cursor with trailing effect
    const cursor = document.querySelector('.cursor');
    const cursorInner = document.createElement('div');
    cursorInner.className = 'cursor-inner';
    cursor.appendChild(cursorInner);

    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.3,
            ease: 'power3.out'
        });
        gsap.to(cursorInner, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1,
            ease: 'power3.out'
        });
    });

    // Magnetic Button Effect
    const magneticBtns = document.querySelectorAll('.btn-primary, .btn-secondary, .course-card');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(btn, {
                x: x * 0.2,
                y: y * 0.2,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.3)'
            });
        });
    });

    // Interaction Hover states
    document.querySelectorAll('a, button, .course-card').forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(cursor, { scale: 3, backgroundColor: 'rgba(197, 160, 89, 0.15)', borderWidth: '1px' });
        });
        link.addEventListener('mouseleave', () => {
            gsap.to(cursor, { scale: 1, backgroundColor: 'transparent', borderWidth: '2px' });
        });
    });

    // Smooth Scroll for Nav Links
    document.querySelectorAll('.nav-links a, .hero-btns a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetContent = document.querySelector(targetId);
            if (targetContent) {
                window.scrollTo({
                    top: targetContent.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
