const fs=require('fs')
const variants=[
'<path d="M6 49H58L61 56H3ZM14 45V33L21 25H40L50 35V45Z"/><g transform="rotate(-32 31 29)"><path d="M30 22H57V34H30ZM54 19H63V37H54Z"/></g><circle cx="29" cy="36" r="5" fill="black"/>',
'<path d="M8 49H56L60 56H4ZM12 45V32L19 25H45L52 32V45ZM20 22V7H29V22ZM35 22V7H44V22Z"/><path fill="black" d="M21 33H43V37H21Z"/>',
'<path d="M6 49H58L61 56H3ZM12 45V31L44.54 2.77L49.36 9.16L31 23H40L51 34V45Z"/><g transform="rotate(-37 31 28)"><path d="M37 28H60V36H37Z"/></g><path fill="black" d="M19 34H31L28 39H16Z"/>'
]
variants.forEach((s,i)=>fs.writeFileSync(i+'.svg','<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 64 64"><mask id="m"><g fill="white">'+s+'</g></mask><rect width="64" height="64" fill="white" mask="url(#m)"/></svg>'))
let html=fs.readFileSync('../index.html','utf8').split('<main>')[0]
function tile(src,cost,label=''){return '<article><div class="hex"><img src="'+src+'.svg"><b>'+cost+'</b></div>'+ (label?'<p>'+label+'</p>':'')+'</article>'}
fs.writeFileSync('index.html',html+'<main>'+['A　单管重炮','B　正面双管','C　侧向双管'].map((v,i)=>tile(i,80,v)).join('')+'</main><footer>'+tile('../Supply',50)+tile('../Barracks',60)+tile(0,80)+tile(1,80)+tile(2,80)+tile('../Mystery',25)+'</footer>')
