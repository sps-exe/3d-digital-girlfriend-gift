const $ = (id) => document.getElementById(id);
const random = (min, max) => min + Math.random() * (max - min);
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function shuffle(list) {
    const result = [...list];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

// Confetti is a bonus: without its script the site carries on.
function confettiPop(options) {
    if (typeof confetti === 'function') confetti({ disableForReducedMotion: true, ...options });
}


// --- Personal content from config.js ---

// A missing comma or quote in config.js would otherwise leave the opening screen waiting forever.
if (typeof GIFT === 'undefined') {
    const label = document.querySelector('.tunnel-label');
    label.textContent = 'There is a typing mistake in js/config.js. Look for a missing comma or quote.';
    label.style.cssText = 'white-space: normal; width: 300px; border-radius: 20px;';
}

const photos = shuffle(GIFT.photos);

document.title = GIFT.pageTitle;
$('hero-photo').src = GIFT.heroPhoto;
$('hero-photo').alt = GIFT.name;
$('envelope-name').textContent = `Dear ${GIFT.name}`;
$('letter-greeting').textContent = GIFT.letter.greeting;
$('letter-heading').textContent = GIFT.letter.heading;
$('letter-body').replaceChildren(...GIFT.letter.paragraphs.map((text) => {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    return paragraph;
}));
$('letter-signature').textContent = GIFT.letter.signature;
$('finale-quote').textContent = GIFT.finale.quote;
$('finale-tagline').textContent = GIFT.finale.tagline;
$('song-title').textContent = GIFT.song.title;
$('song-artist').textContent = GIFT.song.artist;
$('finale-credit').hidden = !GIFT.showCredit;
document.querySelectorAll('.polaroid-img').forEach((img, i) => {
    img.src = photos[i % photos.length];
});


// --- Moving between screens ---

const screens = document.querySelectorAll('.screen');
screens.forEach((screen) => { screen.tabIndex = -1; });

let timers = [];

// Runs only if the visitor is still on the same screen by then.
function later(callback, ms) {
    timers.push(setTimeout(callback, ms));
}

// Going back in the browser passes `isNew` as false, so it does not add a new step.
function show(id, isNew = true) {
    if (isNew) history.pushState({ screen: id }, '');
    timers.forEach(clearTimeout);
    timers = [];
    screens.forEach((screen) => {
        screen.classList.toggle('active', screen.id === id);
        screen.inert = screen.id !== id;
    });
    document.body.classList.toggle('can-scroll', id === 'screen-1');
    window.scrollTo(0, 0);
    // Without this, the second tap of a double tap would press whatever just appeared.
    $(id).style.pointerEvents = 'none';
    later(() => { $(id).style.pointerEvents = ''; }, 500);
    $(id).focus({ preventScroll: true });
    if (id !== 'screen-6') audio.pause();
    whenShown[id]?.();
}

window.addEventListener('popstate', ({ state }) => {
    // After a reload the tunnel runs again, but the old steps are still behind it. Pass over them.
    if ($('screen-0').classList.contains('active')) {
        if (state?.screen) history.back();
        return;
    }
    // The first entry has no screen: that was the tunnel, which only runs once.
    if (state?.screen) show(state.screen, false);
    else show('screen-1', false);
});

document.querySelectorAll('.back-btn, .next-btn:not(#btn-lastly)').forEach((button) => {
    button.addEventListener('click', () => show('screen-3'));
});


// --- Hero: scroll-driven intro ---

const openGift = $('btn-next-1');
let popped = false;

const mapRange = (value, inMin, inMax, outMin, outMax) => {
    const t = Math.max(0, Math.min(1, (value - inMin) / (inMax - inMin)));
    return outMin + (outMax - outMin) * t;
};

function updateHero() {
    if (!$('screen-1').classList.contains('active')) return;
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    const progress = distance > 0 ? window.scrollY / distance : 0;

    $('scroll-prompt').style.opacity = mapRange(progress, 0.05, 0.15, 1, 0);
    $('btn-skip').inert = progress > 0.15;
    $('hero-layer').style.opacity = mapRange(progress, 0, 0.15, 1, 0);
    $('hero-layer').style.transform = `translateY(${mapRange(progress, 0, 0.15, 0, -50)}px)`;

    openGift.style.opacity = mapRange(progress, 0.95, 1, 0, 1);
    openGift.style.transform = `scale(${mapRange(progress, 0.95, 1, 0.5, 1)})`;
    openGift.inert = progress < 0.98;

    if (progress > 0.98 && !popped) {
        popped = true;
        confettiPop({
            particleCount: 150, spread: 80, origin: { y: 0.6 },
            colors: ['#ff4d6d', '#ff758f', '#ffb3c1', '#ffffff']
        });
    } else if (progress < 0.95) {
        popped = false;
    }
}
window.addEventListener('scroll', updateHero, { passive: true });
window.addEventListener('resize', updateHero);

function startKineticText() {
    try {
        const tune = StringTune.StringTune.getInstance();
        tune.use(StringTune.StringSplit);
        tune.use(StringTune.StringProgress);
        tune.start(0);
    } catch {
        // The letters are transparent until StringTune draws them.
        $('scroll-container').classList.add('plain-text');
    }
}

$('btn-skip').addEventListener('click', () => window.scrollTo({
    top: document.documentElement.scrollHeight, behavior: calm ? 'auto' : 'smooth'
}));

function openHero() {
    show('screen-1', false);
    startKineticText();
    updateHero();
    later(() => {
        $('scroll-prompt').classList.add('is-visible');
        $('hero-cloud').classList.add('is-visible');
        $('scroll-container').classList.add('is-visible');
        document.querySelectorAll('.letter').forEach((letter, i) => {
            later(() => letter.classList.add('visible'), i * 45);
        });
    }, 300);
}

openGift.addEventListener('click', () => show('screen-2'));


// --- The question ---

const btnYes = $('btn-yes');
const btnNo = $('btn-no');
let dodges = 0;

function dodge() {
    btnNo.textContent = GIFT.noPhrases[Math.min(dodges, GIFT.noPhrases.length - 1)];
    dodges++;
    btnNo.style.position = 'fixed';

    const { offsetWidth: width, offsetHeight: height } = btnNo;
    const yes = btnYes.getBoundingClientRect();
    const maxLeft = Math.max(16, window.innerWidth * 0.9 - width);
    const maxTop = Math.max(16, window.innerHeight * 0.85 - height);
    let left, top, coversYes;
    let tries = 0;
    do {
        left = random(16, maxLeft);
        top = random(16, maxTop);
        coversYes = left < yes.right && left + width > yes.left && top < yes.bottom && top + height > yes.top;
    } while (coversYes && ++tries < 20);

    btnNo.style.left = `${left}px`;
    btnNo.style.top = `${top}px`;
}

btnNo.addEventListener('mouseenter', dodge);
btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault();
    dodge();
}, { passive: false });
btnNo.addEventListener('click', dodge);
// Back to its place next to YES, so rotating the phone can't leave it off screen.
window.addEventListener('resize', () => btnNo.removeAttribute('style'));

