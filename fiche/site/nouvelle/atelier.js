const tipMap=[[0.8435,0.5288],[0.8436,0.5285],[0.8881,0.5417],[0.85,0.576],[0.8508,0.553],[0.859,0.5664],[0.8561,0.5427],[0.8606,0.5594],[0.8582,0.5448],[0.8617,0.5512],[0.8609,0.5377],[0.8642,0.5342],[0.8479,0.5399],[0.8479,0.5504],[0.8522,0.5523],[0.8492,0.5408],[0.8515,0.5463],[0.8527,0.5469],[0.85,0.5386],[0.8491,0.5444],[0.8507,0.5434],[0.8368,0.5177],[0.8348,0.5122],[0.8394,0.5372],[0.8364,0.5099],[0.8354,0.5421],[0.8376,0.5503],[0.8416,0.5089],[0.8366,0.542],[0.8416,0.5589],[0.8471,0.5215],[0.8528,0.5303],[0.8505,0.5227],[0.8493,0.5205],[0.8514,0.5131],[0.8542,0.5207],[0.8502,0.5167],[0.8547,0.521],[0.8613,0.516],[0.8455,0.545],[0.8447,0.5499],[0.8482,0.5555],[0.8464,0.5458],[0.8494,0.5469],[0.8512,0.5487]]
  var FLEX = ['Très flexible', 'Assez flexible', 'Étonnamment ondoyante', 'Ondoyante', 'Plutôt malléable', 'Assez malléable', 'Fouettante', 'Pliante', 'Souple', 'Assez souple', 'Légèrement élastique', 'Légèrement cédante', 'Solide', 'Raide', 'Dure', 'Rigide', 'Inflexible', 'Inébranlable', 'Cassante'];
