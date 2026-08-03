import re

with open('/Users/sps/Desktop/1st Aug/styles.css', 'r') as f:
    css = f.read()

new_css = """/* ── Layer 3: Ground Patch ── */
.layer-ground-patch { z-index: 3; }
.patch-img {
    position: absolute;
    bottom: -5vh;
    left: 50%;
    transform: translateX(-50%);
    width: clamp(600px, 120vw, 1500px);
    object-fit: contain;
}

/* ── Layer 5: Signpost ── */
.layer-signpost { z-index: 5; }
.layer-signpost img {
    position: absolute;
    bottom: 25vh;
    left: 10%;
    width: clamp(100px, 15vw, 200px);
    transform-origin: bottom center;
}

/* ── Layer 6: Bench & Bear ── */
.layer-bench { z-index: 5; }
.bench-wrapper {
    position: absolute;
    bottom: 22vh;
    right: 15%;
    width: clamp(250px, 35vw, 500px);
}
.bench-img { width: 100%; filter: drop-shadow(5px 15px 20px rgba(0,0,0,0.2)); }
.bear-img {
    position: absolute;
    bottom: 30%;
    right: 15%;
    width: 35%;
    transform-origin: bottom center;
}

/* ── Layer 7: Balloon ── */
.layer-balloon { z-index: 6; }
.balloon-container {
    position: absolute;
    bottom: 45vh;
    right: 20%;
    z-index: 5;
    pointer-events: none;
}"""

css = re.sub(r'/\* ── Layer 3: Ground Patch ── \*/.*?(?=/\* ── Layer 10: Story Text ── \*/)', new_css + "\n\n", css, flags=re.DOTALL)
# Wait, the previous CSS has Layer 3: Ground & Dirt Path.
css = re.sub(r'/\* ── Layer 3: Ground & Dirt Path ── \*/.*?(?=/\* ── Layer 10: Story Text ── \*/)', new_css + "\n\n", css, flags=re.DOTALL)

with open('/Users/sps/Desktop/1st Aug/styles.css', 'w') as f:
    f.write(css)
