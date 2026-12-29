(()=>{
const $=s=>document.querySelector(s),date=()=>new Date().toLocaleDateString('fr-FR',{dateStyle:'long'}),pat=spells.find(x=>x.nom.includes('Patronum')),w=wandChoice
/* P : le serveur des fiches (pont.js). Sans lui, la page tourne en démonstration dans le navigateur */
const P=window.PONT,ME=P?P.me:'gellert',painted=x=>x.id===(P?'1':'gellert'),tell=e=>notify(e?.message||'Le serveur ne répond pas.',1)
let key='revelio.registre.17',spiritKey='revelio.patronus.v1'
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{}}
let db=P?P.first.db:read(key)||{known:[],items:{0:1},events:[],ledger:[{name:'Dotation de départ',amount:640,date:date(),after:640}]}
if(!P&&read('revelio.patronus.v1')?.id&&!db.known.includes(pat.id))db.known.push(pat.id)
const save=()=>{if(P)return;try{localStorage.setItem(key,JSON.stringify(db))}catch{notify('Stockage indisponible sur ce navigateur',1)}}
const btn=(label,fn,cls='chip')=>{let b=document.createElement('button');b.className=cls;b.textContent=label;b.onclick=fn;return b}
function modal(title,message,ok,fn){
 let d=$('#decision');d.className='';d.innerHTML='<small>Revelio</small><h2>'+title+'</h2><p>'+message+'</p>'
 d.append(btn('Fermer',()=>d.close()))
 if(fn)d.append(btn(ok,()=>{d.close();fn()},'gold-btn'))
 d.showModal()
}
 const staff=$('.staff-open');staff.textContent='Staff';staff.title=P?'Accès staff':'Accès staff · démonstration';staff.hidden=!!P&&!P.staff;staff.className='staff-open';$('.topbar').insertBefore(staff,$('.character-mini'));staff.onclick=()=>manage(5)
 $('.wallet').insertAdjacentHTML('afterbegin','<img src="gallions46.webp" alt="">');$('.wallet').setAttribute('aria-label','Gringotts, voir les comptes')
 if(P){const x=P.first.row;$('.character-mini b').textContent=x.name;$('.character-mini small').textContent=x.faction+(x.year?', '+x.year+(x.year===1?'re':'e')+' année':'');$('.sync').remove();const out=btn('Quitter',()=>P.quit(),'out51');out.title='Se déconnecter de la fiche';$('.topbar').append(out)}else $('.character-mini small').textContent='Directeur, corps enseignant'
const panel=document.createElement('dialog')
panel.id='staff22';panel.setAttribute('aria-label','Gestion de la fiche');document.body.append(panel)
/* ===== Les fiches : chaque personnage a la sienne ===== */
const CRESTS48={Gryffondor:'gryffondor',Serdaigle:'serdaigle',Serpentard:'serpentard',Poufsouffle:'poufsouffle','Corps enseignant':'corps-enseignant','Ministère de la Magie':'ministere',Sorciers:'sorciers','Mages noirs':'mages-noirs','Sans pouvoirs magiques':'sans-pouvoirs'},HOUSES48=Object.keys(CRESTS48).slice(0,4)
const OWN48=P?P.first.row:{id:'gellert',name:'Gellert Grindelwald',faction:'Corps enseignant',year:0,made:'own'},folk48='revelio.fiches.1'
let at48=ME,seen48=ME
const slot48=id=>id==='gellert'?['revelio.registre.17','revelio.patronus.v1']:['revelio.registre.17.'+id,'revelio.patronus.v1.'+id]
const crowd48=()=>P?P.folk:[OWN48,...(read(folk48)||[]).filter(x=>!x.gone)]
const sheet48=id=>crowd48().find(x=>x.id===id)||OWN48
const book48=id=>id===at48?db:P?P.sheets.get(id)?.db:read(slot48(id)[0])||blank48(0)
const crest48=f=>'ecussons/'+(CRESTS48[f]||'sorciers')+'.webp'
/* le portrait choisi par le staff : l'adresse de l'image et son cadrage (x, y en %, z = agrandissement), rangés par fiche */
const shots50=new Map(),shotKey50=id=>'revelio.portrait.v1.'+id
const shot50=id=>{if(P)return sheet48(id).shot;if(!shots50.has(id))shots50.set(id,read(shotKey50(id)));return shots50.get(id)}
const dead50=new Set(),view50=id=>{const v=shot50(id);return v&&!v.off&&!dead50.has(v.src)?v:null}
async function keepShot50(id,v){
 if(P){await P.put(id,{avatar_url:v?v.src:null,avatar_cadre:v?[v.x,v.y,v.z].join():null});if(id===ME)mini50();return true}
 try{v?localStorage.setItem(shotKey50(id),JSON.stringify(v)):localStorage.removeItem(shotKey50(id))}catch{return false}
 shots50.set(id,v);if(id===ME)mini50();return true
}
const pose50=(img,v)=>{img.style.objectPosition=img.style.transformOrigin=v?v.x+'% '+v.y+'%':'';img.style.transform=v&&v.z!==1?'scale('+v.z+')':''}
function face48(img,x){const v=view50(x.id);img.referrerPolicy='no-referrer';img.onerror=v?()=>{dead50.add(v.src);face48(img,x)}:null;img.src=v?v.src:painted(x)?'portrait.png':crest48(x.faction);img.classList.toggle('photo',!!v||painted(x));pose50(img,v)}
function mini50(){const v=view50(ME),s=$('.character-mini>span');if(v&&!v.w){const i=new Image();i.referrerPolicy='no-referrer';i.onload=()=>{v.w=i.naturalWidth;v.h=i.naturalHeight;mini50()};i.onerror=()=>{dead50.add(v.src);mini50()};i.src=v.src}
 s.style.background=!v&&!painted(sheet48(ME))?`#14120f url(${crest48(sheet48(ME).faction)}) center/72% no-repeat`:v?`#14120f url(${v.src}) ${v.x}% ${v.y}%/${v.w<v.h?v.z*100+'% auto':'auto '+v.z*100+'%'} no-repeat`:''}
/* l'adresse d'une image : https, ou un fichier du site ; une adresse sans https:// est complétée */
function url50(text){
 const t=text.trim();if(!t)return ''
 try{const u=new URL(/^[\w-]+(\.[\w-]+)+\//.test(t)?'https://'+t:t.replace(/^http:\/\/(?!localhost)/i,'https://'),location.href);return u.protocol==='https:'||u.origin===location.origin&&u.protocol==='http:'?u.href:null}catch{return null}
}
/* off : la page n'a pas le droit d'afficher les images d'autres sites (c'est le cas de l'aperçu privé), l'adresse est gardée quand même */
function load50(src){
 return new Promise((yes,no)=>{
 let off=false;const wall=e=>{if(/^img-src|^default-src/.test(e.effectiveDirective||e.violatedDirective)&&src.startsWith(e.blockedURI))off=true};document.addEventListener('securitypolicyviolation',wall)
 const i=new Image(),end=f=>{clearTimeout(late);document.removeEventListener('securitypolicyviolation',wall);f()},late=setTimeout(()=>end(()=>no(Error('L’image met trop de temps à répondre. Vérifie l’adresse.'))),15000)
 i.referrerPolicy='no-referrer';i.onload=()=>end(()=>yes({src,w:i.naturalWidth||600,h:i.naturalHeight||800,x:50,y:18,z:1}))
 i.onerror=()=>setTimeout(()=>end(()=>off?yes({src,off:true,x:50,y:18,z:1}):no(Error('Aucune image à cette adresse. Il faut le lien direct de l’image, pas celui de la page.'))),80)
 i.src=src
 })
}
/* la fonction : une valeur de la liste, ou un texte libre (Auror, Médicomage…) */
const ROLES48=window.ROLES48={eleve:'Élève',prefet:'Préfet',prefete:'Préfète',prefet_en_chef:'Préfet-en-chef',prefete_en_chef:'Préfète-en-chef',directeur:'Directeur',directrice:'Directrice'}
const job48=x=>x.post||ROLES48[x.role]||'',trade48=x=>x.post||x.role&&x.role!=='eleve'?' · '+job48(x):''
const rank48=x=>x.faction+(x.year?', '+year46(x.year):'')
const of48=n=>(/^[aeiouyhàâéèêîôû]/i.test(n)?'d’':'de ')+n
const blank48=n=>({known:[],items:{},events:[],ledger:[{name:'Dotation de départ',amount:n,date:date(),after:n}]})
function keep48(row){
 const a=read(folk48)||[],i=a.findIndex(x=>x.id===row.id);if(i<0)a.push(row);else a[i]=row
 try{localStorage.setItem(folk48,JSON.stringify(a));return true}catch{notify('Stockage indisponible sur ce navigateur',1)}
}
function make48(row,n){
 const [k]=slot48(row.id);try{localStorage.setItem(k,JSON.stringify(blank48(n)))}catch{notify('Stockage indisponible sur ce navigateur',1);return}
 return keep48({...row,made:date()})
}
/* une fiche supprimée n'est pas effacée : elle quitte la liste et peut être récupérée */
async function drop48(id){
 if(seen48===id)await look48(ME);if(at48===id)await seat48(ME)
 if(P)await P.drop(id);else keep48({...sheet48(id),gone:date()})
}
const gone48=async()=>P?P.gone():(read(folk48)||[]).filter(x=>x.gone)
async function back48(x){if(P)await P.back(x.id);else{const {gone,...row}=x;keep48(row)}}
const code48=()=>{const a='abcdefghjkmnpqrstuvwxyz23456789',r=crypto.getRandomValues(new Uint32Array(10));return [...r].map((v,i)=>(i===5?'-':'')+a[v%a.length]).join('')}
const FORUM48='https://reveliorpg.forumactif.com/',LINKS48={scorpius:'t55-topic',teddy:'t84-teddy-lupin-tom-webb-personnel-de-poudlard',gene:'t57-gene-melrose-ruaridh-mollica-ministere',moxxie:'t83-moxxie-greengrave-cara-delevingne-mage-noir'}
/* une présentation est un sujet du forum : renvoie l'adresse complète, '' si vide, null si ce n'en est pas une */
function link48(text){
 const t=text.trim();if(!t)return ''
 try{const u=new URL(/^https?:/i.test(t)?t:t.startsWith('reveliorpg.')?'https://'+t:FORUM48+t.replace(/^\//,''));return u.origin+'/'===FORUM48.replace('http:','https:')&&/^\/t\d+(p\d+)?-/.test(u.pathname)?u.href:null}catch{return null}
}
const read48=(x,cls)=>{const a=document.createElement('a');a.href=x.link;a.target='_blank';a.rel='noopener';a.className=cls;a.textContent='Lire la présentation';return a}
if(!P&&!read(folk48)){
 const rows=[['scorpius','Scorpius Malefoy','Serpentard',3,1],['elijah','Elijah Gaunt','Ministère de la Magie',0,1],['teddy','Teddy Lupin','Corps enseignant',0,0],['gene','Gene Melrose','Ministère de la Magie',0,0],['moxxie','Moxxie Greengrave','Mages noirs',0,0]]
 for(const [id,name,faction,year,made] of rows){const row={id,name,faction,year};if(made)make48(row,640);else keep48(row)}
}
mini50()
if(!P)for(const x of read(folk48)||[])if(x.link===undefined)keep48({...x,link:LINKS48[x.id]?FORUM48+LINKS48[x.id]:''})
/* la fiche en cours : celle que le staff modifie (at48) ou que l'on consulte (seen48) */
async function seat48(id){
 if(id===at48)return
 if(P){const s=await P.open(id);at48=id;db=s.db}else{save();at48=id;[key,spiritKey]=slot48(id);db=read(key)||blank48(0)}window.sheetKey46=key
 for(const k in w)delete w[k];Object.assign(w,start48);mode='welcome';step=0;birth='';answers=[]
 window.seatSpirit46(spiritKey);stats()
}
const start48={...w}
const ribbon48=document.createElement('aside');ribbon48.id='ribbon48';ribbon48.hidden=true;ribbon48.setAttribute('aria-label','Fiche consultée');document.body.append(ribbon48)
async function look48(id){await seat48(id);seen48=id;dress48()}
window.wandNow46=()=>db.wand;if(P)window.spiritNow46=()=>db.spirit&&{name:db.spirit,date:db.spiritDay}
window.guest48=guest48
function guest48(){if(seen48===ME)return false;notify('Lecture seule : passe par Gérer pour modifier cette fiche.',1);return true}
function dress48(){
 const x=sheet48(seen48),other=x.id!==ME;ribbon48.hidden=!other;document.documentElement.classList.toggle('guest48',other)
 if(other){ribbon48.replaceChildren();const t=document.createElement('span');t.textContent='Fiche '+of48(x.name);ribbon48.append(t,btn('Gérer',()=>manage(0),''),btn('Ma fiche',()=>look48(ME).then(()=>showView('identity'),tell),''))}
 identity49()
}
/* ===== Identité : le portrait porte la page, la magie du personnage se visite en images ===== */
const LIFE49={gellert:{number:'0001',title:'Maître de la Révélation',phrase:'Le monde n’a jamais été destiné à rester caché.',story:'Vainqueur du duel de 1945, architecte de la Révélation et directeur d’un ordre qui porte encore son empreinte, Gellert règne sur une paix qu’il sait fragile. Derrière le symbole demeure un homme qui cherche depuis quatre-vingt-un ans la seule personne qu’il n’a jamais réussi à remplacer.',traits:['Visionnaire','Implacable','Charismatique','Secret','Obsédé'],facts:[['Sang','Sang-pur'],['Fonction','Directeur'],['Allégeance','Soi'],['Origine','Europe centrale']],motive:'Retrouver l’amour de sa vie, Albus Dumbledore.',quote:'« Pour toujours et à jamais. »',karma:4,motto:'La vérité finit toujours par trouver une fissure.',status:'Hors cursus, sortilèges ordinaires accessibles'}}
/* les chevrons qui invitent à descendre : ils s'effacent dès qu'on descend */
const down49=btn('',()=>{const e=$('#id49').children[1],top=e.getBoundingClientRect().top+scrollY-(innerWidth>1180?70:80);scrollTo({top,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})},'')
down49.id='down49';down49.type='button';down49.setAttribute('aria-label','Voir la suite de la page');down49.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6l7 6 7-6"/><path d="M5 13l7 6 7-6"/></svg>';document.body.append(down49)
const fade49=()=>{const off=scrollY>90;down49.classList.toggle('off',off);down49.tabIndex=off?-1:0};addEventListener('scroll',fade49,{passive:true});fade49()
const KARMA49=['Héroïque','Bon','Neutre','Mauvais','Chaotique']
function identity49(){
 const x=sheet48(seen48),life=P?P.life(x.id):LIFE49[x.id],mine=x.id===ME,shot=view50(x.id),host=$('#identity'),el=(tag,cls,text,parent)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;parent?.append(e);return e}
 $('#id49')?.remove();const root=el('div',P?painted(x)||shot?life?'':'other':'plain':life?'':shot?'other':'plain',null,null);root.id='id49';host.prepend(root)
 const top=el('header','i49-top',null,root),pic=el('div','i49-portrait',null,top),img=el('img','',null,shot?el('span','i49-frame',null,pic):pic);img.referrerPolicy='no-referrer';if(shot)img.onerror=()=>{dead50.add(shot.src);identity49()};img.src=shot?shot.src:painted(x)?'portrait46.webp':crest48(x.faction);img.alt=painted(x)||shot?'Portrait '+of48(x.name):x.faction;if(shot)pose50(img,shot)
 const t=el('div','i49-text',null,top)
 el('span','eyebrow',life?'Archive personnelle n° '+life.number:'Fiche générée le '+x.made,t)
 const id=el('div','i49-name',null,t),h=el('h2','section-title','',id);x.name.split(' ').forEach((w,i)=>{if(i)h.append(' ');el('span','',w,h)})
 if(painted(x)||shot){const c=el('img','i49-crest',null,id);c.src=crest48(x.faction);c.alt='Écusson : '+x.faction}
 el('p','i49-role',life?.title||rank48(x)+(life?'':trade48(x)),t)
 if(life){
 if(life.phrase)el('p','i49-phrase',life.phrase,t);if(life.story)el('p','i49-story',life.story,t)
 const ul=el('ul','i49-traits',null,t);ul.setAttribute('aria-label','Traits de caractère');for(const v of life.traits)el('li','',v,ul)
 }else if(!x.link)el('p','i49-story','Aucune présentation n’est encore liée à cette fiche.',t)
 if(life){
 const dl=el('dl','i49-facts',null,t);for(const [k,v] of life.facts){const d=el('div','',null,dl);el('dt','',k,d);el('dd','',v,d)}
 if(life.motive||life.karma!=null){const soul=el('section','i49-soul',null,root),m=el('div','i49-motive',null,soul);el('h3','','Motivation',m);el('p','',life.motive||'Encore secrète.',m);if(life.quote)el('blockquote','',life.quote,m)
 if(life.karma!=null){ const k=el('div','i49-karma',null,soul);el('h3','','Karma',k);el('p','',KARMA49[life.karma],k)
 const line=el('div','i49-line',null,k);line.style.setProperty('--at',(life.karma*2+1)*10+'%');el('i','',null,line);const ol=el('ol','',null,k);KARMA49.forEach((n,i)=>{const li=el('li','',n,ol);if(i===life.karma)li.setAttribute('aria-current','true')})}}
 }
 /* les deux liens de la fiche, sur une même ligne */
 const acts=el('div','i49-acts',null,t);if(x.link)acts.append(read48(x,'i49-act'));if(x.id===ME)acts.append(btn('Modifier ma fiche',editMe57,'i49-act me57-open'));if(!acts.childElementCount)acts.remove()
 /* le petit blason de l'en-tête suit l'appartenance du personnage connecté */
 const face=$('.character-mini>span');face.style.setProperty('--crest',`url(${new URL(crest48(sheet48(ME).faction),document.baseURI)})`);face.classList.toggle('solo',!view50(ME)&&!painted(sheet48(ME)))
 /* quatre portes vers la magie du personnage */
 const magic=el('section','i49-magic',null,root);el('h3','',mine?'Ma magie':'Sa magie',magic);const g=el('div','i49-doors',null,magic)
 const door=(cls,view,kind,name,text,go)=>{const b=btn('',()=>showView(view),'i49-door '+cls),f=el('span','i49-pic',null,b),c=el('span','i49-cap',null,b);el('small','',kind,c);el('strong','',name,c);if(text)el('span','',text,c);el('em','',go,c);g.append(b);return f}
 const last=spells.find(s=>s.id===db.known.at(-1)),beast=db.spirit&&typeof animals!=='undefined'&&animals.find(a=>a[1]===db.spirit),n=memories().length
 const rod=db.wand&&sealedRod46(),f1=door('wand','wand','Baguette',db.wand?db.wand.handle+' en '+db.wand.wood.toLowerCase():'Pas encore choisie',db.wand?[db.wand.core,db.wand.flex?.toLowerCase(),db.wand.length].filter(Boolean).join(', '):'',db.wand?'Voir la baguette':mine?'Entrer chez Ollivander':'Voir l’atelier');if(rod){rod.classList.add('i49-rod');f1.append(rod)}
 const f2=door('pat','patronus','Patronus',db.spirit||'Non révélé',beast?(beast[3]?beast[3]+' · ':'')+beast[2][0].toUpperCase()+beast[2].slice(1):'',db.spirit?'Voir le Patronus':mine?canCast()?'L’invoquer':'Voir le rituel':'Voir le rituel');if(beast){const i=el('img','',null,f2);i.alt='';i.src='patronus/'+beast[0]}else if(!db.spirit){f2.append(paint46(pat));f2.classList.add('veil')}
 const f3=door('i49-spell','grimoire',last?'Dernier sort appris':'Grimoire',last?last.nom.replace(/ \(.*\)$/,''):'Aucun sort appris',life?.status||db.known.length+' sur '+spells.length+' appris','Ouvrir le grimoire');f3.append(paint46(last||spells.find(s=>s.id==='sort-lumos')||spells[0]));if(!last)f3.classList.add('dim')
 const f4=door('mem','history','Pensine',n+(n>1?' souvenirs':' souvenir'),'',mine?'Plonger dans la Pensine':'Voir ses souvenirs'),i4=el('img','',null,f4);i4.alt='';i4.src='pensine.webp'
 if(life?.motto){const end=el('footer','i49-end',null,root);el('p','',life.motto,end)}
}
/* la photo suit le doigt : le jeu disponible est ce qui dépasse du cadre ; sans jeu en hauteur, le geste règle la vignette */
function drag57(box,get,set){
 const shift=(dx,dy,from)=>{const v=get(),pic=box.querySelector('img');if(!v.w){v.w=pic.naturalWidth||600;v.h=pic.naturalHeight||800}const W=box.clientWidth,H=box.clientHeight,k=Math.max(W/v.w,H/v.h)*v.z,gx=v.w*k-W,gy=v.h*k-H;set({x:gx>2?from.x-dx/gx*100:from.x-dx/W*100,y:gy>2?from.y-dy/gy*100:from.y-dy/H*100})}
 let hold;box.onpointerdown=e=>{const v=get();if(!v||v.off||e.button)return;hold={x:e.clientX,y:e.clientY,from:v};box.setPointerCapture(e.pointerId)}
 box.onpointermove=e=>{if(hold)shift(e.clientX-hold.x,e.clientY-hold.y,hold.from)};box.onpointerup=box.onpointercancel=()=>{hold=null}
 box.onkeydown=e=>{const d={ArrowLeft:[8,0],ArrowRight:[-8,0],ArrowUp:[0,8],ArrowDown:[0,-8]}[e.key],v=get();if(d&&v&&!v.off){e.preventDefault();shift(...d,v)}}
}
/* ===== Modifier ma fiche : le joueur raconte son personnage, le staff garde ce qui compte en jeu ===== */
const mine57='revelio.moi.1',TALE57=[['alias','Surnom ou titre',60],['citation','Phrase d’ouverture',800,2],['resume','Histoire en quelques lignes',6000,9],['motivation','Motivation',255,2],['origine','Origine',120]]
function told57(o){const l=LIFE49.gellert;Object.assign(l,{title:o.alias,phrase:o.citation,story:o.resume,motive:o.motivation,facts:[...l.facts.filter(x=>x[0]!=='Origine'),...o.origine?[['Origine',o.origine]]:[]]});OWN48.link=o.link}
if(!P)OWN48.link=FORUM48
if(!P&&read(mine57))told57(read(mine57))
function tale57(){
 if(P){const f=P.sheets.get(ME).f;return {...Object.fromEntries(TALE57.map(([k])=>[k,f[k]||''])),link:sheet48(ME).link||''}}
 const l=LIFE49.gellert;return {alias:l.title||'',citation:l.phrase||'',resume:l.story||'',motivation:l.motive||'',origine:l.facts.find(x=>x[0]==='Origine')?.[1]||'',link:OWN48.link||''}
}
function editMe57(){
 let d=$('#me57');if(!d){d=document.createElement('dialog');d.id='me57';d.setAttribute('aria-labelledby','me57t');document.body.append(d);d.addEventListener('close',()=>{document.documentElement.style.overflow='';d.replaceChildren()})}
 const x=sheet48(ME),was=tale57(),old=shot50(ME);let shot=old,turn=0,wait,busy=false
 const el=(tag,cls,text,parent)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;parent?.append(e);return e}
 const go=(label,fn,cls)=>{const b=btn(label,fn,cls);b.type='button';return b}
 d.replaceChildren();const head=el('header','',null,d);el('span','eyebrow',x.name,head);el('h2','','Modifier ma fiche',head).id='me57t';const shut=go('×',()=>leave(),'x46-close');shut.setAttribute('aria-label','Fermer');head.append(shut)
 const form=el('form','',null,d);form.noValidate=true
 const face=el('section','me57-face',null,form),box=el('div','s50-frame',null,face),img=el('img','',null,box);img.alt='Aperçu du portrait';img.draggable=false;img.referrerPolicy='no-referrer';box.tabIndex=0;box.setAttribute('role','group')
 const lab=el('label','s50-zoom','Agrandir',face),zoom=el('input','',null,lab);zoom.type='range';zoom.min=1;zoom.max=3;zoom.step=.01
 const lk=el('label','','Adresse de l’image',face),url=el('input','',null,lk);url.type='text';url.inputMode='url';url.autocomplete='off';url.spellcheck=false;url.maxLength=500;url.placeholder='https://…/portrait.jpg';url.value=/^data:/.test(old?.src||'')?'':old?.src||''
 const hint=el('p','me57-hint','',face);hint.setAttribute('role','status');const drop=go('Retirer la photo',()=>{turn++;clearTimeout(wait);url.value='';shot=null;show()},'w46-link');face.append(drop)
 const tale=el('section','me57-tale',null,form),get={}
 for(const [k,label,max,rows] of TALE57){const l=el('label','',label,tale),i=el(rows?'textarea':'input','',null,l);if(rows)i.rows=rows;i.maxLength=max;i.value=was[k];get[k]=i}
 const pl=el('label','','Lien de la présentation',tale),link=el('input','',null,pl);link.type='text';link.inputMode='url';link.autocomplete='off';link.maxLength=300;link.placeholder='Adresse du sujet sur le forum';link.value=was.link
 el('p','me57-hint','Le nom, la maison, l’année, la fonction, le sang, l’allégeance et le karma se changent auprès du staff.',tale)
 const foot=el('footer','',null,form),say=el('p','','',foot);say.setAttribute('role','status')
 const save=el('button','x46-gold','Enregistrer',foot),stop=go('Annuler',()=>leave(),'w46-link');foot.append(stop)
 const now=()=>({...Object.fromEntries(TALE57.map(([k])=>[k,get[k].value.trim()])),link:link.value.trim()}),dirty=()=>shot!==old||JSON.stringify(now())!==JSON.stringify(Object.fromEntries(Object.entries(was).map(([k,v])=>[k,v.trim()])))
 /* une histoire écrite ne se perd pas sur un clic à côté */
 let warned=false;const leave=()=>{if(busy)return;if(dirty()&&!warned){warned=true;bad('Tes changements ne sont pas enregistrés.');stop.textContent='Quitter sans enregistrer';return}d.close()}
 const calm=()=>{warned=false;say.textContent='';say.className='';stop.textContent='Annuler'},bad=t=>{say.className='bad';say.textContent=t}
 form.oninput=calm;d.oncancel=e=>{e.preventDefault();leave()}
 const fail=t=>{hint.className='me57-hint bad';hint.textContent=t}
 const show=()=>{
 const on=shot&&!shot.off,own=painted(x);img.src=on?shot.src:own?'portrait.png':crest48(x.faction);img.classList.toggle('photo',!!on||own);pose50(img,on?shot:null);box.classList.toggle('live',!!on);lab.hidden=!on;zoom.value=shot?.z||1;drop.hidden=!shot
 box.setAttribute('aria-label',on?'Cadrage du portrait, flèches du clavier pour déplacer':'Aperçu du portrait');hint.className='me57-hint'
 hint.textContent=!shot?'Colle le lien direct d’une image déjà en ligne.':shot.off?'Cet aperçu privé bloque les images des autres sites. L’adresse peut être enregistrée, mais la photo ne se verra que sur la fiche en ligne.':'Fais glisser la photo pour la cadrer.'
 }
 img.onerror=()=>{if(!shot||img.src!==shot.src)return;img.src=crest48(x.faction);img.classList.remove('photo');pose50(img,null);box.classList.remove('live');lab.hidden=true;fail('Cette image ne répond plus. Colle une autre adresse.')}
 const set=o=>{if(!shot||shot.off)return;const c=n=>Math.max(0,Math.min(100,n));shot={...shot,...o,x:c(o.x??shot.x),y:c(o.y??shot.y)};pose50(img,shot);calm()}
 const take=async()=>{
 clearTimeout(wait);const n=++turn,u=url50(url.value);if(u===''){shot=null;show();return true}
 if(u===shot?.src){show();return true}
 if(!u){fail('Cette adresse n’est pas valable. Elle commence par https://');return false}
 hint.className='me57-hint';hint.textContent='Chargement de l’image…'
 try{const v=await load50(u);if(n!==turn)return false;shot=v;show();return true}catch(e){if(n===turn)fail(e.message);return false}
 }
 url.addEventListener('input',()=>{clearTimeout(wait);turn++;wait=setTimeout(take,500)});zoom.oninput=()=>set({z:+zoom.value});drag57(box,()=>shot,set)
 link.addEventListener('input',()=>link.setCustomValidity(''))
 form.onsubmit=async e=>{
 e.preventDefault();if(busy)return
 const to=link48(link.value);link.setCustomValidity(to===null?'Colle l’adresse d’un sujet du forum, par exemple '+FORUM48+'t84-…':'');if(!form.reportValidity())return
 busy=save.disabled=true
 if(url50(url.value)!==(shot?.src||'')&&!(shot&&/^data:/.test(shot.src)&&!url.value)&&!await take()){busy=save.disabled=false;bad('Le portrait n’a pas pu être chargé. Corrige l’adresse ou retire la photo.');return}
 const v={...now(),link:to};say.className='';say.textContent='Enregistrement…'
 try{
 if(P){
 const {link:_,...rest}=v,b=Object.fromEntries(Object.entries(rest).filter(([k,t])=>t!==was[k].trim()).map(([k,t])=>[k,t||null]))
 if(to!==was.link)b.presentation=to||null
 if(shot!==old)Object.assign(b,{avatar_url:shot?shot.src:null,avatar_cadre:shot?[shot.x,shot.y,shot.z].map(n=>Math.round(n*100)/100).join():null})
 if(Object.keys(b).length){await P.tell(b);dead50.clear();mini50()}
 }else{
 if(shot!==old&&!await keepShot50(ME,shot))throw Error('Stockage indisponible sur ce navigateur.')
 localStorage.setItem(mine57,JSON.stringify(v));told57(v)
 }
 }catch(err){busy=save.disabled=false;return bad(err.message||'Le serveur ne répond pas.')}
 busy=false;d.close();dress48();notify('Ta fiche est à jour')
 }
 show();d.showModal();d.scrollTop=0;document.documentElement.style.overflow='hidden'
}
window.destined46=()=>{const a=db.destined&&animals.find(x=>x[1]===db.destined);delete db.destined;return a}
/* ===== Espace staff : la liste au milieu, l'intervention à droite, rien ne s'applique sans motif ni confirmation ===== */
const HEAD48=[['Le coffre du personnage','Les Gallions','gemino'],['Le savoir du personnage','Les sortilèges','lumos-maxima'],['Le cabinet du personnage','Les objets','accio'],['Les rituels du personnage','Les rituels','spero-patronum-patronus'],['La mémoire du staff','Le journal','aparecium'],['Tous les personnages','Les fiches','homenum-revelio']]
const TABS48=['Gallions','Sorts','Objets','Rituels','Journal','Fiches'],OPS48=[['Créditer','Débiter'],['Attribuer','Retirer'],['Ajouter','Retirer'],0,0,['Toutes','Avec fiche','Sans fiche']]
const s48={page:0,op:0,pick:null,n:100,why:'',q:'',fam:'',step:'form',done:null}
panel.addEventListener('close',()=>{document.documentElement.style.overflow='';if(at48!==seen48)seat48(seen48).then(()=>showView(document.querySelector('.view.active').id),tell)})
const plain48=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
const near48=new IntersectionObserver(a=>{for(const e of a)if(e.isIntersecting){e.target.style.backgroundImage='url(peints/cartes-'+e.target.dataset.sheet+'.webp)';near48.unobserve(e.target)}},{rootMargin:'400px'})
/* le reste de l'identité, modifiable par le staff quand la page est branchée au serveur */
function details51(x,field){
 const f=P.sheets.get(x.id).f,get={},put=(k,label,node,max)=>{field(label,node);if(max)node.maxLength=max;node.value=f[k]??'';get[k]=()=>node.value.trim()||null;return node}
 const text=(k,l,max)=>put(k,l,document.createElement('input'),max),area=(k,l,max)=>{const t=document.createElement('textarea');t.rows=k==='resume'?6:3;return put(k,l,t,max)},list=(k,l,a)=>{const s=document.createElement('select');s.add(new Option('Non précisé',''));for(const [v,n] of a)s.add(new Option(n,v));return put(k,l,s)}
 text('alias','Surnom ou titre',60);text('citation','Phrase d’ouverture',800);area('resume','Histoire en quelques lignes',6000);area('motivation','Motivation',255)
 list('sang','Sang',['Sang-pur','Sang-mêlé','Né-moldu','Cracmol'].map(v=>[v,v]));text('allegeance','Allégeance',120);text('origine','Origine',120)
 list('karma','Karma',['heroique','bon','neutre','mauvais','chaotique'].map((v,i)=>[v,KARMA49[i]]))
 return ()=>Object.fromEntries(Object.entries(get).map(([k,g])=>[k,g()]))
}
function manage(page=0){
 Object.assign(s48,{page,op:0,pick:null,n:page===0?100:1,why:'',q:'',fam:'',step:'form',done:null,hush:false,secret:false})
 if(P){OPS48[5]=0;P.fill().then(n=>{if(n&&panel.open&&s48.page===5&&!s48.pick)draw()},tell)}
 const [over,name48,art]=HEAD48[page],who=sheet48(at48)
 panel.innerHTML=`<header><img class="s48-hero" src="peints/${art}.webp" alt=""><div><small></small><h2>${name48}</h2></div><button class="s48-who" type="button"><i class="s50-mini"><img alt=""></i><span><b></b><small>Changer de personnage</small></span></button><button class="x46-close" type="button" aria-label="Fermer">×</button></header>
 <nav aria-label="Pages staff"></nav><section class="s48-main"></section><form class="s48-act" novalidate aria-label="Intervention"></form>`
 panel.querySelector('.x46-close').onclick=()=>panel.close()
 panel.querySelector('header div>small').textContent=over.replace('du personnage',of48(who.name))
 const pill=panel.querySelector('.s48-who');face48(pill.querySelector('img'),who);pill.querySelector('b').textContent=who.name;pill.onclick=()=>{if(page!==5)return manage(5);Object.assign(s48,{pick:at48,step:'form',op:0,q:''});draw()};if(page===5)pill.querySelector('small').textContent='Fiche en cours'
 const main=panel.querySelector('.s48-main'),act=panel.querySelector('.s48-act'),nav=panel.querySelector('nav')
 const el=(tag,cls,text,parent)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;parent?.append(e);return e}
 const held=()=>Object.values(db.items).reduce((a,b)=>a+b,0),spirit=()=>db.spirit&&animals.find(a=>a[1]===db.spirit)

 function tabs(){
 nav.replaceChildren()
 const counts=[balance+' G',db.known.length+' / '+spells.length,held(),(db.wand?1:0)+(db.spirit?1:0)+' / 2',(db.audit||[]).length,crowd48().filter(x=>x.made).length]
 ;[5,0,1,2,3,4].forEach(i=>{const name=TABS48[i];const b=btn('',()=>manage(i),'');el('span','',name,b);el('small','',counts[i],b);b.setAttribute('aria-current',i===page?'page':'false');nav.append(b)})
 nav.scrollLeft=nav.querySelector('[aria-current=page]').offsetLeft-60
 }
 function ops(parent){
 const g=el('div','s48-ops',null,parent);g.setAttribute('role','group');g.setAttribute('aria-label','Intervention')
 OPS48[page].forEach((name,i)=>{const b=btn(name,()=>{Object.assign(s48,{op:i,step:'form',done:null});if(page)s48.pick=null;draw()},'');b.setAttribute('aria-pressed',String(s48.op===i));g.append(b)})
 return g
 }

 /* ----- ce que l'intervention va changer ----- */
 function plan(){
 const sign=s48.op===1?-1:1,i=s48.pick,n=s48.n*sign
 if((page===0||page===2)&&!(Number.isInteger(s48.n)&&s48.n>=1&&s48.n<=999999))return {error:'Saisis un entier entre 1 et 999 999.'}
 if(page===0){
 if(balance+n<0)return {error:'Le débit dépasse le solde de la fiche.'}
 return {from:balance+' G',to:balance+n+' G',call:m=>P.post('/admin/fiches/'+at48+'/registre',{type:n>0?'gain':'depense',montant:Math.abs(n),motif:m,discret:s48.hush}),detail:(n>0?'+':'')+n+' G · '+balance+' → '+(balance+n)+' G',apply:()=>db.ledger.unshift({name:'Intervention du staff',amount:n,after:balance+n,date:date()})}
 }
 if(page===1){
 const x=spells[i]
 if(sign<0&&x===pat&&(db.spirit||!P&&read(spiritKey)))return {error:'Rouvre le rituel du Patronus avant de retirer ce sort.'}
 return {from:sign>0?'Inconnu':'Appris',to:sign>0?'Appris':'Inconnu',call:m=>sign>0?P.post('/admin/fiches/'+at48+'/sorts',{sort:x.id,forcer:true,motif:m}):P.del('/admin/fiches/'+at48+'/sorts/'+x.id+'?motif='+encodeURIComponent(m)),detail:x.nom+' · '+(sign>0?'Inconnu → Appris':'Appris → Inconnu')+' · sans transaction',apply:()=>{db.known=sign>0?[...db.known,x.id]:db.known.filter(v=>v!==x.id)}}
 }
 if(page===2){
 const qty=db.items[i]||0
 if(qty+n<0)return {error:'La quantité demandée dépasse le stock.'}
 return {from:qty,to:qty+n,call:m=>n>0?P.post('/admin/fiches/'+at48+'/objets',{objet:good51[i],qte:n,source:'Offert',motif:m}):P.del('/admin/fiches/'+at48+'/objets/'+good51[i]+'?qte='+-n+'&motif='+encodeURIComponent(m)),detail:goods[i][0]+' · '+qty+' → '+(qty+n),apply:()=>{db.items[i]=qty+n}}
 }
 if(i===0)return {from:'Scellée',to:'À composer',note:'La composition redevient modifiable.',call:m=>P.put(at48,{baguette_choisie:0,motif:m,discret:s48.hush}),detail:'Baguette · '+Object.values(db.wand).join(' · ')+' → composition modifiable',apply:()=>{if(s48.hush)erase('Baguette scellée');Object.assign(w,db.wand);delete db.wand;delete db.sealed;mode='free';step=0}}
 if(i===2){
 const v=s48.wand,say=x=>[x.handle,x.wood,x.shaft&&x.shaft!==forms55[0]?'tige '+x.shaft.toLowerCase():'',x.core,x.flex,x.length].filter(Boolean).join(', ')
 if(db.wand&&!db.wand.old&&say(look46(db.wand))===say(v))return {error:'C’est déjà sa baguette. Change au moins une partie.'}
 return {from:db.wand?say(look46(db.wand)):'Pas de baguette',to:say(v),note:'La baguette sera scellée tout de suite. Le personnage n’aura pas à passer chez Ollivander.',call:m=>P.post('/admin/fiches/'+at48+'/baguette',{...P.rod(v),motif:m,discret:s48.hush}),detail:'Baguette attribuée · '+say(v),apply:()=>{db.wand={...v};db.sealed=date();trace('Baguette scellée',say(v))}}
 }
 if(i===3){
 const a=s48.beast;if(!a)return {error:'Choisis un animal dans la liste.'}
 if(s48.secret){
 if(a[1]===db.destined)return {error:'Ce Patronus est déjà préparé.'}
 return {from:db.spirit||(db.destined?'Préparé : '+db.destined:'Tirage au sort'),to:'Secret : '+a[1],note:(db.spirit?'Le rituel se rouvre. ':'')+'Le personnage ne voit rien. Il fera son rituel comme les autres et découvrira cet animal.'+(db.known.includes(pat.id)?'':' Il lui faudra d’abord apprendre Spero Patronum.'),call:m=>P.post('/admin/fiches/'+at48+'/patronus',{patronus:a[1],secret:true,motif:m,discret:s48.hush}),detail:'Patronus préparé en secret · '+a[1],apply:()=>{if(db.spirit){if(s48.hush)erase('Première invocation');delete db.spirit;localStorage.removeItem(spiritKey)}db.destined=a[1]}}
 }
 if(a[1]===db.spirit)return {error:'C’est déjà son Patronus.'}
 return {from:db.spirit||'Non révélé',to:a[1],note:'Le Patronus sera révélé tout de suite, sans tirage.'+(db.known.includes(pat.id)?'':' Le sort Spero Patronum reste à apprendre.'),call:m=>P.post('/admin/fiches/'+at48+'/patronus',{patronus:a[1],motif:m,discret:s48.hush}),detail:'Patronus attribué · '+a[1],apply:()=>{db.spirit=a[1];db.spiritDay=date();localStorage.setItem(spiritKey,JSON.stringify({id:a[0],date:db.spiritDay}));delete db.destined;trace('Première invocation',a[1]+' · '+a[2])}}
 }
 if(i===4)return {from:'Préparé : '+db.destined,to:'Tirage au sort',note:'Le prochain rituel redeviendra un vrai tirage.',call:m=>P.post('/admin/fiches/'+at48+'/patronus',{patronus:null,secret:true,motif:m}),detail:'Patronus préparé annulé',apply:()=>{delete db.destined}
 }
 return {from:db.spirit,to:'Non révélé',note:'Le sort reste appris. Le prochain rituel fera un nouveau tirage.',call:m=>P.put(at48,{patronus_choisi:0,patronus:null,motif:m,discret:s48.hush}),detail:'Patronus · '+db.spirit+' → non révélé. Le sort reste appris. Le prochain rituel fera un nouveau tirage.',apply:()=>{if(s48.hush)erase('Première invocation');delete db.spirit;localStorage.removeItem(spiritKey)}}
 }
 /* en démonstration : un changement discret corrige le souvenir en place, ou n'en crée aucun */
 const erase=name=>{const i=db.events.findIndex(e=>e.name===name);if(i>=0)db.events.splice(i,1)}
 const trace=(name,desc)=>{const old=db.events.find(e=>e.name===name);if(!s48.hush)log(name,desc);else if(old)old.desc=desc}
 async function commit(p){
 if(P){
 const old=db.wand;act.querySelectorAll('button').forEach(b=>b.disabled=true)
 try{await p.call(s48.why.trim());db=(await P.open(at48,true)).db}catch(e){s48.step='failed';s48.fault=e.message;return panelAct()}
 if(page===3&&s48.pick===0&&old){Object.assign(w,old);mode='free';step=0}
 }else{
 const old=JSON.stringify(db),oldSpirit=read(spiritKey)
 try{
 if(JSON.stringify(read(key))!==old)throw Error('conflict')
 const id=Date.now(),was=[db.events.length,db.ledger.length];p.apply()
 if(page===0)log('Staff · '+TABS48[page],p.detail)
 for(const x of [...db.events.slice(0,Math.max(0,db.events.length-was[0])),...db.ledger.slice(0,db.ledger.length-was[1])])x.aid=id
 ;(db.audit??=[]).unshift({id:page===0||page===3&&(s48.pick===2||s48.pick===3&&!s48.secret)?id:null,quiet:!!s48.hush,detail:p.detail,reason:s48.why.trim(),when:new Date().toLocaleString('fr-FR')})
 localStorage.setItem(key,JSON.stringify(db))
 }catch(err){
 db=JSON.parse(old);if(oldSpirit)try{localStorage.setItem(spiritKey,JSON.stringify(oldSpirit))}catch{}
 s48.step='failed';return panelAct()
 }}
 if(page===3&&[1,3,4].includes(s48.pick))window.seatSpirit46(spiritKey)
 const view=['bank','grimoire','inventory',[1,3,4].includes(s48.pick)?'patronus':'wand'][page],x=page===1&&s48.op===0?spells[s48.pick]:null
 stats();if(at48===seen48)showView(view)
 Object.assign(s48,{step:'done',done:{...p,view,x,name:title()},pick:null,why:'',q:'',hush:false,secret:false,n:page===0?100:1})
 draw()
 }
 const title=()=>page===0?OPS48[0][s48.op]+' la fiche':page===1?spells[s48.pick].nom:page===2?goods[s48.pick][0]:['Rouvrir la baguette','Nouveau tirage du Patronus','Attribuer une baguette',s48.beast?s48.beast[1]:'Attribuer un Patronus','Annuler le Patronus préparé'][s48.pick]

 /* ----- la colonne de droite ----- */
 function change(p,parent){const c=el('div','s48-change',null,parent);for(const [k,v,cls] of [['Avant',p.from,''],['Après',p.to,'to']]){const d=el('div',cls,null,c);el('small','',k,d);el('b','',v,d)}if(p.note)el('p','s48-note',p.note,parent)}
 const HUSH=[['Ne pas l’inscrire dans la Pensine','La Pensine n’en gardera aucune trace.'],['Effacer aussi l’ancien souvenir de la Pensine','L’ancien souvenir disparaîtra de la Pensine.']]
 function picture(parent){
 if(page===1){const f=el('div','s48-art',null,parent);f.append(paint46(spells[s48.pick]))}
 if(page===2){const f=el('div','s48-art item',null,parent),i=el('img','',null,f);i.alt='';i.src=goods[s48.pick][2]}
 if(page===3&&s48.pick===3&&s48.beast){const f=el('div','s48-art item beast',null,parent),i=el('img','',null,f);i.alt='';i.src='patronus/'+s48.beast[0]}
 }
 function panelAct(){
 act.replaceChildren();act.onsubmit=e=>e.preventDefault();if(page===5)return sheetAct()
 const st=s48.step;panel.dataset.step=st;panel.classList.toggle('picked',st!=='form'||(page===3&&s48.pick>1?s48.pick===3&&!!s48.beast:s48.pick!=null))
 if(st==='done'){
 const d=s48.done
 const m=el('p','s48-ok','C’est inscrit sur la fiche '+of48(who.name)+'.',act);m.role='status';chime()
 el('h3','',d.name,act);change({from:d.from,to:d.to},act)
 const a=el('div','s48-btns',null,act)
 a.append(btn('Nouvelle intervention',()=>manage(page),'x46-gold'),btn('Voir sur la fiche',async()=>{await look48(at48);panel.close();if(d.x)focusSpell=d.x;showView(d.view)},'w46-link'))
 a.querySelectorAll('button').forEach(b=>b.type='button');return
 }
 if(st==='failed'){el('h3','','Enregistrement impossible',act);el('p','s48-note',P?s48.fault:'Recharge la fiche avant de réessayer.',act).role='alert';return}
 if(page&&s48.pick==null){el('p','s48-empty',page===3?'Attribue une baguette ou un Patronus précis'+(db.wand||db.spirit?', ou rouvre un rituel déjà accompli.':'.'):s48.op?'Choisis ce que tu veux retirer.':page===1?'Choisis le sort à attribuer.':'Choisis l’objet à ajouter.',act);return}
 if(st==='review'){
 const p=plan();el('small','s48-over','À confirmer',act);el('h3','',title(),act);if(p.error){s48.step='form';return panelAct()}
 change(p,act);if(s48.hush)el('p','s48-note',HUSH[+(page===3&&(s48.pick<2||!!s48.secret))][1],act);el('small','s48-over','Motif',act);el('p','s48-why',s48.why.trim(),act)
 const a=el('div','s48-btns',null,act),ok=btn('Confirmer',()=>commit(p),'x46-gold'),no=btn('Modifier',()=>{s48.step='form';panelAct()},'w46-link');ok.type=no.type='button';a.append(ok,no);ok.focus({preventScroll:true,focusVisible:false});return
 }
 if(page){const b=btn(page===1?'Changer de sort':page===2?'Changer d’objet':'Retour aux rituels',()=>{if(page===3&&s48.beast&&innerWidth<=900)s48.beast=null;else s48.pick=null;draw()},'w46-link s48-back'+(page===3&&s48.pick>1?' s48-exit':''));b.type='button';act.append(b)}
 picture(act)
 el('h3','',title(),act)
 if(page===3&&s48.pick===3&&!s48.beast){el('p','s48-note','Choisis l’animal parmi les 150. Aucun tirage n’aura lieu.',act);return}
 if(page===1){const x=spells[s48.pick];el('p','s48-note',x.famille+', '+(x.annee_min?year46(x.annee_min):'hors cursus')+(x.interdit?'. Sort interdit.':x.evenement?'. Sort d’événement.':'.')+' Sans transaction.',act)}
 if(page===2){
 const l=el('div','s48-qty',null,act),less=btn('−',()=>set(s48.n-1),''),more=btn('+',()=>set(s48.n+1),''),i=document.createElement('input')
 less.type=more.type='button';less.setAttribute('aria-label','Une de moins');more.setAttribute('aria-label','Une de plus');i.type='number';i.min=1;i.max=999999;i.value=s48.n;i.setAttribute('aria-label','Quantité')
 const set=n=>{s48.n=Math.max(1,Math.min(999999,n||1));i.value=s48.n;refresh()};i.oninput=()=>{s48.n=Number(i.value);refresh()};l.append(less,i,more)
 }
 const box=el('div','s48-plan',null,act);box.setAttribute('role','status')
 if(page===3&&s48.pick===3){
 const g=el('div','s48-ops s48-when',null);act.insertBefore(g,box);g.setAttribute('role','group');g.setAttribute('aria-label','Quand le révéler')
 ;['Révéler maintenant','Garder secret'].forEach((t,i)=>{const b=btn(t,()=>{s48.secret=!!i;s48.hush=false;panelAct()},'');b.type='button';b.setAttribute('aria-pressed',String(!!s48.secret===!!i));g.append(b)})
 }
 const past=page===3&&(s48.pick<2||s48.secret)
 if(page===0||page===3&&s48.pick<4&&!(s48.secret&&!db.spirit)){const l=el('label','s48-check',null,act),c=el('input','',null,l);c.type='checkbox';c.checked=!!s48.hush;c.onchange=()=>{s48.hush=c.checked};el('span','',HUSH[+!!past][0],l)}
 const lab=el('label','','Motif',act),why=el('input','',null,lab);why.maxLength=180;why.minLength=2;why.required=true;why.placeholder='Ex. Récompense d’intrigue';why.value=s48.why
 why.oninput=()=>{s48.why=why.value;why.setCustomValidity('')}
 const go=el('button','x46-gold','Vérifier l’intervention',act)
 refresh=()=>{const p=plan();box.replaceChildren();if(p.error)el('p','s48-error',p.error,box);else change(p,box);go.disabled=!!p.error;onplan?.(p)}
 act.onsubmit=e=>{e.preventDefault();if(why.value.trim().length<2){why.setCustomValidity('Précise le motif.');why.reportValidity();return}if(plan().error)return refresh();s48.step='review';panelAct()}
 refresh()
 }
 let refresh=()=>{},onplan=null

 /* ----- les cinq pages ----- */
 function gold(){
 ops(main)
 const l=el('label','s48-amount',null,main);el('span','','Montant en Gallions',l);const r=el('div','',null,l),i=el('input','',null,r);i.type='number';i.min=1;i.max=999999;i.value=s48.n;el('b','','G',r)
 const again=()=>{if(s48.step!=='form'){s48.step='form';panelAct()}else refresh();quick.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.n===s48.n)))}
 i.oninput=()=>{s48.n=Number(i.value);again()}
 const quick=el('div','s48-quick',null,main);for(const n of [50,100,250,500]){const b=btn(n+' G',()=>{s48.n=n;i.value=n;again()},'');b.dataset.n=n;b.setAttribute('aria-pressed',String(n===s48.n));quick.append(b)}
 el('h3','s48-late','Derniers mouvements',main);const u=el('ul','s48-rows s48-late',null,main)
 for(const x of db.ledger.slice(0,6)){const li=el('li','',null,u);el('strong','',x.name,li);el('time','',x.date,li);el('b',x.amount<0?'out':'in',(x.amount>0?'+':'')+x.amount+' G',li)}
 }
 function choose(list,tile,label){
 const bar=el('div','s48-bar',null,main);ops(bar)
 const q=el('input','',null,bar);q.type='search';q.placeholder=label;q.setAttribute('aria-label',label);q.value=s48.q
 let sel;if(page===1){sel=el('select','',null,bar);sel.setAttribute('aria-label','Famille');sel.add(new Option('Toutes les familles',''));for(const f of new Set(spells.map(x=>x.famille)))sel.add(new Option(f,f));sel.value=s48.fam}
 const grid=el('div','s48-grid'+(page===2?' items':''),null,main)
 const fill=()=>{
 const a=list().filter(([,name,x])=>plain48(name).includes(plain48(s48.q))&&(!s48.fam||x.famille===s48.fam));grid.replaceChildren()
 for(const [i,name,x] of a){const b=btn('',()=>{Object.assign(s48,{pick:i,step:'form',done:null});if(page===2)s48.n=1;mark();panelAct();if(innerWidth<=900)panel.scrollTop=panel.querySelector('header').offsetHeight},'s48-tile');b.dataset.i=i;tile(b,x,i);grid.append(b)}
 if(!a.length)el('p','s48-empty',s48.q||s48.fam?'Aucun résultat.':page===1?(s48.op?'Aucun sort appris à retirer.':'Tous les sorts sont déjà appris.'):'Aucun objet à retirer.',grid)
 mark()
 }
 const mark=()=>grid.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.i===s48.pick)))
 q.oninput=()=>{s48.q=q.value;fill()};if(sel)sel.onchange=()=>{s48.fam=sel.value;fill()}
 fill()
 }
 const pageSpells=()=>choose(()=>spells.map((x,i)=>[i,x.nom,x]).filter(([, ,x])=>db.known.includes(x.id)===(s48.op===1)),(b,x)=>{
 const p=PAINT46[x.id],f=el('span','s48-thumb',null,b),i=el('i','',null,f);i.dataset.sheet=p[0];i.style.backgroundPosition='0 '+p[1]/(p[2]-1)*100+'%';near48.observe(i)
 el('strong','',x.nom.replace(/ \(.*\)$/,''),b);el('small',x.interdit?'banned':'',x.interdit?'Interdit':x.evenement?'Événement':year46(x.annee_min),b)
 },'Rechercher un sort')
 const pageGoods=()=>choose(()=>goods.map((g,i)=>[i,g[0],g]).filter(([i])=>!s48.op||db.items[i]>0),(b,g,i)=>{
 const f=el('span','s48-thumb',null,b),m=el('img','',null,f);m.alt='';m.loading='lazy';m.src=g[2];el('strong','',g[0],b);const n=db.items[i]||0;el('small',n?'have':'',n?n+' en réserve':'Aucun en réserve',b)
 },'Rechercher un objet')
 /* attribuer une baguette précise : la baguette se compose sous les yeux, partie par partie */
 function giveWand(){
 const v=s48.wand,stage=el('div','s48-bench',null,main)
 const show=()=>{const r=sealedRod46(null,v);r.classList.add('s48-rod');stage.replaceChildren(r)}
 const touch=()=>{show();if(s48.step!=='form'){s48.step='form';panelAct()}else refresh()}
 const fine=el('div','s48-fine',null,main)
 for(const [k,name,list] of [['shaft','Finition',forms55],['flex','Souplesse',FLEX],['length','Longueur',wandData.length.values]]){
 const l=el('label','',name,fine),s=el('select','',null,l);for(const x of list)s.add(new Option(x,x));s.value=v[k];if(!s.value){s.selectedIndex=0;v[k]=s.value}
 s.onchange=()=>{v[k]=s.value;touch();if(k==='shaft'&&s48.part===1)fill()}
 }
 const bar=el('div','s48-bar',null,main),tabs=el('div','s48-ops',null,bar),q=el('input','',null,bar);tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Partie de la baguette');q.type='search'
 const PARTS=[['handle','Poignée',grips,(i)=>i?mini64('h',i-1):mini64('n',Math.max(0,timbers.indexOf(v.wood)))],['wood','Bois',timbers,i=>mini64(kind64(forms55.indexOf(v.shaft)-1),i)],['core','Cœur',arcana.map(a=>a[0]),i=>'cores/'+i+(i&&i<4?'.jpeg':'.webp')]]
 const grid=el('div','s48-grid rods',null,main)
 const mark=()=>grid.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.i===v[PARTS[s48.part][0]])))
 function fill(){
 const [k,name,list,src]=PARTS[s48.part];grid.classList.toggle('hearts',k==='core');grid.replaceChildren();q.placeholder='Rechercher '+['une poignée','un bois','un cœur'][s48.part];q.setAttribute('aria-label',q.placeholder)
 ;[...tabs.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===s48.part)))
 list.forEach((x,i)=>{if(!plain48(x).includes(plain48(q.value)))return;const b=btn('',()=>{v[k]=x;mark();touch()},'s48-tile');b.dataset.i=x;const f=el('span','s48-thumb',null,b),m=el('img','',null,f);m.alt='';m.src=src(i);el('strong','',x,b);grid.append(b)})
 if(!grid.children.length)el('p','s48-empty','Aucun résultat.',grid);mark()
 }
 PARTS.forEach((p,i)=>tabs.append(btn(p[1],()=>{s48.part=i;q.value='';fill()},'')))
 q.oninput=fill;show();fill()
 }
 /* attribuer un Patronus précis : les 150 animaux, par rareté */
 function giveBeast(){
 const bar=el('div','s48-bar',null,main),q=el('input','',null,bar),sel=el('select','',null,bar);q.type='search';q.placeholder='Rechercher un animal';q.setAttribute('aria-label',q.placeholder);q.value=s48.q
 sel.setAttribute('aria-label','Rareté');sel.add(new Option('Toutes les raretés',''));for(const r of new Set(animals.map(a=>a[2])))sel.add(new Option(r[0].toUpperCase()+r.slice(1),r));sel.value=s48.fam
 const grid=el('div','s48-grid beasts',null,main),mark=()=>grid.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.i===s48.beast?.[0])))
 const fill=()=>{
 grid.replaceChildren()
 for(const a of animals){if(!plain48(a[1]+' '+a[3]).includes(plain48(s48.q))||s48.fam&&a[2]!==s48.fam)continue
 const b=btn('',()=>{s48.beast=a;s48.step='form';mark();panelAct();if(innerWidth<=900)panel.scrollTop=panel.querySelector('header').offsetHeight},'s48-tile');b.dataset.i=a[0];const f=el('span','s48-thumb',null,b),m=el('img','',null,f);m.alt='';m.loading='lazy';m.src='patronus/'+a[0];el('strong','',a[1],b);el('small',a[1]===db.spirit||a[1]===db.destined?'have':'',a[1]===db.spirit?'Son Patronus':a[1]===db.destined?'Préparé en secret':a[2][0].toUpperCase()+a[2].slice(1),b);grid.append(b)}
 if(!grid.children.length)el('p','s48-empty','Aucun animal ne correspond.',grid);mark()
 }
 q.oninput=()=>{s48.q=q.value;fill()};sel.onchange=()=>{s48.fam=sel.value;fill()};fill()
 }
 function rites(){
 if(s48.pick===2)return giveWand()
 if(s48.pick===3)return giveBeast()
 const g=el('div','s48-rites',null,main),busy=!!$('#patronus.casting')
 const card=(i,name,state,text,off,label)=>{const a=el('article',off?'off':'',null,g),pic=el('div','s48-rpic',null,a);el('h3','',name,a);el('b','',state,a);el('p','',text,a)
 const b=btn(label,()=>{Object.assign(s48,{pick:i,step:'form',done:null});g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));panelAct();if(innerWidth<=900)panel.scrollTop=panel.querySelector('header').offsetHeight},'w46-link');b.setAttribute('aria-pressed',String(s48.pick===i))
 const give=btn(off?'Attribuer '+(i?'un Patronus':'une baguette'):'Changer '+(i?'de Patronus':'de baguette'),()=>{Object.assign(s48,{pick:i+2,step:'form',done:null,q:'',fam:'',part:0,hush:false,secret:!!(i&&db.destined),beast:null,wand:{...start48,...db.wand?look46(db.wand):{}}});delete s48.wand.old;draw();panel.scrollTop=0},'s48-give');give.disabled=i===1&&busy
 const row=el('div','s48-two',null,a);row.append(give);if(!off&&!(i&&busy))row.append(b);if(i&&db.destined){const no=btn('Annuler la préparation',()=>{Object.assign(s48,{pick:4,step:'form',done:null});panelAct();if(innerWidth<=900)panel.scrollTop=panel.querySelector('header').offsetHeight},'w46-link');row.append(no)}return pic}
 const a=card(0,'Baguette',db.wand?db.wand.handle+' en '+db.wand.wood:'Non scellée',db.wand?[db.wand.core,db.wand.flex,db.wand.length].filter(Boolean).join(', '):'Le personnage n’a pas encore scellé sa baguette.',!db.wand,'Rouvrir la baguette')
 const rod=db.wand&&sealedRod46();if(rod){rod.classList.add('s48-rod');a.append(rod)}
 const s=spirit(),c=card(1,'Patronus',db.spirit||'Non révélé',db.spirit?(busy?'Une invocation est en cours.':'Patronus '+(s?.[2]||'')+'.'):db.destined?'Préparé en secret : '+db.destined+'. Le personnage le découvrira pendant son rituel.':'Le personnage n’a pas encore invoqué son Patronus.',!db.spirit||busy,'Autoriser un nouveau tirage')
 if(s){const m=el('img','',null,c);m.alt='';m.src='patronus/'+s[0]}
 }
 function journal(){
 if(!db.audit?.length){el('p','s48-empty','Aucune intervention sur cette fiche.',main);return}
 const u=el('ol','s48-rows log',null,main)
 for(const r of db.audit){const li=el('li','',null,u);el('strong','',r.reason,li);el('time','',r.when,li);el('p','',r.detail.replace(/ → /g,', puis '),li)
 if(r.id)li.append(btn(r.quiet?'Remettre dans la Pensine':'Retirer de la Pensine',async e=>{
 e.currentTarget.disabled=true
 if(P)try{await P.post('/admin/fiches/'+at48+'/pensine',{journal:r.id,visible:!!r.quiet});db=(await P.open(at48,true)).db}catch(err){draw();return tell(err)}
 else{r.quiet=!r.quiet;save()}
 stats();draw()},'w46-link s48-quiet'))}
 }
 /* ----- les fiches : choisir, générer, modifier ----- */
 function sheets(){
 const bar=el('div','s48-bar',null,main);if(!P)ops(bar)
 const q=el('input','',null,bar);q.type='search';q.placeholder='Rechercher un personnage';q.setAttribute('aria-label','Rechercher un personnage');q.value=s48.q
 const grid=el('div','s48-grid folk',null,main)
 const pick=async id=>{if(P&&id!=='new')try{await P.open(id)}catch(e){return tell(e)}Object.assign(s48,{pick:id,step:'form',done:null});mark();panelAct();if(innerWidth<=900)panel.scrollTop=panel.querySelector('header').offsetHeight}
 const mark=()=>grid.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.i===s48.pick)))
 const fill=()=>{
 grid.replaceChildren()
 const add=btn('',()=>pick('new'),'s48-tile s48-new');add.dataset.i='new';el('span','s48-thumb','+',add);el('strong','','Nouvelle fiche',add);el('small','','Personnage hors liste',add);if(s48.op!==1)grid.append(add)
 for(const x of crowd48()){
 if(!plain48(x.name+' '+x.faction).includes(plain48(s48.q))||(!P&&s48.op&&!!x.made!==(s48.op===1)))continue
 const b=btn('',()=>pick(x.id),'s48-tile'+(x.made?'':' none'));b.dataset.i=x.id
 const f=el('span','s48-thumb',null,b),m=el('img','',null,f);m.alt='';face48(m,x)
 el('strong','',x.name,b);el('small','',rank48(x),b);const d=!P&&x.made&&book48(x.id);if(P)el('small','',x.access,b);else el('small',d?'have':'',d?d.ledger[0].after.toLocaleString('fr-FR')+' G':'Sans fiche',b);grid.append(b)
 }
 if(!grid.children.length)el('p','s48-empty','Aucun personnage ne correspond.',grid)
 mark()
 }
 q.oninput=()=>{s48.q=q.value;fill()};fill()
 const bin=el('div','s48-bin',null,main),open=btn('Voir les fiches supprimées',async()=>{
 if(open.getAttribute('aria-expanded')==='true'){open.setAttribute('aria-expanded','false');open.textContent='Voir les fiches supprimées';bin.lastElementChild.remove();return}
 open.disabled=true;let rows;try{rows=await gone48()}catch(e){return tell(e)}finally{open.disabled=false}
 open.setAttribute('aria-expanded','true');open.textContent='Masquer les fiches supprimées'
 if(!rows.length){el('p','','Aucune fiche supprimée.',bin);return}
 const u=el('ul','',null,bin)
 for(const x of rows){const li=el('li','',null,u),m=el('img','',null,li),t=el('div','',null,li);m.alt='';face48(m,x);el('strong','',x.name,t);el('small','',rank48(x)+(x.gone?' · supprimée le '+x.gone:''),t)
 const b=btn('Récupérer',async()=>{b.disabled=true;try{await back48(x);if(P)await P.open(x.id)}catch(e){b.disabled=false;return tell(e)}manage(5);panel.querySelector('.folk [data-i="'+x.id+'"]')?.click();notify('Fiche '+of48(x.name)+' récupérée')},'w46-link');b.setAttribute('aria-label','Récupérer la fiche '+of48(x.name));li.append(b)}
 },'w46-link');open.setAttribute('aria-expanded','false');bin.append(open)
 el('p','s48-foot',P?'Version de test : ces fiches sont les vraies, chaque changement est enregistré.':'Maquette : la liste est un exemple et rien ne change sur le forum.',main)
 }
 function sheetAct(){
 const id=s48.pick,x=id&&id!=='new'?sheet48(id):null,edit=s48.step==='edit',done=s48.step==='made'||s48.step==='code'
 panel.dataset.step='form';panel.classList.toggle('picked',id!=null)
 if(id==null){el('p','s48-empty','Choisis un personnage pour gérer sa fiche ou la générer.',act);return}
 const back=btn('Changer de personnage',()=>{s48.pick=null;s48.step='form';draw()},'w46-link s48-back');back.type='button';act.append(back)
 const f=el('div','s48-art item',null,act),i=el('img','',null,f);i.alt='';if(x)face48(i,x);else i.src=crest48('Sorciers')
 const go=(label,fn,cls)=>{const b=btn(label,fn,cls);b.type='button';return b}
 if(x?.made&&s48.step==='face'){f.remove();return shotAct(x)}
 if(x?.made&&s48.step==='drop'){
 el('h3','','Supprimer la fiche '+of48(x.name)+' ?',act);el('p','s48-note','Le joueur ne pourra plus l’ouvrir et elle quittera la liste. Rien n’est effacé : tu pourras la récupérer dans « Fiches supprimées », sous la liste.',act)
 const yes=go('Supprimer la fiche',async()=>{yes.disabled=true;try{await drop48(id)}catch(e){yes.disabled=false;return tell(e)}manage(5);notify('Fiche '+of48(x.name)+' supprimée')},'x46-gold');act.append(yes)
 el('div','s48-btns',null,act).append(go('Annuler',()=>{s48.step='form';panelAct()},'w46-link'));yes.focus({preventScroll:true,focusVisible:false});return
 }
 if(x?.made&&!edit){
 act.append(go(shot50(id)||painted(x)?'Changer le portrait':'Ajouter un portrait',()=>{s48.step='face';s48.shot=shot50(id);panelAct()},'w46-link s50-open'))
 const d=book48(id)
 if(done){el('p','s48-ok',s48.step==='code'?'Mot de passe changé.':'Fiche générée.',act).role='status';chime()}
 el('h3','',x.name,act);el('p','s48-note',rank48(x),act)
 if(x.link)act.append(read48(x,'w46-link s48-link'));else if(P||id!=='gellert')el('p','s48-note','Aucun lien de présentation.',act)
 if(done&&s48.code){
 const c=el('div','s48-code',null,act);el('small','','Mot de passe provisoire à donner au joueur',c);el('b','',s48.code,c)
 const b=go('Copier',async()=>{let ok=true;try{await navigator.clipboard.writeText(s48.code)}catch{const r=document.createRange();r.selectNodeContents(c.querySelector('b'));getSelection().removeAllRanges();getSelection().addRange(r);ok=document.execCommand('copy')}b.textContent=ok?'Copié':'Sélectionné';setTimeout(()=>b.textContent='Copier',1800)},'w46-link');c.append(b)
 }
 const l=el('dl','s48-sum',null,act);for(const [k,v] of [...job48(x)?[['Fonction',job48(x)]]:[],['Gallions',(P?d.solde==null?'Forum injoignable':d.solde.toLocaleString('fr-FR')+' G':d.ledger[0].after.toLocaleString('fr-FR')+' G')],['Sorts',d.known.length+' / '+spells.length],['Objets',Object.values(d.items).reduce((a,b)=>a+b,0)],['Baguette',d.wand?d.wand.wood:'Non scellée'],['Patronus',d.spirit||'Non révélé']]){const r=el('div','',null,l);el('dt','',k,r);el('dd','',v,r)}
 act.append(go('Gérer cette fiche',()=>seat48(id).then(()=>manage(0),tell),'x46-gold'))
 const a=el('div','s48-btns',null,act);a.append(go('Consulter',()=>look48(id).then(()=>{panel.close();showView('identity')},tell),'w46-link'));if(P||id!=='gellert')a.append(go('Modifier',()=>{s48.step='edit';panelAct()},'w46-link'))
 if(P&&id!==ME)a.append(go('Nouveau mot de passe',()=>{if(s48.sure!==id){s48.sure=id;return notify('Le mot de passe actuel ne marchera plus. Clique encore pour confirmer.',1)}s48.sure=null;P.post('/admin/fiches/'+id+'/mot-de-passe',{}).then(r=>{s48.code=r.mot_de_passe_temporaire;s48.step='code';panelAct()},tell)},'w46-link'))
 if(id!==ME)a.append(go('Supprimer',()=>{s48.step='drop';panelAct()},'w46-link'))
 return
 }
 el('h3','',edit?'Modifier la fiche':'Générer la fiche',act)
 const field=(label,node)=>{const l=el('label','',label,act);l.append(node);return node}
 let uid;if(P&&!edit){uid=field('Profil du joueur',document.createElement('input'));uid.required=true;uid.autocomplete='off';uid.placeholder='Ex. /u12';uid.oninput=()=>uid.setCustomValidity('')}
 const name=field('Personnage',document.createElement('input'));name.maxLength=60;name.required=true;name.placeholder='Prénom Nom';name.value=x?.name||''
 const fac=field('Maison ou faction',document.createElement('select'));for(const n of Object.keys(CRESTS48))fac.add(new Option(n,n));fac.value=x?.faction||'Sorciers'
 const year=field('Année',document.createElement('select'));for(let n=1;n<8;n++)year.add(new Option(year46(n),n));year.value=x?.year||1
 const role=field('Fonction',document.createElement('select')),post=field('Nom de la fonction',document.createElement('input'));post.maxLength=60;post.placeholder='Ex. Auror, Médicomage';post.value=x?.post||''
 const free=()=>{const on=role.value==='autre';post.parentNode.hidden=!on;post.required=on;post.setCustomValidity('')}
 const roles=()=>{
 const pupil=HOUSES48.includes(fac.value),keep=role.options.length?role.value:x?.post?'autre':x?.role||''
 role.replaceChildren();if(!pupil)role.add(new Option('Aucune',''));for(const k in ROLES48)if(pupil!==k.startsWith('direct'))role.add(new Option(ROLES48[k],k));role.add(new Option('Autre, à écrire','autre'))
 role.value=keep;if(role.selectedIndex<0)role.selectedIndex=0;free()
 }
 role.onchange=()=>{free();if(role.value==='autre')post.focus()}
 const sync=()=>{roles();year.parentNode.hidden=!HOUSES48.includes(fac.value);if(id==='new'||edit&&!view50(id))i.src=crest48(fac.value)};fac.onchange=sync;sync()
 const link=field('Lien de la présentation',document.createElement('input'));link.type='text';link.inputMode='url';link.autocomplete='off';link.maxLength=300;link.placeholder='Adresse du sujet sur le forum';link.value=x?.link||'';link.oninput=()=>link.setCustomValidity('')
 let gift;if(!edit){gift=field('Dotation de départ, en Gallions',document.createElement('input'));gift.type='number';gift.min=0;gift.max=999999;gift.step=1;gift.required=true;gift.value=P?0:640}
 const more=P&&edit?details51(x,field):null
 name.oninput=()=>name.setCustomValidity('');post.oninput=()=>post.setCustomValidity('')
 el('button','x46-gold',edit?'Enregistrer':'Générer la fiche',act)
 if(edit)act.append(go('Annuler',()=>{s48.step='form';panelAct()},'w46-link'))
 act.onsubmit=e=>{
 e.preventDefault();const n=name.value.trim().replace(/\s+/g,' ')
 name.setCustomValidity(!n?'Écris le nom du personnage.':crowd48().some(y=>y.id!==id&&plain48(y.name)===plain48(n))?'Ce personnage est déjà dans la liste.':'')
 post.setCustomValidity(role.value==='autre'&&!post.value.trim()?'Écris le nom de la fonction.':'');const url=link48(link.value);link.setCustomValidity(url===null?'Colle l’adresse d’un sujet du forum, par exemple '+FORUM48+'t84-…':'')
 const who51=uid&&/(?:^|\/u?|^u)(\d{1,9})(?:-\S*)?\/?$/.exec(uid.value.trim())?.[1];if(uid)uid.setCustomValidity(who51?'':'Colle l’adresse du profil, par exemple /u12.')
 if(P&&n&&!/\S \S/.test(n))name.setCustomValidity('Écris le prénom et le nom.')
 if(!act.reportValidity())return
 const row={name:n,faction:fac.value,year:HOUSES48.includes(fac.value)?+year.value:0,link:url,role:role.value==='autre'?'':role.value,post:role.value==='autre'?post.value.trim().replace(/\s+/g,' '):''}
 if(P){
 const send=act.querySelector('.x46-gold');send.disabled=true
 const f=P.row(row)
 ;(edit?P.put(id,{...f,...more()}):P.post('/admin/fiches',{...f,uid:+who51,verifier:true,gallions_depart:+gift.value}).then(async r=>{s48.code=r.mot_de_passe_temporaire;await P.list();await P.open(String(r.uid));s48.pick=String(r.uid)})).then(()=>{if(edit&&id===seen48)dress48();const s={pick:s48.pick,step:edit?'form':'made',q:s48.q};Object.assign(s48,s);draw()},e=>{send.disabled=false;tell(e)})
 return
 }
 if(edit){if(!keep48({...x,...row}))return;if(id===seen48)dress48();s48.step='form'}
 else{
 const nid=x?.id||'p'+Date.now().toString(36);if(!make48({...row,id:nid},+gift.value))return
 s48.code=code48();s48.pick=nid;s48.step='made'
 }
 const s={pick:s48.pick,step:s48.step,q:s48.q,op:s48.op===2?0:s48.op};Object.assign(s48,s);draw()
 }
 }
 /* choisir la photo, la glisser et l'agrandir dans le cadre : l'aperçu a les proportions de la fiche */
 function shotAct(x){
 const go=(label,fn,cls)=>{const b=btn(label,fn,cls);b.type='button';return b}
 el('h3','','Portrait '+of48(x.name),act)
 const row=el('div','s50-row',null,act),box=el('div','s50-frame',null,row),img=el('img','',null,box),side=el('div','s50-side',null,row),dot=el('span','s50-dot',null,side),tiny=el('img','',null,dot);img.alt='Aperçu du portrait';img.draggable=false;tiny.alt=''
 el('small','','Dans la liste',side);box.tabIndex=0;box.setAttribute('role','group')
 const lk=el('label','','Adresse de l’image',act),url=el('input','',null,lk);url.type='text';url.inputMode='url';url.autocomplete='off';url.spellcheck=false;url.maxLength=1000;url.placeholder='https://…/portrait.jpg';url.value=/^data:/.test(s48.shot?.src||'')?'':s48.shot?.src||''
 const lab=el('label','s50-zoom','Agrandir',act),zoom=el('input','',null,lab);zoom.type='range';zoom.min=1;zoom.max=3;zoom.step=.01
 const note=el('p','s48-note','',act);note.role='status'
 const save=go('Enregistrer',async()=>{
 save.disabled=true;let ok;try{ok=await keepShot50(x.id,s48.shot)}catch(e){save.disabled=false;return fail(e.message)}
 if(!ok){fail('Stockage indisponible sur ce navigateur.');return}
 s48.step='form';if(x.id===seen48)dress48();face48(pill.querySelector('img'),sheet48(at48));draw();notify(s48.shot?'Portrait enregistré':'Portrait retiré')
 },'x46-gold');act.append(save)
 const a=el('div','s48-btns',null,act),drop=go('Retirer la photo',()=>{turn++;url.value='';s48.shot=null;show()},'w46-link');a.append(drop,go('Annuler',()=>{s48.step='form';panelAct()},'w46-link'))
 const fail=t=>{note.className='s48-error';note.textContent=t}
 const place=()=>{pose50(img,s48.shot);pose50(tiny,s48.shot)}
 const show=()=>{
 const v=s48.shot,had=shot50(x.id),on=v&&!v.off;for(const m of [img,tiny]){m.referrerPolicy='no-referrer';m.src=on?v.src:painted(x)?'portrait.png':crest48(x.faction);m.classList.toggle('photo',!!on||painted(x))}
 pose50(img,on?v:null);pose50(tiny,on?v:null);box.classList.toggle('live',!!on);box.setAttribute('aria-label',on?'Cadrage du portrait, flèches du clavier pour déplacer':'Aperçu du portrait');zoom.value=v?.z||1;lab.hidden=!on;drop.hidden=!v;save.disabled=v===had
 note.className='s48-note';note.textContent=!v?had?'La photo sera retirée : '+(painted(x)?'le portrait d’origine reviendra.':'l’écusson la remplacera.'):'Colle le lien direct d’une image déjà en ligne.':v.off?'Cet aperçu privé bloque les images des autres sites. L’adresse peut être enregistrée, mais la photo ne se verra que sur le forum. ':v.h<800?'Fais glisser la photo pour la cadrer. Elle est assez petite : en grand, elle paraîtra un peu floue.':'Fais glisser la photo pour la cadrer.'
 if(v?.off)note.append(go('Essayer avec une image d’exemple',()=>{url.value=new URL('portrait46.webp',location.href).href;take()},'w46-link'))
 }
 const set=o=>{const v=s48.shot;if(!v||v.off)return;const c=n=>Math.max(0,Math.min(100,n));s48.shot={...v,...o,x:c(o.x??v.x),y:c(o.y??v.y)};save.disabled=false;place()}
 let turn=0,wait
 const take=async()=>{
 clearTimeout(wait);const n=++turn,u=url50(url.value)
 if(u===''){s48.shot=null;return show()}
 if(u===s48.shot?.src)return show()
 save.disabled=true;if(!u)return fail('Cette adresse n’est pas valable. Elle commence par https://')
 note.className='s48-note';note.textContent='Chargement de l’image…'
 try{const v=await load50(u);if(n!==turn||!act.contains(box))return;s48.shot=v;show()}catch(e){if(n===turn&&act.contains(box))fail(e.message)}
 }
 url.oninput=()=>{clearTimeout(wait);turn++;save.disabled=true;wait=setTimeout(take,500)};url.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();take()}}
 zoom.oninput=()=>set({z:+zoom.value})
 drag57(box,()=>s48.shot,set)
 show()
 }
 function draw(){
 const y=panel.scrollTop;main.replaceChildren();onplan=null;panel.dataset.page=page
 ;[gold,pageSpells,pageGoods,rites,journal,sheets][page]();act.hidden=page===4;panel.classList.remove('picked');panel.dataset.step=s48.step;tabs();if(page!==4)panelAct();panel.scrollTop=y
 }
 draw()
 if(!panel.open){panel.showModal();document.documentElement.style.overflow='hidden'}
 panel.scrollTop=0
}
function head(id,k,t,p){$('#'+id).innerHTML='<header class="section-head"><div><span class="eyebrow">'+k+'</span><h2 class="section-title">'+t+'</h2></div><p>'+p+'</p></header>'}
function stats(){if($('#invite17 button'))$('#invite17 button').textContent=db.wand?'Consulter mon certificat':'Entrer chez Ollivander →'
 balance=P?db.solde??0:db.ledger[0].after;$('.balance').textContent=P&&db.solde==null?'…':balance.toLocaleString('fr-FR')+' G'
 $('#latest').textContent=spells.find(x=>x.id===db.known.at(-1))?.nom||'Aucun'
 $('.go-wand').textContent=db.wand?'Ma baguette':'Choisir ma baguette'
 for(let [id,count] of Object.entries({inventory:Object.values(db.items).reduce((a,b)=>a+b,0),grimoire:db.known.length,patronus:canCast()||db.spirit?'Disponible':'Verrouillé',history:memories().length})){
 let n=$('[data-view="'+id+'"]');n.dataset.label=n.getAttribute('aria-label')+' · '+count
 }
 save()
}
const log=(name,desc,day=date())=>db.events.unshift({name,desc,date:day,at:Date.now()})
window.canCast=()=>db.known.includes(pat.id)
window.rememberSpirit=(name,r,day)=>{if(P)return stats();if(!db.spirit){db.spirit=name;log('Première invocation',name+' · '+r,day);stats()}}
function memories(){
 if(P){let wand=!!db.wand,spirit=!!db.spirit;for(const m of db.souvenirs)if(m.kind==='Événements'){m.status=m.wand?(wand?'Scellée':'Archivée'):(spirit?'Révélé':'Archivé');if(m.wand)wand=false;else spirit=false}return db.souvenirs}
 const months='janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' ')
 const hid=new Set((db.audit||[]).filter(a=>a.quiet).map(a=>a.id)),remaining=db.ledger.filter(l=>!l.aid||!hid.has(l.aid)), audits=(db.audit||[]).slice()
 function transaction(l){
 const staff=l.name==='Intervention du staff'||l.name==='Dotation de départ'
 return {...l,kind:staff?'Staff':'Achats',title:l.name,sub:staff?'Solde après opération · '+l.after+' G':'Achat · Cabinet'}
 }
 const all=db.events.filter(e=>!e.aid||!hid.has(e.aid)).map(e=>{
 const staff=e.name.startsWith('Staff · '),spell=e.name==='Sort appris',wand=e.name==='Baguette scellée'
 const i=remaining.findIndex(l=>l.date===e.date&&((spell&&l.name===e.desc.split(' · ')[0]&&l.amount<0)||(e.name==='Staff · Gallions'&&l.name==='Intervention du staff')))
 const l=i<0?null:remaining.splice(i,1)[0]
 if(spell)return {...e,kind:'Achats',title:e.desc.split(' · ')[0],sub:'Sort appris · '+e.desc.split(' · ').slice(1).join(' · '),amount:l?.amount}
 if(staff){
 const j=audits.findIndex(a=>a.detail===e.desc),a=j<0?null:audits.splice(j,1)[0]
 return {...e,kind:'Staff',title:a?.reason||e.name,sub:l?'Solde après opération · '+l.after+' G':e.desc,amount:l?.amount}
 }
 return {...e,kind:'Événements',title:wand?e.name:'Patronus invoqué',sub:e.desc,wand}
 })
 all.push(...remaining.map(transaction))
 for(const m of all){
 const [day,month,year]=m.date.split(' ')
 m.month=month+' '+year;m.day=day+' '+month;m.order=Date.UTC(+year,months.indexOf(month),parseInt(day))
 }
 all.sort((a,b)=>b.order-a.order||(b.at||0)-(a.at||0)||(a.name==='Dotation de départ')-(b.name==='Dotation de départ'))
 let wand=!!db.wand,spirit=!!db.spirit
 for(const m of all)if(m.kind==='Événements'){
 m.status=m.wand?(wand?'Scellée':'Archivée'):(spirit?'Révélé':'Archivé')
 if(m.wand)wand=false;else spirit=false
 }
 return all
}
/* la plume de la Pensine : elle suit le trait qu'elle trace, se relève et recommence */
function write52(box){
 const line=box.querySelector('path'),pen=box.querySelector('img'),len=line.getTotalLength(),frames=[],ink=[],N=150,END=.68
 const at=(k,lift=0,turn=0)=>{const p=line.getPointAtLength(len*k);return 'translate('+p.x.toFixed(1)+'px,'+(p.y-lift).toFixed(1)+'px) rotate('+turn.toFixed(1)+'deg)'}
 line.style.strokeDasharray=len
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){pen.style.transform=at(1,0,14);return}
 for(let i=0;i<=N;i++){const k=i/N,p=line.getPointAtLength(len*k);frames.push({offset:k*END,transform:at(k,0,15-(p.y-28)*.35)})}
 frames.push({offset:.74,transform:at(1,9,20),easing:'ease-in-out'},{offset:.93,transform:at(0,12,20),easing:'ease-in'},{offset:1,transform:at(0,0,15-(line.getPointAtLength(0).y-28)*.35)})
 ink.push({offset:0,strokeDashoffset:len,opacity:1},{offset:END,strokeDashoffset:0,opacity:1},{offset:.8,strokeDashoffset:0,opacity:1},{offset:.95,strokeDashoffset:0,opacity:0},{offset:1,strokeDashoffset:0,opacity:0})
 const time={duration:8200,iterations:Infinity};pen.animate(frames,time);line.animate(ink,time)
}
function pensine(){
 const host=$('#history'),all=memories(),purchases=all.filter(m=>m.kind==='Achats')
 host.setAttribute("aria-labelledby","pensine-title");host.innerHTML='<header class="section-head"><h2 class="section-title" id="pensine-title">La Pensine</h2><p>La mémoire de ta fiche : tes achats, les interventions du staff et les grands moments de ton personnage.</p></header><header class="chronicle"><dl></dl><div class="quill52" aria-hidden="true"><svg viewBox="0 0 180 64"><path d="M8.0 40.0 10.1 39.8 12.2 39.0 14.2 37.9 15.9 36.5 17.2 34.9 18.2 33.3 18.7 31.8 18.7 30.6 18.4 29.8 17.8 29.5 17.0 29.7 16.2 30.4 15.5 31.5 15.1 32.9 15.0 34.6 15.3 36.2 16.1 37.7 17.3 39.0 19.0 39.7 20.9 40.0 23.0 39.7 25.1 38.9 27.2 37.5 29.0 35.7 30.6 33.3 31.9 30.7 32.8 27.9 33.3 25.3 33.5 23.0 33.2 21.5 32.7 20.9 32.0 21.3 31.2 22.7 30.5 25.1 29.9 28.2 29.7 31.6 29.9 34.8 30.7 37.6 32.0 39.4 33.8 40.0 36.0 39.4 38.4 37.6 40.9 34.8 43.2 31.6 45.1 28.3 46.5 25.2 47.3 22.9 47.4 21.6 46.9 21.3 46.0 22.0 44.7 23.6 43.4 25.9 42.3 28.5 41.4 31.2 41.0 33.7 41.2 36.0 41.9 37.7 43.1 39.0 44.7 39.8 46.6 40.0 48.7 39.8 50.8 39.0 52.8 37.9 54.5 36.5 55.9 34.8 56.9 33.2 57.4 31.6 57.5 30.3 57.2 29.4 56.6 29.0 55.8 29.1 55.1 29.8 54.4 30.9 53.9 32.4 53.8 34.2 54.1 35.9 54.8 37.6 56.0 38.9 57.6 39.7 59.5 40.0 61.6 39.7 63.8 38.9 65.8 37.6 67.6 35.9 69.0 34.2 70.0 32.4 70.5 30.9 70.5 29.8 70.2 29.1 69.5 29.0 68.6 29.4 67.8 30.3 67.0 31.6 66.5 33.2 66.4 34.8 66.8 36.5 67.6 37.9 68.8 39.0 70.5 39.8 72.4 40.0 74.5 39.8 76.6 39.0 78.6 37.7 80.5 35.9 82.1 33.6 83.4 30.9 84.3 28.0 84.9 25.2 85.1 22.8 84.9 21.0 84.5 20.2 83.8 20.4 83.0 21.8 82.3 24.2 81.7 27.4 81.4 31.0 81.6 34.5 82.2 37.4 83.5 39.3 85.3 40.0 87.5 39.3 90.0 37.4 92.5 34.5 94.9 31.0 96.9 27.4 98.4 24.2 99.2 21.8 99.3 20.4 98.8 20.2 97.8 21.0 96.5 22.8 95.2 25.2 93.9 28.0 93.0 30.9 92.6 33.6 92.7 35.9 93.4 37.7 94.6 39.0 96.2 39.8 98.2 40.0 100.2 39.8 102.3 39.0 104.3 37.9 106.0 36.5 107.4 34.9 108.4 33.3 108.8 31.8 108.9 30.6 108.6 29.8 108.0 29.5 107.2 29.7 106.4 30.4 105.7 31.5 105.3 32.9 105.2 34.6 105.5 36.2 106.3 37.7 107.5 39.0 109.1 39.7 111.0 40.0 113.1 39.7 115.3 38.9 117.3 37.7 119.0 36.2 120.4 34.4 121.4 32.7 122.0 31.0 122.1 29.7 121.8 28.9 121.2 28.5 120.4 28.7 119.6 29.5 118.8 30.7 118.3 32.3 118.2 34.1 118.5 35.9 119.2 37.5 120.4 38.9 122.0 39.7 123.9 40.0 126.0 39.7 128.2 38.9 130.2 37.5 132.0 35.9 133.5 34.0 134.5 32.1 135.0 30.5 135.1 29.1 134.8 28.3 134.2 28.0 133.4 28.3 132.5 29.1 131.8 30.5 131.3 32.1 131.1 34.0 131.4 35.9 132.1 37.5 133.3 38.9 134.9 39.7 136.8 40.0C146.8 41.0 149.8 51.0 122.8 52.0S40 51 27 55"/></svg><img src="deco/plume.webp" alt=""></div><nav aria-label="Filtrer les souvenirs"></nav></header><div class="thread" aria-live="polite"></div>'
 const add=(parent,tag,value,cls)=>{let el=document.createElement(tag);el.textContent=value;if(cls)el.className=cls;parent.append(el);return el}
 const num=n=>n.toLocaleString('fr-FR')
 const counts=[[purchases.length,'Achats'],[-purchases.reduce((s,x)=>s+(x.amount||0),0)||0,'Achats en G'],[all.filter(x=>x.kind==='Événements').length,'Événements']]
 for(let [n,label] of counts){let tile=add($('#history dl'),'div','');add(tile,'dt',n===1?label.replace(/s$/,''):label);add(tile,'dd',num(n))}
 const nav=$('.chronicle nav'),thread=$('.thread')
 function show(kind){
 thread.replaceChildren()
 for(const b of nav.children)b.setAttribute('aria-pressed',String(b.textContent===kind))
 let last
 for(const m of all){
 if(kind!=='Tout'&&m.kind!==kind)continue
 if(m.month!==last){last=m.month;add(thread,'h3',last)}
 const row=add(thread,'article','',m.wand?'amber':m.kind==='Événements'?'blue':m.amount>0?'green':m.amount<0?'rose':'neutral')
 const text=add(row,'div','')
 add(text,'time',m.day);add(text,'small',({'Achats':'Achat','Staff':'Staff','Événements':'Événement'})[m.kind])
 add(text,'h4',m.title);add(text,'p',m.sub)
 add(row,'strong',m.amount?(m.amount>0?'+':'−')+num(Math.abs(m.amount))+' G':m.status||'')
 }
 if(!last){add(thread,'h3','Aucun souvenir');add(thread,'p',kind==='Achats'?'Tes achats de sorts et d’objets apparaîtront ici.':kind==='Événements'?'Le scellement de ta baguette et l’invocation de ton Patronus laisseront une trace ici.':'Aucune intervention enregistrée.')}
 }
 for(const name of ['Tout','Achats','Staff','Événements'])nav.append(btn(name,()=>show(name),'filter23'))
 show('Tout');write52($('.quill52'))
}
/* Gringotts : le solde d'abord, puis chaque mouvement avec son image */
function bank49(){
 const root=$('#bank'),fr=n=>Math.abs(n).toLocaleString('fr-FR'),el=(tag,cls,text,parent)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;parent?.append(e);return e}
 const got=db.ledger.reduce((s,r)=>s+Math.max(0,r.amount),0),n=P?+seen48:crowd48().findIndex(x=>x.id===seen48)+1
 root.innerHTML='<header class="b49-top"><div><span class="eyebrow"></span><h2 class="section-title">Les comptes de Gringotts</h2><dl><div class="now"><dt>Solde</dt><dd></dd></div><div><dt>Reçu</dt><dd></dd></div><div><dt>Dépensé</dt><dd></dd></div></dl></div><img src="gallions.png" alt=""></header><div class="b49-bar"><h3>Mouvements</h3><nav aria-label="Filtrer les mouvements"></nav></div><div class="b49-list" aria-live="polite"></div>'
 root.querySelector('.eyebrow').textContent='Coffre n° '+String(n).padStart(4,'0')
 root.querySelectorAll('dd').forEach((d,i)=>d.textContent=fr([balance,got,got-balance][i])+' G')
 const nav=root.querySelector('nav'),list=root.querySelector('.b49-list')
 function row(r){
 const spell=r.amount<0&&spells.find(x=>x.nom===r.name),good=r.amount<0&&!spell&&goods.find(g=>g[0]===r.name)
 const act=P?r.kind==='staff'&&{reason:r.name}:r.name==='Intervention du staff'&&(db.audit||[]).find(a=>a.detail===(r.amount>0?'+':'')+r.amount+' G · '+(r.after-r.amount)+' → '+r.after+' G')
 const a=el('article',r.amount<0?'out':'in',null,list),pic=el('span','b49-pic'+(spell?'':' thing'),null,a)
 if(spell){const p=PAINT46[spell.id],i=el('i','',null,pic);i.dataset.sheet=p[0];i.style.backgroundPosition='0 '+p[1]/(p[2]-1)*100+'%';near48.observe(i)}
 else{const m=el('img','',null,pic);m.alt='';m.src=good?good[2]:'gallions46.webp'}
 const t=el('div','',null,a);el('h4','',act?act.reason:r.name.replace(/ \(.*\)$/,''),t)
 el('p','',spell?'Sort appris, '+spell.famille.toLowerCase():good?'Achat en boutique':act?(r.amount>0?'Crédité par le staff':'Débité par le staff'):r.kind==='achat'?'Achat':r.kind==='forum'?'Gagnés sur le forum, lus sur le profil':'Versée à l’ouverture de la fiche',t)
 const m=el('div','b49-sum',null,a);el('b','',(r.amount<0?'−':'+')+fr(r.amount)+' G',m);el('small','','Solde '+fr(r.after)+' G',m)
 }
 function show(k){
 nav.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)));list.replaceChildren()
 let day;for(const r of db.ledger){if(k===1&&r.amount<0||k===2&&r.amount>=0)continue;if(r.date!==day)el('h4','b49-day',day=r.date,list);row(r)}
 if(!list.children.length)el('p','b49-none',k===2?'Aucune dépense pour l’instant.':'Aucun Gallion reçu pour l’instant.',list)
 }
 ;['Tout','Reçus','Dépenses'].forEach((x,k)=>nav.append(btn(x,()=>show(k),'')));show(0)
}
/* achat réel : le serveur relit la bourse, débite et inscrit, puis la fiche est relue */
async function order51(type,id){await P.post('/achat',{type,id,qte:1});db=(await P.open(at48,true)).db;stats()}
function pay(name,cost,fn){db.ledger.unshift({name,amount:-cost,after:balance-cost,date:date(),at:Date.now()});fn();stats()}
function buy(name,cost,fn,real){
 if(guest48())return
 if(cost>balance)return notify('Il manque '+(cost-balance)+' Gallions.',1)
 const d=$('#decision'),spell=$('#grimoire').classList.contains('active')
 const done=()=>{notify(name+' · inscrit au registre',spell);if(spell)play('appris',.32)}
 if(spell&&soundOn)ring('appris')
 d.className='purchase36'
 d.setAttribute('aria-labelledby','purchaseTitle')
 d.innerHTML=`<small>${spell?'Grimoire · Apprentissage':'Boutique · Achat'}</small>
 <h2 id="purchaseTitle"></h2>
 <dl><div><dt>Coût</dt><dd>${cost} G</dd></div><div><dt>Solde après achat</dt><dd>${balance-cost} G</dd></div></dl>
 <div class="choices36"></div>`
 d.querySelector('h2').textContent=name
 d.querySelector('.choices36').append(btn('Annuler',()=>d.close()),btn('Confirmer',()=>{
 d.close()
 if(P)return order51(...real).then(()=>{fn(true);done()},tell)
 pay(name,cost,fn);done()
 },'gold-btn'))
 d.onclose=()=>{d.removeAttribute('aria-labelledby');d.className='';d.onclose=null}
 d.showModal()
}
const goods=[['Plume à papote',40,'deco/papote-nette.webp'],...['amortentia','felix-felicis','potion-wiggenweld','pimentine','veritaserum','pousse-os','potion-de-concentration'].map((f,i)=>[['Amortentia','Felix Felicis','Wiggenweld','Pimentine','Veritaserum','Pousse-Os','Potion de concentration'][i],[120,180,45,30,160,80,65][i],'potions/'+f+'.png'])]
const descriptions41=[
 'La pointe de cette plume court sur le papier au fil de la conversation. Mieux vaut relire ses envolées avant de signer.',
 'Un éclat nacré, une vapeur en spirale et un parfum différent pour chaque personne qui s’en approche. Cette potion provoque une obsession passagère.',
 'Une goutte d’or liquide bondit à la surface du flacon. La chance sourit pour un temps à qui la boit.',
 'Une potion de soin au vert vif. Quelques gouttes aident à refermer les petites blessures.',
 'Une potion contre le rhume dont la chaleur remonte jusque dans les oreilles. De la vapeur peut s’en échapper pendant plusieurs heures.',
 'Trois gouttes de ce liquide limpide suffisent à délier les langues. Son apparence le rend difficile à distinguer de l’eau.',
 'Un remède qui fait repousser les os disparus. Il faut souvent une nuit entière et une solide patience pour en supporter les effets.',
 'Une préparation qui aide à maintenir son attention pendant les longues séances de pratique magique.'
]
const broomStart=goods.length
const brooms=[
 ['Comète 360',220,'comete','Un manche clair et une trajectoire souple pour les premiers vols.'],
 ['Brossdur 18',320,'brossdur','Sa poignée gainée de cuir garde une prise ferme sous la pluie.'],
 ['Nimbus 2026',750,'nimbus','Son profil effilé favorise les relances en sortie de virage.'],
 ['Nimbus 2026 S',1100,'sport','Une monture nerveuse à la robe rouge, taillée pour les changements de cap.'],
 ['Éclair de Feu',600,'feu','Le modèle de 1993, reconnaissable à son acajou poli.'],
 ['Éclair de Feu Suprême',900,'supreme','Deux plumes blanches accompagnent chaque mouvement du modèle de 2014.'],
 ['Éclair de Feu Apex',1800,'apex','Sa ligne anguleuse fend le vent dans les piqués les plus serrés.'],
 ['Éclair de Feu Phantom',2500,'phantom','Le long de son ébène sombre, deux plumes violettes frémissent à peine en vol.'],
 ['Auréole',3200,'aureole','Sous les écailles du Qilin court un fil d’or. Aux premières accélérations, la foudre jaillit des plumes de l’Oiseau-Tonnerre. Le plus rapide de la collection.']
]
for(const [name,price,file,lore] of brooms){
 goods.push([name,price,'balais/alpha/'+file+'.webp'])
 descriptions41.push(lore)
}
// Les potions suivantes se rangent après les balais : les objets déjà achetés gardent leur numéro
const broomEnd=goods.length,isBroom=i=>i>=broomStart&&i<broomEnd
const phials=[
 ['Polynectar',120,'polynectar','#b3a544','Prête l’apparence d’un autre.','Épaisse comme de la vase, elle attend un dernier ingrédient : un cheveu de la personne à imiter. L’apparence tient environ une heure.'],
 ['Potion de vieillissement',70,'potion-de-vieillissement','#b09a7c','Quelques années de plus.','Quelques gouttes ajoutent des mois, une gorgée des années. Les limites d’âge ne s’y laissent pas toujours prendre.'],
 ['Potion d’invisibilité',130,'potion-d-invisibilite','#a9d0e2','Dérobe aux regards, pour un temps.','Le bas du flacon échappe déjà à la vue. Qui la boit disparaît un moment, mais ses pas s’entendent toujours.'],
 ['Philtre de paix',60,'philtre-de-paix','#bba6e8','Calme l’angoisse et l’agitation.','Une vapeur argentée flotte au-dessus d’un liquide immobile. Il apaise l’esprit, mais une main trop lourde au dosage peut plonger dans un sommeil sans fin.'],
 ['Maxima',95,'potion-maxima','#ee3c48','Renforce les sorts quelques instants.','Des étincelles rouges courent dans le flacon. Pendant quelques instants, chaque sort part plus fort que prévu.'],
 ['Edurus',85,'potion-edurus','#b9c0c6','Rend la peau dure comme la pierre.','Un gris d’acier, lourd au fond du verre. La peau prend pour un temps la dureté de la pierre.'],
 ['Brassetonnerre',110,'brassetonnerre','#8375ff','Déchaîne un orage autour de soi.','De petits éclairs frappent déjà le verre. Une fois bue, elle lève un orage autour de son buveur : mieux vaut sortir d’abord.'],
 ['Antidote aux poisons communs',35,'antidote-aux-poisons-communs','#5fd3a5','Contre les morsures et piqûres ordinaires.','Une petite feuille verte flotte au cœur du flacon. Il soigne les morsures et les piqûres ordinaires, mais reste sans effet sur les venins rares.'],
 ['Essence de dictame',75,'essence-de-dictame','#ffb43a','Referme une plaie fraîche.','Elle s’applique au compte-gouttes, directement sur la blessure. Une fumée verdâtre s’élève, puis la peau se referme.'],
 ['Potion de mandragore',100,'potion-de-mandragore','#62b455','Ranime les victimes de pétrification.','Une minuscule racine dort dans le flacon. Elle rend leur état d’origine à ceux qui ont été pétrifiés ou métamorphosés.'],
 ['Tue-loup',90,'tue-loup','#9a68f2','Garde l’esprit clair à la pleine lune.','Un pétale d’aconit y tourne lentement. Prise chaque jour de la semaine qui précède la pleine lune, elle laisse au loup-garou toute sa raison.'],
 ['Potion de sommeil',45,'potion-de-sommeil','#86b8f0','Endort en douceur.','Un croissant de lune semble flotter dans le bleu. Les paupières s’alourdissent avant la dernière gorgée.'],
 ['Potion de sommeil sans rêve',55,'potion-de-sommeil-sans-reve','#4f78dc','Une nuit entière, sans une image.','Un bleu de minuit, parfaitement calme. Elle offre une nuit entière à ceux que leurs cauchemars réveillent.'],
 ['Goutte du mort-vivant',150,'goutte-du-mort-vivant','#8474ea','Un sommeil proche de la mort.','Asphodèle et armoise s’y mêlent. Le sommeil qu’elle donne est si profond qu’on le confond avec la mort.'],
 ['Élixir de longue vie',180,'elixir-de-longue-vie','#ffe0a0','Prolonge la vie de qui en boit.','Une lumière d’or pâle sous un filigrane ancien. Il prolonge la vie aussi longtemps qu’on continue d’en boire.']
]
for(const [name,price,file,,,lore] of phials){
 goods.push([name,price,'potions/'+file+'.png'])
 descriptions41.push(lore)
}
// Les familles suivent la couleur du cachet de cire de chaque flacon
const shelves46={'Transformation':'polynectar potion-de-vieillissement potion-d-invisibilite','Esprit et cœur':'amortentia veritaserum philtre-de-paix','Chance et vigueur':'felix-felicis pimentine potion-de-concentration potion-maxima potion-edurus brassetonnerre','Soin':'potion-wiggenweld pousse-os antidote-aux-poisons-communs essence-de-dictame potion-de-mandragore tue-loup','Sommeil':'potion-de-sommeil potion-de-sommeil-sans-reve goutte-du-mort-vivant','Légendaire':'elixir-de-longue-vie'}
for(const k in shelves46)shelves46[k]=shelves46[k].split(' ').map(f=>goods.findIndex(g=>g[2]==='potions/'+f+'.png'))
const good51=goods.map((g,i)=>i?(isBroom(i)?'balai-':'')+g[2].split('/').pop().split('.')[0]:'plume-a-papote')
if(P){P.goods=good51;db.items=P.items(db.raw);window.reread51=async()=>{db=(await P.open(at48,true)).db}}
const kind=i=>isBroom(i)?'Balai':i?'Potion':'Écriture'
let rayon=new URLSearchParams(location.search).get('rayon')==='balais'?1:0
const fireStyles={
 'feu':['#ff7527','#ffe597',27,68,1],
 'supreme':['#ffb457','#fff7dd',25,66,1.3],
 'apex':['#ff3022','#ffbc68',26,69,.72],
 'phantom':['#ad6fff','#f6dfff',26,68,1.55]
}
function fireArt(url){
 const key=url.split('/').pop().split('.')[0]
 if(!Object.hasOwn(fireStyles,key))return ''
 const [color,core,x,y,speed]=fireStyles[key]
 let sparks=''
 for(let i=0;i<16;i++){
 const offset=(i*17%13)-6
 const px=x+offset*.6-(i%4)*3,py=y+offset*.65+(i%4)*3
 const dx=-(10+i*7%16),dy=5+i*11%21
 sparks+='<i style="left:'+px+'%;top:'+py+'%;--dx:'+dx+'cqw;--dy:'+dy+'cqw;--time:'+((.68+i%5*.14)*speed)+'s;--lag:-'+(i*.237)+'s"></i>'
 }
 return '<span aria-hidden="true" class="embers" style="--flame:'+color+';--core:'+core+';--pulse:'+speed+'s">'+sparks+'</span>'
}
function cabinet41(){
 const demo=new URLSearchParams(location.search).get('simulation')==='1'
 const stock=demo?[1,2,1,6,4,1,3,5,...brooms.map((_,j)=>db.items[broomStart+j]||1),...phials.map((_,j)=>db.items[broomEnd+j]||1+j%3)]:db.items
 const owned=goods.map((_,i)=>i).filter(i=>stock[i]>0)
 const total=owned.reduce((sum,i)=>sum+stock[i],0)
 head('inventory',demo?'Simulation · '+goods.length+' références':'Effets personnels',demo?'Inventaire de démonstration':'Mon inventaire','Tout ce que ton personnage possède. Choisis un objet pour le regarder de près ou le copier dans ton RP.')
 const root=$('#inventory')
 root.insertAdjacentHTML('beforeend',`<div class="rail42"><span>${total} objet${total>1?'s':''} en réserve</span></div>
 <div class="gallery42" data-count="${owned.length}"></div>
 <dialog id="object42" aria-labelledby="name42"></dialog>`)
 const gallery=$('.gallery42'),view=$('#object42')
 if(demo){
 $('.rail42').append(btn('Retour à mon inventaire',()=>{
 const url=new URL(location.href)
 url.searchParams.delete('simulation')
 url.hash='inventaire'
 history.replaceState(null,'',url)
 cabinet41()
 },'visit42'))
 }else $('.rail42').append(btn('Visiter la boutique →',()=>showView('shop'),'visit42'))
 function pick(i){
 const [name,,img]=goods[i],qty=stock[i]
 view.innerHTML=`<article>${fireArt(img)?'<span class="fireDetail"><img src="'+img+'" alt="">'+fireArt(img)+'</span>':'<img src="'+img+'" alt="">'}<div><small>${kind(i)}</small><h3 id="name42">${name}</h3><i class="rule42"></i><p>${descriptions41[i]}</p><div class="stock42"><div class="num42"><b>${qty}</b><span>${qty>1?'exemplaires':'exemplaire'}<br>en réserve</span></div><div class="pips42" aria-hidden="true">${Array.from({length:Math.min(qty,12)},()=>'<i></i>').join('')}${qty>12?'<em>+'+(qty-12)+'</em>':''}</div></div><div class="acts47"></div></div></article>`
 const close=btn('×',()=>view.close(),'close42')
 close.ariaLabel='Fermer'
 view.prepend(close)
 const x={nom:name,img,qty,tag:kind(i),texte:descriptions41[i],phrase:wares46[i][1],balai:isBroom(i)}
 view.querySelector('.acts47').append(copyBtn46('objet',x),btn('Voir le rendu sur le forum',()=>post46('objet',x),'w46-link'))
 view.showModal()
 }
 view.onclick=e=>{if(e.target===view)view.close()}
 const tabs=document.createElement('div')
 tabs.className='tabs43'
 tabs.setAttribute('role','group')
 tabs.setAttribute('aria-label','Catégories')
 $('.rail42').prepend(tabs)
 const tip=document.createElement('div')
 tip.className='hint43';tip.hidden=true;tip.id='hint43';tip.setAttribute('role','tooltip')
 root.append(tip)
 const hide=()=>{tip.hidden=true}
 function preview(row,i){
 if(view.open||innerWidth<=800)return
 tip.innerHTML=`<small>${kind(i)}</small><strong>${goods[i][0]}</strong><p>${descriptions41[i]}</p>`
 tip.hidden=false
 const box=row.getBoundingClientRect(),width=tip.offsetWidth
 const side=box.right+width+12<innerWidth?box.right+8:box.left-width-8
 tip.style.left=Math.max(8,Math.min(innerWidth-width-8,side))+'px'
 tip.style.top=Math.max(8,Math.min(innerHeight-tip.offsetHeight-8,box.top+(box.height-tip.offsetHeight)/2))+'px'
 }
 function draw(k){
 hide()
 Array.from(tabs.children).forEach((el,j)=>el.setAttribute('aria-pressed',String(j===k)))
 gallery.replaceChildren()
 const visible=owned.filter(i=>!k||kind(i)===['','Potion','Écriture','Balai'][k])
 if(!visible.length){
 const msg=document.createElement('p')
 msg.textContent=['Ton inventaire est vide.','Aucune potion en réserve.','Aucun objet d’écriture en réserve.','Aucun balai en réserve.'][k]
 gallery.append(msg)
 }
 visible.forEach(i=>{
 const [name,,img]=goods[i],row=btn('',()=>{hide();pick(i)},'slot43')
 row.setAttribute('aria-haspopup','dialog')
 row.innerHTML=`<span class="art43"><img src="${img}" alt="">${fireArt(img)}<b>×${stock[i]}</b></span><span>${name}</span>`
 row.onpointerenter=e=>{if(e.pointerType==='mouse')preview(row,i)}
 row.onpointerleave=hide
 row.onfocus=()=>{if(row.matches(':focus-visible'))preview(row,i)}
 row.onblur=hide
 row.onkeydown=e=>{if(e.key==='Escape')hide()}
 gallery.append(row)
 })
 }
 ;['Tout','Potions','Écriture','Balais'].forEach((name,k)=>tabs.append(btn(name,()=>draw(k),'filter43')))
 gallery.onwheel=hide
 draw(0)

}
function shop(inv){
 if(inv)return cabinet41()
 let id='shop'
 head(id,'Noël au Chemin de Traverse','Les Échoppes','Les achats rejoignent ton inventaire et apparaissent dans Gringotts.')
 const banner=$('#shop .section-head')
 const snow=document.createElement('div')
 snow.className='snow44'
 snow.ariaHidden='true'
 for(let i=0;i<34;i++){
 const dot=document.createElement('i')
 dot.style.cssText='left:'+((i*37)%101)+'%;animation-delay:-'+(i*1.713)+'s;animation-duration:'+(7+i%8)+'s;width:'+(1+i%3)+'px'
 snow.append(dot)
 }
 banner.append(snow)
 $('#shop').insertAdjacentHTML('beforeend','<div class="trim44"><span>'+(P?'Prix provisoires':'Prix de démonstration')+'</span></div>')
 const root=$('#shop')
 const tabs=document.createElement('div'),box=document.createElement('div')
 tabs.className='rayons';box.className='stalls46'
 root.append(tabs,box)
 function refresh(){
 for(const card of box.querySelectorAll('.ware46')){
 const i=+card.dataset.i,n=db.items[i]||0,short=goods[i][1]>balance
 card.classList.toggle('short46',short)
 card.querySelector('.own46').textContent=n?'Tu en as '+n:''
 card.querySelector('.miss46').textContent=short?'Il te manque '+gold(goods[i][1]-balance):''
 }
 }
 function card(i,order){
 const [name,price,url]=goods[i],a=document.createElement('article')
 a.className='ware46'+(isBroom(i)?' broom46':'')+(name==='Auréole'?' star46':'')
 a.dataset.i=i
 a.style.setProperty('--c',wares46[i][0])
 a.innerHTML=`<div class="art46${name==='Auréole'?' storm46':''}"><img src="${url}" alt="" loading="lazy">${fireArt(url)}</div>
 <div class="tag46"><h3></h3><p>${name==='Auréole'?descriptions41[i]:wares46[i][1]}</p>
 <div class="foot46"><b>${gold(price)}</b><span class="own46"></span><span class="miss46"></span></div></div>`
 const open=btn(name,()=>ware(i,order,refresh),'open46')
 open.setAttribute('aria-haspopup','dialog')
 a.querySelector('h3').append(open)
 return a
 }
 const stalls=[['Potions & plume',[...Object.values(shelves46).flat(),0]],['Balais',goods.map((_,i)=>i).filter(isBroom)]]
 let shelf=''
 function display(k){
 rayon=k
 Array.from(tabs.children).forEach((tab,j)=>tab.setAttribute('aria-pressed',j===k))
 box.replaceChildren()
 const shown=k===1?[stalls[1]]:k===2?[stalls[0]]:stalls,order=shown.flatMap(x=>x[1])
 for(const [title,list] of shown){
 const part=document.createElement('section')
 part.innerHTML='<header><h3>'+title+'</h3><span>'+list.length+' articles</span></header><div class="grid46"></div>'
 const grid=part.lastElementChild
 const fill=()=>{const some=shelf&&title!=='Balais'?shelves46[shelf]:list;grid.replaceChildren(...some.map(i=>card(i,shelf&&title!=='Balais'?some:order)));part.querySelector('header span').textContent=some.length+(some.length>1?' articles':' article')}
 if(title!=='Balais'){
 const row=document.createElement('div');row.className='shelves46';row.setAttribute('role','group');row.setAttribute('aria-label','Familles de potions')
 for(const name of ['',...Object.keys(shelves46)]){const b=btn(name||'Toutes',()=>{shelf=name;for(const x of row.children)x.setAttribute('aria-pressed',String(x===b));fill();refresh()});b.setAttribute('aria-pressed',String(name===shelf));row.append(b)}
 grid.before(row)
 }
 fill()
 box.append(part)
 }
 refresh()
 }
 ;['Tout','Balais','Potions & plume'].forEach((label,k)=>tabs.append(btn(label,()=>display(k),'filter43')))
 display(rayon)
}
const gold=n=>n.toLocaleString('fr-FR').replace(/\s/g,'\u00a0')+'\u00a0G'
// Boutique : lueur propre à chaque objet, et ce qu'il fait en une ligne
const wares46=[
 ['#9ccc62','Écrit toute seule au fil de la conversation.'],
 ['#f3a3c6','Provoque une obsession passagère.'],
 ['#f5b83d','La chance sourit, pour un temps.'],
 ['#62cf57','Referme les petites blessures.'],
 ['#ff6d2e','Soigne le rhume, vapeur aux oreilles.'],
 ['#b7cee2','Trois gouttes délient les langues.'],
 ['#ecdcb6','Fait repousser les os disparus.'],
 ['#4fb5f6','Aide à maintenir son attention.'],
 ['#dd9a52','Idéal pour les premiers vols.'],
 ['#bf7f45','Prise ferme sous la pluie.'],
 ['#cf9050','Relance en sortie de virage.'],
 ['#d9533f','Taillé pour les changements de cap.'],
 ['#ff7d33','Le modèle de 1993, en acajou poli.'],
 ['#ffdda6','Le modèle de 2014, à deux plumes blanches.'],
 ['#ff4a38','Fend le vent dans les piqués serrés.'],
 ['#ae78ff','Ébène sombre et plumes violettes.'],
 ['#86cfd6','Le plus rapide de la collection.'],
 ...phials.map(x=>[x[3],x[4]])
]
const icon46=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'
const sheet46=document.createElement('dialog')
sheet46.id='ware46';sheet46.tabIndex=-1;sheet46.setAttribute('aria-labelledby','wareName');document.body.append(sheet46)
sheet46.onclick=e=>{if(e.target===sheet46)sheet46.close()}
function ware(i,order,refresh){
 const [name,price,url]=goods[i],at=order.indexOf(i)
 const go=step=>ware(order[(at+step+order.length)%order.length],order,refresh)
 const own=db.items[i]||0,short=price>balance
 sheet46.style.setProperty('--c',wares46[i][0])
 sheet46.innerHTML=`<div class="stage46${isBroom(i)?' broom46':''}${name==='Auréole'?' storm46':''}"><img src="${url}" alt="">${fireArt(url)}</div>
 <div class="info46"><small>${kind(i)}</small><h2 id="wareName">${name}</h2><p>${descriptions41[i]}</p>
 <dl><div><dt>Prix</dt><dd>${gold(price)}</dd></div><div><dt>Dans ton coffre</dt><dd>${gold(balance)}</dd></div>
 <div class="${short?'bad46':'rest46'}"><dt>${short?'Il te manque':'Il te restera'}</dt><dd>${gold(Math.abs(balance-price))}</dd></div></dl>
 <div class="act46"></div><span class="note46" role="status">${own?'Tu en as déjà '+own+' dans ton inventaire.':''}</span></div>`
 const nav=document.createElement('nav')
 for(const [label,step,sign] of [['Article précédent',-1,'M15 5l-7 7 7 7'],['Article suivant',1,'M9 5l7 7-7 7']]){
 const b=btn('',()=>{go(step);sheet46.querySelector('[aria-label="'+label+'"]').focus()},'step46');b.innerHTML=icon46(sign);b.ariaLabel=label;nav.append(b)
 }
 const close=btn('',()=>sheet46.close(),'shut46');close.innerHTML=icon46('M6 6l12 12M18 6L6 18');close.ariaLabel='Fermer';nav.append(close)
 sheet46.append(nav)
 const act=sheet46.querySelector('.act46')
 const closed=P&&!P.sells(good51[i]),pick=btn(closed?'Bientôt en vente':short?'Solde insuffisant':'Acheter',async()=>{
 if(pick.disabled||price>balance||guest48())return
 pick.disabled=true
 if(P)try{await order51('objet',good51[i])}catch(e){sheet46.querySelector('.note46').textContent=e.message;pick.disabled=false;return}
 else pay(name,price,()=>{db.items[i]=(db.items[i]||0)+1})
 refresh()
 sheet46.classList.add('sold46')
 const n=db.items[i]
 sheet46.querySelector('dl').innerHTML=`<div><dt>Payé</dt><dd>${gold(price)}</dd></div><div class="rest46"><dt>Dans ton coffre</dt><dd>${gold(balance)}</dd></div>`
 sheet46.querySelector('.note46').textContent='Rangé dans ton inventaire. Tu en as '+n+'.';chime()
 const see=btn('Voir mon inventaire',()=>{sheet46.close();showView('inventory')},'buy46')
 act.replaceChildren(see,btn('Continuer mes achats',()=>sheet46.close(),'more46'))
 see.focus()
 },'buy46')
 pick.disabled=short||closed
 act.append(pick)
 sheet46.classList.remove('sold46')
 sheet46.onkeydown=e=>{const step={ArrowLeft:-1,ArrowRight:1}[e.key];if(step){e.preventDefault();go(step);sheet46.focus()}}
 if(!sheet46.open){sheet46.showModal();sheet46.focus()}
 sheet46.scrollTop=0
}
function lock(){
 const stage=$('.patronus46'),open=canCast()||!!db.spirit
 $('#patronus').classList.toggle('locked',!open)
 stage.hidden=!open;$('#gate')?.remove()
 if(open)return
 stage.insertAdjacentHTML('beforebegin','<div id="gate"><small class="p46-over">Page verrouillée</small><h2>Patronus</h2><p>Ton Patronus se révèle à celui qui sait l’invoquer. Cette page s’ouvrira dès que tu auras acheté le sort au Grimoire.</p><div class="p46-spell"><div><strong>Spero Patronum</strong><span>Invoque un Patronus contre les créatures des ténèbres.</span><small>Boucliers et défense, 5e année</small></div><b>'+pat.prix+'<i>G</i></b></div></div>')
 $('#gate').append(btn('Voir le sort au Grimoire',()=>{focusSpell=pat;showView('grimoire')},'p46-gold'))
 $('#gate').insertAdjacentHTML('beforeend','<span class="p46-purse">Solde disponible : '+balance+' G</span>')
}
// la baguette scellée du personnage, prête à être posée dans une autre scène
window.sealedRod46=(other,first)=>{
 const look=first||db.wand||other;if(!look)return null
 const keep={...w},core=currentCore;Object.assign(w,look46(look));currentCore=arcana.findIndex(a=>a[0]===w.core);paintWand()
 const box=document.createElement('div'),rod=rodStage.querySelector('.rod').cloneNode(true),tip=rod.querySelector('i')
 box.style.cssText=rodStage.style.cssText;rod.querySelector('canvas')?.remove();rod.querySelectorAll('img').forEach(x=>{x.style.visibility='';if(x.dataset.want){x.src=x.dataset.want;delete x.dataset.want}})
 box.dataset.x=parseFloat(tip.style.left);box.dataset.y=parseFloat(tip.style.top);tip.remove();box.append(rod);Object.assign(w,keep);currentCore=core;return box
}
let focusSpell
const prefs32={spell:'',tome:'',year:0,open:false}
const ART46='protego arania-exumai fianto-duri protego-totalum spero-patronum-patronus cave-inimicum protego-duo protego-maxima repello-inimicum salvio-hexia protego-horribilis enervatum finite-incantatem deletrius meteolojinx-recanto liberacorpus pointe-au-nord quietus revelio sonorus aparecium homenum-revelio illegibilus silencio flagrate prior-incanto scarpin-s-revelaspell assurdiato-muffliato charme-du-homonculus sortilege-de-supersensibilite lumos nox aguamenti flammes-bleues incendio vermillious glacius lumos-maxima sortilege-de-gele-flammes aqua-eructo fumos lacarnum-inflamari lumos-solem charme-atmospherique oculus-reparo recurvite-scourgify reparo tergeo chauffe-eau skurge sortilege-de-remplissage vaisselle-automatique epoximise impervius sortilege-d-allegement sortilege-de-collage erigo sortilege-de-protee confundo riddikulus sortilege-de-bonne-humeur enchantements-d-envoutement fausse-memoire legilimens oubliettes avada-kedavra endoloris impero sectumsempra expelliarmus flipendo immobilus rictusempra jambencoton obscuro petrificus-totalus tarantallegra bloclang dentesaugmento-densaugeo furnunculus impedimenta levicorpus mucus-ad-nauseam stupefix conjonctivitus incarcerem colovaria molliare avis diminuendo engorgio lapifors orchideous reducio vera-verto avifors duro evanesco serpensortia sortilege-de-croissance spongify vipera-evanesca gemino capacious-extremis wingardium-leviosa accio depulso locomotor sortilege-de-placement arresto-momentum ascendio descendo glisseo waddiwasi carpe-retractum failamalle mobiliarbus mobilicorpus portus piertotum-locomotor herbivicus horton-keitch sortilege-contre-les-marche-arriere croissance-des-roses taille-griffes tetenbulle harmonia-nectere-passus aberto alohomora collaporta diffindo portaberto cistem-aperio finestra bombarda dissendium confringo defodio expulso reducto bombarda-maxima deprimo partis-temporus sortilege-d-incassabilite anti-alohomora charme-du-cridurut repello-moldus sortilege-de-desillusion anti-transplanage sortilege-d-imperturbabilite sortilege-d-invisibilite anti-triche brouillard-du-ministere fidelitas-fidelius incartable ligne-d-age trace anapneo episkey ferula brackium-emendo vulnera-sanentur'.split(' ').map(x=>'sort-'+x)
/* Les images peintes : peints/<sort>.webp en grand, peints/cartes-<planche>.webp pour les cartes (une planche par famille).
 Pour chaque sort : planche, rang, nombre de cartes dans la planche, puis en % : source de la magie (x, y), centre de la carte (x, y), cadrage du bandeau */
