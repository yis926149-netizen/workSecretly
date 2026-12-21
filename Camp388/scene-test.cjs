const assert = require('node:assert/strict')
const {readFileSync} = require('node:fs')
const {stripTypeScriptTypes} = require('node:module')
const read = path => JSON.parse(readFileSync(path, 'utf8'))
const source = ['First','CampGeometry','Campaign','GameAudio','GameSession'].map(name =>
 stripTypeScriptTypes(readFileSync('assets/scripts/'+name+'.ts','utf8')).replace(/^import .*$/gm,'').replaceAll('export ', '')
).join('\n')
const {First, campGeometry, Campaign, GameSession} = new Function(source+';return {First,campGeometry,Campaign,GameSession}')()

// A GM jump replaces the campaign. Hand over the live object once, without
// leaking progress into a fresh preview or a cancelled scene load.
const session = new GameSession()
const campaign = new Campaign()
assert.equal(GameSession.take('Battle'),undefined)
session.handoff('Battle',campaign,7.5)
const received = GameSession.take('Battle')
assert.equal(received,session)
assert.equal(received.campaign,campaign)
assert.equal(received.clock,7.5)
assert.equal(GameSession.take('Battle'),undefined)
session.handoff('Story',campaign,9)
session.cancel()
assert.equal(GameSession.take('Story'),undefined)
session.handoff('Story',campaign,10)
assert.equal(GameSession.take('Battle'),undefined)
assert.equal(GameSession.take('Story'),undefined)

// Creator stores script types in the 23-character form of their asset UUID.
function scriptType(name) {
 const hex = read('assets/scripts/'+name+'.ts.meta').uuid.replaceAll('-', '')
 return hex.slice(0,5) + Buffer.from(hex.slice(5)+'0','hex').toString('base64').slice(0,18)
}

const uuids = new Set()
function load(path) {
 const data = read(path)
 const {uuid} = read(path+'.meta')
 assert(uuid && !uuids.has(uuid), 'Missing or reused UUID for '+path)
 uuids.add(uuid)
 const value = ref => data[ref.__id__]
 const root = value(data[0].scene || data[0].data)
 const info = value(root._prefab)
 const children = n => (n._children || []).map(value)
 function child(parent, path) {
  return path.split('/').reduce((node, name) => {
   const matches = children(node).filter(n => n._name === name)
   assert.equal(matches.length, 1, root._name+' / '+node._name+' / '+name)
   return matches[0]
  }, parent)
 }
 function has(node, type) {
  const matches = node._components.map(value).filter(o => o.__type__ === type)
  assert.equal(matches.length, 1, root._name+' / '+node._name+' needs '+type)
  assert.equal(value(matches[0].node), node)
  return matches[0]
 }
 const linked = new Map()
 for(const ref of info.nestedPrefabInstanceRoots || []) {
  const node = value(ref), prefab = value(node._prefab)
  assert.equal(value(prefab.root), node)
  assert(prefab.asset.__uuid__ && prefab.instance, 'Invalid linked prefab: '+node._name)
  assert.equal(value(prefab.instance).__type__, 'cc.PrefabInstance')
  linked.set(node,prefab)
 }
 function instance(node, asset) {
  const link = linked.get(node)
  assert(link, root._name+' must link '+asset.root._name)
  assert.equal(link.asset.__uuid__, asset.uuid)
  assert.equal(link.fileId, asset.info.fileId)
 }
 return {data,uuid,root,info,value,child,has,children,instance}
}

const prefabs = {}
for(const name of ['GM','GMMenu','Names','Portraits','Level01','Level02']) {
 const asset = prefabs[name] = load('assets/prefabs/'+name+'.prefab')
 assert.equal(asset.data[0].__type__,'cc.Prefab')
 assert.equal(asset.root._name,name)
 assert(asset.info.fileId)
}
function checkLabels(asset, paths, type='cc.Label') {
 for(const path of paths)asset.has(asset.child(asset.root,path),type)
}
checkLabels(prefabs.GM,['Caption'])
checkLabels(prefabs.GMMenu,['Panel/Close','Panel/Row0/Start/Caption','Panel/Row5/Start/Caption'])
checkLabels(prefabs.Names,['军官','小兵','站岗士兵','英雄 A','据点守卫'])
checkLabels(prefabs.Portraits,['Officer','Soldier','HeroA'].map(name=>name+'/Scale/Portrait'),'cc.Sprite')