const timbers='Pommier|Houx|Ébène|Sureau|Saule|Acajou|If|Bois de rose|Bouleau|Noyer|Chêne|Cerisier|Érable|Frêne|Olivier|Cyprès|Aubépine|Aulne|Cèdre|Charme|Châtaignier|Cornouiller|Épicéa|Hêtre|Laurier|Mélèze|Noisetier|Orme|Peuplier|Pin|Poirier|Prunellier|Sapin|Sorbier|Sycomore|Tilleul|Tremble|Vigne|Séquoia|Acacia|Amarante|Buis|Genévrier|Palissandre|Santal'.split('|')
const grips='Naturelle Souveraine Sylvestre Séraphine Héritage Céleste Arcanique Ophidienne Églantine Noctua Obsidienne Duelliste Abyssale Automnale Impériale Lysandre Virtuose Porcelaine Opaline Marquise Odile Versailles Duchesse Héloïse Nocturne Fauve Améthyste Vanité Longwang Sanctuaire Astrarium Léviathan Sol_Invictus Albâtre Ambre Sienne Grenat Rosée Glycine Minuit Lagune Sauge Onyx'.replace('_','~').split(' ').map(s=>s.replace('~',' '))
const signatures54=[
 ['Écorce','La poignée conserve son écorce et ses nœuds naturels.','Vous voyez cet œil dans le bois ? Votre pouce s’y est posé avant même que je vous le montre.'],
 ['Alvéolée','Des alvéoles creusent le pommeau. Une bague gravée marque la prise.','Comptez les nœuds, puis fermez les yeux. Curieux, n’est-ce pas ? On les retrouve sous les doigts.'],
 ['Croc','Une griffe couleur ivoire se recourbe au bout de la poignée.','Le crochet se loge au creux de la main. Desserrez les doigts… Voilà, elle tient toute seule.'],
 ['Volute','Une boucle ouverte revient en spirale sur le pommeau.','J’ai laissé le bois suivre sa courbe. Il a fait un tour de plus que je ne l’avais prévu.'],
 ['Double bague','Deux anneaux cuivrés soulignent la jonction du manche tourné et de la tige.','Passez l’index entre les anneaux. Vous retrouverez cette prise dans le noir.'],
 ['Double bague noire','Deux anneaux de bois noir poli encadrent une gorge étroite.','Tournez-la un peu. Vous voyez ces deux filets de lumière ? C’est le bois lui-même qui brille.'],
 ['Alvéolée noire','Une bague gravée sépare deux renflements de bois noir alvéolé.','Chaque creux a été repris à la main. Essayez de la faire glisser entre vos doigts… Difficile, hein ?'],
 ['Croc noir','Une pointe de corne noire se recourbe sous le pommeau.','Laissez le croc reposer contre le petit doigt. Voilà. Le poignet reste libre.']
]
const base54=grips.length
grips.push(...signatures54.map(x=>x[0]))
const forms55=['Naturelle','Veinée','Noueuse','Mouchetée','Torsadée','Fuselée']
function shaft55(){return forms55.indexOf(wandChoice.shaft)-1}
// Centre et diamètre du bois à la jonction, sur les images de 120 px.
const joints56=[[63,39],[61,40],[66,18],[64,34],[61,35],[64,35],[62,39],[65,36],[62,35],[67,40],[62,42],[62,41],[63,36],[61,39],[64,37],[62,42],[64,38],[64,36],[63,39],[62,42],[65,41],[60,36],[59,39],[61,35],[63,33],[64,34],[63,33],[63,35],[62,35],[61,40],[60,39],[65,36],[60,43],[64,36],[62,37],[61,35],[64,39],[64,39],[64,46],[64,33],[65,34],[61,37],[66,36],[65,34],[62,37]]
const sockets58={"h0":[64,55,310],"h1":[66,46,310],"h2":[64,53,310],"h3":[66,47,310],"h4":[67,41,310],"h5":[65,46,310],"h6":[65,44,310],"h7":[65,43,310],"h8":[66,43,310],"h9":[65,47,310],"h10":[66,45,310],"h11":[67,42,310],"h12":[65,43,310],"h13":[67,43,310],"h14":[67,40,310],"h15":[68,41,310],"h16":[66,49,310],"h17":[65,45,310],"h18":[64,44,310],"h19":[67,43,310],"h20":[66,45,310],"h21":[65,42,310],"h22":[67,45,310],"h23":[65,45,310],"h24":[65,45,310],"h25":[66,44,310],"h26":[65,46,310],"h27":[66,42,310],"h28":[65,34,310],"h29":[67,49,310],"h30":[64,42,310],"h31":[63,42,310],"h32":[65,43,310],"h33":[64,44,310],"h34":[63,40,310],"h35":[64,39,310],"h36":[66,43,310],"h37":[65,42,310],"h38":[65,41,310],"h39":[65,42,310],"h40":[65,40,310],"h41":[65,39,310],"h42":[60,42,310],"h43":[60,38,310],"h44":[60,66,310],"h45":[60,46,310],"h46":[60,50,310],"n0":[64,46,310],"n1":[61,48,310],"n2":[67,28,310],"n3":[66,39,310],"n4":[62,41,310],"n5":[66,38,310],"n6":[64,45,310],"n7":[66,43,310],"n8":[65,42,310],"n9":[69,55,310],"n10":[64,48,310],"n11":[63,53,310],"n12":[63,44,310],"n13":[66,46,310],"n14":[64,47,310],"n15":[64,47,310],"n16":[63,46,310],"n17":[63,46,310],"n18":[63,47,310],"n19":[65,44,310],"n20":[65,53,310],"n21":[62,45,310],"n22":[60,44,310],"n23":[63,45,310],"n24":[62,52,310],"n25":[65,44,310],"n26":[64,46,310],"n27":[64,54,310],"n28":[64,50,310],"n29":[61,56,310],"n30":[66,45,310],"n31":[66,44,310],"n32":[62,45,310],"n33":[65,42,310],"n34":[64,45,310],"n35":[65,47,310],"n36":[63,48,310],"n37":[68,51,310],"n38":[65,63,310],"n39":[63,44,310],"n40":[66,41,310],"n41":[64,45,310],"n42":[66,47,310],"n43":[65,42,310],"n44":[63,49,310],"h47":[60.5,53,310],"h48":[60.5,43,310],"h49":[52.5,75,310]}
function gripKey58(){const h=grips.indexOf(wandChoice.handle);return h?'h'+(h-1):'n'+timbers.indexOf(wandChoice.wood)}
// Les 45 tiges d'une finition voyagent dans un seul fichier, chargé quand on la choisit
const packs58={},wait58='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==#'
window.pack58=(s,all)=>{
 packs58[s]=all.split(' ').map(x=>'data:image/webp;base64,'+x)
 document.querySelectorAll('img').forEach(img=>{const [a,b]=(img.getAttribute('src')||'').split(wait58);if(a===''&&b){const [f,w]=b.split('-');if(+f===s)img.src=packs58[s][w]}})
 if(rodStage.querySelector('canvas'))flexStep('flex')
}
// tiges0 à 4 : finitions de tige ; tiges5 : tige d'origine ; tiges6 : manche d'origine
function wood58(w){const s=shaft55();return file58(s<0?5:s,w)}
function file58(s,w){
 if(packs58[s])return packs58[s][w]
 if(packs58[s]===undefined){packs58[s]=null;const file=document.createElement('script');file.src='wands/tiges'+s+'.js';file.onerror=()=>{delete packs58[s]};document.head.append(file)}
 return wait58+s+'-'+w
}
function fit56(){
 const shaft=shaft55(),width=Math.min(.265,Math.max(.185,sockets58[gripKey58()][1]*.62/120))
 if(shaft>=0)return [width*540/[119,118,117,126,117][shaft],0]
 
 const [center,diameter]=joints56[timbers.indexOf(wandChoice.wood)]
 const scale=width*120/diameter
 return [scale,(.5-center/120)*scale]
}
function wandTip54(){
 const [x,y]=shaft55()>=0?[.949,[.507,.506,.504,.511,.502][shaft55()]]:tipMap[timbers.indexOf(wandChoice.wood)]
 const [scale,shift]=fit56()
 return [x,.5+shift+(y-.5)*scale]
}
wandChoice.shaft=forms55[0]
wandData.handle.values=grips
wandData.wood.values=timbers
wandData.length.values=Array.from({length:17},(_,i)=>22+i+' cm')
wandData.flex.values=FLEX
Object.assign(wandChoice,{handle:'Souveraine',wood:'Ébène'})
const rodStage=document.querySelector('.wand-object')
rodStage.className='artifact'
rodStage.innerHTML='<div class="rod"><img alt=""><img alt=""><i></i></div><strong></strong>'
const gripInset={"h0":5.54,"h1":4.11,"h10":3.95,"h11":3.68,"h12":3.8,"h13":3.57,"h14":3.42,"h15":3.65,"h16":3.68,"h17":3.53,"h18":3.76,"h19":3.53,"h2":5.66,"h20":4.01,"h21":3.79,"h22":3.15,"h23":3.53,"h24":3.01,"h25":3.69,"h26":2.81,"h27":2.18,"h28":2.96,"h29":4.24,"h3":3.63,"h30":4.85,"h31":3.79,"h32":5.97,"h33":4.51,"h34":4.04,"h35":4.25,"h36":5.96,"h37":5.38,"h38":6.33,"h39":6.18,"h4":3.71,"h40":5.91,"h41":6.65,"h5":4.01,"h6":2.98,"h7":3.76,"h8":3.47,"h9":3.67,"n0":6.17,"n1":6.04,"n10":5.83,"n11":5.58,"n12":4.31,"n13":4.44,"n14":4.56,"n15":4.31,"n16":4.18,"n17":4.44,"n18":4.44,"n19":4.18,"n2":5.82,"n20":4.44,"n21":5.58,"n22":5.45,"n23":5.83,"n24":6.08,"n25":5.32,"n26":5.7,"n27":6.72,"n28":6.08,"n29":5.96,"n3":6.08,"n30":5.83,"n31":5.45,"n32":5.32,"n33":6.08,"n34":5.58,"n35":5.58,"n36":5.58,"n37":5.96,"n38":5.96,"n39":6.08,"n4":5.83,"n40":6.08,"n41":5.96,"n42":5.58,"n43":5.58,"n44":5.45,"n5":5.83,"n6":6.08,"n7":5.96,"n8":6.08,"n9":5.7,"h47":1.6615384615384616,"h48":1.6615384615384616,"h49":1.6615384615384616}
function paintWand(){
 const w=timbers.indexOf(wandChoice.wood),h=grips.indexOf(wandChoice.handle)
 const [tx,ty]=wandTip54()
 const key=gripKey58(), inset=(gripInset[key]??2)/36
 const delta=parseInt(wandChoice.length)-22,total=72+delta*1.1
 const grip=total*(.365-delta*.005)/(1-inset)
 const start=grip*inset,join=grip-.65,end=start+total,beam=(end-join)/tx
 for(const [k,v] of Object.entries({grip58:grip,join58:join,beam58:beam,canvas58:beam*1.06,balance:50-(start+end)/2}))rodStage.style.setProperty('--'+k,v+'%')
 const spark=rodStage.querySelector('.rod i')
 spark.style.left=end+'%'
 spark.style.top=(ty*100)+'%'
 spark.style.transform='translate(-50%,-50%)'
 let [left,right]=rodStage.querySelectorAll('img')
 left.src=h?'wands/h'+(h-1)+'.webp':file58(6,w)
 left.style.transform='translateY('+((60-sockets58[key][0])/1.2)+'%)'
 right.src=wood58(w)
 const [scale,shift]=fit56()
 right.style.transform='translateY('+shift*100+'%) scaleY('+scale+')'

 rodStage.style.setProperty('--extent',(parseInt(wandChoice.length)*1.65+30)+'%')
 rodStage.style.setProperty('--spark',arcana[currentCore][3])
 rodStage.querySelector('strong').textContent=wandChoice.wood+'  ·  '+wandChoice.handle
}
