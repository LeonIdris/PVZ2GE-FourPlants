const specs=[{"id":"pokra","version":"13.6.3","level":1,"stats":{"Cost":175,"PacketCooldown":7,"StartingCooldown":7,"Hitpoints":300,"PlantTier":1,"ActionDamageNormal":60,"ActionDamageProjectile":150,"ActionDamagePlantfood":500,"FinalStrikeVelocity":533,"PFStrikeVelocity":533,"Pokra_StrikeSlowDuration":2,"Pokra_FinalStrikeSlowDuration":3,"Pokra_PFStrikeSlowDuration":10,"Pokra_TimeBetweenAttacks":0,"PlantFoodPlayCount":4,"RecoveryTime":2.5,"AttackRates":[1,1.5,1.75,2.15],"BasicProjectileAttackRateOverrideValue":1.25,"PlantfoodProjectileAttackRateOverrideValue":1.25,"anchor":{"x":-1.84,"height":-4.25},"reach":2,"trigger":{"mX":0,"mY":-50,"mWidth":160,"mHeight":70},"geometry":{"width":68,"events":{"attack1full":{"8":22.236},"attack2full":{"8":22.236,"18":24.913},"tripleJab":{"8":22.236,"18":24.913,"30":22.236},"quadrupleJab":{"8":22.236,"18":24.913,"30":22.236,"40":24.913}},"launch":{"attack3":{"x":74.626,"height":25.299,"frame":18},"plantfood":{"x":75.679,"height":25.26,"frame":17}}},"strikes":{"attack3":{"offset":{"x":35,"y":-10},"collision":{"mX":-15,"mY":-35,"mWidth":30,"mHeight":70}},"plantfood":{"offset":{"x":35,"y":-10},"collision":{"mX":-15,"mY":-35,"mWidth":30,"mHeight":50}}}},"clips":{"idle":{"frames":38,"fps":30,"events":[]},"idle2":{"frames":38,"fps":30,"events":[]},"attack1":{"frames":6,"fps":30,"events":[{"event":"PlaySample","arg":"Play_Plant_Pokra_Attack_01_Start","frame":0}]},"attack1loop":{"frames":8,"fps":30,"events":[{"event":"PlaySample","arg":"Play_Plant_Pokra_Attack_01_Loop","frame":0},{"event":"use_hit","arg":"","frame":2}]},"attack1end":{"frames":22,"fps":30,"events":[{"event":"PlaySample","arg":"Stop_Plant_Pokra_Attack_01_End","frame":0}]},"attack2":{"frames":6,"fps":30,"events":[{"event":"PlaySample","arg":"Play_Plant_Pokra_Attack_02_Start","frame":0}]},"attack2loop":{"frames":22,"fps":30,"events":[{"event":"PlaySample","arg":"Play_Plant_Pokra_Attack_02_Loop","frame":0},{"event":"use_hit","arg":"","frame":2},{"event":"use_hit","arg":"","frame":12}]},"attack2end":{"frames":20,"fps":30,"events":[{"event":"PlaySample","arg":"Stop_Plant_Pokra_Attack_02_End","frame":0}]},"attack3":{"frames":43,"fps":30,"events":[{"event":"PlaySample","arg":"Play_Plant_Pokra_Plantfood","frame":0},{"event":"use_action","arg":"","frame":18}]},"plantfood":{"frames":43,"fps":30,"events":[{"event":"PlaySample","arg":"Play_Plant_Pokra_Plantfood","frame":0},{"event":"use_action","arg":"","frame":17}]},"water":{"frames":41,"fps":30,"events":[{"event":"PlaySample","arg":"Play_Plant_Pokra_Water","frame":0}]},"attack1full":{"frames":36,"fps":30,"rate":1,"events":[{"event":"use_hit","frame":8}]},"attack2full":{"frames":48,"fps":30,"rate":1.5,"events":[{"event":"use_hit","frame":8},{"event":"use_hit","frame":18}]},"tripleJab":{"frames":56,"fps":30,"rate":1.75,"events":[{"event":"use_hit","frame":8},{"event":"use_hit","frame":18},{"event":"use_hit","frame":30}]},"quadrupleJab":{"frames":70,"fps":30,"rate":2.15,"events":[{"event":"use_hit","frame":8},{"event":"use_hit","frame":18},{"event":"use_hit","frame":30},{"event":"use_hit","frame":40}]}},"fx":{"HIT":{"arm":"HIT","seconds":0.3333333333333333},"HIT2":{"arm":"HIT","seconds":0.3333333333333333},"HIT3":{"arm":"HIT","seconds":0.3333333333333333},"PROJECTILE":{"arm":"PROJECTILE","seconds":0.13333333333333333},"PROJECTILE2":{"arm":"PROJECTILE","seconds":0.13333333333333333},"PROJECTILE3":{"arm":"PROJECTILE","seconds":0.13333333333333333}},"packet":{"x":0,"y":0}},{"id":"heathseeker","version":"13.6.3","level":1,"stats":{"Cost":125,"PacketCooldown":20,"StartingCooldown":10,"PlantTier":1,"HeathSeeker_ActionDamagePiercing":190,"HeathSeeker_ActionDamagePrimary":560,"HeathSeeker_MaxTargets":3,"Hitpoints":300,"DartCount":9,"DartsDiffTime":0.01,"DartStartOffset":40,"DartSlotDegree":25,"IsInstant":true,"anchor":{"x":7.54,"height":-5.22},"flight":{"speed":{"Min":650,"Max":750},"turns":2.75,"lifetime":5}},"clips":{"idle":{"frames":30,"fps":30,"events":[]},"idle2":{"frames":30,"fps":30,"events":[]},"attack_start":{"frames":21,"fps":30,"events":[{"event":"PlaySample","arg":"Play_Plant_HeatSeeker_Attack","frame":0}]},"attack_loop":{"frames":7,"fps":30,"events":[{"event":"use_action","arg":"","frame":1},{"event":"use_action","arg":"","frame":3},{"event":"use_action","arg":"","frame":5}]},"attack_end":{"frames":22,"fps":30,"events":[]},"water":{"frames":56,"fps":30,"events":[{"event":"PlaySample","arg":"Play_Plant_HeatSeeker_Water","frame":0}]}},"fx":{"PROJECTILE":{"arm":"PROJECTILE","seconds":0.13333333333333333},"PROJECTILE2":{"arm":"PROJECTILE","seconds":0.13333333333333333},"PROJECTILE3":{"arm":"PROJECTILE","seconds":0.13333333333333333},"PROJECTILE_HIT":{"arm":"PROJECTILE_HIT","seconds":0.3333333333333333},"PROJECTILE_HIT2":{"arm":"PROJECTILE_HIT","seconds":0.3333333333333333},"PROJECTILE_HIT3":{"arm":"PROJECTILE_HIT","seconds":0.3333333333333333}},"packet":{"x":0,"y":0}},{"id":"elaeocarpus","version":"4.3.2","level":1,"stats":{"Cost":200,"PacketCooldown":10,"Hitpoints":300,"ActionDamageNormal":100,"ProjectileTimeOfFlight":1.2,"InitialMinCooldownTime":1,"NormalCooldownRange":[2.35,2.5],"CloseRangeTiles":3,"SmashTrigger":{"mX":-10,"mY":-50,"mWidth":256,"mHeight":50},"SmashDamage":120,"SmashCooldownRange":[2.85,3],"ExecuteBelow":0.4,"PlantFoodAttackBoostTime":10,"PlantFoodDurationSeconds":2,"PlantFoodBaseDamage":350,"WindDamge":100,"anchor":{"x":-13.53,"height":-2.92},"spawnOffsets":[{"x":15,"y":-95},{"x":15,"y":-95},{"x":15,"y":-95},{"x":0,"y":-40}]},"clips":{"idle":{"fps":30,"frames":60,"events":[]},"attack1":{"fps":30,"frames":49,"events":[{"event":"use_action","frame":31,"arg":""}]},"attack2":{"fps":30,"frames":61,"events":[{"event":"use_action","frame":44,"arg":""}]},"attack3":{"fps":30,"frames":80,"events":[{"event":"use_action","frame":65,"arg":""}]},"plantfood":{"fps":30,"frames":46,"events":[]},"water":{"fps":30,"frames":39,"events":[]}},"fx":{"BULLET":{"arm":"BULLET","seconds":0.06666666666666667},"BULLET2":{"arm":"BULLET","seconds":0.23333333333333334},"HIT":{"arm":"HIT","seconds":0.26666666666666666},"HIT2":{"arm":"HIT","seconds":1},"HIT3":{"arm":"HIT","seconds":1},"HIT4":{"arm":"HIT","seconds":1},"WIND":{"arm":"WIND","seconds":0.43333333333333335},"WIND2":{"arm":"WIND","seconds":0.8333333333333334}},"packet":{"x":0,"y":0}},{"id":"convallariachemist","version":"4.3.2","level":1,"stats":{"Cost":175,"PacketCooldown":20,"Hitpoints":300,"ActionDamageNormal":30,"ProjectileTimeOfFlight":1.2,"InitialMinCooldownTime":1,"NormalCooldownRange":[2.85,3],"PoisonFractionPerSecond":0.01,"StackLimit":3,"DurationSeconds":5,"AvatarBaseDamage":450,"AvatarExplodeDamage":650,"AvatarPoisonInfos":[{"PoisonDuration":5,"PoisonDamage":1},{"PoisonDuration":5,"PoisonDamage":2},{"PoisonDuration":5,"PoisonDamage":3}],"anchor":{"x":-10.08,"height":-3.89},"spawnOffsets":[{"x":50,"y":-95},{"x":15,"y":-40},{"x":15,"y":-40},{"x":50,"y":-95}]},"clips":{"idle":{"fps":30,"frames":60,"events":[]},"idle2":{"fps":30,"frames":60,"events":[]},"attack1":{"fps":30,"frames":81,"events":[{"event":"use_action","frame":23,"arg":""}]},"attack2":{"fps":30,"frames":67,"events":[{"event":"use_action","frame":23,"arg":""}]},"plantfood1":{"fps":30,"frames":120,"events":[{"event":"use_action","frame":30,"arg":""},{"event":"use_action","frame":41,"arg":""},{"event":"use_action","frame":49,"arg":""},{"event":"use_action","frame":58,"arg":""},{"event":"use_action","frame":75,"arg":""}]},"plantfood2":{"fps":30,"frames":120,"events":[{"event":"use_action","frame":30,"arg":""},{"event":"use_action","frame":41,"arg":""},{"event":"use_action","frame":49,"arg":""},{"event":"use_action","frame":58,"arg":""},{"event":"use_action","frame":75,"arg":""}]},"water":{"fps":30,"frames":52,"events":[]}},"fx":{"BULLET":{"arm":"BULLET","seconds":0.5},"BULLET2":{"arm":"BULLET","seconds":0.6333333333333333},"BULLET3":{"arm":"BULLET","seconds":0.6333333333333333},"BULLET4":{"arm":"BULLET","seconds":0.6333333333333333},"BULLET1":{"arm":"BULLET","seconds":0.5},"BULLET12":{"arm":"BULLET","seconds":0.6333333333333333},"BULLET13":{"arm":"BULLET","seconds":0.6333333333333333},"BULLET14":{"arm":"BULLET","seconds":0.6333333333333333},"BULLET_HIT":{"arm":"BULLET_HIT","seconds":0.7666666666666667},"BULLET_HIT2":{"arm":"BULLET_HIT","seconds":0.7666666666666667},"BULLET_HIT3":{"arm":"BULLET_HIT","seconds":0.4666666666666667},"BULLET_HIT4":{"arm":"BULLET_HIT","seconds":1.3333333333333333},"BULLET_HIT5":{"arm":"BULLET_HIT","seconds":1.0666666666666667},"BULLET_HIT1":{"arm":"BULLET_HIT","seconds":0.7666666666666667},"BULLET_HIT12":{"arm":"BULLET_HIT","seconds":0.7666666666666667},"BULLET_HIT13":{"arm":"BULLET_HIT","seconds":0.4666666666666667},"BULLET_HIT14":{"arm":"BULLET_HIT","seconds":1.3333333333333333},"EXPLODE":{"arm":"EXPLODE","seconds":0.7333333333333333},"EXPLODE2":{"arm":"EXPLODE","seconds":1.1333333333333333},"EXPLODE3":{"arm":"EXPLODE","seconds":1.1333333333333333},"EXPLODE_AVATAR":{"arm":"EXPLODE","seconds":1.3333333333333333},"VENOM":{"arm":"VENOM","seconds":0.3333333333333333},"VENOM2":{"arm":"VENOM","seconds":0.3333333333333333},"VENOM3":{"arm":"VENOM","seconds":0.3333333333333333},"VENOM1":{"arm":"VENOM","seconds":1.6666666666666667},"VENOM12":{"arm":"VENOM","seconds":0.8}},"packet":{"x":0,"y":0}}]
// runtime
const ns='garden.fourports',ids=specs.map(p=>p.id)
const hex=s=>Array.from(s,c=>c.charCodeAt(0).toString(16)).join('')
const code=i=>'gpn_'+hex(ns)+'_'+hex(ids[i])
let cc,api,now=0,jobs=[],effects=[],venom=new Map(),reported=new Set()
let soundSettings
const lastSound=new Map()
function sfx(c,key,variants=1,gain=.65){
 if(!c.sounds)return
 try{
  const level=soundSettings?.SoundFXVolume??1
  const tag=c.i+':'+key
  if(!(level>0)||now-(lastSound.get(tag)??-1)<(key==='impact'?.075:.035))return
  const clip=c.sounds[variants===1?key:key+(1+Math.floor(Math.random()*variants))]
  if(!clip)return
  let source=c.audio
  if(!source?.isValid){
   if(!c.parent?.isValid)return
   const n=new cc.Node('FourPorts-Sound')
   n.parent=c.parent
   source=n.addComponent(cc.AudioSource)
   later(3.1,()=>{if(n.isValid)n.destroy()})
  }
  source.playOneShot(clip,Math.min(1,level*gain))
  lastSound.set(tag,now)
 }catch(e){warn(e)}
}
function warn(e){let msg=String(e);if(!reported.has(msg)){reported.add(msg);api.log.warn(msg);api.ui.toast(msg.slice(0,90),'warning')}}
function later(t,run){jobs.push({at:now+t,run,board:generation})}
function tick({deltaSeconds:dt,paused}){
 syncBoard()
 if(paused||!dt)return
 now+=dt
 // Integrate the old dose before processing impacts that refresh it this frame.
 for(const v of venom.values()){
  if(!v.direct||!alive(v.z))continue
  const elapsed=Math.min(now,v.until)-v.last
  if(elapsed<=0)continue
  v.last+=elapsed
  try{
   const b=v.body,p=pos(v.z),w=b?.node?.worldPosition
   const amount=elapsed*v.dps
   if(b&&!b.dead&&b.node?.isValid&&p&&w&&Math.abs(w.x-p.x)<.01&&Math.abs(w.y-p.y)<.01){
    b.dealDamage(new Damage(amount,true,false,false,null,0,false))
   }else v.z.damage(amount)
  }catch(e){warn(e)}
 }
 const due=jobs.filter(x=>x.at<=now+1e-8).sort((a,b)=>a.at-b.at);jobs=jobs.filter(x=>x.at>now+1e-8)
 for(const x of due)try{if(x.board===generation)x.run()}catch(e){warn(e)}
 for(const [k,v] of venom){
  if(v.until<=now||!alive(v.z)||v.layer?.isActive?.()===false){
   clearVenom(v);venom.delete(k)
  }else if(v.mark?.isValid){
   const p=pos(v.z)
   if(p)v.mark.setWorldPosition(p.x,p.y+v.height,v.depth)
  }
 }
 for(const [id,v] of potionHistory)if(!alive(v.z))potionHistory.delete(id)
 retireTints();updateHaze();effects=effects.filter(e=>{
  if(!e.node.isValid)return false
  const t=Math.min(1,(now-e.start)/e.time)
  if(t>=1){e.node.destroy();return false}
  if(e.guided)return true
  let dest=alive(e.z)?pos(e.z):null
  let x=dest?.x??e.to.x,y=e.horizontal?e.from.y:dest?.y??e.to.y
  const dx=x-e.from.x,dy=y-e.from.y+e.endH-e.startH
  const px=e.from.x+dx*t,py=e.from.y+e.startH+dy*t+4*e.arc*t*(1-t)
  moveEffect(e,px,py)
  if(e.aim)e.node.angle=Math.atan2(dy+4*e.arc*(1-2*t),dx)*180/Math.PI
  return true
 })
}
function moveEffect(e,x,y){
 if(e.node.setWorldPosition)e.node.setWorldPosition(x,y,e.depth)
 else e.node.setPosition(x+e.offsetX,y+e.offsetY,0)
}
const effectScales=[
 {PROJECTILE:.49,HIT:.43},
 {PROJECTILE:.39,PROJECTILE_HIT:.45},
 {BULLET:.8,HIT:.54,WIND:.63},
 {BULLET:.68,BULLET_HIT:.64,EXPLODE:.82,VENOM:.52}
]
function visual(c,clip,from,to,time,arc=0,z=null){
 if(!from||!to)return
 let n
 try{
 // A dart can still be travelling when the consumable's death clip ends.
 if(c.node?.isValid&&c.db?.isValid&&!c.ending){
  const origin=c.node.position,p=pos(c.me)||origin
  const projectiles=c.owner?.inLane?.prjLayer
  const parent=projectiles?.isValid?projectiles:c.node.parent
  c.fx={parent,layer:parent?.layer??c.node.layer,asset:c.db.dragonAsset,atlas:c.db.dragonAtlasAsset,
   offsetX:origin.x-p.x,offsetY:origin.y-p.y,depth:parent?.worldPosition?.z??0,baseX:p.x}
 }
 if(!c.fx||c.fx.parent?.isValid===false)return
 const {parent,layer,asset,atlas,offsetX,offsetY,baseX}=c.fx
 const descriptor=specs[c.i].fx[clip]
 if(!descriptor)throw Error('缺少特效 '+clip)
 n=new cc.Node('FourPorts-'+clip);n.layer=layer;n.parent=parent
 n.addComponent(cc.UITransform).setContentSize(64,64)
 const d=n.addComponent(cc.dragonBones.ArmatureDisplay)
 d.dragonAsset=asset;d.dragonAtlasAsset=atlas;const family=descriptor.arm
 d.armatureName=family
 // The tier-one spike has a nominal width of 94 PAM units.
 const scale=c.i===0&&family==='PROJECTILE'?cellWidth(c)/94:(effectScales[c.i][family]??.5)
 n.setScale?.(scale/Math.abs(parent?.worldScale?.x||1),scale/Math.abs(parent?.worldScale?.y||1),1)
 const aim=family==='PROJECTILE'||family==='BULLET'&&(c.i===2||c.i===3)
 const center=family==='WIND'?32:family==='EXPLODE'?30:39
 const startH=from.height??(z&&Math.abs(from.x-baseX)<1?[53,51,74,64][c.i]:center),endH=to.height??center
 const effect={node:n,depth:c.fx.depth,offsetX,offsetY,aim,startH,endH,start:now,from:{...from},to:{...to},arc,z}
 moveEffect(effect,from.x,from.y+startH)
 if(aim)n.angle=Math.atan2(to.y-from.y+endH-startH+4*arc,to.x-from.x)*180/Math.PI
 const loop=family==='PROJECTILE'||family==='BULLET'||family==='WIND'
 const state=d.playAnimation(clip,loop?0:1)
 effect.time=loop?time:descriptor.seconds
 if(!loop&&state?.totalTime)state.timeScale=state.totalTime/effect.time
 effects.push(effect)
 return effect
 }catch(e){if(n?.isValid)n.destroy();warn(e)}
}
function play(c,name,sec){
 if(c.i===0){
  if(name==='attack3'||name==='plantfood')sfx(c,'finisher')
  else sfx(c,name==='attack1full'?'start1':'start2',1,1)
 }else if(c.i===1&&name==='attack_start')sfx(c,'release',2,.42)
 else if(c.i>=2&&name.startsWith('plantfood'))sfx(c,'nitro')
 if(!c.db?.isValid)return
 const seq=++c.seq;let state;try{state=c.db.playAnimation(name,1)}catch(e){warn(e);return}
 try{if(state&&state.totalTime>0)state.timeScale=state.totalTime/sec}catch(e){warn(e)}
 if(specs[c.i].stats.IsInstant)return
 later(sec,()=>{if(!c.retired&&c.db?.isValid&&c.seq===seq&&alive(c.me))c.db.playAnimation('FieldIdle',0)})
}
function alive(z){try{return !!z?.isAlive()}catch{return false}}
function pos(z){try{return z?.snapshot()?.position||null}catch{return null}}
function localPlant(owner,cell){
 return {localOnly:true,
  isAlive:()=>!!owner.node?.isValid&&!owner.dead,
  snapshot:()=>{
   const tile=owner.inLnC||owner.plantInLnC||cell
   return {laneIndex:tile?.lIndex,columnIndex:tile?.cIndex,position:owner.node.worldPosition??owner.node.position}
  },
  eliminate:()=>owner.die()
 }
}
function matchPlant(owner,i){
 const cell=owner.inLnC||owner.plantInLnC
 const candidates=api.entities.list({kind:'plant',alive:true,codename:code(i)}).filter(z=>alive(z)&&pos(z))
 if(cell&&cell.lIndex>=0&&cell.cIndex>=0){
  const exact=candidates.find(z=>{let a=z.snapshot();return a.laneIndex===cell.lIndex&&a.columnIndex===cell.cIndex})
  if(exact)return exact
  if(cell.isInLawn?.()&&owner.node?.isValid)return localPlant(owner,cell)
  if(candidates.some(z=>z.snapshot().laneIndex!=null&&z.snapshot().columnIndex!=null))return null
 }
 const p=owner.node.worldPosition||owner.node.position
 return candidates.slice().sort((a,b)=>Math.hypot(pos(a).x-p.x,pos(a).y-p.y)-Math.hypot(pos(b).x-p.x,pos(b).y-p.y))[0]
}
function victim(c,old){
 if(alive(old)&&pos(old))return old
 if(!alive(c.me)||c.retired)return null
 return (c.i===1||now<c.foodUntil&&c.i===3?enemies():row(c))[0]
}
let grid,Damage,plants,serial=0
const tombRefs=new WeakMap()
function obstacles(){
 if(!grid?.component||!Damage)return []
 const targets=[]
 for(const cell of grid.getAllLnC()){
  const t=cell?.tombstone
  if(!t||t.hidden||t.dead||t.node?.isValid===false||!(t.health>0)||typeof t.dealDamage!=='function')continue
  let ref=tombRefs.get(t)
  if(!ref||ref.cell!==cell){
   ref={cell,id:'garden-grid-'+(++serial),obstacle:true,
    isAlive:()=>cell.tombstone===t&&!t.hidden&&!t.dead&&t.node?.isValid!==false&&t.health>0,
    snapshot:()=>({laneIndex:cell.lIndex,columnIndex:cell.cIndex,position:grid.getSquareWorldPosition(cell.lIndex,cell.cIndex)}),
    getHealth:()=>({current:t.health,max:t.toughness}),
    damage:value=>{if(ref.isAlive())t.dealDamage(new Damage(value))}
   }
   tombRefs.set(t,ref)
  }
  targets.push(ref)
 }
 return targets
}
const enemies=()=>api.entities.list({kind:'zombie',alive:true}).filter(z=>z.snapshot().team!=='plant'&&pos(z)).concat(obstacles())
function slow(z,duration,drug=false,c){
 if(!z.obstacle&&alive(z)&&api.status.supports(z,'sap')){const result=api.status.apply(z,{effect:'sap',duration});if(!drug&&result?.ok!==false){rememberTint(z,duration,false);addHaze(z,duration,false,c)}}
}
function clearVenom(v){
 if(v.mark?.isValid)v.mark.destroy()
 v.layer?.dispose?.()
}
function showVenom(c,v){
 const parent=c?.fx?.parent
 if(!parent?.isValid||!cc?.Graphics||!cc.Color)return
 try{
  const node=v.mark=new cc.Node('FourPorts-Venom')
  node.layer=parent.layer;node.parent=parent
  node.addComponent(cc.UITransform).setContentSize(36,12)
  node.setScale(1/Math.abs(parent.worldScale?.x||1),1/Math.abs(parent.worldScale?.y||1),1)
  const g=node.addComponent(cc.Graphics)
  const rgb=[[171,130,255],[155,48,255],[85,26,139]][v.n-1]
  for(let j=0;j<v.n;j++){
   const x=(j-(v.n-1)/2)*10
   g.fillColor=new cc.Color(245,225,255,245);g.circle(x,0,4.5);g.fill()
   g.fillColor=new cc.Color(...rgb,255);g.circle(x,0,3.5);g.fill()
  }
  v.height=cellWidth(c)*1.45;v.depth=parent.worldPosition?.z??0
  const p=pos(v.z);node.setWorldPosition(p.x,p.y+v.height,v.depth)
 }catch(e){if(v.mark?.isValid)v.mark.destroy();v.mark=null;warn(e)}
}
const potionHistory=new Map()
function activePotion(z){
 const v=venom.get(z.id)
 return v&&v.until>now&&alive(v.z)&&v.layer?.isActive?.()!==false?v:null
}
function poison(z,stacks=1,c){
 if(z.obstacle||!alive(z))return
 const limits=specs[3].stats,hp=z.getHealth(),old=venom.get(z.id)
 const active=activePotion(z),history=potionHistory.get(z.id)
 let n=history&&alive(history.z)?history.n:1
 let count=Math.min(limits.StackLimit,(active?.count||0)+1)
 if(stacks===limits.StackLimit){n=limits.StackLimit;count=1}
 else if(count===limits.StackLimit&&n<limits.StackLimit){n++;count=1}
 const desc={effect:'poison',duration:limits.DurationSeconds,damagePerSecond:(hp.max||hp.current)*limits.PoisonFractionPerSecond*n}
 const layers=api.status.layers
 // GE's built-in poison also forces a face swap and a shader pass.
 const b=typeof Damage==='function'?potionBody(z):null
 const body=typeof b?.dealDamage==='function'?b:null
 const direct=!!body||typeof Damage==='function'&&typeof z.damage==='function'
 const result=!direct&&layers?.supports?.(z,'poison')?layers.apply(z,desc):null
 if(!direct&&!result?.layer&&api.status.apply(z,desc)?.ok===false)return
 if(old)clearVenom(old)
 potionHistory.set(z.id,{z,n})
 const v={z,n,count,until:now+limits.DurationSeconds,layer:result?.layer,body,direct,last:now,dps:desc.damagePerSecond}
 venom.set(z.id,v);slow(z,limits.DurationSeconds,true);const tinted=rememberTint(z,limits.DurationSeconds,true);if(!addHaze(z,limits.DurationSeconds,true,c)&&!tinted)showVenom(c,v)
}
function hit(c,z,dmg,kind='',height){
 if(!alive(z))return
 let p=pos(z)
 if(p&&Number.isFinite(height))p={x:p.x,y:p.y,height}
 if(kind)sfx(c,'impact',c.i===3?1:3,c.i===1?.22:.45)
 if(kind)visual(c,kind,p,p)
 z.damage(dmg,!c.me.localOnly&&alive(c.me)?{source:c.me}:{})
}
function launch(c,z,name,delay,arc,impact,from=null){
 if(!from){
  const origin=pos(c.me)
  if(!origin)return
  const action=c.i===2?(name==='BULLET2'?3:arc===0?1:0):(name==='BULLET3'?2:0)
  const offset=specs[c.i].stats.spawnOffsets?.[action]
  const scale=cellWidth(c)/80
  const shift=specs[c.i].stats.anchor
  from=offset?{x:origin.x+offset.x*scale+shift.x*cellWidth(c)/68,y:origin.y,height:-offset.y*scale+shift.height*cellWidth(c)/68}:origin
 }
 z=victim(c,z);if(!z||!from)return
 if(c.i===2){
  sfx(c,'throw',2)
  sfx(c,name==='BULLET'&&arc===0?'smash':'attack',1,1)
 }else if(c.i===3)sfx(c,'attack')
 const horizontal=c.i===2&&name==='BULLET2'
 const end=horizontal?{x:pos(z).x,y:from.y,height:from.height}:{...pos(z)}
 const shot=visual(c,name,from,end,delay,arc,z)
 if(shot?.to&&horizontal)shot.horizontal=true
 if(!horizontal&&!(c.i===3&&name==='BULLET3')){
  later(delay,()=>{if(alive(z))impact(z)})
  return
 }
 // Retain the last valid landing cell even when rendering is unavailable.
 const deadline=now+delay,source=c.me.snapshot()
 const plant={columnIndex:source.columnIndex,position:{...source.position}}
 let last
 function follow(){
  const a=alive(z)?z.snapshot():null
  if(a?.position){
   last={laneIndex:a.laneIndex,columnIndex:a.columnIndex,position:{...a.position}}
   if(shot?.to){
    shot.to.x=a.position.x
    if(!horizontal)shot.to.y=a.position.y
   }
  }
  if(now+1e-8<deadline){later(0,follow);return}
  if(last)impact(a?.position?z:null,last,plant)
 }
 follow()
}
function row(c){
 const p=c.me.snapshot()
 if(!p.position)return []
 const lane=c.owner?.inLnC?.lIndex??p.laneIndex
 return enemies().filter(z=>{const target=z.snapshot()
 const same=target.laneIndex!=null&&lane!=null?target.laneIndex===lane:Math.abs(target.position.y-p.position.y)<48
 return same&&target.position.x>=p.position.x-20}).sort((a,b)=>pos(a).x-pos(b).x)
}
function distance(c,z){const a=c.me.snapshot(),b=z.snapshot();return b.columnIndex!=null&&a.columnIndex!=null?b.columnIndex-a.columnIndex:(b.position.x-a.position.x)/100}
function act(c,t,fn){const epoch=c.epoch;later(t,()=>{if(!c.retired&&c.epoch===epoch&&alive(c.me))fn()})}
function cellWidth(c){
 if(grid?.SquareWidth>0)return grid.SquareWidth
 const cells=c.owner?.inLane?.laneLnCs
 const xs=Array.isArray(cells)?cells.map(t=>t?.node?.worldPosition?.x).filter(Number.isFinite).sort((a,b)=>a-b):[]
 return xs.length>1&&xs[1]>xs[0]?xs[1]-xs[0]:grid?.SquareWidth||100
}





