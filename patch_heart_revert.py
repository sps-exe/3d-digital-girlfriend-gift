import re

with open('/Users/sps/Desktop/1st Aug/styles.css', 'r') as f:
    css = f.read()

# Remove animation from heart-cloud-container
css = re.sub(r'    animation: heart-emerge.*?;', '', css)

with open('/Users/sps/Desktop/1st Aug/styles.css', 'w') as f:
    f.write(css)
