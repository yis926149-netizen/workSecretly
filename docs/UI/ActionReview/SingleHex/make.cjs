const fs=require('fs')
for(const battle of [true,false]){
 const [name,hi,lo,dark]=battle?['Battle','#ff6241','#d93017','#982514']:['Build','#28c3ff','#007dd6','#03538e']
 const glyph=battle?`<defs><g id="blade"><path fill="#fffdf5" d="M-7 29V-34L0-48L7-34V29Z"/><path fill="#f4dfc1" d="M0-48L7-34V29H0Z"/><path fill="#eacba2" d="M-6 31H6V46H-6Z"/><path fill="#fff0d9" d="M-17 24H17V33H-17Z"/><rect x="-8" y="43" width="16" height="8" rx="1.5" fill="#ffebc8"/></g></defs>
 <g transform="translate(80 86) scale(.88)"><use href="#blade" transform="rotate(-45)"/><use href="#blade" transform="rotate(45)"/></g>`:
 `<g transform="translate(80 92) scale(.76) rotate(43)">
 <path fill="#ffebc8" d="M-8-16H8V47Q8 50 5 50H-5Q-8 50-8 47Z"/><path fill="#fff7e7" d="M-8-14H-3V47H-8Z"/>
 <path fill="#fffdf5" d="M-34-37H8L17-32H23V-35H34V-7H23V-10H16L9-6H-13V-13L-23-18H-34Z"/>
 <path fill="#efd8b7" d="M-34-18V-24H-20L-10-18H10L17-21H23V-10H16L9-6H-13V-13L-23-18ZM23-14H34V-7H23Z"/>
 <path fill="#e9cda3" d="M-10 39H10V48Q10 51 7 51H-7Q-10 51-10 48Z"/>
 </g>`
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="160" height="188" viewBox="0 0 160 188">
<defs>
<linearGradient id="plastic" x2="0" y2="1"><stop stop-color="${hi}"/><stop offset="1" stop-color="${lo}"/></linearGradient>
<linearGradient id="stud" x2=".25" y2="1"><stop stop-color="${hi}"/><stop offset="1" stop-color="${lo}"/></linearGradient>
<linearGradient id="cream" x2="0" y2="1"><stop stop-color="#fff0d9"/><stop offset="1" stop-color="#ffebc8"/></linearGradient>
<path id="hex" d="M77 10Q80 8 83 10L141 43Q144 45 144 49V115Q144 119 141 121L83 154Q80 156 77 154L19 121Q16 119 16 115V49Q16 45 19 43Z"/>
<radialGradient id="glow" cx=".28" cy=".14" r=".86"><stop stop-color="#fff" stop-opacity=".42"/><stop offset=".52" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<polygon id="face" points="0,-10 8.660254,-5 8.660254,5 0,10 -8.660254,5 -8.660254,-5"/>
<g id="knob"><use href="#face" y="2.6" fill="${dark}" opacity=".74"/><use href="#face" fill="url(#stud)"/><use href="#face" fill="url(#glow)"/></g>
<filter id="lift" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="3" stdDeviation="1.9" flood-color="#532901" flood-opacity=".23"/></filter>
</defs>
<g filter="url(#lift)">
<path fill="#c3a178" d="M56 154H104L80 185Z"/><path fill="#ffebc8" d="M55 149H105L80 180Z"/>
<use href="#hex" y="7" fill="#cfaf84"/>
<use href="#hex" fill="url(#cream)" stroke="#b89367" stroke-width="2"/>
<path d="M19 49V47L80 12L141 47V49" stroke="#fffaf3" fill="none" stroke-width="1.5" opacity=".58"/>
<use href="#hex" transform="translate(80 82) scale(.875) translate(-80 -82)" fill="url(#plastic)" stroke="${dark}" stroke-width="3"/>
</g>
<use href="#knob" x="80" y="36"/>
<g filter="url(#lift)">${glyph}</g></svg>`
 fs.writeFileSync(name+'.svg',svg)
}
