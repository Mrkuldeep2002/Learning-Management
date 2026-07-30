const fs = require('fs');
const path = require('path');

// 1. Copy login.html reference
const loginSourcePath = "C:\\Users\\kulde\\.gemini\\antigravity-ide\\brain\\59a9f975-64ab-49be-ae8f-603dbc054367\\.system_generated\\steps\\169\\content.md";
if (fs.existsSync(loginSourcePath)) {
  let loginContent = fs.readFileSync(loginSourcePath, "utf8");
  // Clean markdown frontmatter
  loginContent = loginContent.replace(/^Title: Live Content[\s\S]*?---\n\n/i, "");
  fs.writeFileSync("d:\\Web\\Learning Management\\refrense\\login.html", loginContent, "utf8");
  console.log("Copied login.html successfully.");
}

// 2. Copy register.html reference
const registerSourcePath = "C:\\Users\\kulde\\.gemini\\antigravity-ide\\brain\\59a9f975-64ab-49be-ae8f-603dbc054367\\.system_generated\\steps\\171\\content.md";
if (fs.existsSync(registerSourcePath)) {
  let registerContent = fs.readFileSync(registerSourcePath, "utf8");
  // Clean markdown frontmatter
  registerContent = registerContent.replace(/^Title: Live Content[\s\S]*?---\n\n/i, "");
  fs.writeFileSync("d:\\Web\\Learning Management\\refrense\\register.html", registerContent, "utf8");
  console.log("Copied register.html successfully.");
}

// 3. Copy become-an-instructor.html reference
const instructorSourcePath = "C:\\Users\\kulde\\.gemini\\antigravity-ide\\brain\\59a9f975-64ab-49be-ae8f-603dbc054367\\.system_generated\\steps\\179\\content.md";
if (fs.existsSync(instructorSourcePath)) {
  let instructorContent = fs.readFileSync(instructorSourcePath, "utf8");
  // Clean markdown frontmatter
  instructorContent = instructorContent.replace(/^Title: Live Content[\s\S]*?---\n\n/i, "");
  fs.writeFileSync("d:\\Web\\Learning Management\\refrense\\become-an-instructor.html", instructorContent, "utf8");
  console.log("Copied become-an-instructor.html successfully.");
}
