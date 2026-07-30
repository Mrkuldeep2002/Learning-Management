const fs = require('fs');
const path = require('path');

// 1. Copy index-2.html reference
const htmlSourcePath = "C:\\Users\\kulde\\.gemini\\antigravity-ide\\brain\\59a9f975-64ab-49be-ae8f-603dbc054367\\.system_generated\\steps\\18\\content.md";
if (fs.existsSync(htmlSourcePath)) {
  let htmlContent = fs.readFileSync(htmlSourcePath, "utf8");
  // Clean markdown frontmatter
  htmlContent = htmlContent.replace(/^Title: Live Content[\s\S]*?---\n\n/i, "");
  fs.writeFileSync("d:\\Web\\Learning Management\\refrense\\index-2.html", htmlContent, "utf8");
  console.log("Copied index-2.html successfully.");
}

// 2. Copy script.js reference
const jsSourcePath = "C:\\Users\\kulde\\.gemini\\antigravity-ide\\brain\\59a9f975-64ab-49be-ae8f-603dbc054367\\.system_generated\\steps\\46\\content.md";
if (fs.existsSync(jsSourcePath)) {
  let jsContent = fs.readFileSync(jsSourcePath, "utf8");
  // Clean markdown frontmatter
  jsContent = jsContent.replace(/^Title: Live Content[\s\S]*?---\n\n/i, "");
  fs.writeFileSync("d:\\Web\\Learning Management\\refrense\\script.js", jsContent, "utf8");
  console.log("Copied script.js successfully.");
}

// 3. Copy style.css reference
const cssSourcePath = "C:\\Users\\kulde\\.gemini\\antigravity-ide\\brain\\59a9f975-64ab-49be-ae8f-603dbc054367\\.system_generated\\steps\\54\\content.md";
if (fs.existsSync(cssSourcePath)) {
  let cssContent = fs.readFileSync(cssSourcePath, "utf8");
  // Clean markdown frontmatter
  cssContent = cssContent.replace(/^Title: Live Content[\s\S]*?---\n\n/i, "");
  fs.writeFileSync("d:\\Web\\Learning Management\\refrense\\style.css", cssContent, "utf8");
  console.log("Copied style.css successfully.");
}