const PAINT46={"sort-protego":[0,0,11,51,47,59,51,52],"sort-arania-exumai":[0,1,11,62,44,68,46,43],"sort-fianto-duri":[0,2,11,67,47,74,47,46],"sort-protego-totalum":[0,3,11,53,48,74,49,48],"sort-spero-patronum-patronus":[0,4,11,62,45,64,50,50],"sort-cave-inimicum":[0,5,11,71,55,68,55,58],"sort-protego-duo":[0,6,11,66,43,70,41,35],"sort-protego-maxima":[0,7,11,57,42,63,40,34],"sort-repello-inimicum":[0,8,11,57,42,62,48,46],"sort-salvio-hexia":[0,9,11,51,49,63,49,49],"sort-protego-horribilis":[0,10,11,58,49,63,51,51],"sort-enervatum":[1,0,5,76,46,73,48,46],"sort-finite-incantatem":[1,1,5,64,38,66,43,39],"sort-deletrius":[1,2,5,60,46,66,45,42],"sort-meteolojinx-recanto":[1,3,5,69,21,65,29,16],"sort-liberacorpus":[1,4,5,69,43,65,46,44],"sort-pointe-au-nord":[2,0,14,57,14,61,33,18],"sort-quietus":[2,1,14,66,50,66,47,32],"sort-revelio":[2,2,14,59,26,63,36,27],"sort-sonorus":[2,3,14,60,42,68,47,46],"sort-aparecium":[2,4,14,64,50,69,48,47],"sort-homenum-revelio":[2,5,14,61,40,71,47,46],"sort-illegibilus":[2,6,14,69,68,67,65,75],"sort-silencio":[2,7,14,63,45,60,46,43],"sort-flagrate":[2,8,14,71,42,69,44,40],"sort-prior-incanto":[2,9,14,56,46,63,43,39],"sort-scarpin-s-revelaspell":[2,10,14,65,62,66,56,60],"sort-assurdiato-muffliato":[2,11,14,73,51,72,49,28],"sort-charme-du-homonculus":[2,12,14,56,49,67,51,52],"sort-sortilege-de-supersensibilite":[2,13,14,79,59,74,56,59],"sort-lumos":[3,0,14,66,46,62,50,51],"sort-nox":[3,1,14,66,45,52,49,49],"sort-aguamenti":[3,2,14,82,57,71,55,58],"sort-flammes-bleues":[3,3,14,74,75,70,73,88],"sort-incendio":[3,4,14,67,46,70,51,52],"sort-vermillious":[3,5,14,61,42,63,51,51],"sort-glacius":[3,6,14,65,48,69,52,53],"sort-lumos-maxima":[3,7,14,60,44,65,47,45],"sort-sortilege-de-gele-flammes":[3,8,14,74,84,72,74,90],"sort-aqua-eructo":[3,9,14,59,47,61,50,50],"sort-fumos":[3,10,14,60,47,69,49,48],"sort-lacarnum-inflamari":[3,11,14,62,52,73,54,56],"sort-lumos-solem":[3,12,14,77,48,71,48,47],"sort-charme-atmospherique":[3,13,14,92,38,74,46,44],"sort-oculus-reparo":[4,0,14,68,60,66,64,73],"sort-recurvite-scourgify":[4,1,14,85,28,74,39,31],"sort-reparo":[4,2,14,70,43,68,45,41],"sort-tergeo":[4,3,14,66,64,69,60,67],"sort-chauffe-eau":[4,4,14,68,58,67,54,57],"sort-skurge":[4,5,14,69,43,74,46,43],"sort-sortilege-de-remplissage":[4,6,14,73,41,68,49,48],"sort-vaisselle-automatique":[4,7,14,65,48,69,52,54],"sort-epoximise":[4,8,14,71,50,67,49,49],"sort-impervius":[4,9,14,67,41,66,45,41],"sort-sortilege-d-allegement":[4,10,14,88,60,66,57,61],"sort-sortilege-de-collage":[4,11,14,82,50,76,50,49],"sort-erigo":[4,12,14,53,44,66,48,46],"sort-sortilege-de-protee":[4,13,14,62,56,62,57,61],"sort-confundo":[5,0,7,61,46,69,49,49],"sort-riddikulus":[5,1,7,52,42,68,48,47],"sort-sortilege-de-bonne-humeur":[5,2,7,65,41,68,41,35],"sort-enchantements-d-envoutement":[5,3,7,68,43,70,41,12],"sort-fausse-memoire":[5,4,7,77,72,63,63,72],"sort-legilimens":[5,5,7,67,48,69,50,51],"sort-oubliettes":[5,6,7,69,48,68,49,49],"sort-avada-kedavra":[6,0,4,66,45,64,49,38],"sort-endoloris":[6,1,4,61,52,63,59,65],"sort-impero":[6,2,4,60,58,61,51,28],"sort-sectumsempra":[6,3,4,62,47,67,46,43],"sort-expelliarmus":[7,0,17,60,38,61,39,32],"sort-flipendo":[7,1,17,61,43,67,48,47],"sort-immobilus":[7,2,17,65,44,67,47,45],"sort-rictusempra":[7,3,17,59,41,71,44,40],"sort-jambencoton":[7,4,17,60,65,69,62,70],"sort-obscuro":[7,5,17,71,62,70,59,18],"sort-petrificus-totalus":[7,6,17,69,46,68,47,22],"sort-tarantallegra":[7,7,17,68,74,66,69,81],"sort-bloclang":[7,8,17,73,50,74,46,44],"sort-dentesaugmento-densaugeo":[7,9,17,72,41,71,43,0],"sort-furnunculus":[7,10,17,64,48,72,47,45],"sort-impedimenta":[7,11,17,57,44,76,45,42],"sort-levicorpus":[7,12,17,61,35,76,41,34],"sort-mucus-ad-nauseam":[7,13,17,65,45,71,46,44],"sort-stupefix":[7,14,17,76,47,80,49,48],"sort-conjonctivitus":[7,15,17,69,46,69,46,44],"sort-incarcerem":[7,16,17,61,42,72,46,44],"sort-colovaria":[8,0,18,59,49,79,49,48],"sort-molliare":[8,1,18,56,42,62,48,46],"sort-avis":[8,2,18,86,14,72,28,14],"sort-diminuendo":[8,3,18,50,48,73,47,44],"sort-engorgio":[8,4,18,61,46,64,48,47],"sort-lapifors":[8,5,18,80,48,74,52,54],"sort-orchideous":[8,6,18,72,31,71,37,28],"sort-reducio":[8,7,18,68,50,70,57,62],"sort-vera-verto":[8,8,18,70,41,69,46,43],"sort-avifors":[8,9,18,64,48,65,48,47],"sort-duro":[8,10,18,57,48,68,46,44],"sort-evanesco":[8,11,18,72,50,66,55,59],"sort-serpensortia":[8,12,18,19,59,12,61,32],"sort-sortilege-de-croissance":[8,13,18,60,42,64,46,10],"sort-spongify":[8,14,18,66,71,65,68,38],"sort-vipera-evanesca":[8,15,18,56,45,76,53,55],"sort-gemino":[8,16,18,60,41,70,50,50],"sort-capacious-extremis":[8,17,18,65,51,67,55,59],"sort-wingardium-leviosa":[9,0,16,68,27,67,43,38],"sort-accio":[9,1,16,87,38,74,44,41],"sort-depulso":[9,2,16,61,44,71,48,47],"sort-locomotor":[9,3,16,56,44,69,52,54],"sort-sortilege-de-placement":[9,4,16,61,64,61,61,38],"sort-arresto-momentum":[9,5,16,72,45,65,57,62],"sort-ascendio":[9,6,16,64,6,61,17,0],"sort-descendo":[9,7,16,69,76,66,68,79],"sort-glisseo":[9,8,16,55,40,72,47,45],"sort-waddiwasi":[9,9,16,86,47,82,48,46],"sort-carpe-retractum":[9,10,16,84,38,74,45,42],"sort-failamalle":[9,11,16,50,48,79,49,49],"sort-mobiliarbus":[9,12,16,70,40,69,51,52],"sort-mobilicorpus":[9,13,16,70,40,62,47,45],"sort-portus":[9,14,16,62,46,68,50,50],"sort-piertotum-locomotor":[9,15,16,60,45,69,51,5],"sort-herbivicus":[10,0,7,71,15,65,38,30],"sort-horton-keitch":[10,1,7,57,43,67,52,54],"sort-sortilege-contre-les-marche-arriere":[10,2,7,66,44,64,53,54],"sort-croissance-des-roses":[10,3,7,80,46,68,50,51],"sort-taille-griffes":[10,4,7,70,52,69,54,57],"sort-tetenbulle":[10,5,7,70,32,64,37,28],"sort-harmonia-nectere-passus":[10,6,7,65,44,67,46,43],"sort-aberto":[11,0,16,62,45,67,48,47],"sort-alohomora":[11,1,16,73,50,67,50,50],"sort-collaporta":[11,2,16,64,50,62,49,49],"sort-diffindo":[11,3,16,40,49,67,50,50],"sort-portaberto":[11,4,16,64,47,71,48,46],"sort-cistem-aperio":[11,5,16,63,46,69,47,45],"sort-finestra":[11,6,16,63,45,71,45,42],"sort-bombarda":[11,7,16,67,44,68,46,43],"sort-dissendium":[11,8,16,60,45,67,48,47],"sort-confringo":[11,9,16,61,45,72,46,43],"sort-defodio":[11,10,16,59,47,67,50,50],"sort-expulso":[11,11,16,61,49,62,49,48],"sort-reducto":[11,12,16,77,62,77,56,60],"sort-bombarda-maxima":[11,13,16,64,47,71,47,45],"sort-deprimo":[11,14,16,68,48,68,50,50],"sort-partis-temporus":[11,15,16,66,45,69,47,46],"sort-sortilege-d-incassabilite":[12,0,14,74,61,68,59,65],"sort-anti-alohomora":[12,1,14,73,48,69,47,46],"sort-charme-du-cridurut":[12,2,14,94,45,71,52,53],"sort-repello-moldus":[12,3,14,55,49,62,50,50],"sort-sortilege-de-desillusion":[12,4,14,68,45,68,47,44],"sort-anti-transplanage":[12,5,14,57,43,70,43,39],"sort-sortilege-d-imperturbabilite":[12,6,14,83,46,74,47,45],"sort-sortilege-d-invisibilite":[12,7,14,88,34,70,43,38],"sort-anti-triche":[12,8,14,55,66,65,62,70],"sort-brouillard-du-ministere":[12,9,14,62,42,68,47,46],"sort-fidelitas-fidelius":[12,10,14,64,52,68,52,54],"sort-incartable":[12,11,14,76,47,70,49,48],"sort-ligne-d-age":[12,12,14,73,42,70,53,55],"sort-trace":[12,13,14,89,41,78,46,43],"sort-anapneo":[13,0,5,62,54,69,49,48],"sort-episkey":[13,1,5,72,54,64,54,57],"sort-ferula":[13,2,5,78,52,73,50,49],"sort-brackium-emendo":[13,3,5,62,48,78,48,46],"sort-vulnera-sanentur":[13,4,5,62,68,65,57,62]}
const paint46=x=>{const p=PAINT46[x.id],i=document.createElement('img');i.alt='';i.width=1536;i.height=1024;i.decoding='async';i.src='peints/'+x.id.slice(5)+'.webp';i.style.cssText='--px:'+p[3]+'%;--py:'+p[4]+'%;--cx:'+p[5]+'%;--cy:'+p[6]+'%;--band:'+p[7]+'%';return i}
const year46=n=>n?n+(n===1?'re':'e')+' année':'Hors cursus'
const hues46={'Boucliers et défense':'139,196,240','Contre-sorts':'240,190,130','Détection et sons':'198,170,240','Eau, feu, lumière':'255,184,112','Entretien et réparation':'238,206,138','Esprit':'214,170,245','Maléfices':'244,132,122','Malédictions':'240,104,112','Métamorphose':'150,222,196','Mouvement':'128,206,226','Nature, balais, créatures':'172,214,136','Ouverture et destruction':'250,168,104','Protections durables':'150,190,240','Soins':'140,226,196'}

