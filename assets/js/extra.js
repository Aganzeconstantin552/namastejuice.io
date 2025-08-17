    // Animation compteurs stats
    function animateCounter(el, target) {
        let count = 0;
        const step = Math.ceil(target / 60);
        function update() {
            count += step;
            if (count > target) count = target;
            el.innerText = count.toLocaleString();
            if (count < target) requestAnimationFrame(update);
        }
        update();
    }
    const stats = document.querySelectorAll('.chiffre');
    let statsAnimated = false;
    function checkStats() {
        if (statsAnimated) return;
        const section = document.querySelector('.stats-section');
        if (section && section.getBoundingClientRect().top < window.innerHeight - 60) {
            stats.forEach(function(el) {
                animateCounter(el, parseInt(el.getAttribute('data-target')));
            });
            statsAnimated = true;
        }
    }
    window.addEventListener('scroll', checkStats);
    checkStats();
// Lazy loading des images et bouton retour en haut
window.addEventListener('DOMContentLoaded', function() {
    // Lazy loading pour toutes les images
    document.querySelectorAll('img').forEach(function(img) {
        img.setAttribute('loading', 'lazy');
    });

    // Apparition au scroll
    const revealEls = document.querySelectorAll('.reveal');
    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        revealEls.forEach(function(el) {
            const top = el.getBoundingClientRect().top;
            if (top < windowHeight - 60) {
                el.classList.add('visible');
            }
        });
    }
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // Accordéon FAQ
    document.querySelectorAll('.faq h3').forEach(function(q) {
        q.style.cursor = 'pointer';
        q.addEventListener('click', function() {
            const p = q.nextElementSibling;
            if (p.style.display === 'block') {
                p.style.display = 'none';
            } else {
                p.style.display = 'block';
            }
        });
        // Masquer par défaut
        const p = q.nextElementSibling;
        if (p && p.tagName === 'P') p.style.display = 'none';
    });

    // Parallax sur la bannière hero
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            hero.style.backgroundPositionY = (window.scrollY * 0.4) + 'px';
        });
    }

    // Carrousel galerie (si galerie présente)
    const galerie = document.querySelector('.images-galerie');
    if (galerie && galerie.children.length > 3) {
        let idx = 0;
        setInterval(function() {
            for (let i = 0; i < galerie.children.length; i++) {
                galerie.children[i].style.display = 'none';
            }
            for (let i = 0; i < 3; i++) {
                let showIdx = (idx + i) % galerie.children.length;
                galerie.children[showIdx].style.display = 'inline-block';
            }
            idx = (idx + 1) % galerie.children.length;
        }, 2500);
    }

    // Animation boutons
    document.querySelectorAll('button, .cta').forEach(function(btn) {
        btn.addEventListener('mousedown', function() {
            btn.classList.add('btn-anim');
        });
        btn.addEventListener('mouseup', function() {
            btn.classList.remove('btn-anim');
        });
        btn.addEventListener('mouseleave', function() {
            btn.classList.remove('btn-anim');
        });
    });

    // Bouton retour en haut
    const btn = document.createElement('button');
    btn.innerText = '↑';
    btn.id = 'btn-top';
    btn.title = 'Retour en haut';
    btn.style.display = 'none';
    document.body.appendChild(btn);
    btn.addEventListener('click', function() {
        window.scrollTo({top: 0, behavior: 'smooth'});
    });
    window.addEventListener('scroll', function() {
        btn.style.display = window.scrollY > 300 ? 'block' : 'none';
    });
});
