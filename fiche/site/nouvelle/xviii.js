(()=>{
const q=s=>document.querySelector(s),bar=q('.topbar')
bar.insertBefore(q('.wallet'),q('.character-mini'))
q('.sync').textContent='XXXII'
const wheel=document.createElementNS('http://www.w3.org/2000/svg','svg')
wheel.setAttribute('viewBox','-220 -220 440 440')
wheel.setAttribute('class','orrery')
wheel.setAttribute('aria-hidden','true')
wheel.innerHTML=[123,164,168,190,195].map(r=>'<circle r="'+r+'"/>').join('')+Array.from({length:120},(_,i)=>'<path transform="rotate('+3*i+')" d="M0 -189V-'+(i%10?i%5?184:174:137)+'"/>').join('')+Array.from({length:12},(_,i)=>'<g transform="rotate('+30*i+')"><path d="M0 -208L5 -195L0 -182L-5 -195Z M-32 -118Q0 -144 32 -118 M0 -120L3 -111L10 -108L3 -105L0 -96L-3 -105L-10 -108L-3 -111Z"/><circle cy="-152" r="4"/></g>').join('')
new MutationObserver(()=>{
 for(const el of document.querySelectorAll('.showpiece,#preview17 .artifact,.ritual .seal')){
 if(!el.querySelector('svg.orrery'))el.append(wheel.cloneNode(true))
 }
 const steps=q('#steps17')
 if(steps&&!steps.querySelector('kbd')){
 for(const [key,i] of [['Q',4],['E',1]]){
 let b=document.createElement('kbd');b.textContent=key;b.onclick=()=>steps.querySelectorAll('button')[([...steps.querySelectorAll('button')].findIndex(x=>x.classList.contains('picked'))+i)%5].click()
 key==='Q'?steps.prepend(b):steps.append(b)
 }
 const title=document.createElement('h2');title.className='craft';title.textContent=['La poignée','L’essence','Le cœur','La souplesse','La longueur'][[...steps.querySelectorAll('button')].findIndex(x=>x.classList.contains('picked'))];steps.before(title)
 }
 const input=q('.measure input')
 if(input&&!input.dataset.ready){
 input.dataset.ready=1
 const meter=document.createElement('div');meter.className='ticks'
 for(let i=0;i<=Number(input.max);i++){
 let tick=document.createElement('button');tick.title=String(i+1);tick.ariaLabel='Graduation '+(i+1)
 tick.onclick=()=>{input.value=i;input.dispatchEvent(new Event('input'))};meter.append(tick)
 }
 function update(){[...meter.children].forEach((el,i)=>el.classList.toggle('lit',i==input.value))}
 meter.style.touchAction="pan-y";const drag=e=>{let r=meter.getBoundingClientRect(),s=meter.firstChild.offsetWidth;let v=Math.round((e.clientX-r.left-s/2)/(r.width-s)*Number(input.max));if(v>=0&&v<=input.max&&v!=input.value){input.value=v;input.dispatchEvent(new Event("input"))}};meter.onpointerdown=e=>{meter.setPointerCapture(e.pointerId);drag(e)};meter.onpointermove=e=>{if(meter.hasPointerCapture(e.pointerId))drag(e)}
 input.before(meter);input.addEventListener('input',update);update()
 }
}).observe(q('#wand'),{subtree:true,childList:true})
document.addEventListener('pointermove',e=>{
 const card=e.target.closest('.path17,.cards17 button,#preview17')
 if(!card)return
 let r=card.getBoundingClientRect()
 card.style.setProperty('--x',(e.clientX-r.left)+'px');card.style.setProperty('--y',(e.clientY-r.top)+'px')
})
})()