/* ===== Les exports : une balise copiée dans le message, une carte dessinée par le forum ===== */
// Même forme pour les trois : le nom, l'effet et les repères à gauche, l'image à droite
function card46(type,x){
 const c=document.createElement('div');c.className='rvx rvx-'+type
 c.innerHTML='<div class="rvx-pic"></div><div class="rvx-txt"><strong></strong><p></p><small></small></div>'
 const pic=c.querySelector('.rvx-pic'),text=c.querySelector('p'),nom=type==='sort'?x.nom.replace(/ \(.*\)$/,''):x.nom
 c.querySelector('strong').textContent=nom;if(nom.length>14)c.classList.add(nom.length>24?'rvx-xl':'rvx-l')
 if(type==='sort'){const p=paint46(x);if(x.id==='sort-serpensortia')p.classList.add('flip');pic.append(p)}
 else for(let n=0;n<2;n++){const i=document.createElement('img');i.alt='';i.src=x.img;pic.append(i)}
 text.textContent=type==='sort'?x.long||x.court||'':type==='objet'?x.texte||x.phrase:x.phrase||x.texte;if(!text.textContent)text.remove()
 const facts=type==='sort'?[x.famille,x.annee_min?year46(x.annee_min):'Hors cursus',x.interdit?'Interdit':'']:type==='objet'?[x.tag,(x.qty||1)>1?x.qty+' exemplaires':'1 exemplaire']:['Patronus '+x.rarity,animals.find(a=>a[1]===x.nom)?.[3],x.pct+' % des tirages']
 for(const f of facts)if(f){const s=document.createElement('span');s.textContent=f;c.querySelector('small').append(s)}
 if(x.rarity)c.dataset.rarity=x.rarity
 return c
}
const code46=(type,x)=>'['+type+']'+x.nom+(x.qty>1?' × '+x.qty:'')+'[/'+type+']'
function copy46(b,type,x){
 const label=b.textContent
 return async()=>{
 let ok=true
 try{await navigator.clipboard.writeText(code46(type,x))}catch{const t=document.createElement('textarea');t.value=code46(type,x);(b.closest('dialog')||document.body).append(t);t.select();ok=document.execCommand('copy');t.remove()}
 b.textContent=ok?'Copié':'Copie indisponible';setTimeout(()=>b.textContent=label,1800)
 }
}
function copyBtn46(type,x){const b=btn('Copier pour le RP',null,'x46-gold');b.onclick=copy46(b,type,x);return b}
function post46(type,x,mine=true){
 let d=$('#post46');if(!d){d=document.createElement('dialog');d.id='post46';d.setAttribute('aria-label','Aperçu dans un message du forum');document.body.append(d);d.onclick=e=>{if(e.target===d)d.close()}}
 const hero=sheet48(seen48),me=hero.name.split(' ')[0]
 const say={sort:[me+' lève sa baguette sans quitter la porte des yeux. Un mot, à peine murmuré.','Puis le silence retombe dans la pièce.'],objet:x.balai?['Il pose la main sur le manche, qui se redresse aussitôt.','Dehors, le vent vient de tourner.']:['Il fouille la poche intérieure de son manteau et en sort ce qu’il cherchait.','Il le garde un instant au creux de la paume.'],patronus:['Le froid gagne le couloir. '+me+' ferme les yeux et cherche son souvenir le plus heureux.','La lumière se tient devant lui, et rien ne passe.']}[type]
 d.innerHTML='<div class="x46-post"><aside><i class="s50-mini"><img alt=""></i><b></b><small></small></aside><div class="x46-msg"><header><b></b><span>Aujourd’hui, 21:15</span><em>#2</em></header><p>'+say[0]+'</p><p class="x46-slot"></p><p>'+say[1]+'</p></div></div><footer><div><small>Dans ton message</small><code></code></div></footer>'
 d.querySelectorAll('.x46-post b').forEach(b=>b.textContent=hero.name);face48(d.querySelector('aside img'),hero);d.querySelector('aside small').textContent=painted(hero)?'Admin':hero.faction
 d.querySelector('.x46-slot').replaceWith(card46(type,x))
 d.querySelector('code').textContent=code46(type,x)
 const close=btn('×',()=>d.close(),'x46-close');close.setAttribute('aria-label','Fermer');d.prepend(close)
 if(mine)d.querySelector('footer').append(copyBtn46(type,x));else{const s=document.createElement('span');s.textContent='À copier une fois le sort appris.';d.querySelector('footer').append(s)}
 d.showModal();d.scrollTop=0
}
Object.assign(window,{card46,post46,copy46,copyBtn46})