// roster
let rosterMethods=new WeakMap(),rosterEnabled=true
const rosterUndo=[]
function installRoster(ctx){
 if(!rosterEnabled||!ctx.engine)return
 const engine=ctx.engine
 const players=engine.getAllPlayerProperties?.()??engine.getSystemModule?.('chunks:///_virtual/PlayerProperties.ts')?.AllPlayerProperties
 if(!players?.getPlantProgressByID)return
 const keys=ids.map((_,i)=>code(i))
 function index(id){
  const key=typeof id==='string'&&keys.includes(id)?id:plantEnum?.[id]??plants?.plantRes?.PlantFeatures?.[id]?.CODENAME
  return keys.indexOf(key)
 }
 const views=new WeakMap()
 function unlocked(owner,key){
  let map=views.get(owner)
  if(!map)views.set(owner,map=new Map())
  if(!map.has(key)){
   const record=owner[key]
   map.set(key,{...record,plantID:undefined,progress:2,medal:false,boost:0,tutorialLevel:1,costume:record?.costume??-1,costumes:[...(record?.costumes||[])]})
  }
  return map.get(key)
 }
 function wrap(target,methodName,handler){
  if(typeof target?.[methodName]!=='function')return
  let installed=rosterMethods.get(target)
  if(!installed)rosterMethods.set(target,installed=new Map())
  const raw=target[methodName]
  if(installed.has(methodName))return
  const descriptor=Object.getOwnPropertyDescriptor(target,methodName)
  function wrapped(...args){
   const callNext=(...values)=>raw.apply(this,values.length?values:args)
   return rosterEnabled?handler({args,callNext}):callNext()
  }
  target[methodName]=wrapped
  if(target[methodName]!==wrapped)throw Error('无法安装植物解锁逻辑 '+methodName)
  installed.set(methodName,wrapped)
  rosterUndo.push(()=>{
   if(target[methodName]!==wrapped)return
   if(descriptor)Object.defineProperty(target,methodName,descriptor)
   else delete target[methodName]
  })
 }
 wrap(players,'getPlantProgressByID',({args,callNext})=>{
  const i=index(args[0]),owner=players.currentPlayer
  return i<0||!owner?callNext(...args):unlocked(owner.plantProps??owner,keys[i])
 })
 wrap(players,'getPlantProgressProps',({args,callNext})=>{
  const props=callNext(...args)
  if(!props)return props
  return new Proxy(props,{
   ownKeys(target){
    const names=Reflect.ownKeys(target)
    return rosterEnabled&&Object.isExtensible(target)?[...new Set([...names,...keys])]:names
   },
   has(target,key){return (rosterEnabled&&keys.includes(key))||Reflect.has(target,key)},
   getOwnPropertyDescriptor(target,key){
    const d=Reflect.getOwnPropertyDescriptor(target,key)
    if(!rosterEnabled||!keys.includes(key)||(d?!d.configurable:!Object.isExtensible(target)))return d
    return {value:unlocked(target,key),enumerable:true,configurable:true,writable:false}
   },
   get(target,key){
   return rosterEnabled&&keys.includes(key)?unlocked(target,key):Reflect.get(target,key)
  }})
 })
 wrap(players,'getObtainedPlantTypes',({args,callNext})=>{
  const result=callNext(...args),owner=players.currentPlayer
  if(!owner||!result?.Types||!result.PPs)return result
  const Types=result.Types.slice(),PPs=result.PPs.slice()
  for(const key of keys){
   const pos=Types.indexOf(key)
   const record=unlocked(owner.plantProps??owner,key)
   if(pos<0){Types.push(key);PPs.push(record)}
   else PPs[pos]=record
  }
  return {...result,Types,PPs}
 })
 wrap(plants,'getPlantAlmanac',({args,callNext})=>{
  const entry=callNext(...args),i=index(args[0])
  if(i<0||!entry)return entry
  const p=specs[i].stats
  const field=(TYPE,zh,en)=>({TYPE,SORT:{zh,en}})
  const damage=i===1?[p.HeathSeeker_ActionDamagePrimary,p.HeathSeeker_ActionDamagePiercing]:[p.ActionDamageNormal,i===0?p.ActionDamageProjectile:p.SmashDamage].filter(Number.isFinite)
  const text=damage.join(' / ')
  const elements=[{TYPE:'SUNCOST'},{TYPE:'RECHARGE'},{TYPE:'TOUGHNESS'},
   field('DAMAGE',text,text),field('RANGE',...([['前方两格','Two tiles ahead'],['全场','Board-wide'],['整行','Lane'],['整行','Lane']][i])),
   field('AREA',...([['穿透','Piercing'],['追踪穿透','Homing, piercing'],['弹射 / 单体','Bounce / single'],['单体','Single']][i]))]
  elements.push({TYPE:'FAMILY'})
  return {...entry,Elements:elements}
 })
 return players
}

