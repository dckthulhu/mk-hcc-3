/* Motion stays separate from source copy and the site's navigation logic. */
(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const meaningStates = new WeakMap();
    const bioAnimations = new WeakMap();

    function meaningState(panel) {
        if (!meaningStates.has(panel)) {
            const paragraphs = Array.from(panel.querySelectorAll('p'), (paragraph) => {
                const text = paragraph.textContent;
                paragraph.classList.add('meaning-copy');
                const reserve = document.createElement('span');
                reserve.className = 'meaning-copy-reserve';
                reserve.textContent = text;
                reserve.setAttribute('aria-hidden', 'true');
                const accessible = document.createElement('span');
                accessible.className = 'sr-only';
                accessible.textContent = text;
                const writing = document.createElement('span');
                writing.className = 'meaning-copy-writing';
                writing.setAttribute('aria-hidden', 'true');
                paragraph.replaceChildren(reserve, accessible, writing);
                return { text, writing };
            });
            meaningStates.set(panel, { paragraphs, version: 0, frame: null, open: false });
        }
        return meaningStates.get(panel);
    }

    function revealMeaning(panel) {
        const state = meaningState(panel);
        if (state.open) return;
        state.open = true;
        state.version++;
        state.animation?.cancel();
        cancelAnimationFrame(state.frame);
        panel.classList.remove('is-revealing');
        state.paragraphs.forEach(({ writing, text }) => writing.textContent = reduced.matches ? text : '');
        // Restart the title rule only on a fresh opening, not when a hover is pinned.
        void panel.offsetWidth;
        panel.classList.add('is-revealing');
        if (reduced.matches || !panel.animate) return;
        state.animation = panel.animate(
            [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
            { duration: 340, easing: 'cubic-bezier(.22,1,.36,1)' });
        const start = performance.now() + 780;
        const total = state.paragraphs.reduce((sum, p) => sum + p.text.length, 0);
        const write = (now) => {
            let available = reduced.matches ? total : Math.max(0, Math.floor((now - start) * .23));
            const complete = available >= total;
            state.paragraphs.forEach(({ writing, text }) => {
                writing.textContent = text.slice(0, available);
                available = Math.max(0, available - text.length);
            });
            if (!complete && state.open) state.frame = requestAnimationFrame(write);
        };
        state.frame = requestAnimationFrame(write);
    }

    function hideMeaning(panel) {
        const state = meaningState(panel);
        if (panel.hidden && !state.open) return;
        state.open = false;
        const version = ++state.version;
        cancelAnimationFrame(state.frame);
        state.animation?.cancel();
        if (reduced.matches || !panel.animate) { panel.hidden = true; return; }
        state.animation = panel.animate([{ opacity: 1 }, { opacity: 0 }],
            { duration: 150, easing: 'ease-out', fill: 'forwards' });
        state.animation.finished.then(() => {
            if (state.version === version) {
                panel.hidden = true;
                state.animation.cancel();
            }
        }).catch(() => {});
    }

    function openBio(modal) {
        bioAnimations.get(modal)?.cancel();
        if (reduced.matches || !modal.animate) return;
        const animation = modal.animate([{ opacity: 0 }, { opacity: 1 }],
            { duration: 300, easing: 'ease-out' });
        bioAnimations.set(modal, animation);
        modal.querySelector('.modal-content')?.animate(
            [{ transform: 'translateY(4px)' }, { transform: 'none' }],
            { duration: 360, easing: 'cubic-bezier(.22,1,.36,1)' });
    }

    function closeBio(modal, finish) {
        bioAnimations.get(modal)?.cancel();
        if (reduced.matches || !modal?.animate) { finish(); return; }
        const animation = modal.animate([{ opacity: 1 }, { opacity: 0 }],
            { duration: 180, easing: 'ease-out', fill: 'forwards' });
        bioAnimations.set(modal, animation);
        animation.finished.then(() => { finish(); animation.cancel(); }).catch(() => {});
    }

    function setupMarquee(container) {
        const track = container.querySelector('.marquee-content');
        if (!track || !track.animate) return;
        const control = document.querySelector('#partner-logo-motion');
        const label = control?.querySelector('.marquee-toggle-label');
        let animation;
        let duration;
        let distance;
        let targetRate = 1;
        let frame;
        let hovering = false;
        let focused = false;
        let paused = false;
        let visible = true;
        const updateTarget = () => {
            targetRate = paused || focused || !visible || document.hidden ? 0 : hovering ? .24 : 1;
            cancelAnimationFrame(frame);
            if (!animation) return;
            if (targetRate === 0) {
                animation.updatePlaybackRate(0);
                return;
            }
            const approach = () => {
                if (!animation) return;
                const rate = animation.playbackRate + (targetRate - animation.playbackRate) * .12;
                const done = Math.abs(rate - targetRate) < .005;
                // Playback-rate changes preserve the current time/position, unlike duration changes.
                animation.updatePlaybackRate(done ? targetRate : rate);
                if (!done) frame = requestAnimationFrame(approach);
            };
            frame = requestAnimationFrame(approach);
        };
        const rebuild = () => {
            if (reduced.matches) {
                animation?.cancel();
                animation = null;
                cancelAnimationFrame(frame);
                container.classList.remove('is-running');
                if (control) control.hidden = true;
                return;
            }
            container.scrollLeft = 0;
            container.classList.add('is-running');
            if (control) control.hidden = false;
            const width = track.scrollWidth / 2;
            if (!width || (animation && width === distance)) return;
            const phase = animation && duration ? (animation.currentTime % duration) / duration : 0;
            animation?.cancel();
            cancelAnimationFrame(frame);
            distance = width;
            duration = distance / 70 * 1000;
            animation = track.animate(
                [{ transform: 'translateX(0)' }, { transform: 'translateX(-' + distance + 'px)' }],
                { duration, iterations: Infinity, easing: 'linear' });
            animation.currentTime = phase * duration;
            updateTarget();
        };
        const togglePause = () => {
            if (!animation) return;
            paused = !paused;
            if (control) control.dataset.paused = String(paused);
            if (label) label.textContent = paused ? 'Resume logos' : 'Pause logos';
            updateTarget();
        };
        control?.addEventListener('click', togglePause);
        container.addEventListener('pointerenter', (event) => {
            if (event.pointerType === 'touch') return;
            hovering = true;
            updateTarget();
        });
        container.addEventListener('pointerleave', () => { hovering = false; updateTarget(); });
        container.addEventListener('focusin', () => { focused = true; updateTarget(); });
        container.addEventListener('focusout', () => { focused = false; updateTarget(); });
        container.addEventListener('keydown', (event) => {
            if (animation && event.key === ' ') {
                event.preventDefault();
                togglePause();
            }
        });
        document.addEventListener('visibilitychange', updateTarget);
        if (typeof IntersectionObserver !== 'undefined') {
            new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; updateTarget(); })
                .observe(container);
        }
        if (typeof ResizeObserver !== 'undefined') new ResizeObserver(rebuild).observe(container);
        else window.addEventListener('resize', rebuild);
        reduced.addEventListener('change', rebuild);
        rebuild();
    }

    function setupPhotoDeck(deck) {
        const cards = Array.from(deck.querySelectorAll('.photo-deck-card'));
        const next = deck.querySelector('.photo-deck-next');
        const status = deck.querySelector('.photo-deck-status');
        if (!cards.length || !next) return;
        let order = [...cards];
        let busy = false;
        const arrange = () => {
            order.forEach((card, depth) => {
                card.dataset.depth = depth;
                card.setAttribute('aria-hidden', String(depth !== 0));
            });
            const current = cards.indexOf(order[0]) + 1;
            status.textContent = 'Photo ' + current + ' of ' + cards.length;
            next.setAttribute('aria-label', 'Next photo. Showing photo ' + current + ' of ' + cards.length);
        };
        next.hidden = false;
        arrange();
        next.addEventListener('click', async () => {
            if (busy) return;
            busy = true;
            next.setAttribute('aria-disabled', 'true');
            const top = order[0];
            try {
                if (!reduced.matches && top.animate) {
                    await top.animate([
                        { transform: 'rotate(-2deg)' },
                        { transform: 'translate(28%, -8%) rotate(12deg)' }
                    ], { duration: 360, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' }).finished;
                }
                top.getAnimations?.().forEach((animation) => animation.cancel());
                top.style.transition = 'none';
                order.push(order.shift());
                arrange();
                if (!reduced.matches && top.animate) {
                    await top.animate([
                        { transform: 'translate(28%, -8%) rotate(12deg)' },
                        { transform: 'translate(-8px, 12px) rotate(-5deg)' }
                    ], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' }).finished;
                }
            } catch (error) {
                // An interrupted animation still settles into a valid, clickable stack.
                arrange();
            } finally {
                top.style.transition = '';
                busy = false;
                next.setAttribute('aria-disabled', 'false');
            }
        });
    }

    window.HarambeeEffects = { revealMeaning, hideMeaning, openBio, closeBio };
    document.addEventListener('DOMContentLoaded', () => {
        document.querySelectorAll('.marquee-container').forEach(setupMarquee);
        document.querySelectorAll('.photo-deck').forEach(setupPhotoDeck);
    });
})();
