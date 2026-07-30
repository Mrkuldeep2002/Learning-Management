const fs = require('fs');
const content = fs.readFileSync("d:\\Web\\Learning Management\\refrense\\index-2.html", "utf8");

const lines = content.split("\n");
for (let j = 1365; j <= 1435; j++) {
  console.log(`${j+1}: ${lines[j]}`);
}
