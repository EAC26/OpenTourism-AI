// Produce a single portable page with no remote assets.
const fs = require('node:fs');
const path = require('node:path');
const read = (name) => fs.readFileSync(path.join(__dirname, name), 'utf8');
const html = read('index.html')
  .replace(
    /<link rel="stylesheet" href="style\.css"\s*\/?>/,
    () => '<style>\n' + read('style.css') + '</style>',
  )
  .replace(
    /<script src="([a-z]+\.js)"><\/script>/g,
    (_, file) => '<script>\n' + read(file) + '</script>',
  );
if (/<(?:script [^>]*src=|link [^>]*stylesheet)/i.test(html) || !html.includes('<style>')) {
  throw new Error('Failed to inline local assets');
}
fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'dist', 'OpenTourism-AI.html'), html);
