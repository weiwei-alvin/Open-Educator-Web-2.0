const fs=require('fs'),B='/home/claude/fonts/node_modules/@fontsource-variable/';
const css=(d,fam,w)=>fs.readFileSync(B+d+'/index.css','utf8').replace(/font-family: '[^']+'/g,`font-family: '${fam}'`).replace(/url\(\.\/files\//g,`url(http://127.0.0.1:4555/${d}/files/`).replace(/format\('woff2-variations'\)/g,"format('woff2')").replace(/font-weight: [^;]+/g,`font-weight: ${w}`);
const G='https://fonts.googleapis.com/css2?family=';
module.exports={
[G+'Literata:wght@200..900&display=swap']:css('literata','Literata','200 900'),
[G+'Noto+Serif+TC:wght@400;600&display=swap']:css('noto-serif-tc','Noto Serif TC','400')+css('noto-serif-tc','Noto Serif TC','600'),
[G+'Source+Sans+3:wght@200..900&display=swap']:css('source-sans-3','Source Sans 3','200 900')};