btnYes.addEventListener('click', () => show('screen-3'));


// --- Choosing a gift ---

const gifts = [...document.querySelectorAll('.gift-item')];

// Called when a gift is really seen, not when its screen opens.
function markOpened(name) {
    gifts.find((item) => item.dataset.gift === name).querySelector('.tick').hidden = false;
    const left = gifts.filter((item) => item.querySelector('.tick').hidden).length;
    $('gifts-left').textContent = left ? `${left} more to open` : 'All opened! One last thing...';
    $('btn-lastly').hidden = false;
}

$('btn-lastly').addEventListener('click', () => show('screen-6'));

gifts.forEach((item) => {
    item.addEventListener('click', () => {
        show({ letter: 'screen-letter', flowers: 'screen-4', wheel: 'screen-wheel' }[item.dataset.gift]);
    });
});

$('envelope-seal').addEventListener('click', () => {
    $('envelope-container').classList.add('open');
    later(() => show('screen-read-letter'), 2000);
});


// --- Bouquet ---

const flowers = document.querySelectorAll('.flower-item');
const isPicked = (flower) => flower.getAttribute('aria-pressed') === 'true';
// Files are named after the picked flowers in alphabetical order, e.g. lilly_rose.webp
const bouquetFile = () => {
    const names = [...flowers].filter(isPicked).map((flower) => flower.dataset.flower);
    return names.length ? `assets/images/bouquets/${names.sort().join('_')}.webp` : '';
};

