const fs = require('fs');
const path = require('path');
const https = require('https');

const baseDir = "d:\\Web\\Learning Management\\client\\public\\category";
if (!fs.existsSync(baseDir)) {
  fs.mkdirSync(baseDir, { recursive: true });
}

function download(url, filePath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filePath);
    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to get '${url}' (${response.statusCode})`));
        return;
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`Downloaded: ${url} -> ${filePath}`);
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(filePath, () => {});
      reject(err);
    });
  });
}

async function main() {
  for (let i = 1; i <= 12; i++) {
    const url = `https://dreamslms.dreamstechnologies.com/html/template/assets/img/icons/category-icon${i}.svg`;
    const dest = path.join(baseDir, `category-icon${i}.svg`);
    try {
      await download(url, dest);
    } catch (e) {
      console.error(`Error downloading ${url}:`, e.message);
    }
  }
}

main();
