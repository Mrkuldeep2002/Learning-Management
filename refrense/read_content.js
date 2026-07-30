const fs = require('fs');
const content = fs.readFileSync("C:\\Users\\kulde\\.gemini\\antigravity-ide\\brain\\59a9f975-64ab-49be-ae8f-603dbc054367\\.system_generated\\steps\\424\\content.md", "utf8");

const lines = content.split("\n");
console.log("Total lines:", lines.length);
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes("Angular") || lines[i].includes("Docker") || lines[i].includes("category-wrap") || lines[i].includes("Category")) {
    console.log(`${i+1}: ${lines[i].trim()}`);
  }
}