// tints
const bodyTints=new Map()
let tintHook=false
function tintBody(b){
 const v=bodyTints.get(b)
 if(!v||b.dead||!b.body?.db||!cc?.Color)return
 const venomState=venom.get(v.z.id)
 const poisonOn=v.poisonUntil>now&&venomState?.until>now
 const sapOn=v.sapUntil>now&&b.sapflingCD!==0
 if(!poisonOn&&!sapOn)return
 const db=b.body.db,base=db.color
 if(!base?.a)return
 const channels=[base.r,base.g,base.b]
 const multiply=rgb=>{for(let i=0;i<3;i++)channels[i]=Math.floor(channels[i]*rgb[i]/255)}
 if(sapOn)multiply([251,90,250])
 if(poisonOn)multiply([[171,130,255],[155,48,255],[85,26,139]][venomState.n-1])
 db.color=new cc.Color(...channels,base.a)
 v.painted=true
}
function finishTints(){
 for(const [b,v] of bodyTints){
  if(!v.painted&&b.node?.isValid&&!b.dead&&typeof b.shouldColor==='function'){
   try{
    b.shouldColor()
    if(!v.painted)tintBody(b)
   }catch(e){warn(e)}
  }
  v.painted=false
 }
}
function startTintFallback(ctx){
 const event=cc?.Director?.EVENT_AFTER_UPDATE
 if(!event||!cc.director?.on||!cc.director?.off)return
 cc.director.on(event,finishTints)
 ctx.events?.onDispose?.(()=>cc.director.off(event,finishTints))
 tintHook=true
}
function installTint(ctx){
 if(!ctx.unsafe?.hooks?.wrapMethod)return
 const proto=ctx.engine.getSystemModule('chunks:///_virtual/Zombie.ts')?.Zombie?.prototype
 if(typeof proto?.shouldColor!=='function')return
 ctx.unsafe.hooks.wrapMethod({target:proto,methodName:'shouldColor',handler:({thisArg,callNext})=>{
  const result=callNext()
  try{tintBody(thisArg)}catch(e){warn(e)}
  return result
 }})
 tintHook=true
}
function potionBody(z){
 try{
  const a=z.snapshot(),p=a.position
  if(!p||a.laneIndex==null)return false
  const pool=grid?.getLane?.(a.laneIndex)?.zombiePool?.()||[]
  const found=pool.filter(b=>{
   const w=b.node?.worldPosition
   return !b.dead&&w&&Math.abs(w.x-p.x)<.01&&Math.abs(w.y-p.y)<.01
  })
  return found.find(b=>bodyTints.get(b)?.z.id===z.id)??(found.length===1?found[0]:found.find(b=>a.nodeName&&b.node.name===a.nodeName&&!bodyTints.has(b)))
 }catch{return null}
}
function rememberTint(z,duration,poisoned){
 if(!tintHook)return false
 try{
  const b=potionBody(z)
  if(!b?.body?.db)return false
  let v=bodyTints.get(b)
  if(!v||v.z.id!==z.id)v={z,sapUntil:0,poisonUntil:0}
  if(poisoned)v.poisonUntil=now+duration
  else v.sapUntil=Math.max(v.sapUntil,now+duration)
  v.painted=false
  bodyTints.set(b,v)
  return true
 }catch{return false}
}
function retireTints(all=false){
 for(const [b,v] of bodyTints){
  if(!all&&!b.dead&&alive(v.z)&&(v.sapUntil>now||v.poisonUntil>now&&venom.has(v.z.id)))continue
  bodyTints.delete(b)
  if(b.node?.isValid&&!b.dead)try{b.shouldColor()}catch{}
 }
}


