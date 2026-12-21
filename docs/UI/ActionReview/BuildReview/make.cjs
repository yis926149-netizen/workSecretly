const fs=require('fs')
const shell=fs.readFileSync('../Centered/Build.svg','utf8').split('<g><g transform')[0]
const hammer=`<g transform="rotate(42)">
<rect x="-9" y="-19" width="18" height="69" rx="4" fill="#ffc34b"/>
<path fill="#ed8526" d="M4-12H9V46Q9 50 5 50H-5Q-9 50-9 46V43H4Z"/>
<rect x="-12" y="16" width="24" height="36" rx="5" fill="#ffac30"/>
<path fill="#e77b21" d="M6 16H8Q12 16 12 21V47Q12 52 7 52H-7Q-12 52-12 47V45H6Z"/>
<path fill="#fff7de" d="M-38-10Q-32-38-10-38H10L17-33H21V-38H34Q37-38 37-35V-8Q37-5 34-5H21V-10H16L10-5H-11V-18Q-24-22-38-10Z"/>
<path fill="#e7cc9e" d="M-38-10Q-24-27-6-24V-12H10L16-17H21V-10H16L10-5H-11V-18Q-24-22-38-10M21-12H37V-8Q37-5 34-5H21Z"/>
<circle cx="0" cy="-27" r="4" fill="#c09256"/></g>`
const bricks=`<g fill="#fff5de"><rect x="-39" y="22" width="36" height="16" rx="3"/><rect x="2" y="22" width="36" height="16" rx="3"/><rect x="-18" y="1" width="36" height="16" rx="3"/><rect x="23" y="1" width="15" height="16" rx="3"/></g>`
const wrench=`<g transform="translate(-5 1) rotate(-45) scale(.9)" fill="#ffedca"><path d="M-10-8Q-27-19-18-38L-9-45V-26L0-21L9-26V-45L18-38Q27-19 10-8V34A13 13 0 1 1-10 34Z"/><circle cy="41" r="5" fill="#057ac9"/></g>`
const glyphs=[`<g transform="translate(77 82) scale(.94)">${hammer}</g>`,`<g transform="translate(80 83)">${bricks}<g transform="translate(-11 -15) scale(.60)">${hammer}</g></g>`,`<g transform="translate(80 82) scale(.9)">${wrench}<g transform="translate(6 0)"><g stroke="#087bba" stroke-width="8" transform="rotate(42)"><path d="M0-15V38" stroke-width="28"/></g>${hammer}</g></g>`]
let html='<style>*{margin:0}body{display:flex;background:#fff3dc}section{width:320px;text-align:center;font:700 22px Arial;color:#663e28}header{height:270px;display:grid;place-items:center}div{background:url(../Centered/InGame-14.png) -25px -242px;width:320px;height:222px;position:relative}div img{position:absolute;width:94px;left:113px;top:62px}</style>'
glyphs.forEach((g,i)=>{let name='Build-'+(i+1)+'.svg';fs.writeFileSync(name,shell+g+'</svg>');html+='<section><header><img width="210" src="'+name+'"></header><p style="padding-bottom:18px">'+['A　工匠锤','B　砌墙建造','C　交叉工具'][i]+'</p><div><img src="'+name+'"></div></section>'})
fs.writeFileSync('review.html',html)
