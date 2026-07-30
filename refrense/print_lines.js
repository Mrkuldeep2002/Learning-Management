const fs = require('fs');
const content = fs.readFileSync("C:\\Users\\kulde\\.gemini\\antigravity-ide\\brain\\59a9f975-64ab-49be-ae8f-603dbc054367\\.system_generated\\steps\\424\\content.md", "utf8");

const lines = content.split("\n");
for (let i = 538; i < Math.min(lines.length, 750); i++) {
  console.log(`${i+1}: ${lines[i]}`);
}