// haze
const hazeGroups=new Map()
function removeHaze(group){
 for(const cloud of group.clouds)if(cloud.node?.isValid)cloud.node.destroy()
}
function addHaze(z,duration,drug,c){
 if(!cc?.Graphics||!cc.UIOpacity||!cc.Color)return false
 const key=(drug?'drug:':'sap:')+z.id
 const prior=hazeGroups.get(key)
 if(prior&&alive(prior.z)&&prior.parent.isValid&&prior.clouds.every(t=>t.node.isValid)){
  prior.until=Math.max(prior.until,now+duration)
  return true
 }
 if(prior){removeHaze(prior);hazeGroups.delete(key)}
 const group={z,drug,clouds:[],until:now+duration,start:now}
 try{
  const lane=z.snapshot().laneIndex
  const parent=group.parent=(lane!=null?grid?.getLane?.(lane)?.prjLayer:null)??c?.fx?.parent
  if(!parent?.isValid)return false
  group.width=grid?.SquareWidth||68
  group.phase=(Number(z.id)||pos(z)?.x||0)*.17
  const rgb=drug?[16,201,39]:[227,51,231]
  for(let i=0;i<3;i++){
   const node=new cc.Node(drug?'FourPorts-PotionMist':'FourPorts-StallMist')
   const cloud={node};group.clouds.push(cloud)
   node.layer=parent.layer;node.parent=parent
   node.addComponent(cc.UITransform).setContentSize(64,64)
   cloud.opacity=node.addComponent(cc.UIOpacity)
   const g=node.addComponent(cc.Graphics)
   // Paint only on creation. Animate the soft edges with node transforms.
   for(let j=10;j>0;j--){
    g.fillColor=new cc.Color(...rgb,Math.round(3+20*Math.sin(Math.PI*j/11)))
    g.circle(0,0,j*3);g.fill()
   }
  }
  animateHaze(group)
  hazeGroups.set(key,group)
  return true
 }catch(e){removeHaze(group);warn(e);return false}
}
function animateHaze(group){
 const {z,parent,width:w,phase,drug}=group,p=pos(z)
 if(!p)return
 const age=now-group.start
 const strength=Math.min(1,(age+.04)/.15,(group.until-now)/.18)
 const sx=Math.abs(parent.worldScale?.x||1),sy=Math.abs(parent.worldScale?.y||1)
 group.clouds.forEach(({node,opacity},i)=>{
  const t=(age/1.15+i/3)%1
  const a=phase+i*2.1+age*2.8
  const x=p.x+w*(.16*Math.sin(a)-.44*t)
  const y=p.y+w*(.34+.68*t+.10*Math.cos(a))
  const scale=w/68*(.62+.86*t)
  node.setWorldPosition(x,y,parent.worldPosition?.z??0)
  node.setScale(scale*1.22/sx,scale/sy,1)
  opacity.opacity=Math.round((drug?224:197)*strength*Math.sin(Math.PI*t))
 })
}
function updateHaze(reset=false){
 for(const [id,g] of hazeGroups){
  if(!reset&&now<g.until&&alive(g.z)&&g.parent.isValid&&g.clouds.every(c=>c.node.isValid)&&(!g.drug||activePotion(g.z))){
   try{animateHaze(g);continue}catch(e){warn(e)}
  }
  removeHaze(g);hazeGroups.delete(id)
 }
}

