document.addEventListener('DOMContentLoaded', function () {
    // Tabs (UX/UI)
    const tabs = [...document.querySelectorAll('[role="tab"]')];
    function selectTab(tab) {
        tabs.forEach(t => {
            const on = t === tab;
            t.setAttribute('aria-selected', on);
            t.tabIndex = on ? 0 : -1;
            document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
        });
    }
    tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => selectTab(tab));
        tab.addEventListener('keydown', e => {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
            const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
            selectTab(next);
            next.focus();
        });
    });

    // Highlight the current section in the nav
    const links = [...document.querySelectorAll('.nav-links a')];
    const spy = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            links.forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === '#' + entry.target.id));
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(a => {
        const section = document.querySelector(a.getAttribute('href'));
        if (section) spy.observe(section);
    });

    document.getElementById('year').textContent = new Date().getFullYear();
});