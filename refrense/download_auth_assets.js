const fs = require('fs');
const path = require('path');
const https = require('https');

const assets = [
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/auth/auth-1.svg', dest: 'auth/auth-1.svg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icons/google.svg', dest: 'icons/google.svg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icons/facebook.svg', dest: 'icons/facebook.svg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/shapes/shape-4.png', dest: 'shapes/shape-4.png' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/shapes/shape-5.png', dest: 'shapes/shape-5.png' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/shapes/shape-3.png', dest: 'shapes/shape-3.png' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/feature/feature-5.jpg', dest: 'feature/feature-5.jpg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/feature/feature-6.jpg', dest: 'feature/feature-6.jpg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/shapes/shape-7.svg', dest: 'shapes/shape-7.svg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/feature/feature-4.jpg', dest: 'feature/feature-4.jpg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/shapes/instructor-bg-1.png', dest: 'shapes/instructor-bg-1.png' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/shapes/instructor-bg-2.png', dest: 'shapes/instructor-bg-2.png' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icons/instructor-icon1.svg', dest: 'icons/instructor-icon1.svg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icons/instructor-icon2.svg', dest: 'icons/instructor-icon2.svg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icons/instructor-icon3.svg', dest: 'icons/instructor-icon3.svg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icons/instructor-icon4.svg', dest: 'icons/instructor-icon4.svg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icons/how-it-works-1.svg', dest: 'icons/how-it-works-1.svg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icons/how-it-works-2.svg', dest: 'icons/how-it-works-2.svg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icons/how-it-works-3.svg', dest: 'icons/how-it-works-3.svg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icons/counter-icon1.svg', dest: 'icons/counter-icon1.svg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icons/counter-icon2.svg', dest: 'icons/counter-icon2.svg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icons/counter-icon3.svg', dest: 'icons/counter-icon3.svg' },
  { url: 'https://dreamslms.dreamstechnologies.com/html/template/assets/img/icons/counter-icon4.svg', dest: 'icons/counter-icon4.svg' }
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