// pokra
function spike(c,powered){
 const p=c.me.snapshot(),width=cellWidth(c),lane=p.laneIndex??c.owner?.inLnC?.lIndex
 const cells=api.board?.listCells?.()||[]
 const last=cells.length?Math.max(...cells.map(x=>x.columnIndex).filter(Number.isFinite),8):8
 const stats=specs[0].stats,kind=powered?'plantfood':'attack3'
 const anchor=stats.geometry.launch[kind],scale=width/stats.geometry.width
 const {offset,collision}=stats.strikes[kind]
 const from={x:p.position.x+(anchor.x+stats.anchor.x)*scale,y:p.position.y,height:(anchor.height+stats.anchor.height)*scale}
 const speed=(powered?stats.PFStrikeVelocity:stats.FinalStrikeVelocity)*width/80
 const end=p.position.x+Math.max(2,last+1-(p.columnIndex??0))*width
 const start=now,seen=new Set()
 visual(c,'PROJECTILE',from,{x:end,y:from.y,height:from.height},(end-from.x)/speed)
 // Sweep the space between the source spawn offset and the animated release point once.
 let left=p.position.x+(offset.x+collision.mX)*width/80
 const front=(collision.mX+collision.mWidth)*width/80
 function step(){
  const right=Math.min(end,from.x+speed*(now-start))
  for(const z of enemies()){
   const a=z.snapshot()
   if(seen.has(z.id)||a.position.x<left||a.position.x>right+front)continue
   if(lane!=null&&a.laneIndex!=null?lane!==a.laneIndex:Math.abs(a.position.y-from.y)>=48)continue
   seen.add(z.id);hit(c,z,powered?stats.ActionDamagePlantfood:stats.ActionDamageProjectile,'HIT3',from.height);slow(z,powered?stats.Pokra_PFStrikeSlowDuration:stats.Pokra_FinalStrikeSlowDuration,false,c)
  }
  left=right
  if(right<end)later(0,step)
 }
 step()
}
function pokraTargets(c,p){
 const origin=c.me.snapshot(),lane=c.owner?.inLane
 const index=c.owner?.inLnC?.lIndex??origin.laneIndex
 const scale=cellWidth(c)/80,r=p.trigger
 const left=origin.position.x+r.mX*scale,right=left+r.mWidth*scale
 // PAM y grows downwards, GE world y grows upwards.
 const top=origin.position.y-r.mY*scale,bottom=top-r.mHeight*scale
 const pool=lane?.zombiePool?.()??[]
 let area
 return enemies().filter(t=>{
  const a=t.snapshot(),v=a.position
  if(!v||(index!=null&&a.laneIndex!=null?index!==a.laneIndex:Math.abs(v.y-origin.position.y)>=48))return false
  if(!t.obstacle&&pool.length){
   const matches=pool.filter(b=>{
    const w=b.node?.worldPosition
    return !b.dead&&w&&Math.abs(w.x-v.x)<.01&&Math.abs(w.y-v.y)<.01
   })
   const body=matches.length===1?matches[0]:matches.find(b=>a.nodeName&&b.node.name===a.nodeName)
   if(body&&'bodyRec' in body){
    const box=body.bodyRec
    if(!box)return false
    const pts=[box.point1,box.point2,box.point3,box.point4]
    if(!pts.every(q=>Number.isFinite(q?.x)&&Number.isFinite(q?.y)))return false
    const xs=pts.map(q=>q.x),ys=pts.map(q=>q.y)
    const lo=Math.min(...xs),hi=Math.max(...xs),low=Math.min(...ys),high=Math.max(...ys)
    if(hi<=lo||high<=low||hi<left||lo>right||high<bottom||low>top)return false
    if(typeof box.constructor.createRectangleCenter==='function'){
     area??=box.constructor.createRectangleCenter({x:(left+right)/2,y:(top+bottom)/2},right-left,top-bottom)
     return area.judgeCrossRec(box)
    }
    return true
   }
  }
  return v.x>=left&&v.x<=right+1e-6
 })
}
const pokra={
 attack(c,p,z){
  if(c.phase===jabs.length){
   c.phase=0
   c.next=now+motion(c,'attack3',{use_action:()=>spike(c,false)},p.BasicProjectileAttackRateOverrideValue)+p.RecoveryTime
   return
  }
  if(!pokraTargets(c,p).length){c.phase=0;return}
  const [name,,rate,hits]=jabs[c.phase++]
  c.next=now+motion(c,name,{use_hit(event){
   const height=(p.geometry.events[name][event.frame]+p.anchor.height)*cellWidth(c)/p.geometry.width
   for(const target of pokraTargets(c,p)){
    const first=name==='attack1full'||(name==='tripleJab'&&event.frame===30)
    hit(c,target,p.ActionDamageNormal,first?'HIT':'HIT2',height);slow(target,p.Pokra_StrikeSlowDuration,false,c)
   }
  }})+p.Pokra_TimeBetweenAttacks
  for(const f of hits.length>2?[6,28]:[6])act(c,f/(30*rate),()=>sfx(c,'jab',3))
 },
 food(c,p){
  let delay=0
  for(let i=0;i<p.PlantFoodPlayCount;i++)delay+=motion(c,'plantfood',{use_action:()=>spike(c,true)},p.PlantfoodProjectileAttackRateOverrideValue,delay)
  return delay
 }
}

