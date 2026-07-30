const fs = require('fs');
const content = fs.readFileSync("C:\\Users\\kulde\\.gemini\\antigravity-ide\\brain\\59a9f975-64ab-49be-ae8f-603dbc054367\\.system_generated\\steps\\332\\content.md", "utf8");

const lines = content.split("\n");
for (let i = 0; i < lines.length; i++) {
  if (lines[i].toLowerCase().includes("master the skills") || lines[i].toLowerCase().includes("master the skill")) {
    console.log(`--- Line ${i+1} ---`);
    for (let j = Math.max(0, i - 10); j <= Math.min(lines.length - 1, i + 50); j++) {
      console.log(`${j+1}: ${lines[j]}`);
    }
  }
}
