const fs = require('fs');

const cssContent = fs.readFileSync("d:\\Web\\Learning Management\\refrense\\style.css", "utf8");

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
      if (blockStr.trim().startsWith('.footer') || blockStr.trim().startsWith('footer')) {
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

console.log(`Found ${matches.length} matching blocks for footer.`);
fs.writeFileSync("d:\\Web\\Learning Management\\refrense\\footer_styles.css", matches.join("\n\n"), "utf8");