// heathseeker
function dart(c,idx){
 const seen=new Set(),base=pos(c.me)
 if(!base)return
 const p=specs[1].stats,angle=(p.DartStartOffset+p.DartSlotDegree*idx)*Math.PI/180
 const unit=cellWidth(c)/80,flight=p.flight
 const speed=(flight.speed.Min+Math.random()*(flight.speed.Max-flight.speed.Min))*unit
 const turn=2*Math.PI*flight.turns,until=now+flight.lifetime
 const radius=40*unit,opening=radius/speed
 const origin={x:base.x+p.anchor.x*cellWidth(c)/68,y:base.y,height:60+p.anchor.height*cellWidth(c)/68}
 const start={x:origin.x+Math.cos(angle)*radius,y:origin.y+Math.sin(angle)*radius,height:origin.height}
 visual(c,'PROJECTILE',origin,start,opening)
 let x=start.x,y=start.y+start.height,heading=angle
 function next(){
  const a=enemies().filter(z=>!seen.has(z.id))
  if(!a.length||now>=until)return
  const q=a[idx%a.length],target=pos(q)
  if(!target)return
  const fx=visual(c,'PROJECTILE',{x,y,height:0},target,until-now,0,q)
  if(fx){fx.guided=true;fx.node.angle=heading*180/Math.PI}
  let previous=now
  function finish(){if(fx?.node.isValid)fx.node.destroy()}
  function step(){
   if(now>=until){finish();return}
   const dest=alive(q)&&pos(q)
   if(!dest){finish();next();return}
   let dt=now-previous;previous=now
   const tx=dest.x,ty=dest.y+39
   while(dt>1e-8){
    const h=Math.min(dt,1/120);dt-=h
    const dx=tx-x,dy=ty-y,dist=Math.hypot(dx,dy)
    const diff=Math.atan2(dy,dx)-heading
    const angleLeft=Math.atan2(Math.sin(diff),Math.cos(diff))
    heading+=Math.max(-turn*h,Math.min(turn*h,angleLeft))
    // Brake for tight turns so a nearby target cannot trap a dart in an orbit.
    const travel=h*Math.min(speed,Math.abs(angleLeft)>.45?dist*turn*.65:speed)
    if(dist<=Math.max(travel,5*unit)){
     finish();x=tx;y=ty;seen.add(q.id)
     const last=seen.size>=p.HeathSeeker_MaxTargets||!enemies().some(t=>!seen.has(t.id))
     hit(c,q,last?p.HeathSeeker_ActionDamagePrimary:p.HeathSeeker_ActionDamagePiercing,'PROJECTILE_HIT')
     if(!last)next()
     return
    }
    x+=Math.cos(heading)*travel;y+=Math.sin(heading)*travel
   }
   if(fx?.node.isValid){moveEffect(fx,x,y);fx.node.angle=heading*180/Math.PI}
   later(0,step)
  }
  later(0,step)
 }
 later(opening,next)
}
const heathseeker={
 attack(c,p){
  c.consumed=true;c.next=Infinity
  const windup=motion(c,'attack_start')
  let index=0
  function release(){
   if(index===0)motion(c,'attack_loop')
   dart(c,index++)
   if(index<p.DartCount){act(c,p.DartsDiffTime,release);return}
   c.ending=true
   if(c.owner?.node?.isValid&&!c.owner.dead&&typeof c.owner.die==='function'){
    try{c.owner.deathAnm='Death';c.owner.die(true,false,false,true);return}catch(e){warn(e)}
   }
   const end=specs[c.i].clips.attack_end
   play(c,'Death',end.frames/end.fps)
   act(c,end.frames/end.fps,()=>c.me.eliminate())
  }
  act(c,windup,release)
 }
}


