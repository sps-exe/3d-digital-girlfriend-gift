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
        const dirtMound = document.querySelector('.layer-ground');
        const grassBack = document.querySelector('.layer-grass-back');
        const signpost = document.querySelector('.layer-signpost');
        const benchWrapper = document.querySelector('.bench-wrapper');
        const balloon = document.querySelector('.balloon-container');
        const grassFront = document.querySelector('.layer-grass-front');
        const flowers = document.querySelectorAll('.flower');
        const storyLines = document.querySelectorAll('.story-line');
        const finaleContainer = document.querySelector('.finale-container');
        const teddy = document.querySelector('.bear-img');

        // Always visible: Heart Cloud and Avatar (they represent the sky element we scroll down from)
        // Let's keep them anchored but move them UP slightly as we scroll down into the landscape
        const skyY = mapRange(p, 0, 1, 0, -20);
        if (cloudContainer) {
            cloudContainer.style.transform = \`translateX(-50%) translateY(\${skyY}vh)\`;
            cloudContainer.style.opacity = 1;
        }
        if (portraitCont) {
            portraitCont.style.opacity = 1;
            portraitCont.style.transform = \`translate(-50%, -50%) scale(1)\`;
        }

        // 1. Scroll Indicator Fades Out immediately
        if (scrollPrompt) {
            scrollPrompt.style.opacity = mapRange(p, 0, 0.1, 1, 0);
        }

        // 2. Camera Moves Down (Landscape rises into view from below)
        // We simulate this by translating landscape elements from 100vh up to 0vh
        const landPhaseStart = 0.1;
        const landPhaseEnd = 0.4;
        
        // Dirt path & Horizon rises up
        const dirtY = mapRange(p, landPhaseStart, landPhaseEnd, 100, 0);
        if (dirtMound) dirtMound.style.transform = \`translateY(\${dirtY}vh)\`;

        // Grass Back rises up
        const grassBackY = mapRange(p, landPhaseStart, landPhaseEnd, 100, 0);
        if (grassBack) grassBack.style.transform = \`translateY(\${grassBackY}vh)\`;
        
        // Grass Front rises up
        const grassFrontY = mapRange(p, landPhaseStart, landPhaseEnd, 100, 0);
        if (grassFront) {
            grassFront.style.transform = \`translateY(\${grassFrontY}vh)\`;
            if (grassFrontY === 0 && !grassFront.parentElement.classList.contains('sway-active')) {
                grassFront.parentElement.classList.add('sway-active');
            }
        }

        // Sign slides from left while rising
        const signX = mapRange(p, 0.2, 0.45, -50, 0);
        const signY = mapRange(p, landPhaseStart, landPhaseEnd, 100, 0);
        if (signpost) {
            signpost.style.transform = \`translate(\${signX}vw, \${signY}vh)\`;
            if (signX === 0 && !signpost.parentElement.classList.contains('sway-active')) {
                signpost.parentElement.classList.add('sway-active');
            }
        }

        // Bench slides from right while rising
        const benchX = mapRange(p, 0.25, 0.5, 50, 0);
        const benchY = mapRange(p, landPhaseStart, landPhaseEnd, 100, 0);
        if (benchWrapper) {
            benchWrapper.style.transform = \`translate(\${benchX}vw, \${benchY}vh)\`;
        }

        // Teddy fades in AFTER bench arrives
        if (teddy) {
            teddy.style.opacity = mapRange(p, 0.5, 0.6, 0, 1);
        }

        // Balloon drops from top
        const balloonY = mapRange(p, 0.3, 0.55, -100, 0);
        if (balloon) {
            balloon.style.transform = \`translateY(\${balloonY}vh)\`;
            if (balloonY === 0 && !balloon.classList.contains('float-active')) {
                balloon.classList.add('float-active');
            }
        }

        // Flowers grow from ground
        flowers.forEach((f, i) => {
            const startP = 0.4 + (i * 0.05);
            const endP = startP + 0.1;
            const fScale = mapRange(p, startP, endP, 0, 1);
            const fY = mapRange(p, landPhaseStart, landPhaseEnd, 100, 0);
            f.style.transform = \`translateY(\${fY}vh) scale(\${fScale})\`;
        });

        // 3. Sequential Text Animation
        // "To the girl..."
        if (storyLines[0]) {
            const inOpacity = mapRange(p, 0.0, 0.1, 0, 1); // Initially visible or fades in instantly
            const outOpacity = mapRange(p, 0.15, 0.25, 1, 0);
            storyLines[0].style.opacity = p < 0.15 ? inOpacity : outOpacity;
            const blur = p < 0.15 ? mapRange(p, 0, 0.05, 5, 0) : mapRange(p, 0.15, 0.25, 0, 5);
            storyLines[0].style.filter = \`blur(\${blur}px)\`;
            storyLines[0].style.transform = \`translateY(\${mapRange(p, 0, 0.25, 0, -20)}px)\`;
        }

        // "...who makes every day..."
        if (storyLines[1]) {
            const inOpacity = mapRange(p, 0.3, 0.4, 0, 1);
            const outOpacity = mapRange(p, 0.5, 0.6, 1, 0);
            storyLines[1].style.opacity = p < 0.5 ? inOpacity : outOpacity;
            const blur = p < 0.5 ? mapRange(p, 0.3, 0.4, 5, 0) : mapRange(p, 0.5, 0.6, 0, 5);
            storyLines[1].style.filter = \`blur(\${blur}px)\`;
            storyLines[1].style.transform = \`translateY(\${mapRange(p, 0.3, 0.6, 20, -20)}px)\`;
        }

        // "beautiful."
        if (storyLines[2]) {
            const inOpacity = mapRange(p, 0.65, 0.75, 0, 1);
            const outOpacity = mapRange(p, 0.8, 0.9, 1, 0);
            storyLines[2].style.opacity = p < 0.8 ? inOpacity : outOpacity;
            const blur = p < 0.8 ? mapRange(p, 0.65, 0.75, 5, 0) : mapRange(p, 0.8, 0.9, 0, 5);
            storyLines[2].style.filter = \`blur(\${blur}px)\`;
            storyLines[2].style.transform = \`translateY(\${mapRange(p, 0.65, 0.9, 20, -20)}px)\`;
        }

        // 4. Celebration Finale ("Happy Girlfriend's Day")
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
