import re

with open('/Users/sps/Desktop/1st Aug/script.js', 'r') as f:
    js = f.read()

# Add a call to updateScrollAnimations at the end of the init/DOMContentLoaded
new_init = """    // Initial call to set everything to p=0 state instantly
    updateScrollAnimations();

    console.log("App initialized.");"""

js = re.sub(r'    console\.log\("App initialized\."\);', new_init, js)

with open('/Users/sps/Desktop/1st Aug/script.js', 'w') as f:
    f.write(js)
