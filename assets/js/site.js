(function () {
    const toggle = document.querySelector('#toggle');
    const nav = document.querySelector('nav');

    function menu(on) {
        if (!nav || !toggle) return;
        nav.classList.toggle('open', on);
        toggle.setAttribute('aria-expanded', on ? 'true' : 'false');
        toggle.textContent = on ? 'Close ×' : 'Menu ☰';
    }

    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            menu(!nav.classList.contains('open'));
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && nav.classList.contains('open')) {
                menu(false);
                toggle.focus();
            }
        });
    }

    const sound = new Audio('assets/sound/quack.mp3');
    document.querySelectorAll('.float, .logo img').forEach(function (el) {
        el.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            sound.currentTime = 0;
            sound.play().catch(function () {});
            el.animate(
                [{ rotate: '0deg' }, { rotate: '-14deg' }, { rotate: '8deg' }, { rotate: '0deg' }],
                300
            );
        });
    });

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!reduced.matches && window.matchMedia('(pointer: fine)').matches) {
        document.addEventListener('pointermove', function (e) {
            document.body.style.setProperty('--dx', (e.clientX / innerWidth - 0.5) * 24 + 'px');
            document.body.style.setProperty('--dy', (e.clientY / innerHeight - 0.5) * 16 + 'px');
        });
    }

    function markActiveNav() {
        var path = (window.location.pathname.split('/').pop() || 'index.html');
        if (path === '' || path === '/') path = 'index.html';
        if (path === 'product.html') path = 'my-work.html';
        document.querySelectorAll('header nav a').forEach(function (a) {
            var href = (a.getAttribute('href') || '').replace(/^.*\//, '');
            if (href === path) a.setAttribute('aria-current', 'page');
            else a.removeAttribute('aria-current');
        });
    }

    const belt = document.querySelector('.marquee');
    if (belt) {
        const track = belt.firstElementChild;
        let x = 0;
        let last = 0;
        let stamp = 0;
        let velocity = 0;
        let pointer = null;
        let until = 0;
        let prev = 0;

        function draw() {
            const first = track && track.firstElementChild;
            const w = first ? first.offsetWidth : 0;
            if (!w) return;
            x = (x % w - w) % w;
            track.style.transform = 'translate3d(' + x + 'px,0,0)';
        }

        function tick(t) {
            const dt = Math.min(40, t - prev);
            prev = t;
            if (pointer === null && !reduced.matches) {
                if (Math.abs(velocity) > 0.006) {
                    x += velocity * dt;
                    velocity *= Math.pow(0.95, dt / 16);
                    until = t + 3000;
                } else if (t > until) {
                    x -= dt * 0.024 * Math.min(1, (t - until) / 700);
                }
                draw();
            }
            requestAnimationFrame(tick);
        }

        belt.addEventListener('pointerdown', function (e) {
            if (pointer !== null || e.button !== 0) return;
            pointer = e.pointerId;
            belt.setPointerCapture(pointer);
            last = e.clientX;
            stamp = e.timeStamp;
            velocity = 0;
            belt.classList.add('dragging');
        });
        belt.addEventListener('pointermove', function (e) {
            if (pointer !== e.pointerId) return;
            const dx = e.clientX - last;
            x += dx;
            velocity = Math.max(-3, Math.min(3, dx / Math.max(1, e.timeStamp - stamp)));
            last = e.clientX;
            stamp = e.timeStamp;
            draw();
        });
        function release(e) {
            if (pointer !== e.pointerId) return;
            if (e.timeStamp - stamp > 90 || e.type === 'pointercancel') velocity = 0;
            pointer = null;
            until = performance.now() + 3000;
            belt.classList.remove('dragging');
        }
        belt.addEventListener('pointerup', release);
        belt.addEventListener('pointercancel', release);
        belt.addEventListener('lostpointercapture', release);
        belt.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                e.preventDefault();
                x += e.key === 'ArrowRight' ? -110 : 110;
                velocity = 0;
                until = performance.now() + 3000;
                draw();
            }
        });
        requestAnimationFrame(tick);
    }

    function sectionUrl(hash) {
        return location.pathname + location.search + hash;
    }

    function initCaseTimeline() {
        const rail = document.querySelector('.reading aside');
        if (!rail || rail.dataset.ready === '1') return;
        const links = [...rail.querySelectorAll('a')];
        const panels = [...document.querySelectorAll('.article section')];
        const pager = document.querySelector('.pager');
        if (!links.length || !panels.length || !pager) return;
        rail.dataset.ready = '1';

        links.slice(1).forEach(function (link) {
            const line = document.createElement('span');
            line.className = 'connector';
            line.setAttribute('aria-hidden', 'true');
            link.before(line);
        });

        function show(i, move) {
            if (i < 0) i = 0;
            if (i >= links.length) i = links.length - 1;
            links.forEach(function (a, j) {
                if (j === i) a.setAttribute('aria-current', 'step');
                else a.removeAttribute('aria-current');
                if (panels[j]) panels[j].hidden = j !== i;
            });
            pager.replaceChildren();
            [i - 1, i + 1].forEach(function (j) {
                if (!links[j]) return;
                const a = document.createElement('a');
                a.href = sectionUrl(links[j].hash);
                a.className = j > i ? 'forward' : 'back';
                a.textContent = j > i ? links[j].textContent + ' →' : '← ' + links[j].textContent;
                pager.append(a);
            });
            const rect = links[i].getBoundingClientRect();
            const box = rail.getBoundingClientRect();
            rail.scrollLeft += rect.left - box.left - (box.width - rect.width) / 2;
            if (move) {
                links[i].focus({ preventScroll: true });
                rail.parentElement.scrollIntoView({ block: 'start', behavior: 'instant' });
            }
        }

        function index() {
            const i = links.findIndex(function (a) { return a.hash === location.hash; });
            return i < 0 ? 0 : i;
        }

        function onRailClick(e) {
            const a = e.target.closest('a');
            if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            const jump = this === pager || rail.getBoundingClientRect().top < 0 || rail.getBoundingClientRect().top > innerHeight * 0.44;
            history.pushState(null, '', sectionUrl(a.hash));
            show(index(), jump);
        }

        rail.addEventListener('click', onRailClick);
        pager.addEventListener('click', onRailClick);

        rail.addEventListener('keydown', function (e) {
            const i = links.indexOf(document.activeElement);
            if (i < 0) return;
            const map = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: links.length - 1 };
            const j = map[e.key];
            if (j === undefined || !links[j]) return;
            e.preventDefault();
            links[j].focus({ preventScroll: true });
            links[j].click();
        });

        window.addEventListener('popstate', function () {
            show(index(), true);
        });

        show(index());
        if (location.hash) {
            window.addEventListener('load', function () {
                show(index(), true);
            });
        }
    }

    window.initCaseTimeline = initCaseTimeline;

    document.addEventListener('DOMContentLoaded', function () {
        markActiveNav();
        initCaseTimeline();
        if (location.search === '?menu=1' && innerWidth <= 760) menu(true);
    });
})();
