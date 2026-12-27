const beamProfiles=[
 [1,4,2.8],[.83,4.6,3],[.95,3.8,2],[.86,4,2.4],[.74,3.5,5],[.66,4,5],
 [.9,8,2.5],[.8,3,5],[.7,5,3],[.6,5.4,3.3],[.49,7,3],[.4,5,5],
 [.32,6,5],[.26,7,5],[.21,8,6],[.16,9,6],[.1,10,7],[.04,11,8],[.13,13,9]
]
let beamFrame=0
function flexStep(key){
 const rod=rodStage.querySelector('.rod'), shaft=rod.children[1],spark=rod.children[2]
 cancelAnimationFrame(beamFrame)
 rodStage.querySelector('.tryFlex')?.remove()
 rod.querySelector("canvas")?.cleanup()
 rod.querySelector('canvas')?.remove()
 shaft.style.visibility=''
 spark.style.visibility=''
 const box=document.querySelector('.choice-options')
 box.classList.toggle('bending',key==='flex')
 if(key!=='flex')return
 const index=FLEX.indexOf(wandChoice.flex),[amount,rate,damping]=beamProfiles[index]
 const test=document.createElement('button')
 test.className='tryFlex'
 test.textContent='✧  Éprouver la baguette'
 rodStage.append(test)
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 canvas.width=1484;canvas.height=840
 rod.append(canvas)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function draw(force){
 if(!shaft.naturalWidth)return
 const [scale,shift]=fit56(),[tipX,tipY]=wandTip54()
 const w=1400,h=1400*(rod.clientHeight/Math.max(1,shaft.clientWidth))
 const bend=force*amount*.28
 ctx.clearRect(0,0,1484,840)
 let x=0,y=420,tip
 for(let i=0;i<w;i+=4){
 const t=i/w,angle=bend*1.5*t*(2-t)
 ctx.setTransform(Math.cos(angle),Math.sin(angle),-Math.sin(angle),Math.cos(angle),x,y)
 ctx.drawImage(shaft,t*shaft.naturalWidth,0,4*shaft.naturalWidth/w,shaft.naturalHeight,0,h*(shift-scale/2),4.7,h*scale)
 x+=4*Math.cos(angle);y+=4*Math.sin(angle)
 if(i===4*Math.round(tipX*w/4)){
 tip=ctx.getTransform()
 }
 }
 if(tip){ctx.setTransform(tip)
 ctx.save();ctx.translate(0,h*(tipY-.5));ctx.globalCompositeOperation='lighter'
 const glow=ctx.createRadialGradient(0,0,0,0,0,64)
 glow.addColorStop(0,'white');glow.addColorStop(.24,arcana[currentCore][3]);glow.addColorStop(1,'transparent')
 ctx.fillStyle=glow;ctx.fillRect(-65,-65,130,130);ctx.restore()
 }
 ctx.resetTransform()
 shaft.style.visibility=spark.style.visibility='hidden'
 }
 let held=false
 function play(){
 cancelAnimationFrame(beamFrame)
 if(reduced.matches){held=!held;draw(held?1:0);test.textContent=held?'Relâcher la baguette':'Éprouver la baguette';return}
 const start=performance.now()
 function tick(now){
 const time=(now-start)/1000,release=time-.36
 const f=release<0?(1-Math.cos(Math.PI*time/.36))/2:Math.exp(-release*damping)*Math.cos(rate*release*Math.PI)
 draw(time>2.2?0:f)
 if(time<2.2)beamFrame=requestAnimationFrame(tick)
 }
 beamFrame=requestAnimationFrame(tick)
 }
 test.onclick=play
 const watch=new ResizeObserver(()=>{if(!canvas.isConnected){watch.disconnect();return}draw(held?1:0)})
 watch.observe(shaft)
 canvas.cleanup=()=>watch.disconnect()
 if(shaft.complete)play();else shaft.addEventListener('load',()=>{if(canvas.isConnected)play()},{once:true})
}
