const fs = require('fs');
const content = fs.readFileSync("d:\\Web\\Learning Management\\refrense\\index-2.html", "utf8");

const lines = content.split("\n");
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes("icon-19") || lines[i].includes("icon-20") || lines[i].includes("icon-18") || lines[i].includes("icon-21") || lines[i].includes("icon-22")) {
    console.log(`${i+1}: ${lines[i].trim()}`);
  }
}
