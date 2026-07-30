const fs = require('fs');

const cssContent = fs.readFileSync(
  "C:\\Users\\kulde\\.gemini\\antigravity-ide\\brain\\59a9f975-64ab-49be-ae8f-603dbc054367\\.system_generated\\steps\\54\\content.md",
  "utf8"
);

const keywords = ['about-us', 'review-item', 'review-user', 'img-section', 'enrolled-list-cover', 'about-img'];

let bracketDepth = 0;
let currentBlock = [];
let inBlock = false;
const matches = [];

for (let i = 0; i < cssContent.length; i++) {
  const char = cssContent[i];
  if (char === '{') {
    bracketDepth++;
    inBlock = true;
  }
  currentBlock.push(char);
  if (char === '}') {
    bracketDepth--;
    if (bracketDepth === 0 && inBlock) {
      const blockStr = currentBlock.join("");
      if (keywords.some(k => blockStr.includes(k))) {
        matches.push(blockStr.trim());
      }
      currentBlock = [];
      inBlock = false;
    } else if (bracketDepth < 0) {
      bracketDepth = 0;
      currentBlock = [];
      inBlock = false;
    }
  }
}

console.log(`Found ${matches.length} matching blocks.`);
fs.writeFileSync("d:\\Web\\Learning Management\\refrense\\extracted_styles.css", matches.join("\n\n"), "utf8");
