const fs = require('fs');
const content = fs.readFileSync("d:\\Web\\Learning Management\\refrense\\style.css", "utf8");

const lines = content.split("\n");
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes("become-instructor-item-3") || lines[i].includes("counter-sec")) {
    console.log(`--- Line ${i+1} ---`);
    for (let j = Math.max(0, i - 4); j <= Math.min(lines.length - 1, i + 12); j++) {
      console.log(`${j+1}: ${lines[j]}`);
    }
  }
}
