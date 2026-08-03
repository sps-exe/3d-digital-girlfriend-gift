import re

with open('/Users/sps/Desktop/1st Aug/index.html', 'r') as f:
    html = f.read()

new_html = """                    <!-- 🌿 LANDSCAPE ASSEMBLY -->
                    <!-- Combined Ground Patch -->
                    <div class="parallax-layer layer-ground-patch" id="ground-patch" data-speed="0.6">
                        <img src="images/patch.png" alt="Ground Patch" class="patch-img">
                    </div>

                    <!-- Signpost -->
                    <div class="parallax-layer layer-signpost" id="signpost" data-speed="0.65">
                        <img src="images/parallax-signpost.png" alt="Signpost">
                    </div>

                    <!-- Bench & Bear -->
                    <div class="parallax-layer layer-bench" id="bench-group" data-speed="0.7">
                        <div class="bench-wrapper">
                            <img src="images/parallax-bench.png" alt="Bench" class="bench-img" id="bench">
                            <img src="images/parallax-bear.png" alt="Bear" class="bear-img" id="teddy">
                        </div>
                    </div>

                    <!-- Balloon -->
                    <div class="parallax-layer layer-balloon" id="balloon" data-speed="0.7">
                        <div class="balloon-container">
                            <div class="css-balloon"></div>
                            <div class="string"></div>
                        </div>
                    </div>"""

html = re.sub(r'                    <!-- 🌿 LANDSCAPE ASSEMBLY -->.*?(?=                    <!-- 📖 STORYTELLING TEXT REVEAL -->)', new_html + "\n\n", html, flags=re.DOTALL)

with open('/Users/sps/Desktop/1st Aug/index.html', 'w') as f:
    f.write(html)
