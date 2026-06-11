const fs = require('fs'); 
const html = fs.readFileSync('d:\\SALON PROJECT\\Admin\\AD\\MedhikaArts_booking_module.html', 'utf8'); 
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/); 
if (scriptMatch) { 
  let js = scriptMatch[1]; 

  const prefix = `
const window = { location: { search: '', port: '8080' }, addEventListener: () => {}, scrollTo: () => {}, _calNav: () => {} };
const document = { getElementById: () => ({ innerHTML: '', addEventListener: () => {} }), querySelectorAll: () => ({ forEach: () => {} }), querySelector: () => null };
let fetch = () => Promise.resolve({ json: () => Promise.resolve({}) });
let localStorage = { getItem: () => null, setItem: () => {} };
`;
  
  const executable = prefix + js + `\n\ntry { render(); console.log('Render succeeded'); } catch(e) { console.error('Runtime Error:', e); }`;
  fs.writeFileSync('simulate.js', executable);
}