// elaeocarpus
function duyingBody(c,z){
 if(z.obstacle)return null
 const p=pos(z),lane=c.owner?.inLane
 if(!p||typeof lane?.zombiePool!=='function')return null
 const found=lane.zombiePool().filter(b=>{
  const a=b.node?.worldPosition
  return !b.dead&&a&&Math.abs(a.x-p.x)<.01&&Math.abs(a.y-p.y)<.01
 })
 return found.length===1?found[0]:null
}
function duyingBlocked(c,z,lob){
 const b=duyingBody(c,z)
 return lob?!!b?.umbrellaArmatures||z.snapshot().codename==='lostcity_jane':b?.haveShovel===true
}
function duyingHealth(c,z){
 const b=duyingBody(c,z)
 if(!Number.isFinite(b?.health)||!(b.toughness>0))return z.getHealth()
 let current=b.health,max=b.toughness
 for(const a of b.armors||[]){
  if(a.health>0&&a.toughness>0){current+=a.health;max+=a.toughness}
 }
 return {current,max}
}
function wind(c,q,snap=q.snapshot(),plant=c.me.snapshot()){
 if(q&&duyingBlocked(c,q,false))return
 const p=snap.position,width=cellWidth(c)
 const cells=api.board?.listCells?.()||[]
 const last=cells.length?Math.max(...cells.map(t=>t.columnIndex)):8
 const edge=plant.position.x+(last-(plant.columnIndex??0)+.5)*width
 if(q)hit(c,q,specs[2].stats.PlantFoodBaseDamage,'HIT4')
 else {visual(c,'HIT4',p,p);sfx(c,'impact',3,.45)}
 // CN normal board: 64 source units per column, x origin 200.
 const sourceX=200+((plant.columnIndex??0)+.5+(p.x-plant.position.x)/width)*64
 if(sourceX>=800)return
 const speed=(5.8+.4*Math.random())*30*width/64
 const end=Math.max(p.x+width/2,edge),time=(end-p.x)/speed
 visual(c,'WIND',p,{x:end,y:p.y},time)
 const start=now,radius=40*width/64
 let elapsed=0
 function sweep(){
  while(elapsed<=time&&elapsed<=now-start+1e-8){
   const x=p.x+speed*elapsed
   for(const t of enemies()){
    const a=t.snapshot()
    if(a.laneIndex===snap.laneIndex&&Math.abs(a.position.x-x)<=radius)hit(c,t,specs[2].stats.WindDamge*.1)
   }
   elapsed+=.1
  }
  if(elapsed<=time)later(Math.max(0,start+elapsed-now-1e-8),sweep)
 }
 sweep()
}
const elaeocarpus={
 attack(c,p,z){
  if(!z)return
  if(now<c.boostUntil){
   c.next=now+motion(c,'attack3',{use_action:()=>launch(c,z,'BULLET2',p.ProjectileTimeOfFlight,0,(q,snap,plant)=>wind(c,q,snap,plant))})
   return
  }
  const close=distance(c,z)<=p.CloseRangeTiles
  c.next=now+cooldown(close?p.SmashCooldownRange:p.NormalCooldownRange)
  motion(c,close?'attack2':'attack1',{use_action(){
   launch(c,z,'BULLET',close?.15:p.ProjectileTimeOfFlight,close?0:115,q=>{
    if(duyingBlocked(c,q,!close))return
    const hp=duyingHealth(c,q),origin=pos(q)
    if(close&&!q.obstacle&&hp.max&&hp.current<hp.max*p.ExecuteBelow){
     visual(c,'HIT3',origin,origin);q.eliminate();return
    }
    hit(c,q,close?p.SmashDamage:p.ActionDamageNormal,close?'HIT3':'HIT2')
    if(!close){
     const next=row(c).find(x=>x.id!==q.id&&pos(x).x>=origin.x)
     if(next)launch(c,next,'BULLET',.23,50,t=>{if(!duyingBlocked(c,t,true))hit(c,t,p.ActionDamageNormal,'HIT')},origin)
    }
   })
  }})
 },
 food(c,p){
  play(c,'plantfood',p.PlantFoodDurationSeconds)
  c.boostUntil=now+p.PlantFoodDurationSeconds+p.PlantFoodAttackBoostTime
  return p.PlantFoodDurationSeconds
 }
}

// convallariachemist
function avatarPotion(c,q,center=q.snapshot()){
 const width=cellWidth(c)
 const nearby=enemies().filter(z=>{
  const a=z.snapshot()
  const dy=a.laneIndex!=null&&center.laneIndex!=null?a.laneIndex-center.laneIndex:(a.position.y-center.position.y)/width
  const dx=a.columnIndex!=null&&center.columnIndex!=null?a.columnIndex-center.columnIndex:(a.position.x-center.position.x)/width
  return Math.abs(dx)<=1&&Math.abs(dy)<=1
 })
 visual(c,'EXPLODE_AVATAR',center.position,center.position)
 if(q)hit(c,q,specs[3].stats.AvatarBaseDamage,'BULLET_HIT2')
 else {visual(c,'BULLET_HIT2',center.position,center.position);sfx(c,'impact',1,.45)}
 for(const other of nearby){
  if(!alive(other)||other.obstacle)continue
  if(activePotion(other))hit(c,other,specs[3].stats.AvatarExplodeDamage)
  poison(other,specs[3].stats.StackLimit,c)
 }
}

const convallariachemist={
 attack(c,p,z){
  if(!z)return
  c.next=now+cooldown(p.NormalCooldownRange)
  motion(c,c.phase++%2?'attack2':'attack1',{use_action(){
   launch(c,z,'BULLET',p.ProjectileTimeOfFlight,125,q=>{hit(c,q,p.ActionDamageNormal,'BULLET_HIT');poison(q,1,c)})
  }})
 },
 food(c,p){
  const targets=new Set(),choose=list=>list.find(t=>!targets.has(t.id))
  let cached=choose(enemies())
  return motion(c,'plantfood2',{use_action(){
   const list=enemies(),z=list.find(t=>t.id===cached?.id)??choose(list)
   if(!z){cached=null;return}
   targets.add(z.id)
   launch(c,z,'BULLET3',p.ProjectileTimeOfFlight,120,(q,center)=>avatarPotion(c,q,center))
   cached=choose(enemies())
  }})
 }
}

// timeline
const behaviors={pokra,heathseeker,elaeocarpus,convallariachemist}
const jabs=Object.entries(specs[0].clips).filter(([,v])=>v.rate).map(([name,v])=>[name,v.frames,v.rate,v.events.map(e=>e.frame)])
let activeBoard=null,generation=0
function syncBoard(){
 const b=grid?.component??null
 if(activeBoard!==b){resetBoard();activeBoard=b}
}
function resetBoard(){
 updateHaze(true);retireTints(true);generation++
 jobs.length=0
 for(const e of effects)if(e.node?.isValid)e.node.destroy()
 for(const v of venom.values())clearVenom(v)
 effects.length=0;venom.clear();potionHistory.clear();lastSound.clear();activeBoard=null
}
function cooldown([min,max]){return min+Math.random()*(max-min)}
function motion(c,name,handlers={},rate=1,delay=0){
 const clip=specs[c.i].clips[name],fps=clip.fps*(clip.rate||rate),duration=clip.frames/fps
 const start=()=>play(c,name,duration)
 if(delay)act(c,delay,start);else start()
 for(const e of clip.events){
  const cb=handlers[e.event]
  if(cb)act(c,delay+e.frame/fps,()=>cb(e))
 }
 return duration
}
function attack(c){
 if(c.retired||c.consumed||!alive(c.me))return
 const p=specs[c.i]
 behaviors[p.id].attack(c,p.stats,p.stats.IsInstant||c.i===0?null:row(c)[0])
}
function food(c){
 const p=specs[c.i],b=behaviors[p.id]
 if(!b.food||c.retired||!alive(c.me)||now<c.foodUntil)return
 c.epoch=(c.epoch||0)+1;c.phase=0
 c.foodUntil=c.next=now+b.food(c,p.stats)
}


