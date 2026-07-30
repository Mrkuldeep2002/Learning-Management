const fs = require('fs');
const path = require('path');
const https = require('https');

const assets = [
  // Master Skills Icons (from assets/img/icons/)
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icons/icon-18.svg', dest: 'icons/icon-18.svg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icons/icon-19.svg', dest: 'icons/icon-19.svg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icons/icon-20.svg', dest: 'icons/icon-20.svg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icons/icon-21.svg', dest: 'icons/icon-21.svg' },
  
  // Footer Icons (from assets/img/icon/)
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icon/icon-19.svg', dest: 'icon/icon-19.svg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icon/icon-20.svg', dest: 'icon/icon-20.svg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icon/icon-21.svg', dest: 'icon/icon-21.svg' }
];

const baseDir = "d:\\Web\\Learning Management\\client\\public";

function download(url, filePath) {
  return new Promise((resolve, reject) => {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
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
  for (const asset of assets) {
    const destPath = path.join(baseDir, asset.dest);
    try {
      await download(asset.url, destPath);
    } catch (e) {
      console.error(`Error downloading ${asset.url}:`, e.message);
    }
  }
}

main();
