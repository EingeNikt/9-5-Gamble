"use strict";
/* Fasst app/ zu einer einzigen HTML-Datei für den Browser zusammen (Schriften eingebettet). */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), app = path.join(root, 'app');
const read = f => fs.readFileSync(path.join(app, f), 'utf8');

const fonts = read('fonts.css').replace(/url\('(fonts\/[^']+)'\)/g, (_, f) =>
  `url(data:font/ttf;base64,${fs.readFileSync(path.join(app, f)).toString('base64')})`);
const html = read('index.html')
  .replace(/<!--CSP--><meta[^>]*>\n/, '')
  .replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, f) => `<style>\n${f === 'fonts.css' ? fonts : read(f)}</style>`)
  .replace(/<script src="([^"]+)"><\/script>/g, (_, f) => `<script>\n${read(f)}</script>`);

fs.mkdirSync(path.join(root, 'dist-browser'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist-browser', 'rubbellos-tycoon.html'), html);
console.log('Fertig: dist-browser/rubbellos-tycoon.html');
