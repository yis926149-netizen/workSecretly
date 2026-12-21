const fs=require('fs')
for(const blue of [false,true]){
 const w=blue?126:382,r=w-8
 const [a,b,c,d,e,f,h,j,k]=blue?['#50cfff','#1cb5f1','#229fd8','#35b6eb','#0577b3','#3bbcf1','#b2eaff','#076da1','#e6fbff']:['#fff0d9','#ffebc8','#ffe58c','#fff0b4','#bc8b40','#e4b964','#ffefc6','#c78f3b','#fff9e9']
 const studs=blue?[63]:[44,93]
 const seams=blue?[]:[69,138]
 fs.writeFileSync((blue?'fast':'castle')+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="96">
 <defs>
 <linearGradient id="face" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
 <linearGradient id="top" x2="0" y2="1"><stop stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient>
 <linearGradient id="side"><stop stop-color="${e}"/><stop offset=".35" stop-color="${f}"/><stop offset="1" stop-color="${e}"/></linearGradient>
 <filter id="shadow" x="-8%" y="-20%" width="116%" height="145%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#372818" flood-opacity=".2"/></filter>
 </defs>
 <g filter="url(#shadow)"><path fill="url(#top)" d="M8 31L13 13H${r-5}L${r} 31Z"/>
 <path fill="url(#face)" d="M8 31H${r}v49q0 7-7 7H15q-7 0-7-7Z"/></g>
 <path stroke="${k}" stroke-width="2" d="M9 32H${r-1}"/>
 ${seams.map(x=>`<path d="M${x+3} 13l-3 18v55" stroke="${j}" opacity=".42" fill="none"/><path d="M${x+4.5} 13l-3 18v55" stroke="white" opacity=".75" fill="none"/>`).join('')}
 ${studs.map(x=>`<g transform="translate(${x} 10)"><path fill="url(#side)" d="M-15 0v10a15 6 0 0 0 30 0V0"/><ellipse rx="15" ry="6" fill="${h}" stroke="${k}"/></g>`).join('')}
 </svg>`)
}
