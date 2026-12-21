const fs=require('fs')
const icons=[
'<path d="M5 10h54v9H5z"/><path fill-rule="evenodd" d="M9 22h46v33H9z M28 26v8h-8v8h8v9h8v-9h8v-8h-8v-8z"/>',
'<path d="M9 36C9 20 17 10 32 10S55 20 55 36ZM9 39H55L61 45V48H3V45ZM14 51H42L37 56H19Z"/>',
'<g transform="rotate(-27 23 32)"><path d="M29 26H54V38H29ZM57 23H65V41H57Z"/></g><path fill-rule="evenodd" d="M7 45V35A15 15 0 0 1 37 35V45ZM16 35A6 6 0 1 0 28 35A6 6 0 1 0 16 35Z"/><path d="M5 49H45L50 56H1Z"/>',
'<path d="M14 22C14 1 51 1 51 21C51 34 37 34 37 42H26C26 29 40 29 40 21C40 14 25 14 25 22Z"/><circle cx="31.5" cy="53" r="6"/>'
]
const names=['Supply','Barracks','Turret','Mystery']
icons.forEach((s,i)=>fs.writeFileSync(names[i]+'.svg','<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 64 64" fill="#fff">'+s+'</svg>'))
fs.writeFileSync('index.html',fs.readFileSync('../index.html','utf8').replaceAll('<b>−','<b>').replace('#4b2f20','#fff').replace('#d5b680','#bc9d68').replace('</style>','footer .hex:before{background:#d5b987}</style>'))
fs.copyFileSync('TurretReview/2.svg','Turret.svg')