flowers.forEach((flower) => {
    flower.addEventListener('click', () => {
        flower.setAttribute('aria-pressed', !isPicked(flower));
        $('bouquet-hint').textContent = '';
        if (bouquetFile()) new Image().src = bouquetFile();   // load it while she is still choosing
    });
});

$('btn-build-bouquet').addEventListener('click', () => {
    if (!bouquetFile()) {
        $('bouquet-hint').textContent = 'Please select at least one flower 🥺';
        return;
    }
    $('bouquet-result').removeAttribute('src');   // don't show the last bouquet while this one loads
    $('bouquet-result').src = bouquetFile();
    show('screen-5');
});


// --- Wheel ---

const SPIN_MS = calm ? 300 : 4000;   // matches the .wheel transition
const SLICE_COLORS = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93', '#ff924c'];
const slice = 360 / GIFT.prizes.length;
const wheel = $('spin-wheel');
const wheelResult = $('wheel-result');
let turns = 0;
let spinning = false;

function turnWheelTo(prizeIndex, offset = 0) {
    wheel.style.transform = `rotate(${turns * 360 - (prizeIndex + 0.5) * slice + offset}deg)`;
}

GIFT.prizes.forEach((prize, i) => {
    const label = document.createElement('span');
    label.className = 'wheel-label';
    label.textContent = prize;
    label.style.rotate = `${(i + 0.5) * slice - 90}deg`;
    wheel.append(label);
});
wheel.style.background = `conic-gradient(${GIFT.prizes.map((_, i, all) => {
    // The last slice touches the first, so it must not repeat its colour.
    const clash = i > 0 && i === all.length - 1 && i % SLICE_COLORS.length === 0;
    return `${SLICE_COLORS[clash ? 3 : i % SLICE_COLORS.length]} ${i * slice}deg ${(i + 1) * slice}deg`;
}).join(', ')})`;
turnWheelTo(0);

function resetWheel() {
    spinning = false;
    wheelResult.textContent = '';
    $('btn-next-wheel').hidden = true;
}

$('btn-spin').addEventListener('click', () => {
    if (spinning) return;
    resetWheel();
    spinning = true;

    const winner = Math.floor(Math.random() * GIFT.prizes.length);
    turns += 4 + Math.floor(Math.random() * 4);
    // Stop anywhere in the slice except right on its edges.
    turnWheelTo(winner, random(-0.4, 0.4) * slice);

    const announce = () => {
        // On a busy device the turn starts late, so wait for the wheel itself.
        if (wheel.getAnimations().length > 0) return later(announce, 100);
        spinning = false;
        const prize = document.createElement('span');
        prize.className = 'wheel-prize-text';
        prize.textContent = `${GIFT.prizes[winner]}!`;
        wheelResult.replaceChildren('You won:', prize);
        markOpened('wheel');
        $('btn-next-wheel').hidden = false;
        celebrate(Date.now() + 3000);
    };
    later(announce, SPIN_MS);
});

function celebrate(endsAt) {
    const left = endsAt - Date.now();
    if (left <= 0) return;
    for (const x of [random(0.1, 0.3), random(0.7, 0.9)]) {
        confettiPop({
            particleCount: 50 * (left / 3000), startVelocity: 30, spread: 360, ticks: 60, zIndex: 0,
            origin: { x, y: Math.random() - 0.2 }
        });
    }
    later(() => celebrate(endsAt), 250);
}


