const fs = require('fs');
const path = require('path');

function stripComments(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  const ext = path.extname(filePath);
  
  if (ext === '.css') {
    // remove css block comments
    content = content.replace(/\/\*[\s\S]*?\*\//g, '');
  } else if (ext === '.js' || ext === '.jsx') {
    // remove js block comments
    content = content.replace(/\/\*[\s\S]*?\*\//g, '');
    // remove jsx comments
    content = content.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
    // remove single line comments (but not URLs)
    content = content.replace(/(?<![:"'])\/\/.*$/gm, '');
  }
  
  // Clean up multiple empty lines
  content = content.replace(/\n\s*\n/g, '\n\n');
  fs.writeFileSync(filePath, content);
}

function walkDir(dir) {
  fs.readdirSync(dir).forEach(file => {
    let fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else {
      if (['.js', '.jsx', '.css'].includes(path.extname(fullPath))) {
        stripComments(fullPath);
      }
    }
  });
}

walkDir('./src');
