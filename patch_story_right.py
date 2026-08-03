import re

with open('/Users/sps/Desktop/1st Aug/styles.css', 'r') as f:
    css = f.read()

story_css = """.story-container {
    position: absolute;
    top: 45%;
    right: 15%;
    width: 40%;
    z-index: 10;
    pointer-events: none;
    display: block; /* override flex */
}
.story-line {
    position: absolute;
    top: 0;
    right: 0;
    width: 100%;
    text-align: right;
    font-size: clamp(2.5rem, 4vw, 4.5rem);
    color: #fff;
    text-shadow: 0 4px 20px rgba(0,0,0,0.3);
    opacity: 0;
}"""

css = re.sub(r'\.story-container \{.*?\n\.story-line \{.*?\n\}', story_css, css, flags=re.DOTALL)

with open('/Users/sps/Desktop/1st Aug/styles.css', 'w') as f:
    f.write(css)