// --- Finale ---

const audio = $('finale-audio');
const btnPlay = $('btn-play-music');
audio.src = GIFT.song.file;
audio.volume = 0.8;

function showPlaying(playing) {
    $('play-icon').textContent = playing ? '⏸' : '▶';
    btnPlay.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
    $('finale-record').classList.toggle('playing', playing);
}
audio.addEventListener('play', () => showPlaying(true));
audio.addEventListener('pause', () => showPlaying(false));

// Rejects when the browser blocks autoplay or the file is missing; the button stays on "play".
const playSong = () => audio.play().catch(() => showPlaying(false));

btnPlay.addEventListener('click', () => {
    if (audio.paused) playSong();
    else audio.pause();
});

function addParticles(container, count, className, decorate) {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = className;
        particle.style.left = `${random(0, 100)}%`;
        particle.style.animationDelay = `${random(0, 10)}s`;
        decorate(particle);
        container.append(particle);
    }
}

function runSlideshow() {
    const portrait = $('finale-portrait');
    let current = 0;
    portrait.src = photos[0];
    portrait.classList.remove('fade-out'); // Back can leave it half faded

    const next = () => {
        current = (current + 1) % photos.length;
        const upcoming = new Image();
        upcoming.onload = () => {
            portrait.classList.add('fade-out');
            later(() => {
                portrait.src = upcoming.src;
                portrait.classList.remove('fade-out');
            }, 800);
        };
        upcoming.src = photos[current];
        later(next, 3500);
    };
    if (photos.length > 1) later(next, 3500);
}

function runFinale() {
    $('bokeh-container').replaceChildren();
    $('finale-hearts').replaceChildren();

    const bokehColors = ['rgba(255,80,130,0.5)', 'rgba(180,50,220,0.4)', 'rgba(255,150,180,0.5)', 'rgba(140,30,90,0.5)', 'rgba(255,200,230,0.4)'];
    addParticles($('bokeh-container'), 22, 'bokeh', (bokeh) => {
        bokeh.style.width = bokeh.style.height = `${random(20, 80)}px`;
        bokeh.style.bottom = `${random(-10, 10)}%`;
        bokeh.style.background = shuffle(bokehColors)[0];
        bokeh.style.animationDuration = `${random(8, 20)}s`;
    });
    addParticles($('finale-hearts'), 16, 'finale-heart-particle', (heart) => {
        heart.textContent = shuffle(['💗', '💖', '✨', '🌸', '💝', '💕'])[0];
        heart.style.fontSize = `${random(0.6, 1.8)}rem`;
        heart.style.animationDuration = `${random(8, 18)}s`;
    });

    runSlideshow();
    later(() => confettiPop({
        particleCount: 80, spread: 90, origin: { x: 0.5, y: 0.5 },
        colors: ['#ff4d6d', '#ff85a1', '#ffb3c6', '#c9184a', '#fff']
    }), 400);
    later(playSong, 800);
}

$('btn-restart').addEventListener('click', () => window.location.reload());


// --- Start ---

// "Play Again" reloads the page, which must begin at the top.
history.scrollRestoration = 'manual';
history.replaceState(null, '');

// What a screen does each time it opens, also when the browser's Back button leads there.
const whenShown = {
    'screen-1': updateHero, // Back lands at the top, so the hero must be redrawn for it
    'screen-letter': () => $('envelope-container').classList.remove('open'),
    'screen-read-letter': () => markOpened('letter'),
    'screen-5': () => markOpened('flowers'),
    'screen-wheel': resetWheel,
    'screen-6': runFinale
};

// The tunnel needs three.js. If that takes longer than four seconds, the gift opens without it.
const giveUp = performance.now() + 4000;
(function begin() {
    if (typeof THREE === 'undefined' && performance.now() < giveUp) return setTimeout(begin, 50);
    startTunnel($('screen-0'), { photos: GIFT.photos, labelText: GIFT.tunnelLabel, calm }, openHero);
})();
