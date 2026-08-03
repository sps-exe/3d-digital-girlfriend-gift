const fs = require('fs');
const file = '/Users/sps/Desktop/1st Aug/script.js';
let content = fs.readFileSync(file, 'utf8');

const newFunc = `    const updateScrollAnimations = () => {
        const scrollY = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const p = maxScroll > 0 ? clamp(scrollY / maxScroll, 0, 1) : 0;

        // Elements
        const scrollPrompt = document.querySelector('.layer-scroll');
        const cloudContainer = document.querySelector('.heart-cloud-container');
        const portraitCont = document.querySelector('.portrait-container');
        const groundPatch = document.querySelector('.layer-ground-patch');
        const signpost = document.querySelector('.layer-signpost');
        const benchWrapper = document.querySelector('.bench-wrapper');
        const balloon = document.querySelector('.balloon-container');
        const storyLines = document.querySelectorAll('.story-line');
        const finaleContainer = document.querySelector('.finale-container');
        const teddy = document.querySelector('.bear-img');

        // Sky shifts slightly down
        const skyY = mapRange(p, 0, 1, 0, -10);

        // 1 & 2. Heart Cloud Appears (10% - 20%)
        if (cloudContainer) {
            // Overshoot scaling effect using mapRange (we will fake a slight spring by going to 1.1 then back to 1)
            let cloudScale = 0;
            if (p < 0.1) cloudScale = 0;
            else if (p < 0.18) cloudScale = mapRange(p, 0.1, 0.18, 0, 1.05);
            else cloudScale = mapRange(p, 0.18, 0.2, 1.05, 1);
            
            const cloudOpacity = mapRange(p, 0.1, 0.2, 0, 1);
            cloudContainer.style.transform = \`translateX(-50%) translateY(\${skyY}vh) scale(\${cloudScale})\`;
            cloudContainer.style.opacity = cloudOpacity;
        }

        // 3. Avatar Inside Heart (20% - 35%)
        if (portraitCont) {
            const avatarOpacity = mapRange(p, 0.2, 0.35, 0, 1);
            const avatarScale = mapRange(p, 0.2, 0.35, 0.5, 1);
            portraitCont.style.opacity = avatarOpacity;
            portraitCont.style.transform = \`translate(-50%, -50%) scale(\${avatarScale})\`;
        }

        // 4. Scroll Indicator (35% - 40%) - fade in, then fade out immediately as world builds
        if (scrollPrompt) {
            if (p < 0.4) {
                scrollPrompt.style.opacity = mapRange(p, 0.35, 0.4, 0, 1);
            } else {
                scrollPrompt.style.opacity = mapRange(p, 0.4, 0.45, 1, 0);
            }
        }

        // 5. World Builds Itself (40% - 60%)
        const worldStart = 0.4;
        const worldEnd = 0.6;
        
        // Patch grows up from bottom
        const patchY = mapRange(p, worldStart, worldEnd, 100, 0);
        if (groundPatch) groundPatch.style.transform = \`translateY(\${patchY}vh)\`;

        // Sign slides from left
        const signX = mapRange(p, 0.45, 0.6, -100, 0);
        const signY = patchY; // Match vertical movement
        if (signpost) {
            signpost.style.transform = \`translate(\${signX}vw, \${signY}vh)\`;
            if (signX === 0 && !signpost.parentElement.classList.contains('sway-active')) {
                signpost.parentElement.classList.add('sway-active');
            }
        }

        // Bench slides from right
        const benchX = mapRange(p, 0.45, 0.6, 100, 0);
        const benchY = patchY;
        if (benchWrapper) {
            benchWrapper.style.transform = \`translate(\${benchX}vw, \${benchY}vh)\`;
        }

        // Teddy appears on bench
        if (teddy) {
            teddy.style.opacity = mapRange(p, 0.55, 0.6, 0, 1);
        }

        // Balloon drops from top
        const balloonY = mapRange(p, 0.45, 0.6, -100, 0);
        if (balloon) {
            balloon.style.transform = \`translateY(\${balloonY}vh)\`;
            if (balloonY === 0 && !balloon.classList.contains('float-active')) {
                balloon.classList.add('float-active');
            }
        }

        // 6. Text Story Reveal (60% - 75%)
        // "To the girl..."
        if (storyLines[0]) {
            const inOpacity = mapRange(p, 0.60, 0.65, 0, 1);
            storyLines[0].style.opacity = p < 0.85 ? inOpacity : mapRange(p, 0.85, 0.9, 1, 0);
            storyLines[0].style.transform = \`translateY(\${mapRange(p, 0.60, 0.65, 20, 0)}px)\`;
        }

        // "...who makes every day..."
        if (storyLines[1]) {
            const inOpacity = mapRange(p, 0.65, 0.70, 0, 1);
            storyLines[1].style.opacity = p < 0.85 ? inOpacity : mapRange(p, 0.85, 0.9, 1, 0);
            storyLines[1].style.transform = \`translateY(\${mapRange(p, 0.65, 0.70, 20, 0)}px)\`;
        }

        // "beautiful."
        if (storyLines[2]) {
            const inOpacity = mapRange(p, 0.70, 0.75, 0, 1);
            storyLines[2].style.opacity = p < 0.85 ? inOpacity : mapRange(p, 0.85, 0.9, 1, 0);
            storyLines[2].style.transform = \`translateY(\${mapRange(p, 0.70, 0.75, 20, 0)}px)\`;
        }

        // 8. Celebration Finale (90% - 100%)
        if (finaleContainer) {
            const finaleOpacity = mapRange(p, 0.9, 1.0, 0, 1);
            finaleContainer.style.opacity = finaleOpacity;
            finaleContainer.style.transform = \`translateX(-50%) translateY(\${mapRange(p, 0.9, 1.0, 20, 0)}px)\`;
            
            if (p > 0.95) finaleContainer.style.pointerEvents = 'auto';
            else finaleContainer.style.pointerEvents = 'none';
        }

        // Trigger confetti pop
        if (p > 0.98 && !window.hasFiredPop) {
            window.hasFiredPop = true;
            if (typeof confetti === 'function') {
                confetti({
                    particleCount: 150,
                    spread: 80,
                    origin: { y: 0.6 },
                    colors: ['#ff6b81', '#ff4757', '#ffffff']
                });
            }
        } else if (p < 0.90) {
            window.hasFiredPop = false;
        }
    };`

content = content.replace(/    const updateScrollAnimations = \(\) => \{[\s\S]*?    \};\n/m, newFunc + '\n');
fs.writeFileSync(file, content);
console.log("Updated script.js successfully.");