// ge
let sandboxWindow,plantEnum,CardFeature
const packetState=new WeakMap()
function alignPacket(card){
 const node=card?.node
 if(!node?.isValid)return
 const face=node.getChildByName('Plant')
 if(!face?.isValid)return
 const key=card.PF?.CODENAME??plantEnum?.[card.ID]
 const i=ids.findIndex((_,n)=>code(n)===key)
 let original=packetState.get(face)
 if(i<0){
  if(original){
   face.setPosition(original.x,original.y,original.z)
   face.setSiblingIndex(original.index)
   packetState.delete(face)
  }
  return
 }
 if(!original){
  const {x,y,z}=face.position
  original={x,y,z,index:face.getSiblingIndex()}
  packetState.set(face,original)
 }
 const {x,y}=specs[i].packet
 face.setPosition(original.x+x,original.y+y,original.z)
 const back=node.getChildByName('Background')
 if(back&&face.getSiblingIndex()!==back.getSiblingIndex()+1){
  const at=back.getSiblingIndex()
  face.setSiblingIndex(face.getSiblingIndex()<at?at:at+1)
 }
}
function installCards(ctx){
 if(!CardFeature)return
 const apply=card=>{try{
  alignPacket(card)
  const key=plantEnum?.[card.oID]
  if(!rosterEnabled||!key||!ids.some((_,i)=>code(i)===key))return
  const props=ctx.engine.getAllPlayerProperties?.()?.getPlantProgressByID(card.oID)
  if(props?.progress===2&&card.PlayerProps?.progress===0){
   card.PlayerProps=props
   if(card.ca)card.ca.locked=false
  }
 }catch(e){warn(e)}}
 const scan=()=>{for(const card of cc.director?.getScene()?.getComponentsInChildren?.(CardFeature)||[])apply(card)}
 try{
  const hooks=ctx.unsafe?.hooks
  if(!hooks?.wrapMethod)throw Error('no card hook')
  hooks.wrapMethod({target:CardFeature.prototype,methodName:'cardGrouperPlant',handler:({thisArg,callNext})=>{
   const result=callNext()
   apply(thisArg)
   return result
  }})
 }catch{
  ctx.runtime.setInterval(scan,400,{label:'fourports-card-layout'})
 }
 scan()
}
function connectSandbox(ctx){
 const module=name=>ctx.engine.getSystemModule('chunks:///_virtual/'+name+'.ts')
 sandboxWindow=module('SandBoxLevelSettingWindow').SandBoxLevelSettingWindow
 plantEnum=module('Plants').PlantEnum
 plants=module('Plants').plants
 grid=module('Square')?.Square
 Damage=module('CharacterManager')?.ZombieDamageDetails
 try{CardFeature=module('CardFeature')?.CardFeature}catch{CardFeature=null}
}
function syncSandbox(){
 if(!rosterEnabled)return false
 for(let i=0;i<ids.length;i++){
  const key=code(i),id=plantEnum?.[key]
  if(!Number.isInteger(id)||plantEnum[id]!==key)continue
  const feature=plants?.plantRes?.PlantFeatures?.[id]
  if(feature&&feature._CARDSPRITENAME==='Idle')feature._CARDSPRITENAME='SeedPacket'
 }
 const list=sandboxWindow?.plantList
 if(!Array.isArray(list)||!list.length)return false
 const wanted=ids.map((_,i)=>plantEnum?.[code(i)])
 if(new Set(wanted).size!==4||wanted.some((id,i)=>!Number.isInteger(id)||id<0||plantEnum[id]!==code(i)))return false
 const missing=wanted.filter(id=>!list.includes(id))
 if(missing.length)list.push(...missing)
 return wanted.every(id=>list.includes(id))
}
function deactivateRoster(){
 rosterEnabled=false
 for(const undo of rosterUndo.splice(0).reverse())undo()
 rosterMethods=new WeakMap()
 const list=sandboxWindow?.plantList
 if(!Array.isArray(list))return
 const names=ids.map((_,i)=>code(i))
 for(let i=list.length-1;i>=0;i--){
  if(names.includes(plantEnum?.[list[i]]))list.splice(i,1)
 }
}
function monitorSandbox(ctx){
 ctx.events?.onDispose?.(deactivateRoster)
 let ready=false,checks=0,confirmed=false
 function check(){
  try{
   const players=installRoster(ctx)
   const ok=syncSandbox()
   if(ok&&!ready)ctx.log.info('四株已登记到沙盒列表')
   if(!confirmed&&ok&&players?.currentPlayer&&rosterMethods.get(players)?.get('getPlantProgressByID')===players.getPlantProgressByID){
    confirmed=ids.every((_,i)=>players.getPlantProgressByID(plantEnum[code(i)])?.progress===2)
    if(confirmed)ctx.ui.toast('四株移植：已确认解锁 4/4')
   }
   if(!ok&&++checks===30)ctx.log.warn('沙盒列表或植物编号仍未就绪')
   ready=ok
  }catch(e){warn(e)}
 }
 check()
 ctx.runtime.setInterval(check,1000,{label:'fourports-sandbox'})
}

export default {
 startup(ctx){
  rosterEnabled=true
  cc=ctx.engine.getCc()
  startTintFallback(ctx)
  try{soundSettings=ctx.engine.getSystemModule('chunks:///_virtual/SoundsController.ts')?.SoundFXController}catch{}
  connectSandbox(ctx)
  try{installRoster(ctx)}catch(e){ctx.log.warn(String(e))}
  const service=ctx.registry.resolve('pvzge.entities','entities')
  ids.forEach((id,i)=>service.registerBehavior(ns,id,(Base,media)=>class extends Base {
   specialPlantOnEnable(){
    if(specs[i].stats.IsInstant){
     this.invincible=true;this.foodable=false;this.eaterDetectable=false
     this.smasherDetectable=false;this.eatDamagable=false
    }
    if(this.fpState)this.fpState.retired=true
    this.fpState=null
    if(this.anmControl)this.anmControl.IdleAnim='FieldIdle'
    if(this.body)this.body.active=true
   }
   specialPlantOnDisable(){if(this.fpState)this.fpState.retired=true;this.fpState=null}
   specialPlantDie(){if(this.fpState)this.fpState.retired=true}
   specialPlantUpdate(dt){
    if(!api||!dt||!this.node?.isValid)return
    try{
     syncBoard()
     let c=this.fpState
     if(c&&c.board!==generation){c.retired=true;this.fpState=c=null}
     if(this.dead||c?.ending||c?.retired||c?.consumed)return
     if(!c||!alive(c.me)||!pos(c.me)){
      if(c)c.retired=true
      this.fpState=null
      const me=matchPlant(this,i)??(specs[i].stats.IsInstant?localPlant(this):null)
      if(!me)return
      let db=this.node.getChildByName('Body')?.getComponent(cc.dragonBones.ArmatureDisplay)
      this.fpState=c={i,me,board:generation,owner:this,node:this.node,db,next:now+(specs[i].stats.InitialMinCooldownTime??0),phase:0,seq:0,foodUntil:0,
       sounds:media?.sounds,audio:this.node.getComponent?.(cc.AudioSource),parent:this.node.parent}
      if(db?.isValid){db.node.active=true;db.playAnimation('FieldIdle',0)}
     }
     if((specs[i].stats.IsInstant||!this.fooding)&&now>=c.next){c.next=now+.1;attack(c)}
    }catch(e){warn(e)}
   }
   specialPlantFood(){
    const c=this.fpState
    if(!c||specs[i].stats.IsInstant){this.foodEnd();return}
    food(c)
    later(Math.max(0,c.foodUntil-now),()=>{
     if(this.node?.isValid&&this.fpState===c&&this.fooding){this.foodEnd();if(c.db?.isValid)c.db.playAnimation('FieldIdle',0)}
    })
   }
   plantFood(){if(this.fpState)food(this.fpState)}
   animationListener(event){
    if(/plantfood|powerup/i.test(event.name)&&this.fpState)food(this.fpState)
    else super.animationListener(event)
   }
  }))
 },
 setup(ctx){api=ctx;try{installRoster(ctx)}catch(e){ctx.log.warn(String(e))}ctx.clock.onTick(tick);ctx.events?.onDispose?.(resetBoard);monitorSandbox(ctx);try{installTint(ctx)}catch(e){ctx.log.warn(String(e))}try{installCards(ctx)}catch(e){ctx.log.warn(String(e))}}
}



