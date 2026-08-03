import re

with open('/Users/sps/Desktop/1st Aug/styles.css', 'r') as f:
    css = f.read()

# 1. Patch Ground
ground_css = """/* ── Layer 3: Ground & Dirt Path ── */
.layer-ground { z-index: 3; }
.dirt-mound {
    position: absolute;
    bottom: 0;
    left: -10vw;
    width: 120vw;
    height: 35vh;
    background: linear-gradient(to top, #7d5a44, #ff8fb0);
    border-radius: 50% 50% 0 0;
    filter: blur(2px);
}"""
css = re.sub(r'/\* ── Layer 3: Ground & Dirt Path ── \*/.*?box-shadow:[^}]*}', ground_css, css, flags=re.DOTALL)

# 2. Patch Grass Back
grass_back_css = """/* ── Layer 4: Grass Back ── */
.layer-grass-back { z-index: 4; }
.layer-grass-back img {
    position: absolute;
    bottom: 25vh;
    right: 0;
    width: clamp(250px, 50vw, 700px);
}"""
css = re.sub(r'/\* ── Layer 4: Grass Back ── \*/.*?width: clamp[^}]*}', grass_back_css, css, flags=re.DOTALL)

# 3. Patch Signpost
sign_css = """/* ── Layer 5: Signpost ── */
.layer-signpost { z-index: 5; }
.layer-signpost img {
    position: absolute;
    bottom: 22vh;
    left: 10%;
    width: clamp(100px, 15vw, 200px);
    transform-origin: bottom center;
}"""
css = re.sub(r'/\* ── Layer 5: Signpost ── \*/.*?transform-origin:[^}]*}', sign_css, css, flags=re.DOTALL)

# 4. Patch Bench
bench_css = """/* ── Layer 6: Bench & Bear ── */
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
}"""
css = re.sub(r'/\* ── Layer 6: Bench & Bear ── \*/.*?\n.bear-img {.*?transform-origin:[^}]*}', bench_css, css, flags=re.DOTALL)

# 5. Patch Balloon
balloon_css = """/* ── Layer 7: Balloon ── */
.layer-balloon { z-index: 6; }
.balloon-container {
    position: absolute;
    bottom: 45vh;
    right: 20%;
    z-index: 5;
    pointer-events: none;
}"""
css = re.sub(r'/\* ── Layer 7: Balloon ── \*/.*?pointer-events:[^}]*}', balloon_css, css, flags=re.DOTALL)

# 6. Patch Grass Front
grass_front_css = """/* ── Layer 8: Grass Front ── */
.layer-grass-front { z-index: 7; }
.layer-grass-front img {
    position: absolute;
    bottom: 5vh;
    left: -5%;
    width: clamp(200px, 45vw, 600px);
}"""
css = re.sub(r'/\* ── Layer 8: Grass Front ── \*/.*?width: clamp[^}]*}', grass_front_css, css, flags=re.DOTALL)

# 7. Patch Story Text Container
story_css = """.story-text-container {
    position: absolute;
    top: 55%;
    left: 50%;
    transform: translateX(-50%);
    width: 90%;
    z-index: 10;
    pointer-events: none;
}
.story-line {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    text-align: center;
    font-size: clamp(2.5rem, 6vw, 4.5rem);
    color: #fff;
    text-shadow: 0 4px 20px rgba(0,0,0,0.3);
    opacity: 0;
}"""
css = re.sub(r'\.story-text-container \{.*?opacity: 0;\n\}', story_css, css, flags=re.DOTALL)

# 8. Patch Finale Title Container
finale_css = """.layer-finale { z-index: 11; }
.finale-container {
    position: absolute;
    top: 55%;
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
    opacity: 0;
}"""
css = re.sub(r'\.layer-finale \{ z-index: 11; \}\n\.finale-container \{.*?opacity: 0;\n\}', finale_css, css, flags=re.DOTALL)

with open('/Users/sps/Desktop/1st Aug/styles.css', 'w') as f:
    f.write(css)

