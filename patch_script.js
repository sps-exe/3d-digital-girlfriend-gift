const fs = require('fs');
const file = '/Users/sps/Desktop/1st Aug/script.js';
let content = fs.readFileSync(file, 'utf8');

const newFunc = `    const updateScrollAnimations = () => {
        const scrollY = window.scrollY;
        const maxScroll = screen1.scrollHeight - window.innerHeight;
        const p = clamp(scrollY / maxScroll, 0, 1);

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
        const finaleLayer = document.querySelector('.layer-finale');
        const finaleContainer = document.querySelector('.finale-container');
        const storyBtn = document.querySelector('.story-btn');

        // 1. Initial Sky (0% - 10%)
        // Hiding is handled by clamping mapRange, but we set scroll indicator
        if (scrollPrompt) {
            const spOpacity = mapRange(p, 0.35, 0.40, 0, 1);
            const spFadeOut = mapRange(p, 0.90, 0.95, 1, 0);
            scrollPrompt.style.opacity = p < 0.90 ? spOpacity : spFadeOut;
            scrollPrompt.style.transform = \`translateY(\${mapRange(p, 0.35, 0.40, 10, 0)}vh)\`;
        }

        // 2. Heart Cloud Appears (10% to 20%)
        // Spring physics simulation via easing
        const cloudProgress = clamp(mapRange(p, 0.10, 0.20, 0, 1), 0, 1);
        const springCloudScale = cloudProgress < 1 ? Math.sin(cloudProgress * Math.PI * 1.5) * Math.pow(1 - cloudProgress, 2) * 0.2 + cloudProgress : 1;
        
        const cloudOpacity = mapRange(p, 0.10, 0.20, 0, 1);
        if (cloudContainer) {
            cloudContainer.style.transform = \`scale(\${cloudProgress === 0 ? 0 : springCloudScale})\`;
            cloudContainer.style.opacity = cloudOpacity;
        }
        
        // 3. Avatar Inside Heart (20% to 35%)
        const portraitScale = mapRange(p, 0.20, 0.35, 0, 1);
        const portraitOpacity = mapRange(p, 0.20, 0.35, 0, 1);
        if (portraitCont) {
            portraitCont.style.opacity = portraitOpacity;
            portraitCont.style.transform = \`translate(-50%, -50%) scale(\${portraitScale})\`;
        }

        // 4. World Builds Itself (40% to 60%)
        const dirtY = mapRange(p, 0.40, 0.55, 100, 0);
        if (dirtMound) dirtMound.style.transform = \`translateY(\${dirtY}vh)\`;

        const grassBackY = mapRange(p, 0.42, 0.58, 100, 0);
        if (grassBack) grassBack.style.transform = \`translateY(\${grassBackY}vh)\`;
        
        const signX = mapRange(p, 0.45, 0.60, -100, 0); // Slides from left
        const signRot = mapRange(p, 0.45, 0.60, -25, 0);
        if (signpost) {
            signpost.style.transform = \`translateX(\${signX}vw) rotate(\${signRot}deg)\`;
            if (signX === 0 && !signpost.parentElement.classList.contains('sway-active')) {
                signpost.parentElement.classList.add('sway-active');
            }
        }

        const benchX = mapRange(p, 0.45, 0.60, 100, 0); // Slides from right
        const benchRot = mapRange(p, 0.45, 0.60, 25, 0);
        if (benchWrapper) {
            benchWrapper.style.transform = \`translateX(\${benchX}vw) rotate(\${benchRot}deg)\`;
            if (benchX === 0 && !benchWrapper.parentElement.classList.contains('breathe-active')) {
                benchWrapper.parentElement.classList.add('breathe-active');
            }
        }

        const balloonY = mapRange(p, 0.48, 0.60, -100, 0); // Drops from top
        if (balloon) {
            balloon.style.transform = \`translateY(\${balloonY}vh)\`;
            if (balloonY === 0 && !balloon.classList.contains('float-active')) {
                balloon.classList.add('float-active');
            }
        }

        const grassFrontY = mapRange(p, 0.48, 0.60, 100, 0);
        if (grassFront) {
            grassFront.style.transform = \`translateY(\${grassFrontY}vh)\`;
            if (grassFrontY === 0 && !grassFront.parentElement.classList.contains('sway-active')) {
                grassFront.parentElement.classList.add('sway-active');
            }
        }

        flowers.forEach((f, i) => {
            const startP = 0.50 + (i * 0.02);
            const endP = startP + 0.05;
            const fScale = mapRange(p, startP, endP, 0, 1);
            f.style.transform = \`scale(\${fScale})\`;
        });

        // 5. Story Text Reveal (60% to 75%)
        if (storyLines[0]) {
            const inOpacity = mapRange(p, 0.60, 0.65, 0, 1);
            const y = mapRange(p, 0.60, 0.65, 30, 0);
            const blur = mapRange(p, 0.60, 0.65, 10, 0);
            storyLines[0].style.opacity = inOpacity;
            storyLines[0].style.transform = \`translateY(\${y}px)\`;
            storyLines[0].style.filter = \`blur(\${blur}px)\`;
        }

        if (storyLines[1]) {
            const inOpacity = mapRange(p, 0.68, 0.73, 0, 1);
            const y = mapRange(p, 0.68, 0.73, 30, 0);
            const blur = mapRange(p, 0.68, 0.73, 10, 0);
            storyLines[1].style.opacity = inOpacity;
            storyLines[1].style.transform = \`translateY(\${y}px)\`;
            storyLines[1].style.filter = \`blur(\${blur}px)\`;
        }

        // 6. Celebration (90% to 100%)
        if (finaleContainer) {
            const finaleOpacity = mapRange(p, 0.90, 0.95, 0, 1);
            const finaleY = mapRange(p, 0.90, 0.95, 50, 0);
            finaleContainer.style.opacity = finaleOpacity;
            finaleContainer.style.transform = \`translateY(\${finaleY}px)\`;
            
            if (p > 0.95) finaleContainer.style.pointerEvents = 'auto';
            else finaleContainer.style.pointerEvents = 'none';
        }

        // Trigger confetti pop
        if (p > 0.95 && !window.hasFiredPop) {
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
    };`;

content = content.replace(/    const updateScrollAnimations = \(\) => \{[\s\S]*?    \};\n/m, newFunc + '\n');
fs.writeFileSync(file, content);
console.log("Updated script.js successfully.");
