import re

with open('/Users/sps/Desktop/1st Aug/styles.css', 'r') as f:
    css = f.read()

heart_css = """.heart-cloud-container {
    position: relative;
    width: 100%;
    /* Initially hidden, emerges on load */
    opacity: 0; 
    transform: scale(0);
    animation: heart-emerge 4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

@keyframes heart-emerge {
    0% { transform: scale(0); opacity: 0; }
    20% { transform: scale(0.2); opacity: 0.2; }
    50% { transform: scale(0.5); opacity: 0.5; }
    100% { transform: scale(1); opacity: 1; }
}"""

css = re.sub(r'\.heart-cloud-container \{.*?\n\}', heart_css, css, flags=re.DOTALL)

with open('/Users/sps/Desktop/1st Aug/styles.css', 'w') as f:
    f.write(css)