/* ===== Le Grimoire : un vrai livre =====
 Un marque-page par année de Poudlard, les sorts de l'année à gauche, le sort choisi à droite.
 Tant qu'un sort n'est pas appris, sa peinture n'est qu'une gravure à l'or (la même image, réduite à ses traits par le filtre or56).
 On l'apprend en suivant le geste de baguette : le dessin prend alors ses couleurs. Le livre se peint à mesure que le personnage progresse. */
const ROMAN56=['','I','II','III','IV','V','VI','VII'],ORDINAL56=['','Première','Deuxième','Troisième','Quatrième','Cinquième','Sixième','Septième']
// un geste par famille : des points autour de la pointe de la baguette, en largeur d'image
const GESTE56={
 'Boucliers et défense':[[0,0],[-.03,-.14],[.06,-.24],[.17,-.2],[.21,-.07],[.17,.07],[.06,.12]],
 'Contre-sorts':[[0,0],[.13,-.16],[.2,-.1],[.1,.02],[.03,.1],[.12,.16],[.22,.08]],
 'Détection et sons':[[0,0],[.06,-.05],[.12,.01],[.07,.09],[-.03,.07],[-.06,-.05],[.03,-.16],[.16,-.13],[.22,.01]],
 'Eau, feu, lumière':[[0,0],[.05,-.11],[.11,-.14],[.13,-.05],[.16,.05],[.21,.03],[.24,-.1]],
 'Entretien et réparation':[[0,0],[.07,-.1],[.16,-.1],[.17,0],[.08,.04],[0,.1],[.03,.18],[.12,.17],[.17,.09]],
 'Esprit':[[0,0],[.08,-.12],[.18,-.08],[.17,.05],[.06,.09],[.02,0],[.09,-.05],[.12,0]],
 'Malédictions':[[0,0],[.09,-.18],[.08,-.03],[.17,-.08],[.12,.14]],
 'Maléfices':[[0,0],[.12,-.16],[.19,-.08],[.09,.04],[.13,.14],[.23,.1]],
 'Métamorphose':[[0,0],[.04,-.14],[.14,-.17],[.18,-.07],[.09,.01],[.06,.11],[.14,.18],[.23,.11]],
 'Mouvement':[[0,0],[-.02,.09],[.06,.14],[.14,.07],[.16,-.07],[.2,-.18]],
 'Nature, balais, créatures':[[0,0],[.03,-.13],[.13,-.2],[.21,-.13],[.17,-.02],[.08,.04],[.12,.13]],
 'Ouverture et destruction':[[0,0],[.04,-.13],[.14,-.16],[.19,-.06],[.13,.02],[.12,.09],[.12,.19]],
 'Protections durables':[[0,0],[.1,-.18],[.2,0],[.1,.13],[0,0]],
 'Soins':[[0,0],[.05,-.1],[.11,-.02],[.17,-.1],[.21,0],[.11,.15]],
}
function book(){
 const pref=prefs32,calm=matchMedia('(prefers-reduced-motion:reduce)'),small=matchMedia('(max-width:820px)'),known=x=>db.known.includes(x.id)
 const catalogue=ART46.map(id=>spells.find(x=>x.id===id)).filter(Boolean),plain=x=>x.nom.replace(/ \(.*\)$/,'')
 const node=(tag,cls,say)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(say!=null)e.textContent=say;return e}
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim(),many=(n,a,b)=>n+' '+(n>1?b:a)
 if(pref.who!==seen48)Object.assign(pref,{who:seen48,spell:'',tome:'',open:false})
 // pourquoi un sort attend : le serveur le dit (db.locked) ; en démonstration, l'année du personnage (sans année : tout le cursus)
 const live=!!db.locked,hero=sheet48(seen48),year=()=>pref.year||hero.year||7
 function wait(x){
 if(x.interdit)return 'Sort interdit : il ne s’apprend pas.'
 if(x.evenement||!x.prix)return 'Seul le staff peut accorder ce sort.'
 if(!live)return year()<x.annee_min?'S’apprend à partir de la '+x.annee_min+'e année.':''
 const m=db.locked[x.id],n=m?.match(/Année (\d)/)?.[1];return m?n?'S’apprend à partir de la '+n+'e année.':m+'.':''
 }

 /* ----- les tomes ----- */
 const apart=x=>x.interdit||x.evenement||!x.prix,abc=(a,b)=>plain(a).localeCompare(plain(b),'fr')
 const tomes=[{id:'moi',label:'Mes sorts',title:'Mes sorts',list:()=>catalogue.filter(known).sort((a,b)=>a.annee_min-b.annee_min||abc(a,b))},
 ...[1,2,3,4,5,6,7].map(n=>({id:n,label:ROMAN56[n],title:ORDINAL56[n]+' année',list:()=>catalogue.filter(x=>!apart(x)&&(x.annee_min||1)===n).sort(abc)})),
 {id:'reserve',label:'Réserve',title:'La Réserve',list:()=>catalogue.filter(apart).sort(abc)}]
 const tomeOf=x=>tomes.find(t=>t.id===(apart(x)?'reserve':x.annee_min||1)),shut=t=>typeof t.id==='number'&&t.list().every(x=>!known(x)&&wait(x))
 // les notes des BUSE, seulement les bonnes : elles donnent un but, jamais un reproche
 const GRADES=[[1,'Optimal','O'],[.6,'Effort exceptionnel','E'],[.25,'Acceptable','A']]
 function grade(t){const all=t.list(),n=all.filter(known).length,got=GRADES.find(g=>n>=Math.ceil(g[0]*all.length)),next=[...GRADES].reverse().find(g=>n<Math.ceil(g[0]*all.length));return{n,all:all.length,got,next,left:next&&Math.ceil(next[0]*all.length)-n}}

 const root=$('#grimoire');pref.keys?.abort();pref.keys=new AbortController();const on={signal:pref.keys.signal}
 root.innerHTML=`<div class="g56"><svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="or56" color-interpolation-filters="sRGB" x="0" y="0" width="1" height="1"><feColorMatrix type="saturate" values="0" result="g"/><feGaussianBlur in="g" stdDeviation="5" result="b"/><feComposite in="g" in2="b" operator="arithmetic" k2="3.4" k3="-2.9" k4=".01"/><feColorMatrix values="1.05 0 0 0 .035  0 .82 0 0 .028  0 0 .52 0 .02  0 0 0 0 1"/></filter></svg>
 <div class="g56-top"><div class="g56-marks" role="group" aria-label="Années"></div><label class="g56-find"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 15.5L21 21M17 10.5a6.5 6.5 0 1 1-13 0a6.5 6.5 0 0 1 13 0"/></svg><input type="search" aria-label="Chercher dans tout le grimoire" placeholder="Chercher un sort"></label></div>
 <div class="g56-book"><div class="g56-in">
 <section class="g56-left" aria-label="Sorts"></section><section class="g56-right" aria-live="polite"><div class="g56-art"></div><div class="g56-text"></div></section>
 <div class="g56-leaf" aria-hidden="true"></div></div></div></div>`
 const g=root.firstElementChild,marks=g.querySelector('.g56-marks'),q=g.querySelector('input'),left=g.querySelector('.g56-left'),right=g.querySelector('.g56-right'),art=g.querySelector('.g56-art'),text=g.querySelector('.g56-text'),leaf=g.querySelector('.g56-leaf')
 let current=null,tome=null,order=[]

 /* ----- la page de droite ----- */
 const ready=new Set(),ahead=x=>{if(!x||ready.has(x.id))return;ready.add(x.id);new Image().src='peints/'+x.id.slice(5)+'.webp'}
 function draw(x){
 const l=node('div','plate56'+(known(x)?' on':wait(x)?' far':'')),p=PAINT46[x.id],i=ART46.indexOf(x.id),ghost=node('i'),ink=paint46(x),col=paint46(x),old=[...art.children]
 l.style.cssText='--px:'+p[3]+'%;--py:'+p[4]+'%';ghost.style.backgroundPosition=i%13/12*100+'% '+(i/13|0)/12*100+'%';ink.className='ink56';col.className='col56';ink.loading=col.loading='eager'
 l.append(ghost,ink,col);const sharp=()=>l.classList.add('sharp');ink.decode().then(sharp,sharp)
 art.append(l);if(!old.length||calm.matches)return old.forEach(o=>o.remove())
 l.classList.add('soak');old.forEach(o=>o.classList.add('sink'));setTimeout(()=>{old.forEach(o=>o.remove());l.classList.remove('soak')},620)
 }
 function show(x,fresh=false){
 stop?.();current=x;pref.spell=x.id
 const own=known(x),later=!own&&wait(x),h=node('h3',plain(x).length>21?'long':'',plain(x)),acts=node('div','g56-acts'),look=btn('Voir sur le forum',()=>post46('sort',x,own),'g56-link')
 h.id='name46'
 const back=btn('Sommaire',()=>open(false),'g56-back');back.prepend(node('i'))
 const kids=[back,node('small','',x.famille+', '+(x.annee_min?year46(x.annee_min):'hors cursus')),h,node('p','',x.long||x.court||'L’effet de ce sort reste à écrire.'),acts]
 if(own){acts.append(copyBtn46('sort',x));if(x===pat)acts.append(btn('Invoquer mon Patronus',()=>showView('patronus'),'g56-link'));acts.append(look);const s=node('div','g56-sign'+(fresh?' fresh':''));s.append(node('span','','appris par'),node('b','',hero.name.split(' ')[0]));acts.append(s)}
 else if(later)acts.append(node('em','',later),look)
 else{
 const poor=x.prix>balance,c=node('div','g56-cost');c.append(node('b','',gold(x.prix)),node('span',poor?'bad56':'',poor?'il te manque '+gold(x.prix-balance):'il te restera '+gold(balance-x.prix)))
 if(!poor)acts.append(btn('Apprendre ce sort',()=>trace(x),'x46-gold learn46'));acts.append(c,look)
 }
 text.replaceChildren(...kids,...turns);right.classList.toggle('own',own)
 if(fresh){const l=[...art.querySelectorAll('.plate56')].at(-1);l.classList.add('on','bloom');setTimeout(()=>l.classList.remove('bloom'),2300)}else draw(x)
 mark();const i=order.indexOf(x);ahead(order[i+1]);ahead(order[i-1])
 }
 const turnTo=way=>{const x=order[order.indexOf(current)+way];if(x){show(x);left.querySelector('.now')?.scrollIntoView({block:'nearest'})}}
 const turns=[];for(const [way,cls,label] of [[-1,'prev56','Sort précédent'],[1,'next56','Sort suivant']]){const b=btn('',()=>turnTo(way),'g56-turn '+cls);b.setAttribute('aria-label',label);turns.push(b)}

 /* ----- apprendre : suivre le geste ----- */
 let stop=null
 function trace(x){
 if(guest48())return
 const p=PAINT46[x.id],px=p[3]/100,py=p[4]/100*2/3,flip=px>.62?-1:1,raw=GESTE56[x.famille]||GESTE56.Mouvement
 // le tracé part de la pointe et reste dans l'image
 let pts=raw.map(([a,b])=>[px+a*flip*1.15,py+b*1.15]);const ys=pts.map(v=>v[1]),lift=Math.max(0,.05-Math.min(...ys))-Math.max(0,Math.max(...ys)-.45);pts=pts.map((v,i)=>[Math.min(.95,Math.max(.05,v[0])),i?v[1]+lift:v[1]])
 const line=[];for(let i=0;i<pts.length-1;i++){const a=pts[i-1]||pts[i],b=pts[i],c=pts[i+1],d=pts[i+2]||c;for(let k=0;k<24;k++){const t=k/24,f=n=>.5*(2*b[n]+(c[n]-a[n])*t+(2*a[n]-5*b[n]+4*c[n]-d[n])*t*t+(3*b[n]-a[n]-3*c[n]+d[n])*t*t*t);line.push([f(0),f(1)])}}line.push(pts.at(-1))
 const d='M'+line.map(v=>(v[0]*900).toFixed(1)+' '+(v[1]*900).toFixed(1)).join('L'),end=line.at(-1),before=line.at(-6),turn=Math.atan2(end[1]-before[1],end[0]-before[0])*180/Math.PI
 const host=node('div','trace56');host.innerHTML=`<svg viewBox="0 0 900 600" aria-hidden="true"><path class="way" d="${d}"/><path class="tip" d="M-13 -11L5 0L-13 11" transform="translate(${end[0]*900} ${end[1]*900}) rotate(${turn})"/><path class="glow" d="${d}" pathLength="1"/><path class="done" d="${d}" pathLength="1"/><circle class="orb" r="9"/></svg>`
 art.append(host);g.classList.add('tracing')
 const orb=host.querySelector('.orb'),strokes=host.querySelectorAll('.glow,.done');let at=0,busy=false
 const put=()=>{orb.setAttribute('cx',line[at][0]*900);orb.setAttribute('cy',line[at][1]*900);strokes.forEach(s=>s.style.strokeDashoffset=1-at/(line.length-1))};put()
 const quit=()=>{host.remove();g.classList.remove('tracing');stop=null;if(current===x)show(x)}
 stop=()=>{host.remove();g.classList.remove('tracing');stop=null}
 async function cast(){
 if(busy)return;busy=true;host.classList.add('full')
 try{if(P)await order51('sort',x.id);else pay(x.nom,x.prix,()=>{db.known.push(x.id);log('Sort appris',x.nom+' · '+x.famille)})}catch(e){tell(e);return quit()}
 stop=null;g.classList.remove('tracing');setTimeout(()=>host.remove(),700)
 if(soundOn)play('appris',.32)
 const t=tomeOf(x),now=grade(t);fill(true);show(x,true);notify(plain(x)+' · inscrit au registre',true)
 if(now.got&&now.n===Math.ceil(now.got[0]*now.all))left.querySelector('.g56-grade')?.classList.add('fresh')
 }
 host.addEventListener('pointermove',e=>{
 if(busy)return;const r=host.getBoundingClientRect(),m=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.width],reach=Math.max(.05,26/r.width);let far=at
 for(let i=at;i<Math.min(line.length,at+22);i++)if(Math.hypot(line[i][0]-m[0],line[i][1]-m[1])<reach)far=i
 if(far!==at){at=far;host.classList.add('going');put();if(at>line.length-5){at=line.length-1;put();cast()}}
 })
 host.addEventListener('touchstart',e=>e.stopPropagation(),{passive:true})
 const auto=()=>{if(busy)return;const from=at,t0=performance.now(),long=calm.matches?1:900,run=t=>{if(!host.isConnected||busy)return;const k=Math.min(1,(t-t0)/long);at=Math.round(from+(line.length-1-from)*k);put();k<1?requestAnimationFrame(run):cast()};requestAnimationFrame(run)}
 const acts=node('div','g56-acts');acts.append(btn('Lancer sans le geste',auto,'g56-link auto56'),btn('Annuler',quit,'g56-link'))
 text.replaceChildren(node('small','',plain(x)),node('h3','','Suis le geste'),node('p','','Pose ta baguette sur le point doré et suis le tracé jusqu’au bout. '+gold(x.prix)+' seront alors débités.'),acts)
 if(soundOn)ring('appris')
 }

 /* ----- la page de gauche ----- */
 function mark(){for(const b of left.querySelectorAll('[data-id]')){const o=b.dataset.id===current?.id;b.parentNode.classList.toggle('now',o);o?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')}turns[0].disabled=order.indexOf(current)<1;turns[1].disabled=order.indexOf(current)===order.length-1}
 function row(x,tag){
 const own=known(x),later=!own&&wait(x),r=node('div','row56'+(own?' known':later?' later':'')),b=btn('',()=>{show(x);open(true)},'')
 b.dataset.id=x.id;b.append(node('span','',plain(x)));b.onpointerenter=()=>ahead(x);r.append(b)
 if(own){const c=btn('Copier',null,'copy56');c.setAttribute('aria-label','Copier '+plain(x)+' pour le RP');c.onclick=copy46(c,'sort',x);r.append(c)}
 else b.append(node('em',!later&&x.prix>balance?'bad56':'',tag||(apart(x)?x.interdit?'interdit':'staff':x.prix+' G')))
 return r
 }
 function fill(keep){
 const word=norm(q.value),y=left.querySelector('.rows56')?.scrollTop||0,t=tome,head=node('header'),eye=node('div','g56-eye','Grimoire des sorts'),line=node('div','bar56 none'),rows=node('div','rows56'),h=node('h2')
 if(word){
 order=catalogue.filter(x=>norm([x.nom,x.court||'',x.famille,year46(x.annee_min)].join(' ')).includes(word)).sort((a,b)=>!norm(a.nom).startsWith(word)-!norm(b.nom).startsWith(word)||abc(a,b))
 h.textContent='Recherche';head.append(eye,h,line,node('p','',order.length?many(order.length,'sort trouvé','sorts trouvés')+' dans tout le grimoire.':'Aucun sort ne correspond.'))
 }else{
 order=t.list();h.textContent=t.title;head.append(eye,h);if(typeof t.id!=='number')head.append(line)
 if(t.id==='moi')head.append(node('p','',order.length?many(order.length,'sort appris','sorts appris')+' sur '+catalogue.length+'. Copie-les ici pour ton RP.':'Tes pages ne sont encore que gravées. Apprends un premier sort pour leur donner des couleurs.'))
 else if(t.id==='reserve')head.append(node('p','','Les sorts interdits, et ceux que seul le staff accorde.'))
 else{
 const s=grade(t),bar=node('div','bar56');bar.style.setProperty('--n',s.n/s.all);bar.append(node('i'))
 for(const a of GRADES)if(a[0]<1){const k=node('u');k.style.left=Math.ceil(a[0]*s.all)/s.all*100+'%';bar.append(k)}
 head.append(bar,node('p','',shut(t)?'Ces pages s’ouvriront à la '+t.id+'e année.':s.next?many(s.n,'sort appris','sorts appris')+' sur '+s.all+'. Encore '+s.left+' pour la mention '+s.next[1]+'.':'Les '+s.all+' sorts de l’année sont appris.'))
 if(s.got){const m=node('div','g56-grade');m.append(node('small','','Mention'),s.got[1]);head.append(m)}
 }
 }
 rows.append(...order.map(x=>row(x,word&&!known(x)&&wait(x)&&!apart(x)?ROMAN56[x.annee_min]:'')));rows.style.setProperty('--half',Math.ceil(order.length/2));rows.style.setProperty('--row',order.length<13?'3.1em':order.length<21?'2.5em':order.length<29?'2.2em':'2.05em');rows.classList.toggle('few',order.length<9)
 left.replaceChildren(head,rows);if(keep)rows.scrollTop=y
 for(const b of marks.children){const k=tomes.find(v=>String(v.id)===b.dataset.k);b.setAttribute('aria-pressed',String(!word&&k===t));if(typeof k.id==='number'){const s=grade(k);b.style.setProperty('--n',s.n/s.all);b.lastChild.textContent=s.n+'/'+s.all}else b.lastChild.textContent=k.list().length}
 mark()
 }
 function go(t,x,still){
 const way=tome&&Math.sign(tomes.indexOf(t)-tomes.indexOf(tome));tome=t;pref.tome=t.id;q.value=''
 const swap=()=>{fill();const n=x||order.find(v=>!known(v)&&!wait(v)&&v.prix<=balance)||order[0];if(n)show(n);else{current=null;art.replaceChildren();text.replaceChildren()}g.classList.toggle('blank',!n)}
 if(!way||still||calm.matches||small.matches)return swap()
 leaf.getAnimations().forEach(a=>a.cancel());leaf.style.display='block'
 const run=leaf.animate(way>0?[{transform:'rotateY(0)'},{transform:'rotateY(-180deg)'}]:[{transform:'rotateY(-180deg)'},{transform:'rotateY(0)'}],{duration:620,easing:'cubic-bezier(.45,.05,.3,1)'})
 setTimeout(swap,90);run.onfinish=()=>leaf.style.display=''
 }
 function open(v){if(!small.matches){pref.open=false;return}if(v&&!pref.open)pref.y=scrollY;pref.open=v;g.classList.toggle('open',v);scrollTo({top:v?0:pref.y||0,behavior:'instant'})}
 for(const t of tomes){const b=btn('',()=>{open(false);go(t)},'mark56'+(shut(t)?' shut':'')+(typeof t.id==='number'?'':' word'));b.dataset.k=t.id;b.setAttribute('aria-label',t.title);b.append(node('b','',t.label),node('i'));marks.append(b)}
 let was=null;q.oninput=()=>{if(small.matches&&pref.open)open(false);fill();if(q.value&&order[0]&&!small.matches&&!order.includes(current))show(order[0])}
 q.onkeydown=e=>{if(e.key==='Enter'&&order[0]){e.preventDefault();show(order[0]);open(true)}if(e.key==='Escape'&&q.value){e.preventDefault();q.value='';fill()}}
 // maquette seulement : voir le grimoire comme un élève de telle année
 if(!live){const l=node('label','g56-demo','Maquette, voir comme'),s=node('select');s.add(new Option('mon personnage',0));for(let n=1;n<8;n++)s.add(new Option('élève de '+year46(n),n));s.value=pref.year;s.onchange=()=>{pref.year=+s.value;pref.tome='';pref.spell='';book()};l.append(s);g.append(l)}

 /* ----- clavier, doigt ----- */
 addEventListener('keydown',e=>{if(!root.classList.contains('active')||document.querySelector('dialog[open]')||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||e.metaKey||e.ctrlKey||e.altKey)return
 if(e.key==='Escape'&&stop){stop();return show(current)}
 const way={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(way&&!stop){e.preventDefault();turnTo(way)}},on)
 let from=null
 right.ontouchstart=e=>from=stop?null:[e.touches[0].clientX,e.touches[0].clientY]
 right.ontouchend=e=>{if(!from)return;const x=e.changedTouches[0].clientX-from[0],y=e.changedTouches[0].clientY-from[1];from=null;if(Math.abs(x)>60&&Math.abs(x)>Math.abs(y)*1.6)turnTo(x<0?1:-1)}

 const asked=focusSpell,first=asked||catalogue.find(x=>x.id===pref.spell);focusSpell=null
 if(asked)pref.open=small.matches
 go((!asked&&tomes.find(t=>t.id===pref.tome))||(first?tomeOf(first):tomes.find(t=>t.id===Math.min(7,pref.year||hero.year||1))),first,true)
 if(small.matches)g.classList.toggle('open',pref.open=pref.open&&!!first);left.querySelector('.now')?.scrollIntoView({block:'nearest'})
}
const keys=['handle','wood','core','flex','length'],labels=['Poignée','Bois','Cœur','Souplesse','Longueur'],symbols=['✧','❧','♢','≈','↔']
let step=0,mode='welcome',birth='',answers=[]
const questions=[
 ['Une lettre sans signature arrive à l’aube. Où l’ouvres-tu ?','Au sommet de la tour','Dans les serres','À la lueur du feu'],
 ['La porte de la bibliothèque se referme.','J’examine les runes','J’appelle un ami','Je tente un sort'],
 ['Un sort échoue devant tes pairs.','Je change de geste','J’observe la réaction du bois','Je recommence avec conviction'],
 ['Tu hérites d’un objet. Lequel gardes-tu ?','Une clé ternie','Une plume qui écrit seule','Une boussole sans nord'],
 ['Un inconnu laisse tomber une fiole.','Je la suspends en plein vol','Je protège les passants','Je brise sa chute avec ma cape'],
 ['Quel souvenir choisis-tu de garder ?','Un secret partagé','Une promesse tenue','Le jour de mon départ'],
 ['La dernière boîte frémit. Que perçois-tu ?','Une chaleur dans la paume','Le murmure d’une forêt','Un frisson électrique']]
const look46=x=>({...x,shaft:x.shaft==='Ivoire'?'Mouchetée':x.shaft||forms55[0]})
const scene46='<div class="w46-scene"><div class="w46-air"></div></div>'
function display46(look){const keep={...w},core=currentCore;Object.assign(w,look46(look));currentCore=look.k??core;paintWand();Object.assign(w,keep);currentCore=core;flexStep('')}
function swap46(){rodStage.classList.remove('w46-swap');void rodStage.offsetWidth;rodStage.classList.add('w46-swap')}
const fine=x=>x.replace(/ ([:;?!»])/g,'\u00a0$1').replace(/« /g,'«\u00a0')
function welcome(){
 mode='welcome'
 $('#wand').innerHTML='<div class="w46-room w46-hall"><section class="w46-side"><small>Chemin de Traverse, depuis 382 av. J.-C.</small><h2>Chez Ollivander</h2><p>Deux chemins vers une seule baguette. Tu peux tout essayer avant de la sceller.</p><div class="w46-ways"></div></section>'+scene46+'<i class="choice-options" hidden></i></div>'
 $('.w46-air').append(rodStage)
 const looks=[{handle:'Vanité',wood:'Acajou',length:'34 cm',k:3},{handle:'Souveraine',wood:'Pommier',length:'31 cm',k:0}]
 ;[['La baguette me choisit','Sept questions, puis une proposition que tu peux encore modifier.',()=>{answers=[];quiz()}],
 ['Je compose ma baguette','69 poignées ornementales, 45 bois, 6 finitions, 12 cœurs. Chaque détail est à toi.',()=>{mode='free';atelier(0)}]].forEach(([title,text,go],i)=>{
 const b=btn('',go,'w46-way');b.innerHTML='<strong>'+title+'</strong><span>'+text+'</span>'
 let shown=()=>{if($('.w46-ways').dataset.on===String(i))return;$('.w46-ways').dataset.on=i;display46(looks[i]);swap46()}
 b.onpointerenter=b.onfocus=shown
 $('.w46-ways').append(b)
 })
 $('.w46-ways').dataset.on=0;display46(looks[0])
}
function quiz(){
 mode='quiz';let i=answers.length,q=questions[i]
 $('#wand').innerHTML=`<div class="w46-room w46-quiz" style="--p:${i/7}"><section class="w46-side"><small>Question ${i+1} sur 7</small><h2>${fine(q[0])}</h2><div class="w46-answers"></div><footer></footer><p>Tes réponses orientent la proposition d’Ollivander. Elles ne donnent aucun bonus.</p></section>${scene46}<i class="choice-options" hidden></i></div>`
 $('.w46-air').append(rodStage);display46({handle:'Naturelle',wood:'Noyer',length:'33 cm',k:2})
 q.slice(1).forEach((a,j)=>$('.w46-answers').append(btn(a,()=>{
 answers.push(j)
 if(i<6)return quiz()
 const sum=answers.reduce((v,n)=>v*3+n,0)
 w.wood=timbers.includes(birth)?birth:timbers[sum%timbers.length]
 currentCore=[[0,1,6,11],[2,3,7,9],[4,5,8,10]][answers[6]][(answers[1]+answers[5])%2+2*((answers[0]+answers[3]+answers[4])%2)]
 w.core=arcana[currentCore][0];w.flex=FLEX[answers[2]*6+(sum%6)];w.length=(22+sum%17)+' cm';w.handle=grips[1+sum%(grips.length-1)]
 mode='guided';atelier(0);flare()
 })))
 if(!i)birthInput($('.w46-quiz footer'))
 $('.w46-quiz footer').append(btn('← Retour',()=>{if(i){answers.pop();quiz()}else welcome()},'w46-link'))
 if(i)$('.w46-answers button').focus({preventScroll:true,focusVisible:false})
}
function birthInput(el){
 let box=document.createElement('label');box.className='birthday';box.innerHTML='Naissance du personnage (facultatif) <input type="date"><span></span>'
 let input=box.querySelector('input'),out=box.querySelector('span')
 function hint(){out.textContent=birth?'Affinité · '+birth+(timbers.includes(birth)?'':' · hors collection'):''
 if(birth&&timbers.includes(birth)&&mode!=='quiz')out.append(btn('Essayer',e=>{e.preventDefault();w.wood=birth;atelier(1)}))}
 const keep51='revelio.naissance.'+at48;if(P)db.dob??=read(keep51)
 input.value=db.dob||''
 input.onchange=()=>{db.dob=input.value;if(P)try{localStorage.setItem(keep51,JSON.stringify(input.value))}catch{};save();let n=Number(input.value.slice(5).replace('-',''));birth=n?Object.keys(BDAY)[[120,217,317,414,512,609,707,804,901,929,1027,1124,1223,1231].findIndex(x=>n<=x)%13]:'';hint()}
 el.append(box);input.onchange()
}
function lore(k){
 if(k===1)return (BDAY[w.wood]?'Bois de naissance · '+BDAY[w.wood]+'<br>':'')+(WT[w.wood]||'Cette essence figure dans les réserves du fabricant. Son histoire reste à écrire avec son porteur.')+(WU[w.wood]?'<br>Chez d’autres sorciers · '+WU[w.wood]:'')
 if(k===2)return arcana[currentCore][2]
 if(k===3)return FTXT[Math.floor(FLEX.indexOf(w.flex)*5/FLEX.length)]
 if(k===4)return (parseInt(w.length)/2.54).toFixed(2).replace('.',',')+' pouces · '+(parseInt(w.length)<26?'Un geste court et précis.':parseInt(w.length)>33?'Une ample courbe du poignet accompagne le sort.':'Une prise équilibrée, à mi-chemin entre précision et amplitude.')
 if(k===0&&grips.indexOf(w.handle)>=base54)return signatures54[grips.indexOf(w.handle)-base54][1]
 return 'Le poids du pommeau, le relief sous tes doigts… Choisis la prise qui te semble familière.'
}
// Les cœurs : la carte choisie est toujours au centre, les flèches font tourner la main
function deck46(tray){
 const cards=[...tray.children],n=cards.length,box=document.createElement('div'),dots=document.createElement('div')
 box.className='w46-deck';dots.className='w46-dots'
 const place=()=>cards.forEach((b,i)=>{
 const d=(i-currentCore+2+n)%n-2,away=d>2
 b.style.setProperty('--d',away?0:d);b.style.setProperty('--a',away?0:Math.abs(d))
 b.classList.toggle('away',away);b.tabIndex=d?-1:0
 dots.children[i]?.setAttribute('aria-pressed',String(!d))
 })
 cards.forEach((b,i)=>{
 const choose=b.onclick;b.onclick=()=>{if(i===currentCore)return;choose();place()}
 const dot=btn('',()=>b.onclick());dot.setAttribute('aria-label',arcana[i][0]);dot.title=arcana[i][0];dot.style.setProperty('--c',arcana[i][3]);dots.append(dot)
 })
 const go=s=>cards[(currentCore+s+n)%n].onclick()
 const arrow=(s,label)=>{const b=btn('',()=>go(s),'w46-arrow '+(s<0?'w46-left':'w46-right'));b.setAttribute('aria-label',label);return b}
 tray.before(box);box.append(arrow(-1,'Cœur précédent'),tray,arrow(1,'Cœur suivant'),dots)
 box.onkeydown=e=>{const s={ArrowLeft:-1,ArrowRight:1}[e.key];if(!s)return;e.preventDefault();go(s);if(tray.contains(e.target))cards[currentCore].focus({preventScroll:true})}
 let x0=null,y0=0,swiped=false
 tray.onpointerdown=e=>{x0=e.clientX;y0=e.clientY;swiped=false}
 tray.onpointerup=e=>{if(x0===null)return;const dx=e.clientX-x0;if(Math.abs(dx)>34&&Math.abs(dx)>Math.abs(e.clientY-y0)){swiped=true;go(dx<0?1:-1)}x0=null}
 tray.onpointercancel=()=>{x0=null}
 tray.addEventListener('click',e=>{if(swiped){swiped=false;e.stopPropagation();e.preventDefault()}},true)
 tray.ondragstart=e=>e.preventDefault()
 place()
}
// Le scellement : la lumière du cœur monte autour du bois, éclate à la pointe, puis la baguette reçoit son nom
function rite(name,commit){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){commit();flare();play('scelle',.6);return}
 if(soundOn)ring('scelle')
 const d=document.createElement('dialog');d.id='rite46';d.setAttribute('aria-label','Scellement de la baguette : '+name)
 d.innerHTML='<div class="r46-dark"></div><div class="r46-room"></div><canvas></canvas><div class="r46-wand"><div class="r46-dim"></div><div class="r46-lit"></div></div><canvas></canvas><p class="r46-parts" aria-hidden="true"></p><h2 aria-hidden="true"></h2>'
 const q=x=>d.querySelector(x),dark=q('.r46-dark'),room=q('.r46-room'),wand=q('.r46-wand'),lit=q('.r46-lit'),dim=q('.r46-dim'),parts=q('.r46-parts'),title=q('h2')
 const [back,front]=d.querySelectorAll('canvas'),B=back.getContext('2d'),F=front.getContext('2d')
 const color=arcana[currentCore][3],rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)).join()
 const source=rodStage.querySelector('.rod'),tip=source.querySelector('i').style,tx=parseFloat(tip.left)/100,ty=parseFloat(tip.top)/100
 const bal=parseFloat(rodStage.style.getPropertyValue('--balance'))/100,x0=2*(.5-bal)-tx
 wand.style.cssText=rodStage.style.cssText
 for(const el of [q('.r46-dim'),lit]){const c=source.cloneNode(true);c.querySelector('canvas')?.remove();c.querySelectorAll('img').forEach(x=>x.style.visibility='');el.append(c)}
 parts.innerHTML=keys.map(x=>'<span>'+w[x]+'</span>').join('')
 let n=0;title.innerHTML=name.split(' ').map(x=>'<span>'+[...x].map(c=>'<i style="--n:'+n+++'">'+c+'</i>').join('')+'</span>').join(' ')
 let W,vw,vh,big,cy
 const pose=()=>{const r=$('.w46-air').getBoundingClientRect(),el=rodStage.querySelector('.rod');return{x:r.left+r.width/2,y:r.top+r.height/2,a:innerWidth>900?-25:-19,s:el.offsetWidth/W}}
 const size=()=>{
 vw=innerWidth;vh=innerHeight;const dpr=Math.min(devicePixelRatio||1,1.5)
 for(const c of [back,front]){c.width=vw*dpr;c.height=vh*dpr;c.getContext('2d').setTransform(dpr,0,0,dpr,0,0)}
 big=Math.min(vw*1.22,vh*1.75,1500)/W;cy=vh*(vw>900?.42:.4)
 }
 W=source.offsetWidth;wand.style.width=W+'px';size()
 document.body.append(d);d.showModal()
 const skip=btn('Passer',()=>end(),'w46-link');d.append(skip);skip.focus({focusVisible:false});addEventListener('resize',size)
 let from=pose(),to=null,sealed=false,done=false,last=performance.now(),t=0,bits=[],raf
 const seal=()=>{if(!sealed){sealed=true;commit();to=pose()}}
 const end=()=>{if(done)return;done=true;if(t<END)hush();cancelAnimationFrame(raf);seal();removeEventListener('resize',size);d.close();d.remove();$('.w46-actions button')?.focus({preventScroll:true,focusVisible:false})}
 d.oncancel=e=>{e.preventDefault();end()}
 const cl=x=>Math.max(0,Math.min(1,x)),io=x=>(x=cl(x),x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2),out=x=>1-Math.pow(1-cl(x),3),mix=(a,b,k)=>a+(b-a)*k
 const RISE=.9,TOP=3.5,BURST=4,LEAVE=7,END=7.9
 const glow=(c,x,y,r,a)=>{if(r<=0||a<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,255,255,'+a+')');g.addColorStop(.12,'rgba('+rgb+','+a*.8+')');g.addColorStop(.4,'rgba('+rgb+','+a*.2+')');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
 const frame=now=>{
 const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;const before=t;t+=dt
 if(t>=END)return end()
 // pose de la baguette : du décor au centre, puis retour
 const go=io(t/1.2),home=io((t-LEAVE)/(END-LEAVE)),mid={x:vw/2,y:cy,a:-15,s:big}
 let P={};for(const k of ['x','y','a','s'])P[k]=mix(from[k],mid[k],go)
 if(home&&to)for(const k of ['x','y','a','s'])P[k]=mix(mid[k],to[k],home)
 const after=t-BURST,kick=after>0?Math.exp(-after*5)*Math.sin(Math.min(after*14,3.14)):0
 P.s*=1+kick*.05
 const rise=io((t-RISE)/(TOP-RISE)),tight=io((t-TOP)/(BURST-TOP)),leave=1-home
 wand.style.transform='translate('+P.x+'px,'+P.y+'px) translate(-50%,-50%) rotate('+P.a+'deg) scale('+P.s+') translateX('+bal*100+'%)'
 const edge=(mix(x0-.08,tx+.12,rise)+.1)/1.2*100;lit.style.maskImage=lit.style.webkitMaskImage='linear-gradient(90deg,#000 '+(edge-5)+'%,transparent '+edge+'%)'
 dim.style.filter='brightness('+mix(1,.2,io(t/.8))+')'
 dark.style.opacity=cl(t/.9)*leave;room.style.opacity=(after>0?.2+.8*out(after/.8):.2*io((t-.3)/1.2))*leave
 const ca=Math.cos(P.a*Math.PI/180),sa=Math.sin(P.a*Math.PI/180),L=W*P.s,H=L*parseFloat(rodStage.style.getPropertyValue('--grip58'))/260
 const at=(f,y)=>{const X=(f-.5+bal)*L,Y=y;return[P.x+X*ca-Y*sa,P.y+X*sa+Y*ca]}
 for(const c of [B,F]){c.globalCompositeOperation='source-over';c.clearRect(0,0,vw,vh);c.globalCompositeOperation='lighter';c.lineCap='round'}
 const axis=u=>mix(0,(ty-.5)*H,u),amp=u=>L*(.066-.045*u)*(1-tight)*cl(u*9)
 const curl=(u,o)=>{const ph=u*Math.PI*2*3.6-t*2.4+o;const p=at(mix(x0,tx,u),axis(u)+Math.sin(ph)*amp(u));p.push(Math.cos(ph));return p}
 // les deux fils de lumière, devant et derrière le bois
 if(rise>0&&after<.12)for(const [o,k] of [[0,1],[Math.PI,.55]]){
 const N=Math.ceil(160*rise),P2=Array.from({length:N+1},(_,i)=>curl(i/N*rise,o))
 for(let i=0;i<N;){
 let j=i+1;const behind=P2[j][2]<0;while(j<N&&j-i<7&&(P2[j+1][2]<0)===behind)j++
 const c=behind?B:F,fade=(.3+.7*Math.exp(-rise*(1-j/N)*3.2))*k*(behind?.55:1)
 c.lineCap='butt';c.lineJoin='round';c.beginPath();c.moveTo(P2[i][0],P2[i][1]);for(let m=i+1;m<=j;m++)c.lineTo(P2[m][0],P2[m][1])
 for(const [lw,al,col] of [[20,.12,rgb],[7,.45,rgb],[2.4,.95,'255,250,238']]){c.strokeStyle='rgba('+col+','+al*fade+')';c.lineWidth=lw*k*Math.min(1.2,L/1100+.35);c.stroke()}
 c.lineCap='round';i=j
 }
 }
 const head=curl(rise,0),T=at(tx,axis(1))
 if(t<.7)glow(F,T[0],T[1],L*.075,1-t/.7)
 if(rise>0&&rise<1){
 glow(F,head[0],head[1],L*.06,.9)
 for(let i=0;i<150*dt;i++){const v=20+Math.random()*70,an=Math.random()*6.28;bits.push({x:head[0],y:head[1],vx:Math.cos(an)*v,vy:Math.sin(an)*v-12,l:.5+Math.random()*.9,a:0,r:.6+Math.random()*1.3})}
 }
 // la lumière se rassemble : les étincelles rejoignent la pointe
 if(tight>0&&after<0)for(let i=0;i<130*dt;i++){const an=Math.random()*6.28,R=L*(.1+Math.random()*.16);bits.push({x:T[0]+Math.cos(an)*R,y:T[1]+Math.sin(an)*R,vx:-Math.cos(an)*R*2.6,vy:-Math.sin(an)*R*2.6,l:.36,a:0,r:1.2,pull:1})}
 if(rise>.9)glow(F,T[0],T[1],L*(after>0?.075+.5*Math.exp(-after*3.2):.03+.07*tight),cl((rise-.9)*10)*(after>0?1:.95)*cl(leave*3))
 if(before<BURST-.36&&t>=BURST-.36)play('scelle',.6)
 if(before<BURST&&t>=BURST){
 seal();d.classList.add('named')
 for(let i=0;i<(vw>900?230:120);i++){const an=Math.random()*6.28,v=Math.pow(Math.random(),1.7)*Math.min(vw,1300)*.75+30;bits.push({x:T[0],y:T[1],vx:Math.cos(an)*v,vy:Math.sin(an)*v,l:1+Math.random()*2.2,a:0,r:.8+Math.random()*1.9,burst:1})}
 }
 if(after>0){
 for(const [dl,al] of [[0,.8],[.16,.35]]){const k=cl((after-dl)/1.15);if(k>0&&k<1){F.strokeStyle='rgba('+rgb+','+al*Math.pow(1-k,2)+')';for(const [lw,m] of [[70,.1],[34,.16],[12,.22],[2,.5]]){F.globalAlpha=m;F.lineWidth=lw*(1.1-k);F.beginPath();F.arc(T[0],T[1],out(k)*vw*.62,0,7);F.stroke()}F.globalAlpha=1}}
 const f=Math.exp(-after*4.2);if(f>.01){const g=F.createRadialGradient(T[0],T[1],0,T[0],T[1],vw*.95);g.addColorStop(0,'rgba(255,252,244,'+.9*f+')');g.addColorStop(.35,'rgba('+rgb+','+.42*f+')');g.addColorStop(1,'rgba('+rgb+','+.1*f+')');F.fillStyle=g;F.fillRect(0,0,vw,vh)}
 }
 bits=bits.filter(b=>(b.a+=dt)<b.l)
 for(const b of bits){
 if(!b.pull){const dr=Math.exp(-dt*(b.burst?2.1:1.1));b.vx*=dr;b.vy=b.vy*dr+(b.burst?20:-6)*dt}
 b.x+=b.vx*dt;b.y+=b.vy*dt
 const al=(b.pull?b.a/b.l:Math.pow(1-b.a/b.l,1.3))*leave,tail=b.pull?.012:.03
 F.strokeStyle='rgba('+rgb+','+al*.55+')';F.lineWidth=b.r*2.4;F.beginPath();F.moveTo(b.x-b.vx*tail,b.y-b.vy*tail);F.lineTo(b.x+.1,b.y);F.stroke()
 F.fillStyle='rgba(255,250,236,'+al+')';F.beginPath();F.arc(b.x,b.y,b.r*.75,0,7);F.fill()
 }
 ;[...parts.children].forEach((x,i)=>x.classList.toggle('on',rise>.08+i*.2))
 if(home>0)d.classList.add('leaving')
 raf=requestAnimationFrame(frame)
 }
 raf=requestAnimationFrame(frame)
}
function flare(){const b=$('.w46-bench');if(b){b.classList.add('w46-flare');setTimeout(()=>b.classList.remove('w46-flare'),2600)}}
const titles46=['La poignée','Le bois','Le cœur','La souplesse','La longueur']
const nexts46=['Choisir le bois','Choisir le cœur','Régler la souplesse','Régler la longueur']
function atelier(k,focus){
 step=k;const fixed=!!db.wand,root=$('#wand')
 if(fixed){Object.assign(w,look46(db.wand));currentCore=arcana.findIndex(a=>a[0]===w.core);mode='sealed'}
 root.innerHTML=`<div class="w46-room w46-bench${fixed?' w46-sealed':''}">
 <section class="w46-side"><div class="w46-top"></div><h2>${fixed?'':titles46[k]}</h2><div class="w46-pick"></div><aside aria-live="polite"></aside></section>
 <div class="w46-scene"><div class="w46-air"></div><nav aria-label="Parties de la baguette"></nav><div class="w46-actions"></div></div><i class="choice-options" hidden></i></div>`
 const nav=$('.w46-scene nav'),pickBox=$('.w46-pick'),aside=$('.w46-side aside'),bench=$('.w46-bench')
 $('.w46-air').append(rodStage)
 labels.forEach((l,i)=>{
 const b=btn('',()=>fixed?(k=i,update()):atelier(i,true),'w46-spec');b.dataset.k=i
 b.innerHTML='<small>'+l+'</small><b></b>';nav.append(b)
 })
 const low=x=>x[0].toLowerCase()+x.slice(1),name46=()=>w.wood+' et '+low(w.core),line46=()=>w.length+', '+low(w.flex)+', poignée '+w.handle+(w.shaft===forms55[0]?'':', tige '+low(w.shaft))
 function update(){
 paintWand()
 bench.style.setProperty('--spark',arcana[currentCore][3])
 nav.querySelectorAll('button').forEach((b,i)=>{b.lastChild.textContent=w[keys[i]];b.setAttribute('aria-pressed',String(i===k))})
 aside.innerHTML='<h3>'+(fixed?'<small>'+labels[k]+'</small>':'')+w[keys[k]]+'</h3>'+(fixed||k||grips.indexOf(w.handle)>=base54?'<p>'+fine(lore(k))+'</p>':'')+(fixed?'':'<blockquote>«\u00a0'+fine(ollivander(k,w[keys[k]]))+'\u00a0»</blockquote>')
 if(!fixed)aside.append(k<4?btn(nexts46[k],()=>atelier(k+1,true),'w46-next'):btn('Sceller ma baguette',seal,'w46-next'))
 }
 const actions=$('.w46-actions')
 const inspect=btn('Examiner',()=>{
 const d=$('#decision');d.className='inspect20'
 d.innerHTML='<small>'+line46()+'</small><h2>'+name46()+'</h2>'
 const copy=rodStage.cloneNode(true);copy.querySelector('canvas')?.remove();copy.querySelector('.tryFlex')?.remove();copy.querySelectorAll('img').forEach(el=>el.style.visibility='')
 d.append(copy,btn('Fermer',()=>d.close(),'w46-link'))
 d.onclose=()=>{d.className='';d.onclose=null};d.showModal()
 },'w46-link')
 if(fixed){
 actions.append(inspect,btn('Revoir le scellement',()=>rite(name46(),()=>{}),'w46-link'))
 $('.w46-side h2').textContent=name46()
 $('.w46-top').innerHTML='<small>Baguette '+of48(sheet48(seen48).name)+'</small>'
 pickBox.innerHTML='<p class="w46-line">'+line46()+(db.sealed?'. Scellée le '+db.sealed:'')+'.</p>'+(db.wand.old?'<p></p>':'')+'<p>'+arcana[currentCore][2]+' '+fine(FTXT[Math.floor(FLEX.indexOf(w.flex)*5/FLEX.length)])+'</p>'
 if(db.wand.old)pickBox.children[1].textContent='Choisie dans l’ancien atelier : '+db.wand.old+'. Certaines parties n’existent plus, l’image s’en approche.'
 update();flexStep('');return
 }
 const seal=()=>guest48()||modal('Sceller ta baguette ?',name46()+'. '+line46()+'.<br>Ce choix sera définitif'+(P?'. Seul le staff pourra le rouvrir.':' dans cette démo.'),'Sceller définitivement',async()=>{
 if(P)try{await P.wand(w);db=(await P.open(at48,true)).db}catch(e){return tell(e)}
 rite(name46(),()=>{if(!P){db.wand={...w};db.sealed=date()}P||log('Baguette scellée',[w.handle,w.wood,'Tige '+low(w.shaft),w.core,w.flex,w.length].join(' · '));stats();atelier(1);scrollTo({top:0,behavior:'instant'})})
 })
 $('.w46-top').append(btn('← Chez Ollivander',welcome,'w46-link'))
 if(mode==='guided')$('.w46-top').insertAdjacentHTML('beforeend','<small>Proposition d’Ollivander</small>')
 actions.append(inspect)
 if(k<4)actions.append(btn('Sceller ma baguette',seal,'w46-seal'))
 if(k<3){
 const tray=document.createElement('div');tray.className='w46-tray w46-tray'+k
 ;(k===0?grips:k===1?timbers:arcana.map(a=>a[0])).forEach((name,i)=>{
 const path=k===2?'cores/'+i+(i&&i<4?'.jpeg':'.webp'):k===1?mini64(kind64(shaft55()),i):i?mini64('h',i-1):mini64('n',timbers.indexOf(w.wood))
 const b=btn('',()=>{
 w[keys[k]]=name;if(k===2)currentCore=i
 for(const x of tray.children)x.setAttribute('aria-pressed',String(x===b))
 update()
 swap46()
 })
 b.setAttribute('aria-pressed',String(w[keys[k]]===name))
 b.innerHTML='<span class="w46-img"><img alt="" src="'+path+'">'+(k===2?'<i>'+arcana[i][1]+'</i>':'')+'</span><span>'+name+'</span>'
 if(k===2){b.style.setProperty('--c',arcana[i][3]);b.style.setProperty('--i',i);b.title=name}
 tray.append(b)
 })
 if(k===0){const all=[...tray.children];tray.prepend(...all.slice(base54+8),...all.slice(base54,base54+8))}
 if(k===1){
 const row=document.createElement('div');row.className='w46-forms';row.setAttribute('role','group');row.setAttribute('aria-label','Finition de la tige')
 forms55.forEach(name=>{const b=btn(name,()=>{w.shaft=name;for(const x of row.children)x.setAttribute('aria-pressed',String(x===b));tray.querySelectorAll('img').forEach((img,i)=>img.src=mini64(kind64(shaft55()),i));update();swap46()});b.setAttribute('aria-pressed',String(name===w.shaft));b.insertAdjacentHTML('afterbegin','<img alt="">');row.append(b)})
 const looks=()=>[...row.children].forEach((b,i)=>b.firstChild.src=i?mini64('form',i-1):mini64('s',timbers.indexOf(w.wood)));looks()
 ;['s','f0','f1','f2','f3','f4'].forEach((x,i)=>setTimeout(()=>mini64(x,0),800+i*500)) // les autres finitions d'avance
 pickBox.append(row);birthInput(pickBox)
 }
 pickBox.append(tray)
 if(k===2)deck46(tray)
 const on=k<2&&tray.querySelector('[aria-pressed=true]')
 if(on)tray.scrollTop=on.offsetTop-tray.offsetTop-tray.clientHeight/2+on.offsetHeight/2
 }else{
 const arr=k===3?FLEX:wandData.length.values,box=document.createElement('div')
 box.className='w46-dial w46-dial'+k
 const n=arr.length-1
 box.innerHTML=(k===3?'<svg viewBox="0 0 600 150" aria-hidden="true">'+arr.map((_,i)=>{const a=beamProfiles[i][0];return '<path d="M10 24Q330 '+(24+a*8)+' '+(590-a*70)+' '+(24+a*112)+'"/>'}).join('')+'</svg>':'')
 +'<output></output><input aria-label="'+labels[k]+'" type="range" min="0" max="'+n+'"><div class="w46-marks" aria-hidden="true">'+arr.map((x,i)=>'<i>'+(k===4&&i%2===0?parseInt(x):'')+'</i>').join('')+'</div>'
 +(k===3?'<div class="w46-ends"><span>'+arr[0]+'</span><span>'+arr[n]+'</span></div>':'')
 const input=box.querySelector('input')
 const show=()=>{
 const i=+input.value;box.querySelector('output').textContent=arr[i];input.setAttribute('aria-valuetext',arr[i]);input.style.setProperty('--v',i/n)
 box.querySelectorAll('path').forEach((x,j)=>x.classList.toggle('on',j===i))
 }
 input.value=arr.indexOf(w[keys[k]]);show()
 input.oninput=()=>{w[keys[k]]=arr[input.value];show();update();if(k===3)flexStep('flex')}
 pickBox.append(box)
 if(k===3)box.append(btn('Faire ployer la baguette',()=>rodStage.querySelector('.tryFlex')?.click(),'w46-link'))
 }
 update();flexStep(k===3?'flex':'')
 if(focus){nav.children[k].focus({preventScroll:true,focusVisible:false});const top=innerWidth>900?0:$('.w46-scene').getBoundingClientRect().top+scrollY-58
 scrollTo({top:Math.max(0,top),behavior:'instant'});nav.scrollLeft=nav.children[k].offsetLeft-40}
}
addEventListener('keydown',e=>{if($('#wand').classList.contains('active')&&['free','guided'].includes(mode)&&!$('#decision').open&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.target.tagName!=='INPUT'&&['q','e'].includes(e.key.toLowerCase()))atelier((step+(e.key.toLowerCase()==='q'?4:1))%5)})
const eventNode=document.createElement('div');eventNode.id='patEvent';eventNode.style.display='none';document.body.append(eventNode)
window.route17=id=>{
 stats()
 if(id==='identity')identity49()
 if(id==='wand'){if(db.wand)atelier(1);else if(['free','guided'].includes(mode))atelier(step);else welcome()}
 if(id==='grimoire')book()
 if(id==='shop'||id==='inventory')shop(id==='inventory')
 if(id==='history')pensine();if(id==='bank')bank49()
 if(id==='patronus')lock()
}
$('.patronus-mini').onclick=()=>showView('patronus')
$('.story .motivation').insertAdjacentHTML('afterend','<div id="invite17"></div>')
$('#invite17').append(btn(db.wand?'Consulter mon certificat':'Entrer chez Ollivander →',()=>showView('wand'),'chip'),btn('Ma Pensine',()=>showView('history')))
stats();identity49();addEventListener('load',()=>{if($('#identity').classList.contains('active'))identity49()})
function deepLink(){if(location.hash==='#staff'){manage(5);return}if(location.hash==='#atelier'){mode='free';return showView('wand')}const id=({identite:'identity',inventaire:'inventory',boutique:'shop',baguettes:'wand',wand:'wand',arcanes:'wand',souplesse:'wand',grimoire:'grimoire',pensine:'history',gringotts:'bank',patronus:'patronus'})[location.hash.slice(1)];if(typeof id==='string')showView(id)} deepLink();window.addEventListener('hashchange',deepLink)
})()
