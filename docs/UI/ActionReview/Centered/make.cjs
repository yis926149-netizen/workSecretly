const fs=require('fs')
for(const battle of [true,false]){
 const [name,hi,lo,dark]=battle?['Battle','#ff6241','#d93017','#982514']:['Build','#28c3ff','#007dd6','#03538e']
 const glyph=battle?`<defs><g id="blade"><path fill="#fffdf5" d="M-7 29V-34L0-48L7-34V29Z"/><path fill="#f4dfc1" d="M0-48L7-34V29H0Z"/><path fill="#eacba2" d="M-6 31H6V46H-6Z"/><path fill="#fff0d9" d="M-17 24H17V33H-17Z"/><rect x="-8" y="43" width="16" height="8" rx="1.5" fill="#ffebc8"/></g></defs>
 <g transform="translate(80 78.85) scale(.88)"><use href="#blade" transform="rotate(-45)"/><use href="#blade" transform="rotate(45)"/></g>`:
 `<g transform="translate(77.11 84.79) scale(.76) rotate(43)">
 <path fill="#ffebc8" d="M-8-16H8V47Q8 50 5 50H-5Q-8 50-8 47Z"/><path fill="#fff7e7" d="M-8-14H-3V47H-8Z"/>
 <path fill="#fffdf5" d="M-34-37H8L17-32H23V-35H34V-7H23V-10H16L9-6H-13V-13L-23-18H-34Z"/>
 <path fill="#efd8b7" d="M-34-18V-24H-20L-10-18H10L17-21H23V-10H16L9-6H-13V-13L-23-18ZM23-14H34V-7H23Z"/>
 <path fill="#e9cda3" d="M-10 39H10V48Q10 51 7 51H-7Q-10 51-10 48Z"/>
 </g>`
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="160" height="188" viewBox="0 0 160 188">
<defs>
<linearGradient id="plastic" x2="0" y2="1"><stop stop-color="${hi}"/><stop offset="1" stop-color="${lo}"/></linearGradient>
<linearGradient id="cream" x2="0" y2="1"><stop stop-color="#fff0d9"/><stop offset="1" stop-color="#ffebc8"/></linearGradient>
<path id="hex" d="M77 10Q80 8 83 10L141 43Q144 45 144 49V115Q144 119 141 121L83 154Q80 156 77 154L19 121Q16 119 16 115V49Q16 45 19 43Z"/>
</defs>
<g>
<path fill="url(#cream)" stroke="#ac8052" stroke-width="1.6" stroke-linejoin="round" d="M77 10Q80 8 83 10L141 43Q144 45 144 49V115Q144 119 141 121L98.5 145.2L80 176L61.5 145.2L19 121Q16 119 16 115V49Q16 45 19 43Z"/>
<use href="#hex" transform="translate(80 82) scale(.915) translate(-80 -82)" fill="url(#plastic)" stroke="${dark}" stroke-width="2.1"/>
</g>
<g>${glyph}</g></svg>`
 fs.writeFileSync(name+'.svg',svg)
}
