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
 ['Croc noir','Une pointe de corne noire se recourbe sous le pommeau.','Laissez le croc reposer contre le petit doigt. Voilà. Le poignet reste libre.'],
 ['Corvus','Un corbeau taillé dans le bois sombre. Son œil est une opale.','Il vous regarde depuis que vous êtes entré. Ne lui montrez pas vos boutons de manchette.'],
 ['Brume','Des volutes d’argent s’enroulent sur un bois violet.','Je l’ai terminée un matin de brouillard. Je ne voyais plus l’enseigne d’en face.'],
 ['Lierre','Une racine enroulée, couverte de feuilles de lierre.','Tirez doucement sur cette feuille. Non, elle ne viendra pas. Tout le monde essaie.'],
 ['Planétaire','Une sphère armillaire dorée et des orbites gravées sur un bois de nuit.','Faites tourner la petite sphère. Saturne grince un peu, il a toujours été capricieux.'],
 ['Senbazuru','Des grues de papier et des fleurs de cerisier sur une laque rouge.','Une cliente de Kyoto m’a appris à plier ces oiseaux. Les miens penchaient tous à gauche.'],
 ['Anubis','Une tête de chacal, de l’or et du lapis-lazuli.','Un briseur de sorts m’a rapporté ce dessin du Caire. Il a tenu à me payer en scarabées.'],
 ['Libellule','Une libellule d’or prise dans l’ambre, sous un pommeau taillé.','Levez-la vers la bougie. Vous voyez les nervures des ailes ?'],
 ['Ronce','Des ronces d’argent et leurs baies rouges sur un bois noir.','Les épines sont limées, vous pouvez serrer. Les baies, en revanche, ne se mangent pas.'],
 ['Phalène','Des ailes de papillon de nuit aux reflets verts, posées sur un bois brun.','Elle paraît brune dans son écrin. Approchez-la de la lampe et regardez le vert monter.'],
 ['Éclipse','Un bois noir poli, traversé d’un seul fil d’argent.','Placez le fil d’argent vers le haut. Vous saurez toujours où pointe votre baguette.'],
 ['Cannelée','Un bois clair creusé de longues rainures, une bague de laiton.','Vos doigts ont trouvé les rainures tout seuls. Même les mains moites ne glissent pas.'],
 ['Bordeaux','Une goutte de bois rouge sombre, une bague de cuivre.','Tout le poids est dans la paume. Faites un petit cercle… La pointe suit sans effort.'],
 ['Menhir','Un bois gris taillé à huit pans, cerclé d’acier.','Posez-la sur le comptoir. Voilà une baguette qui ne roulera jamais sous une armoire.'],
 ['Miel','Un bois doré à deux courbes, terminé par un petit bouton.','Le bouton se cale contre la paume. Mon grand-père jurait que cela évitait les crampes.'],
 ['Méridien','Un bois bleu nuit, barré d’une ligne d’argent en biais.','Suivez la ligne du pouce. Elle passe exactement là où votre main se referme.'],
 ['Dune','Un bois pâle, creusé de longues vagues en spirale.','On dirait du sable après le vent. Je n’ai fait que suivre le fil du bois.'],
 ['Voyageuse','Un bois brun tout simple et un manchon de cuir cousu.','Le cuir prendra la forme de vos doigts. Laissez-lui un an ou deux.'],
 ['Mousse','Un bois vert olive, renflé, serti d’un anneau de laiton.','J’ai trouvé ce bois au bord d’un ruisseau, un jour où je cherchais des champignons.'],
 ['Cassis','Un bois prune à deux courbes, cerclé d’or rose.','Regardez la couleur changer quand vous la tournez. Prune, noir, puis prune encore.'],
 ['Tire-bouchon','Deux brins de bois sombre s’enroulent l’un autour de l’autre et laissent passer le jour.','Regardez à travers. Oui, c’est voulu. Et non, n’essayez pas d’ouvrir une bouteille avec : on me l’a déjà fait.']
]
const base54=grips.length
grips.push(...signatures54.map(x=>x[0]))
const forms55=['Naturelle','Veinée','Noueuse','Mouchetée','Torsadée','Fuselée']
function shaft55(){return forms55.indexOf(wandChoice.shaft)-1}
// Mesures des images V64, en part de leur hauteur ou de leur largeur. Poignées : centre et diamètre du bout, marge à gauche.
const grips64=[[0.4844,0.4537,0.0404],[0.4888,0.3825,0.0404],[0.4831,0.4587,0.0413],[0.4738,0.32,0.0404],[0.4838,0.3325,0.0404],[0.4863,0.3225,0.0413],[0.4994,0.2687,0.0404],[0.4944,0.2762,0.0404],[0.4994,0.2888,0.0404],[0.4738,0.3175,0.0404],[0.4662,0.3325,0.0404],[0.5056,0.3362,0.0404],[0.4944,0.3488,0.0404],[0.5,0.395,0.0404],[0.5381,0.3987,0.0404],[0.475,0.3675,0.0404],[0.4869,0.3563,0.0404],[0.4875,0.36,0.0413],[0.5038,0.3725,0.0404],[0.5088,0.3625,0.0413],[0.4863,0.38,0.0404],[0.48,0.31,0.0404],[0.5031,0.3088,0.0404],[0.475,0.335,0.0404],[0.5031,0.3237,0.0413],[0.4738,0.3225,0.0404],[0.5525,0.2775,0.0404],[0.4956,0.3038,0.0404],[0.4931,0.3088,0.0404],[0.4931,0.4088,0.0404],[0.5138,0.29,0.0404],[0.5069,0.2712,0.0404],[0.485,0.27,0.0404],[0.4713,0.2975,0.0404],[0.4806,0.2863,0.0404],[0.5025,0.29,0.0404],[0.4788,0.3225,0.0404],[0.5,0.32,0.0404],[0.4863,0.3175,0.0404],[0.4863,0.3225,0.0404],[0.4963,0.3125,0.0404],[0.4813,0.3125,0.0404],[0.4975,0.3183,0.0564],[0.5008,0.295,0.0449],[0.5017,0.5633,0.0487],[0.5017,0.3533,0.0462],[0.4992,0.3583,0.0436],[0.5058,0.3783,0.0474],[0.505,0.3367,0.0474],[0.4367,0.64,0.0462],[0.4969,0.2938,0.0404],[0.4969,0.3212,0.0404],[0.5194,0.3362,0.0404],[0.4944,0.2988,0.0404],[0.4881,0.3088,0.0413],[0.5744,0.3137,0.0404],[0.4931,0.2963,0.0404],[0.4925,0.3025,0.0404],[0.5081,0.3237,0.0404],[0.5044,0.3312,0.0413],[0.4988,0.3325,0.0404],[0.4956,0.3162,0.0413],[0.4994,0.3588,0.0413],[0.5012,0.335,0.0404],[0.5025,0.3825,0.0413],[0.495,0.32,0.0404],[0.4938,0.3275,0.0404],[0.4975,0.315,0.0404],[0.4963,0.3325,0.0404],[0.5,0.215,0.0404]]
// Tiges : hauteur de la pointe, par bois pour la tige d'origine, par finition pour les autres. Bout à 0,969, centre à 0,5.
const tips64=[[0.4976,0.5054,0.5,0.5078,0.5088,0.5024,0.5166,0.5,0.5078,0.4946,0.5195,0.5161,0.5122,0.5151,0.5156,0.5098,0.5146,0.5171,0.52,0.5176,0.4902,0.5078,0.5015,0.5078,0.5054,0.5059,0.5127,0.5,0.5063,0.5059,0.4946,0.4966,0.5078,0.5063,0.5112,0.5098,0.5098,0.5024,0.5068,0.5078,0.4995,0.5015,0.4946,0.5088,0.5107],[0.5098,0.4971,0.5093,0.5068,0.5151]]
function gripKey58(){const h=grips.indexOf(wandChoice.handle);return h?['h',h-1]:['n',timbers.indexOf(wandChoice.wood)]}
const socket64=()=>{const [k,i]=gripKey58();return k==='n'?[.4994,.2762,.0404]:grips64[i]}
// Les images : en ligne, un fichier par image (window.HD58). Dans la maquette, limitée en nombre de fichiers, elles voyagent par paquets de neuf.
// Les vignettes sont toujours en paquets : un par sorte de poignée ou de tige.
// Le navigateur garde ces images une semaine : changer ce numéro dès qu'une image de baguette est remplacée sous le même nom.
const edition64=window.HD58?'?v=3':''
const packs58={},wait58='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==#'
const kind64=s=>s<0?'s':'f'+s
window.pack58=(name,first,all)=>{
 packs58[name]=Object.fromEntries(all.split(' ').map((x,i)=>[first+i,'data:image/webp;base64,'+x]))
 const tag=wait58+name+'.'
 document.querySelectorAll('img').forEach(img=>{const want=img.dataset.want||'',src=img.getAttribute('src')||'';if(src.startsWith(tag))img.src=packs58[name][src.slice(tag.length)];if(want.startsWith(tag)){img.src=packs58[name][want.slice(tag.length)];delete img.dataset.want}})
 if(rodStage.querySelector('canvas'))flexStep('flex')
}
function pull64(name,i){
 if(packs58[name])return packs58[name][i]
 if(packs58[name]===undefined){packs58[name]=null;const file=document.createElement('script');file.src='wands/'+name+'.js'+edition64;file.onerror=()=>{delete packs58[name]};document.head.append(file)}
 return wait58+name+'.'+i
}
const mini64=(kind,i)=>pull64('mini-'+kind,i)
const big64=(kind,i)=>window.HD58?'wands/'+(kind[0]==='f'?'wood58/'+kind[1]+'-':kind)+i+'.webp'+edition64:pull64(kind+'-'+Math.floor(i/9),i)
// la vignette s'affiche tout de suite, l'image nette la remplace dès qu'elle arrive
const ready64=new Set()
function land64(want,src){document.querySelectorAll('img').forEach(x=>{if(x.dataset.want===want){x.src=src;delete x.dataset.want}});if(rodStage.querySelector('canvas'))flexStep('flex')}
function put64(img,kind,i){
 const src=big64(kind,i),late=src.startsWith(wait58)||window.HD58&&!ready64.has(src)
 if(!late){delete img.dataset.want;if(img.getAttribute('src')!==src)img.src=src;return}
 if(img.dataset.want===src)return
 img.dataset.want=src;const small=mini64(kind,i);if(!small.startsWith(wait58)||!img.getAttribute('src'))img.src=small
 if(window.HD58){const big=new Image();big.onload=()=>{ready64.add(src);land64(src,src)};big.src=src}
}
// la tige garde ses proportions ; sur le manche naturel, sans bague, elle en reprend l'épaisseur
function fit56(){return [(gripKey58()[0]==='n'?.274:Math.min(.258,socket64()[1]*.86))/(shaft55()<0?.2207:.225),0]}
function wandTip54(){
 const s=shaft55(),y=s<0?tips64[0][timbers.indexOf(wandChoice.wood)]:tips64[1][s]
 return [.9688,.5+(y-.5)*fit56()[0]]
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
function paintWand(){
 const w=timbers.indexOf(wandChoice.wood)
 const [tx,ty]=wandTip54()
 const [kind,number]=gripKey58(),[center,,inset]=socket64()
 const delta=parseInt(wandChoice.length)-22,total=72+delta*1.1
 const grip=total*(.365-delta*.005)/(1-inset)
 const start=grip*inset,join=grip-.65,end=start+total,beam=(end-join)/tx
 for(const [k,v] of Object.entries({grip58:grip,join58:join,beam58:beam,canvas58:beam*1.06,balance:50-(start+end)/2}))rodStage.style.setProperty('--'+k,v+'%')
 const spark=rodStage.querySelector('.rod i')
 spark.style.left=end+'%'
 spark.style.top=(ty*100)+'%'
 spark.style.transform='translate(-50%,-50%)'
 let [left,right]=rodStage.querySelectorAll('img')
 put64(left,kind,number)
 left.style.transform='translateY('+(.5-center)*100+'%)'
 put64(right,kind64(shaft55()),w)
 const [scale,shift]=fit56()
 right.style.transform='translateY('+shift*100+'%) scaleY('+scale+')'

 rodStage.style.setProperty('--extent',(parseInt(wandChoice.length)*1.65+30)+'%')
 rodStage.style.setProperty('--spark',arcana[currentCore][3])
 rodStage.querySelector('strong').textContent=wandChoice.wood+'  ·  '+wandChoice.handle
}
