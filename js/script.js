document.addEventListener('DOMContentLoaded', () => {
    window.isTunnelActive = true;

    // Prevent StringTune or other libraries from scrolling during the tunnel
    window.addEventListener('wheel', (e) => {
        if (window.isTunnelActive) {
            e.stopPropagation();
            e.preventDefault();
        }
    }, { passive: false, capture: true });
    
    window.addEventListener('touchmove', (e) => {
        if (window.isTunnelActive) {
            e.stopPropagation();
        }
    }, { passive: false, capture: true });

    // Ensure scroll is at top on load
    window.scrollTo(0, 0);

    // Elements
    const screen1 = document.getElementById('screen-1');
    const screen2 = document.getElementById('screen-2');
    const screen3 = document.getElementById('screen-3');
    const screen4 = document.getElementById('screen-4');
    const screen5 = document.getElementById('screen-5');
    const screen6 = document.getElementById('screen-6');
    const screenLetter = document.getElementById('screen-letter');
    const screenReadLetter = document.getElementById('screen-read-letter');
    const btnBackLetter = document.getElementById('btn-back-letter');
    const screenWheel = document.getElementById('screen-wheel');
    
    const envelopeContainer = document.getElementById('envelope-container');
    const envelopeSeal = document.getElementById('envelope-seal');
    const spinWheel = document.getElementById('spin-wheel');
    const btnSpin = document.getElementById('btn-spin');
    const wheelResult = document.getElementById('wheel-result');
    const wheelPrize = document.getElementById('wheel-prize');
    
    const heroPhotoContainer = document.getElementById('hero-photo-container');
    const leftButtons = document.getElementById('left-buttons');
    const rightButtons = document.getElementById('right-buttons');
    const datePill = document.getElementById('date-pill');
    const letters = document.querySelectorAll('.letter');
    const scrollIndicator = document.getElementById('scroll-indicator');
    
    const btnNext1 = document.getElementById('btn-next-1');
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const giftItems = document.querySelectorAll('.gift-item');
    const flowerItems = document.querySelectorAll('.flower-item');
    const btnNextCollage = document.getElementById('btn-next-collage');
    
    const selectedFlowerDisplay = document.getElementById('selected-flower-display');

    // --- State ---
    let selectedBouquet = '💐'; // Default
    let confettiFired = false;

    // Randomize polaroid images in the letter screen
    const polaroidImages = document.querySelectorAll('.polaroid-img');
    const allImgs = [
        '../assets/images/model/img1.jpg', 
        '../assets/images/model/img2.jpg', 
        '../assets/images/model/img3.jpg', 
        '../assets/images/model/img4.jpg', 
        '../assets/images/model/img5.jpg', 
        '../assets/images/model/img6.jpg'
    ];
    let shuffledImgs = [...allImgs];
    for (let i = shuffledImgs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledImgs[i], shuffledImgs[j]] = [shuffledImgs[j], shuffledImgs[i]];
    }
    polaroidImages.forEach((img, idx) => {
        if (idx < shuffledImgs.length) {
            img.src = shuffledImgs[idx];
        }
    });


    // --- Cinematic Entry Sequence ---
    document.body.style.overflow = 'hidden';

    // Elements for Scroll Animation
    const cloudContainer = document.querySelector('.heart-cloud-container');
    const portraitCont = document.querySelector('.portrait-container');
    const scrollPrompt = document.querySelector('.layer-scroll');
    
    const dirtMound = document.querySelector('.dirt-mound');
    const grassBack = document.querySelector('.layer-grass-back img');
    const signpost = document.querySelector('.layer-signpost img');
    const benchWrapper = document.querySelector('.bench-wrapper');
    const balloon = document.querySelector('.balloon-container');
    const grassFront = document.querySelector('.layer-grass-front img');
    const flowers = document.querySelectorAll('.flower');
    const storyLines = document.querySelectorAll('.story-line');
    const storyBtn = document.getElementById('btn-next-1');

    const animateLetters = () => {
        letters.forEach((letter, index) => {
            setTimeout(() => letter.classList.add('visible'), index * 45);
        });
    };

    const triggerScreen1Entry = () => {
        // Show the initial elements when the page loads
        setTimeout(() => {
            const uiWrapper = document.querySelector('.ui-content-wrapper');
            if (uiWrapper) uiWrapper.classList.add('is-visible');
            
            const cloud = document.querySelector('.heart-cloud-container');
            if (cloud) cloud.classList.add('is-visible');
            
            const avatar = document.querySelector('.portrait-container');
            if (avatar) avatar.classList.add('is-visible');

            const scrollCont = document.getElementById('scroll-container');
            if (scrollCont) scrollCont.classList.add('is-visible');
            
            animateLetters();
        }, 300);
    };

    // Image Upload Logic
    const imageUpload = document.getElementById('imageUpload');
    const portraitImage = document.getElementById('portraitImage');
    if (imageUpload && portraitImage) {
        imageUpload.addEventListener('change', function(e) {
            if (e.target.files && e.target.files[0]) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    portraitImage.src = e.target.result;
                };
                reader.readAsDataURL(e.target.files[0]);
            }
        });
    }

    // Scroll interpolation utility
    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
    const mapRange = (val, inMin, inMax, outMin, outMax) => {
        if (val <= inMin) return outMin;
        if (val >= inMax) return outMax;
        return outMin + (outMax - outMin) * ((val - inMin) / (inMax - inMin));
    };

    // Initial setup for hidden landscape elements (hidden completely offscreen)
    if (cloudContainer) {
        cloudContainer.style.opacity = '0';
        cloudContainer.style.transform = 'scale(0.2)';
    }
    if (portraitCont) {
        portraitCont.style.opacity = '0';
        portraitCont.style.transform = 'translate(-50%, -50%) scale(0)';
    }
    if (dirtMound) dirtMound.style.transform = 'translateY(100vh)';
    if (grassBack) grassBack.style.transform = 'translateY(100vh)';
    if (signpost) signpost.style.transform = 'translateY(100vh) scale(0)';
    if (benchWrapper) benchWrapper.style.transform = 'translateY(100vh) rotate(15deg)';
    if (balloon) balloon.style.transform = 'translateY(100vh)';
    if (grassFront) grassFront.style.transform = 'translateY(100vh)';
    flowers.forEach(f => f.style.transform = 'scale(0)');
    storyLines.forEach(l => { l.style.opacity = '0'; l.style.transform = 'translateY(30px)'; l.style.filter = 'blur(10px)'; });
    if (storyBtn) { storyBtn.style.opacity = '0'; storyBtn.style.transform = 'scale(0)'; }

    let tick = false;
    window.addEventListener('scroll', () => {
        if (!screen1.classList.contains('active')) return;
        if (!tick) {
            window.requestAnimationFrame(() => {
                updateScrollAnimations();
                tick = false;
            });
            tick = true;
        }
    });

    const updateScrollAnimations = () => {
        const scrollY = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const p = maxScroll > 0 ? clamp(scrollY / maxScroll, 0, 1) : 0;

        // Elements
        const scrollPrompt = document.querySelector('.layer-scroll');
        const cloudContainer = document.querySelector('.heart-cloud-container');
        const portraitCont = document.querySelector('.portrait-container');
        const finaleTitle = document.getElementById('finale-title');
        const heroLayer = document.querySelector('.layer-hero');

        // Scroll Indicator fades out early
        if (scrollPrompt) {
            scrollPrompt.style.opacity = mapRange(p, 0.05, 0.15, 1, 0);
        }

        // Hero Layer (Heart Cloud + Text) fades out and moves up slightly
        if (heroLayer) {
            heroLayer.style.opacity = mapRange(p, 0, 0.15, 1, 0);
            heroLayer.style.transform = `translateY(${mapRange(p, 0, 0.15, 0, -50)}px)`;
        }



        // Kinetic text progress is now handled natively by the StringTune library!

        // 8. Final button appears
        const storyBtn = document.getElementById('btn-next-1');
        if (storyBtn) {
            const btnOpacity = mapRange(p, 0.95, 1, 0, 1);
            const btnScale = mapRange(p, 0.95, 1, 0.5, 1);
            storyBtn.style.opacity = btnOpacity;
            storyBtn.style.transform = `scale(${btnScale})`;
            if (p > 0.98) {
                storyBtn.style.pointerEvents = 'auto';
            } else {
                storyBtn.style.pointerEvents = 'none';
            }
        }

        // Trigger confetti pop at the end
        if (p > 0.98 && !window.hasFiredPop) {
            window.hasFiredPop = true;
            if (typeof confetti === 'function') {
                confetti({
                    particleCount: 150,
                    spread: 80,
                    origin: { y: 0.6 },
                    colors: ['#ff4d6d', '#ff758f', '#ffb3c1', '#ffffff']
                });
            }
        } else if (p < 0.95) {
            window.hasFiredPop = false;
        }
    };

    if (typeof initTunnel === 'function') {
        initTunnel('screen-0', () => {
            const screen0 = document.getElementById('screen-0');
            screen0.classList.remove('active');
            setTimeout(() => { screen0.style.display = 'none'; }, 1000);
            screen1.classList.add('active');
            const scrollContainer = document.getElementById('scroll-container');
            if (scrollContainer) scrollContainer.style.display = 'block';
            document.body.style.overflowY = 'auto';
            window.isTunnelActive = false;
            window.scrollTo(0, 0);
            triggerScreen1Entry();
            window.dispatchEvent(new Event('scroll'));
        });
    } else {
        document.getElementById('screen-0').style.display = 'none';
        screen1.classList.add('active');
        const scrollContainer = document.getElementById('scroll-container');
        if (scrollContainer) scrollContainer.style.display = 'block';
        document.body.style.overflowY = 'auto';
        window.isTunnelActive = false;
        window.scrollTo(0, 0);
        triggerScreen1Entry();
        window.dispatchEvent(new Event('scroll'));
    }


    // --- Falling Petal Rain ---
    function spawnPetals() {
        const container = document.getElementById('parallax-container');
        if (!container) return;
        const colors = ['#ff9ec4','#ffb3d1','#ff6b9e','#ffd6e8','#e8a0c9'];
        for (let i = 0; i < 18; i++) {
            const p = document.createElement('div');
            p.className = 'petal';
            p.style.cssText = `
                left: ${Math.random() * 100}%;
                top: -20px;
                width: ${6 + Math.random() * 8}px;
                height: ${6 + Math.random() * 8}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                animation-duration: ${5 + Math.random() * 7}s;
                animation-delay: ${Math.random() * 8}s;
                border-radius: ${Math.random() > 0.5 ? '50% 0 50% 0' : '50%'};
                opacity: 0;
            `;
            container.appendChild(p);
        }
    }
    spawnPetals();


    // Switch screens function
    function switchScreen(currentScreen, nextScreen) {
        currentScreen.classList.remove('active');
        nextScreen.classList.add('active');
        
        // Reset scroll if moving away from screen 1
        if (currentScreen === screen1) {
            window.scrollTo(0, 0);
            document.body.style.overflowY = 'hidden';
            const scrollContainer = document.getElementById('scroll-container');
            if (scrollContainer) scrollContainer.style.display = 'none';
        }
    }

    // Screen 1 -> Screen 2
    btnNext1.addEventListener('click', () => {
        switchScreen(screen1, screen2);
    });

    // Screen 2 -> Screen 3
    btnYes.addEventListener('click', () => {
        switchScreen(screen2, screen3);
    });


    // Funny phrases for the NO button
    const noPhrases = [
        "You really think so?", 
        "Are you sure?", 
        "Think again!", 
        "Last chance!", 
        "Nope!"
    ];
    let noHoverCount = 0;

    // Make the "NO" button run away when hovered (desktop) or tapped (mobile)
    function dodgeNoBtn() {
        // Change text progressively
        if (noHoverCount < noPhrases.length) {
            btnNo.innerText = noPhrases[noHoverCount];
        } else {
            btnNo.innerText = noPhrases[noPhrases.length - 1];
        }
        noHoverCount++;

        const btnWidth = btnNo.offsetWidth;
        const btnHeight = btnNo.offsetHeight;
        
        // Calculate safe bounds within the viewport (10% to 80% of window size)
        const minX = window.innerWidth * 0.1;
        const maxX = window.innerWidth * 0.8 - btnWidth;
        const minY = window.innerHeight * 0.1;
        const maxY = window.innerHeight * 0.8 - btnHeight;
        
        // Pick a random position within safe bounds
        const randomX = Math.floor(Math.random() * (maxX - minX + 1)) + minX;
        const randomY = Math.floor(Math.random() * (maxY - minY + 1)) + minY;
        
        // Set it to fixed position to strictly adhere to window coordinates
        btnNo.style.position = 'fixed';
        btnNo.style.left = `${randomX}px`;
        btnNo.style.top = `${randomY}px`;
        btnNo.style.transform = 'none'; 
    }

    btnNo.addEventListener('mouseover', dodgeNoBtn);

    // Mobile: dodge on touchstart (before the tap registers)
    btnNo.addEventListener('touchstart', (e) => {
        e.preventDefault();
        dodgeNoBtn();
    }, { passive: false });

    // If they somehow click it, just dodge again
    btnNo.addEventListener('click', (e) => {
        e.preventDefault();
        dodgeNoBtn();
    });

    // Screen 3 -> Branching Paths (Gift selection)
    giftItems.forEach(item => {
        item.addEventListener('click', () => {
            const giftType = item.getAttribute('data-gift');
            if (giftType === 'letter') {
                switchScreen(screen3, screenLetter);
            } else if (giftType === 'flowers') {
                switchScreen(screen3, screen4);
            } else if (giftType === 'chocolate') {
                switchScreen(screen3, screenWheel);
            }
        });
    });

    // --- Love Letter Logic ---
    if (envelopeSeal) {
        envelopeSeal.addEventListener('click', () => {
            envelopeContainer.classList.add('open');
            // After animation finishes, transition to the read letter screen
            setTimeout(() => {
                switchScreen(screenLetter, screenReadLetter);
            }, 2000); // Wait 2 seconds to admire the letter opening
        });
    }

    if (btnBackLetter) {
        btnBackLetter.addEventListener('click', () => {
            switchScreen(screenReadLetter, screen3);
            // Reset the envelope state so it can be opened again
            envelopeContainer.classList.remove('open');
        });
    }

    const btnNextLetter = document.getElementById('btn-next-letter');
    if (btnNextLetter) {
        btnNextLetter.addEventListener('click', () => {
            switchScreen(screenReadLetter, screen6);
        });
    }

    // New Back Buttons
    const btnBackEnvelope = document.getElementById('btn-back-envelope');
    const btnBackBouquet = document.getElementById('btn-back-bouquet');
    const btnBackWheel = document.getElementById('btn-back-wheel');
    const btnBackCollage1 = document.getElementById('btn-back-collage1');
    const btnBackCollage2 = document.getElementById('btn-back-collage2');

    if (btnBackEnvelope) {
        btnBackEnvelope.addEventListener('click', () => {
            switchScreen(screenLetter, screen3);
        });
    }

    if (btnBackBouquet) {
        btnBackBouquet.addEventListener('click', () => {
            switchScreen(screen4, screen3);
        });
    }

    if (btnBackWheel) {
        btnBackWheel.addEventListener('click', () => {
            switchScreen(screenWheel, screen3);
        });
    }

    const btnNextWheelAction = document.getElementById('btn-next-wheel');
    if (btnNextWheelAction) {
        btnNextWheelAction.addEventListener('click', () => {
            switchScreen(screenWheel, screen6);
        });
    }

    if (btnBackCollage1) {
        btnBackCollage1.addEventListener('click', () => {
            // Since it could come from bouquet or wheel, easiest is go to screen 3
            switchScreen(screen5, screen3);
        });
    }

    if (btnBackCollage2) {
        btnBackCollage2.addEventListener('click', () => {
            switchScreen(screen6, screen5);
        });
    }

    // --- Spin The Wheel Logic ---
    let isSpinning = false;
    let currentRotation = -30;
    if (btnSpin) {
        btnSpin.addEventListener('click', () => {
            if (isSpinning) return;
            isSpinning = true;
            wheelResult.classList.add('hidden');
            
            // Calculate a random rotation
            const spins = Math.floor(Math.random() * 4) + 3; // 3 to 6 spins
            const randomAngle = Math.floor(Math.random() * 360);
            currentRotation += (spins * 360) + randomAngle;
            
            // Apply CSS transform
            spinWheel.style.transform = `rotate(${currentRotation}deg)`;
            
            // Wait for CSS transition (4 seconds) to finish
            setTimeout(() => {
                isSpinning = false;
                
                const pointerAngle = (360 - (currentRotation % 360)) % 360;
                const sliceIndex = Math.floor(pointerAngle / 60);
                
                const prizes = ["Unlimited Kisses 💋", "Date Night 🍝", "Shopping Spree 🛍️", "Endless Cuddles 🧸", "Spa & Massage 💆‍♀️", "Wish Granted ✨"];
                const wonPrize = prizes[sliceIndex];
                
                // Show result
                wheelResult.innerHTML = `You won:<br><span class="wheel-prize-text">${wonPrize}</span>!`;
                wheelResult.classList.remove('hidden');
                
                fireConfetti();
                
                // Show next button so user can advance when ready
                const btnNextWheel = document.getElementById('btn-next-wheel');
                if (btnNextWheel) {
                    btnNextWheel.classList.remove('hidden');
                }
                
            }, 4000);
        });
    }

    // Bouquet Selection Logic
    const selectedFlowers = [];
    flowerItems.forEach(flower => {
        flower.addEventListener('click', function() {
            const name = this.dataset.flower;
            if(this.classList.contains("selected")) {
                this.classList.remove("selected");
                const index = selectedFlowers.indexOf(name);
                if(index > -1) selectedFlowers.splice(index, 1);
            } else {
                this.classList.add("selected");
                selectedFlowers.push(name);
            }
        });
    });

    const btnBuildBouquet = document.getElementById('btn-build-bouquet');
    const bouquetResult = document.getElementById('bouquetResult');
    if (btnBuildBouquet) {
        btnBuildBouquet.addEventListener('click', () => {
            if(selectedFlowers.length === 0){
                alert("Please select at least one flower 🥺");
                return;
            }
            
            const key = [...selectedFlowers].sort().join("_");
            const bouquets = {
                "rose": "../assets/images/rosebouquet.png",
                "lilly": "../assets/images/lillybouquet.png",
                "sunflower": "../assets/images/sunflowerbouquet.png",
                "lilly_rose": "../assets/images/rose_lilly.png",
                "rose_sunflower": "../assets/images/rose_sunflower.png",
                "lilly_sunflower": "../assets/images/lilly_sunflower.png",
                "lilly_rose_sunflower": "../assets/images/rose_lilly_sunflower.png"
            };
            
            bouquetResult.src = bouquets[key];
            bouquetResult.style.display = "block";
            
            switchScreen(screen4, screen5);
        });
    }

    // Screen 5 -> Screen 6
    if (btnNextCollage) {
        btnNextCollage.addEventListener('click', () => {
            switchScreen(screen5, screen6);
        });
    }

    // --- Grand Finale Screen Init ---
    function initFinaleScreen() {
        // 1. Bokeh particles
        const bokehContainer = document.getElementById('bokeh-container');
        if (bokehContainer) {
            const colors = ['rgba(255,80,130,0.5)', 'rgba(180,50,220,0.4)', 'rgba(255,150,180,0.5)', 'rgba(140,30,90,0.5)', 'rgba(255,200,230,0.4)'];
            for (let i = 0; i < 22; i++) {
                const b = document.createElement('div');
                b.classList.add('bokeh');
                const size = Math.random() * 60 + 20;
                b.style.cssText = `
                    width: ${size}px; height: ${size}px;
                    left: ${Math.random() * 100}%;
                    bottom: ${-10 + Math.random() * 20}%;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    animation-duration: ${Math.random() * 12 + 8}s;
                    animation-delay: ${Math.random() * 10}s;
                `;
                bokehContainer.appendChild(b);
            }
        }

        // 2. Floating hearts
        const heartsContainer = document.getElementById('finale-hearts');
        if (heartsContainer) {
            const icons = ['💗', '💖', '✨', '🌸', '💝', '💕'];
            for (let i = 0; i < 16; i++) {
                const h = document.createElement('div');
                h.classList.add('finale-heart-particle');
                h.textContent = icons[Math.floor(Math.random() * icons.length)];
                h.style.cssText = `
                    left: ${Math.random() * 100}%;
                    font-size: ${Math.random() * 1.2 + 0.6}rem;
                    animation-duration: ${Math.random() * 10 + 8}s;
                    animation-delay: ${Math.random() * 10}s;
                `;
                heartsContainer.appendChild(h);
            }
        }

        // 3. Fire confetti on arrival
        if (typeof confetti !== 'undefined') {
            setTimeout(() => {
                confetti({ particleCount: 80, spread: 90, origin: { y: 0.5, x: 0.5 }, colors: ['#ff4d6d', '#ff85a1', '#ffb3c6', '#c9184a', '#fff'] });
            }, 400);
        }

        // 4. Portrait Slideshow
        const portrait = document.getElementById('finale-portrait');
        if (portrait) {
            const images = [
                '../assets/images/model/img1.jpg', 
                '../assets/images/model/img2.jpg', 
                '../assets/images/model/img3.jpg', 
                '../assets/images/model/img4.jpg', 
                '../assets/images/model/img5.jpg', 
                '../assets/images/model/img6.jpg'
            ];
            
            // Shuffle images array
            for (let i = images.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [images[i], images[j]] = [images[j], images[i]];
            }
            
            let currentImgIdx = 0;
            portrait.src = images[currentImgIdx];
            
            setInterval(() => {
                portrait.classList.add('fade-out');
                setTimeout(() => {
                    currentImgIdx = (currentImgIdx + 1) % images.length;
                    
                    const newImg = new Image();
                    newImg.onload = () => {
                        portrait.src = newImg.src;
                        portrait.classList.remove('fade-out');
                    };
                    // Fallback if image fails to load
                    newImg.onerror = () => {
                        portrait.classList.remove('fade-out');
                    };
                    newImg.src = images[currentImgIdx];
                }, 800); // Wait for CSS fade-out transition
            }, 3500); // Change image every 3.5 seconds
        }
    }

    // --- Audio Player Setup ---
    const finaleAudio = document.getElementById('finale-audio');
    const btnPlayMusic = document.getElementById('btn-play-music');
    
    // Play button click
    if (btnPlayMusic && finaleAudio) {
        // Try to pre-load audio
        finaleAudio.volume = 0.8;
        
        btnPlayMusic.addEventListener('click', () => {
            if (finaleAudio.paused) {
                finaleAudio.play().then(() => {
                    updateAudioUI(true);
                }).catch(e => console.log("Audio play failed:", e));
            } else {
                finaleAudio.pause();
                updateAudioUI(false);
            }
        });

        // Sync UI if audio ends or pauses naturally
        finaleAudio.addEventListener('pause', () => updateAudioUI(false));
        finaleAudio.addEventListener('play', () => updateAudioUI(true));
    }

    function updateAudioUI(isPlaying) {
        const icon = document.getElementById('play-icon');
        const rec  = document.getElementById('finale-record');
        if (isPlaying) {
            if (icon) icon.textContent = '⏸';
            if (rec)  rec.classList.add('playing');
        } else {
            if (icon) icon.textContent = '▶';
            if (rec)  rec.classList.remove('playing');
        }
    }

    const btnRestart = document.getElementById('btn-restart');
    if (btnRestart) {
        btnRestart.addEventListener('click', () => {
            if (finaleAudio) {
                finaleAudio.pause();
                finaleAudio.currentTime = 0;
            }
            window.location.reload();
        });
    }

    // Hook init to when screen 6 becomes active
    const screen6El = document.getElementById('screen-6');
    if (screen6El) {
        const observer = new MutationObserver((mutations) => {
            for (const m of mutations) {
                if (m.type === 'attributes' && screen6El.classList.contains('active')) {
                    initFinaleScreen();
                    
                    // Auto-play music when screen appears
                    setTimeout(() => {
                        if (finaleAudio) {
                            finaleAudio.play().then(() => {
                                updateAudioUI(true);
                            }).catch(e => {
                                console.log("Auto-play blocked by browser, user needs to click play.");
                            });
                        }
                    }, 800);
                    
                    observer.disconnect();
                }
            }
        });
        observer.observe(screen6El, { attributes: true, attributeFilter: ['class'] });
    }


    // --- Helper Functions ---
    
    function fireConfetti() {
        var duration = 3 * 1000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        var interval = setInterval(function() {
            var timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            var particleCount = 50 * (timeLeft / duration);
            // since particles fall down, start a bit higher than random
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
    }
});
