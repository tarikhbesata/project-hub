// Assembles docs/index.html: CSS (including Cairo woff2 embedded as data URIs) inlined, app.js kept as a file.
import fs from 'fs';
const build = '/tmp/zk-build';
const cairo = fs.readFileSync('web/fonts/cairo.css', 'utf8');
const css = [
  '/* Cairo (SIL Open Font License) embedded locally, no external font service */',
  cairo,
  fs.readFileSync(build + '/app.css', 'utf8'),
  fs.readFileSync('web/shim.css', 'utf8'),
  fs.readFileSync('web/override.css', 'utf8'),
].join('\n\n');
const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>ذاكرلي — نموذج أولي للمرحلة الأولى</title>
<meta name="description" content="نموذج واجهات عربي (RTL) لمنصة ذاكرلي التعليمية — بيانات تجريبية، والخدمات الذكية غير متصلة." />
<style>
${css}
</style>
</head>
<body>
<div id="root"></div>
<script src="./app.js"></script>
</body>
</html>
`;
fs.mkdirSync('docs', { recursive: true });
fs.writeFileSync('docs/index.html', html);
fs.copyFileSync(build + '/app.js', 'docs/app.js');
fs.writeFileSync('docs/.nojekyll', '');
console.log('built docs/index.html + docs/app.js');
