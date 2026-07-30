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

const allFiles = walk("d:\\Web\\Learning Management\\client\\src");
const layouts = allFiles.filter(f => f.toLowerCase().includes("layout.jsx") || f.toLowerCase().includes("layout.tsx"));
console.log("Layout files found:", layouts.map(l => path.relative("d:\\Web\\Learning Management\\client\\src", l)));
