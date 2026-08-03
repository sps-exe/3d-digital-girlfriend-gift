import re

with open('/Users/sps/Desktop/1st Aug/styles.css', 'r') as f:
    css = f.read()

mobile_bench = """    .layer-bench img:not(.bear-img) {
        width: clamp(150px, 40vw, 280px);
    }
    .layer-bench .bear-img {
        width: clamp(55px, 13vw, 95px);
        bottom: 30%;
        right: 15%;
    }"""
css = re.sub(r'    \.layer-bench img:not\(\.bear-img\) \{.*?    \}', mobile_bench, css, flags=re.DOTALL)

with open('/Users/sps/Desktop/1st Aug/styles.css', 'w') as f:
    f.write(css)
