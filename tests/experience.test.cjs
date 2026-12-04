// Handler tests with an animation double; these do not render browser pixels.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const vm = require('node:vm');
const source = readFileSync(resolve(__dirname, '../assets/js/experience.js'), 'utf8');

function fixture() {
    const frames = new Map();
    let frameId = 0;
    let now = 0;
    const animations = [];
    const reduced = { matches: false, addEventListener(type, callback) { this.change = callback; } };
    class Element {
        constructor(text = '') {
            this.textContent = text;
            this.children = [];
            this.events = {};
            this.attributes = {};
            this.dataset = {};
            this.style = {};
            this.hidden = false;
            this.scrollWidth = 6800;
            this.offsetWidth = 400;
            this.classList = { add() {}, remove() {} };
            this.selectors = {};
        }
        setAttribute(key, value) { this.attributes[key] = String(value); }
        querySelector(selector) { return this.selectors[selector] || null; }
        querySelectorAll(selector) { return this.selectors[selector] || []; }
        replaceChildren(...children) { this.children = children; }
        addEventListener(type, callback) { (this.events[type] ||= []).push(callback); }
        emit(type, event = {}) { (this.events[type] || []).forEach(callback => callback({ preventDefault() {}, ...event })); }
        animate(keyframes, options) {
            let finish, reject;
            const animation = {
                keyframes, options, currentTime: 0, playbackRate: 1,
                updatePlaybackRate(rate) { this.playbackRate = rate; },
                finished: new Promise((resolve, fail) => { finish = resolve; reject = fail; }),
                finish() { finish(); },
                cancel() { this.cancelled = true; reject(new Error('cancelled')); },
            };
            animation.finished.catch(() => {});
            this.animation = animation;
            animations.push(animation);
            return animation;
        }
        getAnimations() { return this.animation && !this.animation.cancelled ? [this.animation] : []; }
    }
    const document = new Element();
    document.createElement = () => new Element();
    document.querySelectorAll = selector => document.selectors[selector] || [];
    const window = { matchMedia: () => reduced, addEventListener() {} };
    vm.runInNewContext(source, {
        window, document, performance: { now: () => now },
        requestAnimationFrame: callback => { frames.set(++frameId, callback); return frameId; },
        cancelAnimationFrame: id => frames.delete(id),
    });
    return { Element, document, window, reduced, animations,
        tick(time) { now = time; const pending = [...frames.values()]; frames.clear(); pending.forEach(callback => callback(time)); },
    };
}

test('Marquee slows the same animation without changing its position or duration', () => {
    const f = fixture();
    const container = new f.Element();
    const track = new f.Element();
    const control = new f.Element();
    const label = new f.Element('Pause logos');
    control.hidden = true;
    control.selectors['.marquee-toggle-label'] = label;
    f.document.selectors['#partner-logo-motion'] = control;
    container.selectors['.marquee-content'] = track;
    f.document.selectors['.marquee-container'] = [container];
    f.document.emit('DOMContentLoaded');
    assert.equal(control.hidden, false);
    const animation = track.animation;
    animation.currentTime = 12345;
    const duration = animation.options.duration;
    container.emit('pointerenter');
    for (let i = 0; i < 80; i++) f.tick(i * 16);
    assert.equal(track.animation, animation);
    assert.equal(animation.currentTime, 12345);
    assert.equal(animation.options.duration, duration);
    assert.equal(animation.playbackRate, .24);
    container.emit('pointerleave');
    for (let i = 0; i < 80; i++) f.tick(i * 16);
    assert.equal(animation.playbackRate, 1);
    assert.equal(animation.currentTime, 12345);
    control.emit('click');
    assert.equal(animation.playbackRate, 0);
    assert.equal(animation.currentTime, 12345);
    assert.equal(label.textContent, 'Resume logos');
    assert.equal(control.dataset.paused, 'true');
    container.emit('pointerenter');
    f.tick(1400);
    assert.equal(animation.playbackRate, 0, 'Hover also respects the explicit pause');
    container.emit('pointerleave');
    control.emit('click');
    for (let i = 0; i < 80; i++) f.tick(1500 + i * 16);
    assert.equal(animation.playbackRate, 1);
    assert.equal(label.textContent, 'Pause logos');
    f.reduced.matches = true;
    f.reduced.change();
    assert.equal(animation.cancelled, true);
    assert.equal(control.hidden, true);
});

test('Meaning copy reserves full text, writes progressively, and survives close/reopen', async () => {
    const f = fixture();
    const panel = new f.Element();
    const paragraph = new f.Element('All people, purpose, and performance move forward together.');
    panel.selectors.p = [paragraph];
    f.window.HarambeeEffects.revealMeaning(panel);
    const [reserve, accessible, writing] = paragraph.children;
    assert.equal(reserve.textContent, paragraph.textContent);
    assert.equal(accessible.textContent, paragraph.textContent);
    assert.equal(writing.textContent, '');
    f.tick(900);
    assert.ok(writing.textContent.length > 0 && writing.textContent.length < paragraph.textContent.length);
    f.tick(2000);
    assert.equal(writing.textContent, paragraph.textContent);
    f.window.HarambeeEffects.hideMeaning(panel);
    const exit = panel.animation;
    f.window.HarambeeEffects.revealMeaning(panel);
    exit.finish();
    await Promise.resolve();
    assert.equal(panel.hidden, false, 'A stale close must not hide a reopened preview');
    f.reduced.matches = true;
    f.window.HarambeeEffects.hideMeaning(panel);
    f.window.HarambeeEffects.revealMeaning(panel);
    assert.equal(writing.textContent, paragraph.textContent, 'Reduced motion gets complete text immediately');
});

test('Photo stack ignores repeated clicks mid-transition and cycles all photographs', async () => {
    const f = fixture();
    const deck = new f.Element();
    const cards = [new f.Element(), new f.Element(), new f.Element()];
    const next = new f.Element();
    const status = new f.Element();
    deck.selectors['.photo-deck-card'] = cards;
    deck.selectors['.photo-deck-next'] = next;
    deck.selectors['.photo-deck-status'] = status;
    f.document.selectors['.photo-deck'] = [deck];
    f.document.emit('DOMContentLoaded');
    next.emit('click');
    next.emit('click');
    assert.equal(f.animations.length, 1);
    f.animations[0].finish();
    await new Promise(setImmediate);
    assert.equal(cards[0].dataset.depth, 2);
    assert.equal(cards[1].dataset.depth, 0);
    f.animations[1].finish();
    await new Promise(setImmediate);
    assert.equal(next.attributes['aria-disabled'], 'false');
    f.reduced.matches = true;
    next.emit('click');
    assert.equal(cards[2].dataset.depth, 0);
    next.emit('click');
    assert.equal(cards[0].dataset.depth, 0);
    assert.equal(status.textContent, 'Photo 1 of 3');
});
