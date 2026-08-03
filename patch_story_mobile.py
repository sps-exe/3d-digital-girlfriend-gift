import re

with open('/Users/sps/Desktop/1st Aug/styles.css', 'r') as f:
    css = f.read()

story_mobile = """    .story-container {
        width: 100%;
        right: 0;
        top: 20%;
        text-align: center;
        padding: 0 20px;
    }
    .story-line {
        text-align: center;
    }"""

css = re.sub(r'    \.story-container \{.*?    \}', story_mobile, css, flags=re.DOTALL)

with open('/Users/sps/Desktop/1st Aug/styles.css', 'w') as f:
    f.write(css)
