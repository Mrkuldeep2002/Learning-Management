const fs = require('fs');
const content = fs.readFileSync("d:\\Web\\Learning Management\\refrense\\index-2.html", "utf8");

const lines = content.split("\n");
let count = 0;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].toLowerCase().includes("master the skills") || lines[i].toLowerCase().includes("master the skill")) {
    console.log(`${i+1}: ${lines[i].trim()}`);
    count++;
  }
}
console.log(`Found ${count} occurrences.`);
