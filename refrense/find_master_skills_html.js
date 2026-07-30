const fs = require('fs');
const content = fs.readFileSync("d:\\Web\\Learning Management\\refrense\\index-2.html", "utf8");

const lines = content.split("\n");
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes("Master the skills")) {
    console.log(`--- Line ${i+1} ---`);
    for (let j = Math.max(0, i - 10); j <= Math.min(lines.length - 1, i + 50); j++) {
      console.log(`${j+1}: ${lines[j]}`);
    }
  }
}
