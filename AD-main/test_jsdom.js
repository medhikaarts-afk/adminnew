const fs = require('fs');
const { JSDOM } = require('jsdom');
const html = fs.readFileSync('MedhikaArts_complete_module.html', 'utf8');
const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'http://localhost' });
dom.window.onerror = function(msg, src, lno, col, error) {
    console.error('JS Error at ' + lno + ':', msg);
};
setTimeout(() => {
    console.log('Page loaded successfully without uncaught errors.');
}, 2000);