const build = read('build-web-mobile.json')
for(const name of ['Story','Battle']) {
 const {data,uuid,root,value,child,has,children,instance} = load('assets/'+name+'.scene')
 const story = name === 'Story'
 assert.equal(root._name,name)
 assert.equal(root._id,uuid)
 assert.equal(build.scenes.find(s=>s.url==='db://assets/'+name+'.scene')?.uuid,uuid)
 if(story)assert.equal(build.startScene,uuid)
 const camp = child(root,'Camp')
 const manager = has(camp,scriptType(name+'Manager'))
 assert.notEqual(manager._enabled,false)
 const other = scriptType(story?'BattleManager':'StoryManager')
 assert(!data.some(c=>c.__type__===other),name+' contains the other scene manager')
 has(camp,scriptType('LayoutPreview'))
 const world = child(camp,'Hex Valley')
 const ui = child(camp,'Screen/Battlefield')
 const canvas = has(child(camp,'Screen'),'cc.Canvas')
 assert.equal(value(canvas._cameraComponent), has(child(camp,'Screen/Fixed'),'cc.Camera'))
 has(child(world,'Field Camera'),'cc.Camera')
 has(child(world,'Afternoon'),'cc.DirectionalLight')
 for(const key of ['GM','GMMenu','Dialogue/Names','Dialogue/Portraits'])
  instance(child(ui,'Overlays/'+key),prefabs[key.split('/').at(-1)])
 const excludes = (node,...names) => {
  for(const c of children(node))assert(!names.includes(c._name),name+' must not contain '+c._name)
 }
 if(story) {
  excludes(world,'Defense','Assault')
  excludes(child(ui,'BattleHUD'),'Combat','confirmExit')
  excludes(child(ui,'Overlays'),'Victory','Defeat')
  const city = child(world,'Inner camp')
  const surfaces = new Set(data.filter(c => c.surface).map(c => c.surface))
  for(const id of campGeometry().keys())assert(surfaces.has(id),id)
  for(const key of ['Headquarters/Model','Rifle barracks/Model','Second site/Second rifle camp/Lift/Building',
   'Garrison/Officer/Officer_Story','Garrison/Guard L/Rifleman','Garrison/Guard R/Rifleman'])child(city,key)
  has(child(ui,'BattleHUD/Camp/campBar'),'cc.Sprite')
  has(child(ui,'Overlays/Dialogue/Pages/Help/Line1'),'cc.Label')
  for(const key of ['Mission','Castle','CastleLocked','Barracks','Reward'])child(ui,'Overlays/Home/'+key)
 } else {
  excludes(world,'Inner camp')
  excludes(child(ui,'BattleHUD'),'Camp')
  excludes(child(ui,'Overlays'),'Home','Skip','Battle','Build')
  instance(child(world,'Defense/Level01'),prefabs.Level01)
  instance(child(world,'Assault/Level02'),prefabs.Level02)
  for(const key of ['Combat/Top/supply','Combat/Top/exit','Combat/speed','confirmExit'])
   has(child(ui,'BattleHUD/'+key),'cc.Sprite')
  for(const key of ['Dialogue/Pages/Lesson0/Line1','Victory/Buttons/Continue/Caption','Defeat/Buttons/Retry/Caption'])
   has(child(ui,'Overlays/'+key),'cc.Label')
 }
}

for(const assault of [false,true]) {
 const {root,child} = assault ? prefabs.Level02 : prefabs.Level01
 const f = new First(assault)
 child(root,'Terrain/Arena')
 for(const p of f.tiles) {
  const tile = child(root,(p.owned?'Starter':'Expansion')+'/Tile '+p.q+','+p.r)
  if(p.owned)child(tile,'Ground')
  if(p.built)child(tile,'Building')
 }
 if(assault)child(root,'Enemy Base/Building')
}
const design=read('settings/v2/packages/project.json').general.designResolution
assert.deepEqual([design.width,design.height],[720,1280])
console.log('PASS Story/Battle handoff, build config, managers and isolation, prefab links, camp surfaces, both maps, dialogue and HUD')
