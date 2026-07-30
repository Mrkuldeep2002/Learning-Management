const fs = require('fs');
const content = fs.readFileSync("d:\\Web\\Learning Management\\refrense\\footer_styles.css", "utf8");

const lines = content.split("\n");
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes("background")) {
    console.log(`${i+1}: ${lines[i].trim()}`);
  }
}
