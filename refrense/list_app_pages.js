const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else {
      results.push(file);
    }
  });
  return results;
}

const allFiles = walk("d:\\Web\\Learning Management\\client\\src\\app");
const pages = allFiles.filter(f => f.endsWith("page.jsx") || f.endsWith("page.tsx"));
console.log("Implemented React pages:", pages.map(p => path.relative("d:\\Web\\Learning Management\\client\\src\\app", p)));
