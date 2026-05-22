const fs = require('fs');
const path = require('path');
const babel = require('@babel/core');

const srcDir = '../ui-reference/app';
const destDir = './src';

function processDirectory(dir, dest) {
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(dir, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      processDirectory(srcPath, destPath);
    } else if (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts')) {
      const isTsx = entry.name.endsWith('.tsx');
      const finalDestPath = destPath.replace(/\.tsx$/, '.jsx').replace(/\.ts$/, '.js');
      
      const code = fs.readFileSync(srcPath, 'utf8');
      
      const result = babel.transformSync(code, {
        filename: srcPath,
        presets: [
          [
            '@babel/preset-typescript',
            { isTSX: isTsx, allExtensions: true }
          ]
        ],
        retainLines: true,
      });

      fs.writeFileSync(finalDestPath, result.code);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

processDirectory(srcDir, destDir);

// Also copy styles
const stylesSrc = '../ui-reference/styles';
const stylesDest = './src/styles';
if (!fs.existsSync(stylesDest)) fs.mkdirSync(stylesDest, { recursive: true });
const styleEntries = fs.readdirSync(stylesSrc, { withFileTypes: true });
for (const entry of styleEntries) {
  if (!entry.isDirectory()) {
    fs.copyFileSync(path.join(stylesSrc, entry.name), path.join(stylesDest, entry.name));
  }
}
console.log('Conversion completed successfully!');
