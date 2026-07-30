import re

with open(r"C:\Users\kulde\.gemini\antigravity-ide\brain\59a9f975-64ab-49be-ae8f-603dbc054367\.system_generated\steps\54\content.md", "r", encoding="utf-8") as f:
    css_content = f.read()

# Let's find classes related to about-us, review-item, review-user, img-section, enrolled-list-cover, and arrow
keywords = ['about-us', 'review-item', 'review-user', 'img-section', 'enrolled-list-cover', 'about-img']

matches = []
# Let's search line by line or block by block. Since some CSS rules span multiple lines, let's write a simple parser.
# We find everything between class name and { ... }
# To be robust, let's find matching brackets.
bracket_depth = 0
current_block = []
in_block = False

for char in css_content:
    if char == '{':
        bracket_depth += 1
        in_block = True
    current_block.append(char)
    if char == '}':
        bracket_depth -= 1
        if bracket_depth == 0 and in_block:
            block_str = "".join(current_block)
            if any(k in block_str for k in keywords):
                matches.append(block_str.strip())
            current_block = []
            in_block = False
        elif bracket_depth < 0:
            bracket_depth = 0
            current_block = []
            in_block = False

print(f"Found {len(matches)} matching blocks.")
with open(r"d:\Web\Learning Management\refrense\extracted_styles.css", "w", encoding="utf-8") as out:
    out.write("\n\n".join(matches))
