import re

with open('/Users/sps/Desktop/1st Aug/styles.css', 'r') as f:
    css = f.read()

story_css = """.story-container {
    position: absolute;
    top: 55%;
    left: 50%;
    transform: translateX(-50%);
    width: 90%;
    z-index: 10;
    pointer-events: none;
    display: block; /* override flex */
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
css = re.sub(r'\.story-container \{.*?\n\.story-line \{.*?\n\}', story_css, css, flags=re.DOTALL)

with open('/Users/sps/Desktop/1st Aug/styles.css', 'w') as f:
    f.write(css)

