const animals=[["eagle.webp","Aigle","commun"],["goshawk.webp","Autour des palombes","commun"],["balbuzard.webp","Balbuzard pêcheur","commun"],["borzoi.webp","Barzoï","commun"],["basset-hound.webp","Basset hound","commun"],["beagle.webp","Beagle","commun"],["belette.webp","Belette","commun"],["badger.webp","Blaireau","commun"],["marsh-harrier.webp","Busard des roseaux","commun"],["buzzard.webp","Buse","commun"],["vole.webp","Campagnol","commun"],["chat-bleu-russe.webp","Chat bleu russe","commun"],["chat-calico.webp","Chat calico","commun"],["manx-cat.webp","Chat de l'île de Man","commun"],["chat-tortue.webp","Chat écaille de tortue","commun"],["nebelung-cat.webp","Chat nebelung","commun"],["black-and-white-cat.webp","Chat noir et blanc","commun"],["ragdoll-cat.webp","Chat ragdoll","commun"],["ginger-cat.webp","Chat roux","commun"],["chat-sauvage.webp","Chat sauvage","commun"],["chat-siberien.webp","Chat sibérien","commun"],["sphynx.webp","Chat sphynx","commun"],["tonkinese-cat.webp","Chat tonkinois","commun"],["mongrel-dog.webp","Chien bâtard","commun"],["bloodhound.webp","Chien de Saint-Hubert","commun"],["chow-dog.webp","Chow-chow","commun"],["hummingbird.webp","Colibri","commun"],["crow.webp","Corneille","commun"],["grass-snake.webp","Couleuvre","commun"],["cygne-blanc.webp","Cygne blanc","commun"],["black-swan.webp","Cygne noir","commun"],["dolphin.webp","Dauphin","commun"],["grey-squirrel.webp","Écureuil gris","commun"],["ecureuil-roux.webp","Écureuil roux","commun"],["engoulevent.webp","Engoulevent","commun"],["epervier.webp","Épervier","commun"],["chestnut-stallion.webp","Étalon alezan","commun"],["bay-stallion.webp","Étalon bai","commun"],["white-stallion.webp","Étalon blanc","commun"],["dapple-grey-stallion.webp","Étalon gris pommelé","commun"],["dun-stallion.webp","Étalon isabelle","commun"],["black-stallion.webp","Étalon noir","commun"],["piebald-stallion.webp","Étalon pie","commun"],["faisan.webp","Faisan","commun"],["falcon.webp","Faucon","commun"],["fox-terrier.webp","Fox-terrier","commun"],["hedgehog.webp","Hérisson","commun"],["hermine.webp","Hermine","commun"],["heron.webp","Héron","commun"],["swallow.webp","Hirondelle","commun"],["husky.webp","Husky","commun"],["chestnut-mare.webp","Jument alezane","commun"],["bay-mare.webp","Jument baie","commun"],["cheval-blanc.webp","Jument blanche","commun"],["dapple-grey-mare.webp","Jument grise pommelée","commun"],["dun-mare.webp","Jument isabelle","commun"],["black-mare.webp","Jument noire","commun"],["cheval-pie.webp","Jument pie","commun"],["wild-rabbit.webp","Lapin de garenne","commun"],["greyhound.webp","Lévrier","commun"],["deerhound.webp","Lévrier écossais","commun"],["irish-wolfhound.webp","Lévrier irlandais","commun"],["dragonfly.webp","Libellule","commun"],["brown-hare.webp","Lièvre brun","commun"],["lievre-variable.webp","Lièvre variable","commun"],["wolf.webp","Loup","commun"],["loutre.webp","Loutre","commun"],["black-mamba.webp","Mamba noir","commun"],["kingfisher.webp","Martin-pêcheur","commun"],["swift.webp","Martinet","commun"],["martre.webp","Martre","commun"],["mastiff.webp","Mastiff","commun"],["blackbird.webp","Merle","commun"],["moineau.webp","Moineau","commun"],["mulot.webp","Mulot","commun"],["wood-mouse.webp","Mulot sylvestre","commun"],["musaraigne.webp","Musaraigne","commun"],["ocicat.webp","Ocicat","commun"],["orang-outan.webp","Orang-outan","commun"],["aardvark.webp","Oryctérope","commun"],["brown-bear.webp","Ours brun","commun"],["magpie.webp","Pie","commun"],["ibizan-hound.webp","Podenco d'Ibiza","commun"],["putois.webp","Putois","commun"],["rat.webp","Rat","commun"],["fox.webp","Renard","commun"],["rottweiler.webp","Rottweiler","commun"],["rouge-gorge.webp","Rouge-gorge","commun"],["saint-bernard.webp","Saint-bernard","commun"],["sanglier.webp","Sanglier","commun"],["saumon.webp","Saumon","commun"],["serpent-sonnette.webp","Serpent à sonnette","commun"],["capuchin-monkey.webp","Singe capucin","commun"],["mole.webp","Taupe","commun"],["terre-neuve.webp","Terre-neuve","commun"],["adder.webp","Vipère","commun"],["mink.webp","Vison","commun"],["westie.webp","West Highland terrier","commun"],["biche.webp","Biche","inhabituel"],["buffalo.webp","Buffle","inhabituel"],["cerf.webp","Cerf","inhabituel"],["bat.webp","Chauve-souris","inhabituel"],["little-owl.webp","Chevêche","inhabituel"],["brown-owl.webp","Chouette hulotte","inhabituel"],["great-grey-owl.webp","Chouette lapone","inhabituel"],["king-cobra.webp","Cobra royal","inhabituel"],["elephant.webp","Éléphant","inhabituel"],["raven.webp","Grand corbeau","inhabituel"],["eagle-owl.webp","Grand-duc","inhabituel"],["cheetah.webp","Guépard","inhabituel"],["snowy-owl.webp","Harfang des neiges","inhabituel"],["hyena.webp","Hyène","inhabituel"],["impala.webp","Impala","inhabituel"],["leopard.webp","Léopard","inhabituel"],["lion.webp","Lion","inhabituel"],["lioness.webp","Lionne","inhabituel"],["lynx.webp","Lynx","inhabituel"],["orca.webp","Orque","inhabituel"],["oryx.webp","Oryx","inhabituel"],["black-bear.webp","Ours noir","inhabituel"],["polar-bear.webp","Ours polaire","inhabituel"],["paon.webp","Paon","inhabituel"],["scops-owl.webp","Petit-duc","inhabituel"],["seal.webp","Phoque","inhabituel"],["python.webp","Python","inhabituel"],["shark.webp","Requin","inhabituel"],["rhinoceros.webp","Rhinocéros","inhabituel"],["tiger.webp","Tigre","inhabituel"],["tigress.webp","Tigresse","inhabituel"],["vulture.webp","Vautour","inhabituel"],["augurey.webp","Augurey","très rare"],["bowtruckle.webp","Botruc","très rare"],["cheval-aile.webp","Cheval ailé abraxan","très rare"],["granian-winged-horse.webp","Cheval ailé granian","très rare"],["demiguise.webp","Demiguise","très rare"],["dragon.webp","Dragon","très rare"],["eruptif.webp","Éruptif","très rare"],["hippogriffe.webp","Hippogriffe","très rare"],["kelpie.webp","Kelpy","très rare"],["licorne.webp","Licorne","très rare"],["niffler.webp","Niffleur","très rare"],["occamy.webp","Occamy","très rare"],["runespoor.webp","Runespoor","très rare"],["fire-dwelling-salamander.webp","Salamandre des flammes","très rare"],["sombral.webp","Sombral","très rare"],["thunderbird.webp","Oiseau-Tonnerre","exceptionnel"],["phoenix.webp","Phénix","exceptionnel"],["qilin.webp","Qilin","exceptionnel"],["horned-serpent.webp","Serpent cornu","exceptionnel"],["zouwu.webp","Zouwu","exceptionnel"]];
/* nom anglais, absent quand il est identique au français */
const ENGLISH={"Aigle":"Eagle","Autour des palombes":"Goshawk","Balbuzard pêcheur":"Osprey","Barzoï":"Borzoi","Belette":"Weasel","Blaireau":"Badger","Busard des roseaux":"Marsh Harrier","Buse":"Buzzard","Campagnol":"Vole","Chat bleu russe":"Russian Blue Cat","Chat calico":"Calico Cat","Chat de l'île de Man":"Manx Cat","Chat écaille de tortue":"Tortoiseshell Cat","Chat nebelung":"Nebelung Cat","Chat noir et blanc":"Black and White Cat","Chat ragdoll":"Ragdoll Cat","Chat roux":"Ginger Cat","Chat sauvage":"Wildcat","Chat sibérien":"Siberian Cat","Chat sphynx":"Sphynx Cat","Chat tonkinois":"Tonkinese Cat","Chien bâtard":"Mongrel Dog","Chien de Saint-Hubert":"Bloodhound","Chow-chow":"Chow Dog","Colibri":"Hummingbird","Corneille":"Crow","Couleuvre":"Grass Snake","Cygne blanc":"White Swan","Cygne noir":"Black Swan","Dauphin":"Dolphin","Écureuil gris":"Grey Squirrel","Écureuil roux":"Red Squirrel","Engoulevent":"Nightjar","Épervier":"Sparrowhawk","Étalon alezan":"Chestnut Stallion","Étalon bai":"Bay Stallion","Étalon blanc":"White Stallion","Étalon gris pommelé":"Dapple Grey Stallion","Étalon isabelle":"Dun Stallion","Étalon noir":"Black Stallion","Étalon pie":"Piebald Stallion","Faisan":"Pheasant","Faucon":"Falcon","Hérisson":"Hedgehog","Hermine":"Stoat","Héron":"Heron","Hirondelle":"Swallow","Jument alezane":"Chestnut Mare","Jument baie":"Bay Mare","Jument blanche":"White Mare","Jument grise pommelée":"Dapple Grey Mare","Jument isabelle":"Dun Mare","Jument noire":"Black Mare","Jument pie":"Piebald Mare","Lapin de garenne":"Wild Rabbit","Lévrier":"Greyhound","Lévrier écossais":"Deerhound","Lévrier irlandais":"Irish Wolfhound","Libellule":"Dragonfly","Lièvre brun":"Brown Hare","Lièvre variable":"Mountain Hare","Loup":"Wolf","Loutre":"Otter","Mamba noir":"Black Mamba","Martin-pêcheur":"Kingfisher","Martinet":"Swift","Martre":"Pine Marten","Merle":"Blackbird","Moineau":"Sparrow","Mulot":"Field Mouse","Mulot sylvestre":"Wood Mouse","Musaraigne":"Shrew","Orang-outan":"Orangutan","Oryctérope":"Aardvark","Ours brun":"Brown Bear","Pie":"Magpie","Podenco d'Ibiza":"Ibizan Hound","Putois":"Polecat","Renard":"Fox","Rouge-gorge":"Robin","Saint-bernard":"St. Bernard","Sanglier":"Wild Boar","Saumon":"Salmon","Serpent à sonnette":"Rattlesnake","Singe capucin":"Capuchin Monkey","Taupe":"Mole","Terre-neuve":"Newfoundland","Vipère":"Adder","Vison":"Mink","Biche":"Doe","Buffle":"Buffalo","Cerf":"Stag","Chauve-souris":"Bat","Chevêche":"Little Owl","Chouette hulotte":"Brown Owl","Chouette lapone":"Great Grey Owl","Cobra royal":"King Cobra","Éléphant":"Elephant","Grand corbeau":"Raven","Grand-duc":"Eagle Owl","Guépard":"Cheetah","Harfang des neiges":"Snowy Owl","Hyène":"Hyena","Léopard":"Leopard","Lionne":"Lioness","Orque":"Orca","Ours noir":"Black Bear","Ours polaire":"Polar Bear","Paon":"Peacock","Petit-duc":"Scops Owl","Phoque":"Seal","Requin":"Shark","Rhinocéros":"Rhinoceros","Tigre":"Tiger","Tigresse":"Tigress","Vautour":"Vulture","Botruc":"Bowtruckle","Cheval ailé abraxan":"Abraxan Winged Horse","Cheval ailé granian":"Granian Winged Horse","Éruptif":"Erumpent","Hippogriffe":"Hippogriff","Kelpy":"Kelpie","Licorne":"Unicorn","Niffleur":"Niffler","Salamandre des flammes":"Fire-dwelling Salamander","Sombral":"Thestral","Oiseau-Tonnerre":"Thunderbird","Phénix":"Phoenix","Serpent cornu":"Horned Serpent"}
for(const a of animals)a[3]=ENGLISH[a[1]]||''
;(()=>{
const scenes=["De là-haut, l’aigle voit les deux rives du précipice. Il incline une aile et tu aperçois enfin le pont.","Entre les troncs serrés, l’autour replie une aile au dernier instant. Tu te souviens du jour où tu as osé changer de voie en pleine course.","Ses serres plongent dans l’eau noire. Quand il remonte, le reflet du soleil frémit entre ses serres.","Le barzoï court à longues foulées, puis revient poser son museau dans ta paume. De toutes les directions possibles, il a choisi le chemin du retour.","Ses oreilles balaient la poussière du couloir. À force de suivre une piste que tous croyaient froide, il retrouve le seuil de ta première maison.","Un aboiement en appelle un autre au fond de ta mémoire. Tu avais oublié comme il était bon de courir en bande.","La belette se glisse sous la porte condamnée. Un instant plus tard, une clé d’argent tourne de l’autre côté.","Un blaireau campe devant l’entrée du terrier. Derrière son dos massif, les petits peuvent dormir encore un peu.","Au ras des roseaux, ses ailes dessinent un V pâle. Il connaît le chemin de terre ferme à travers les marais de ton enfance.","La buse ouvre les ailes et se laisse porter. Le vent qui te coupait le souffle vous soulève tous les deux.","Une galerie de lumière court sous la neige. Au bout, le campagnol a gardé assez de graines pour deux.","Il cligne lentement des yeux depuis le rebord de la fenêtre. Tu lui réponds de la même façon, dans cette langue que vous aviez inventée pour les jours difficiles.","Trois nuances d’argent dansent sur son pelage. Chacune te rappelle une maison différente où quelqu’un t’a gardé une place.","D’un bond, le chat de Man rejoint le muret battu par les embruns. Tu retrouves le goût du sel sur tes lèvres et l’envie de prendre le large.","Les éclats de sa robe semblent cousus de lumière. Tu reconnais le motif de cette couverture rapiécée sous laquelle rien ne pouvait t’atteindre.","Ses longs poils se confondent avec la brume. Un ronronnement contre ta cheville te révèle à quel point il était proche.","Une patte blanche s’avance sur le carrelage noir. À ta grande surprise, tu te rappelles les règles du jeu et la voix qui comptait les cases.","Il s’abandonne dans le creux de tes bras. Pour la première fois depuis longtemps, tes épaules se détendent aussi.","Une queue en point d’interrogation dépasse du fauteuil interdit. Le chat te regarde et tu éclates de rire avant même de pouvoir le gronder.","Deux yeux brillent entre les fougères. Tu attends sans tendre la main et, de son plein gré, le chat sauvage vient s’asseoir près de toi.","Sa queue touffue effleure ta joue. Tu sens la chaleur du premier feu que tu aies allumé sans baguette.","Chaque pli de sa peau capte la lumière. Il se blottit contre ton cœur, là où tu avais pris l’habitude de croiser les bras.","Il pousse un petit cri interrogateur, attend ta réponse et recommence. Tu finis par lui raconter ce que tu n’osais dire à personne.","Une oreille dressée, l’autre rabattue, il te rapporte un vieux bout de bois. De votre première rencontre, il a gardé ce qui comptait.","Le museau au sol, il traverse des années de silence. Sa piste s’achève sur une écharpe qui sent encore le savon et la fumée de cheminée.","Immobile au pied de l’escalier, il monte la garde avec la gravité d’un roi. Pour toi seul, sa queue se met à battre.","Le colibri suspend son vol au-dessus de ta baguette. Dans cet instant minuscule tient tout un après-midi de soleil.","Elle imite à la perfection le grincement du vieux portail. Tu attends presque le bruit familier des pas sur le gravier.","Une couleuvre glisse hors d’une peau de verre. Tu regardes cette ancienne enveloppe se dissoudre et tu respires plus librement.","Il fend le lac sans troubler les étoiles. Dans son sillage, l’eau reprend doucement la couleur de l’aube.","Ses ailes s’ouvrent sur le lac gelé. Une à une, les fissures s’illuminent sous ses pieds comme les lignes d’une partition.","Un sifflement traverse l’eau et le dauphin te pousse vers la surface. Tu retrouves en même temps l’air et le rire.","Il déterre une noisette au pied du vieux chêne. Quelque part en toi, une précaution prise autrefois vient de porter ses fruits.","Une branche plie sous ses pattes, puis le propulse jusqu’à la suivante. Tu connais cette seconde d’hésitation juste avant le saut.","Au crépuscule, un roulement doux monte des ajoncs. L’engoulevent chante à l’heure où, autrefois, on te racontait des histoires.","L’épervier traverse la haie dans un éclair. Il a saisi au vol la seconde précise où ta peur a desserré les griffes.","Ses sabots frappent la terre à la cadence de ton cœur. Pour une fois, tu lui laisses prendre toute la vitesse qu’il réclame.","Il ralentit de lui-même au passage du gué. Tu reconnais la patience de celui qui t’a appris à tenir les rênes.","Un cheval blanc sort du brouillard, la crinière pleine d’étoiles. Tu montes à cru comme dans ce rêve que tu faisais à dix ans.","Chaque pommelure s’allume au rythme du galop. Tu y retrouves les constellations apprises un soir sur la tour d’astronomie.","Le vent rabat sa crinière sombre sur tes doigts. Devant vous, la lande s’étend jusqu’à la mer et personne ne vous attend pour dîner.","Il se cabre au bord du ravin. Tu comprends enfin pourquoi, cette nuit-là, il fallait savoir dire non.","Il franchit la clôture dans un éclat de lumière tachetée. De l’autre côté commence le champ où vous avez passé l’été à refaire le monde.","Un fracas d’ailes éclate dans les herbes. La peur sursaute elle aussi, et le faisan t’ouvre un passage.","Très haut, le faucon s’immobilise avant de piquer. Tout le vacarme du monde se réduit à un seul point clair.","Il gratte avec acharnement une dalle du château. Dessous résonnent encore les rires de votre cachette secrète.","Au creux de tes mains, les piquants se déplient un à un. Un petit museau curieux vient vérifier si le danger est passé.","Sur la neige, seul le bout sombre de sa queue trahit sa course. Tu la suis jusqu’à la fenêtre éclairée du dortoir.","Le héron attend, une patte levée. L’eau finit par s’apaiser assez pour que tu voies le fond.","Elle revient sous la même corniche après un voyage immense. Quelques brins de paille dépassent encore du nid que tu croyais perdu.","Le husky lève la tête et chante. Très loin dans la neige, une voix lui répond, puis dix autres prennent le relais.","Sa crinière a la couleur du feu dans ton souvenir. Quand tu y enfouis le visage, l’écurie sent de nouveau le foin coupé.","Tu sens son souffle chaud dans ta nuque. Elle attend que tu poses le pied à l’étrier, aussi longtemps qu’il le faudra.","La jument traverse la cour déserte, une fleur pâle prise dans sa bride. Tu te rappelles qui l’y avait glissée le matin du départ.","Des gouttes de lune roulent sur sa croupe. Vous reprenez ensemble la route que la pluie avait effacée.","D’un coup de tête, elle ouvre la barrière du pré. Tu avais oublié ce petit tour qu’elle réservait aux jours de fête.","Dans le tunnel, tu ne vois d’abord que la buée de ses naseaux. Puis son front vient doucement se poser contre le tien.","Elle contourne l’obstacle et t’emmène droit dans la rivière. Une éclaboussure plus tard, ton plus beau fou rire revient tout entier.","Un lapin frappe le sol du pied. Sous la colline, toute une famille vient de recevoir l’avertissement à temps.","Il file à travers la plaine en longues courbes d’argent. À chacun de ses bonds, le sol te semble un peu moins lourd.","Le vent des Highlands ébouriffe son poil rêche. Du haut de la crête, il te montre la première cheminée qui fume dans la vallée.","Sa tête immense vient se glisser sous ta main. Tu retrouves la sensation étrange et douce de pouvoir consoler plus grand que toi.","Quatre ailes vibrent au-dessus de l’étang. Le temps d’un battement, tu revois vos pieds nus au bout du ponton.","Le lièvre vire brusquement entre deux sillons. Ce détour imprévisible vous fait gagner la lisière avant que l’ombre ne vous rattrape.","L’hiver lui a donné un manteau de neige. Sous la première éclaircie, tu distingues déjà la ligne brune du printemps.","Son hurlement traverse la forêt. Tu reconnais dans le chœur qui lui répond toutes les voix qui t’ont un jour appelé par ton prénom.","Elle remonte à la surface, un galet au creux des pattes. C’est celui que tu avais lancé en faisant un vœu.","Le mamba relève la tête et entrouvre sa gueule d’encre. L’ombre qui avançait vers toi s’arrête net.","Un trait de lumière plonge sous la rivière. À son retour, le martin-pêcheur emporte au bec une étincelle de ce matin de juillet.","Il dort peut-être là-haut, porté par le vent. À le voir tourner dans le soir, tu t’accordes enfin un peu de repos.","La martre traverse les cimes à pas de velours. Sous elle, le chemin du retour se dessine de branche en branche.","Il s’étend en travers du seuil, le menton posé sur ses pattes. Tu peux fermer les yeux, il a pris le premier tour de garde.","Le merle siffle les trois premières notes d’un air familier. À ta surprise, tu sais encore chanter la suite.","Il se pose au milieu des miettes. En un instant, la grande table vide se remplit du bruit joyeux d’un petit déjeuner partagé.","Un mulot tire sur le lacet de ta chaussure. À ses pieds brille le bouton perdu du manteau que tu aimais tant.","Deux oreilles dépassent d’une coque de noix. Le mulot sylvestre t’invite à regarder de plus près les merveilles du sous-bois.","Un cœur minuscule bat à toute allure au creux de ta manche. Malgré le froid, il tient bon, et le tien prend le relais.","Il bondit sur la tache de lumière que dessine ta baguette. Depuis quand n’avais-tu pas joué sans te soucier de gagner ?","Une longue main plie une feuille au-dessus de ta tête. Sous ce toit de fortune, vous écoutez tomber la pluie.","Ses griffes ouvrent la terre sèche. Dans la fraîcheur du refuge qu’il creuse, il restera de la place pour ceux qui viendront après toi.","L’ours brun émerge du sommeil et secoue la neige de ses épaules. Tu sens la terre dégeler sous tes semelles.","Elle dépose dans ta paume un éclat de miroir. Le visage qui s’y reflète est celui que tu avais le jour de ta plus grande fierté.","Ses oreilles pivotent vers un bruit imperceptible. Un instant plus tard, tu entends à ton tour la barque heurter doucement le quai.","Le putois dresse la queue et l’ombre recule de trois pas. Tu souris en imaginant la tête de ton professeur de défense.","Ses incisives entament la corde qui te retient. Brin après brin, une liberté que tu croyais hors de portée devient possible.","Le renard regarde derrière lui avant de disparaître dans la haie. À l’endroit exact où sa queue s’efface, tu découvres un passage.","Il se place entre toi et la porte, les pattes bien ancrées. À ton premier mot, il recule juste assez pour te laisser décider qui peut entrer.","Il se pose sur le manche de la bêche en plein hiver. Tu te souviens des mains qui plantaient déjà les fleurs du printemps.","Dans la neige épaisse, un museau humide vient toucher ta joue. Quelqu’un a continué à te chercher après la tombée du jour.","Il charge le mur de ronces qui barrait la route. Sur ses soies argentées brillent quelques mûres intactes.","Il bondit au-dessus de la cascade. Dans le fracas de l’eau, tu reconnais le ruisseau où tout a commencé.","Sa queue vibre et trace un cercle dans la poussière. Pour la première fois, la limite que tu as posée devient visible.","De ses doigts agiles, il défait le nœud du vieux paquet. Un parfum de papier et de sucre s’en échappe.","La taupe pousse une motte de terre à tes pieds. Dans le noir, elle a retrouvé son chemin au simple toucher des racines.","Une gueule puissante saisit ta manche avec une infinie douceur. Le courant peut tirer aussi fort qu’il veut, la rive se rapproche.","Lovée sur une pierre, la vipère recueille les derniers rayons du soir. Elle en a gardé assez pour réchauffer ta main.","Le vison disparaît sous la glace. Tu retiens ton souffle jusqu’à ce qu’un museau luisant surgisse sur la rive opposée.","Il aboie au pied de la plus haute armure du château. Le heaume bascule, et la chose qui s’y cachait prend la fuite.","La biche s’arrête au bord du sentier et se retourne. Elle attend que tu la reconnaisses avant de faire un pas de plus.","Le buffle baisse ses cornes. Autour de lui, la poussière dessine les silhouettes serrées de tous ceux qui ont un jour fait bloc avec toi.","Le cerf se dresse entre le lac et toi. Dans les branches de sa ramure, la lune se partage en cent éclats d’argent.","Elle lance un cri que tu ne peux entendre. En retour, les voûtes du souterrain se dessinent dans les airs, jusqu’à la sortie.","Depuis son muret, la chevêche te dévisage avec un sérieux désarmant. Tu songes à votre premier secret, confié sous serment à un oiseau.","Un appel descend du clocher et une réponse monte du parc. Tu te rappelles les nuits où vous communiquiez ainsi après le couvre-feu.","Son grand visage rond s’incline vers la neige. Sous l’épaisseur du silence, elle a entendu la vie remuer.","Le cobra déploie son capuchon, lentement, à hauteur de tes yeux. Ta voix retrouve la fermeté nécessaire pour prononcer un seul mot. Assez.","Sa trompe explore doucement les lignes de ta paume. Tu as grandi, changé de voix, changé de visage. Il t’a reconnu au premier souffle.","Dans le bec du grand corbeau, un morceau de parchemin plié en quatre. Tu reconnais ton écriture avant même de lire la promesse.","Deux aigrettes se découpent sur la lune. Du haut de la tour, le grand-duc ouvre les yeux et toutes les ombres de la cour se font petites.","Le guépard s’élance. Entre le moment où tu prononces ton vœu et celui où tu te décides à le suivre, il a déjà traversé la plaine.","À travers la bourrasque, le harfang arrive les serres vides. Cette fois, la seule nouvelle que tu attendais était son retour.","Un rire rauque fend le silence solennel. C’est exactement ce qu’il te fallait pour briser la terreur qui te tenait immobile.","L’impala s’élève au-dessus des hautes herbes. Tout là-haut, l’espace d’un bond, tu vois combien l’horizon est vaste.","Une patte pend au-dessus de ta tête. Sur la branche où personne n’avait pensé à regarder, le léopard veillait depuis le début.","Le lion inspire et tu sens la vibration dans tes côtes avant d’entendre son rugissement. Ta propre voix s’y mêle sans trembler.","D’un mouvement d’épaule, la lionne ramène les plus jeunes derrière elle. Tu reconnais ce geste pour l’avoir reçu, puis appris.","Le lynx tourne une oreille vers le bois. Entre deux arbres, tu distingues enfin la silhouette de la personne qui n’osait pas vous rejoindre.","Une nageoire fend la mer sombre. L’orque reprend le court appel que vous êtes seuls à connaître et les profondeurs te répondent.","Ses longues cornes tracent deux lignes parallèles dans l’air brûlant. Tu les suis jusqu’à l’endroit où la pierre garde encore un peu de fraîcheur.","L’ours noir grimpe à l’arbre avec une facilité surprenante. Sur la plus grosse branche, il te réserve la place d’où l’on voit le mieux les étoiles.","La glace cède sous ses pattes. Sans perdre son élan, l’ours polaire se met à nager et t’apprend une autre façon d’avancer.","Il ouvre sa roue et cent yeux de lumière s’allument. Tu fais un pas au centre de la pièce et, pour une fois, tu apprécies qu’on te regarde.","Un sifflement bref revient à intervalles réguliers. Dans le noir, tu règles tes pas sur ce petit appel qui ne t’abandonne jamais.","Une tête ronde émerge entre les vagues. Le phoque roule sur le dos et tu te souviens du jour où tu as appris à faire la planche.","Le python enroule ses anneaux autour d’une poutre qui menace de céder. Chacun a le temps de passer avant qu’il ne desserre son étreinte.","Sous la surface calme, le requin change brusquement de cap. Il a perçu le frémissement de ta peur et vient se placer entre elle et toi.","Sa corne fend la brume tandis qu’un petit oiseau accompagne sa marche. Tu te souviens de la première fois où quelqu’un de bien plus fort a ralenti pour toi.","Les rayures du tigre se détachent une à une des barreaux de l’ombre. Quand il avance, la cage disparaît.","La tigresse traverse la rivière sans quitter des yeux la rive où tu l’attends. À peine sortie de l’eau, elle te couvre d’une pluie d’étincelles.","Il tourne longuement au-dessus des ruines avant de gagner les hauteurs. De là, tu aperçois les premières pousses entre les pierres.","L’Augurey pousse une plainte grave. Tu lèves le visage et les premières gouttes tombent enfin sur le jardin desséché.","Le Botruc enlace ta baguette de ses longs doigts. Contre ta paume, le bois taillé depuis des années frémit comme une branche au printemps.","L’Abraxan déploie ses ailes immenses au-dessus de la cour. Une seule plume suffit à abriter de la pluie deux enfants serrés l’un contre l’autre.","Le Granian bat des ailes et le château disparaît sous les nuages. Tu retrouves le vertige délicieux de ton premier décollage.","Deux mains soyeuses apparaissent dans le vide, déjà prêtes à te rattraper. La Demiguise avait vu venir ta chute avant même ton premier faux pas.","Le dragon entrouvre ses ailes sur un trésor jalousement gardé. Au milieu des pièces d’argent repose un objet sans valeur dont toi seul connais l’histoire.","Une étincelle court le long de sa corne. L’Éruptif baisse la tête et, avec une délicatesse invraisemblable, pousse ta baguette jusqu’à tes doigts.","Tu t’inclines devant l’Hippogriffe. Le temps s’étire jusqu’à ce qu’à son tour il courbe la nuque, et tu sens ce que vaut une confiance librement accordée.","Une crinière d’algues remonte du fond du loch. À ton appel, le Kelpy abandonne le large et vient briser le reflet qui te retenait au bord de l’eau.","Sa corne effleure le givre qui gagne ta manche. Dans le silence de la clairière, tu entends distinctement le premier battement de ton cœur apaisé.","Le Niffleur fouille sa poche et en sort une petite pièce cabossée. Tu l’avais gardée du premier salaire avec lequel tu avais pu faire un cadeau.","L’Occamy tient d’abord dans le creux de ta main. Quand tu ouvres les doigts, il grandit jusqu’à remplir de ses ailes la salle où tu te sentais si petit.","Trois têtes se penchent sur ton souvenir. L’une observe ce qui s’est passé, l’autre ce qui aurait pu être. La dernière te regarde, toi, aujourd’hui.","Une salamandre danse parmi les braises de la cheminée éteinte. Tu souffles sur elle et le feu reprend, avec toutes les voix qui l’entouraient jadis.","Le Sombral plie ses ailes et s’agenouille à tes côtés. Tu prononces un nom que tu évitais depuis longtemps. Cette fois, le souvenir qui vient est heureux.","Un éclair découpe le ciel au-dessus des tours. Dans le battement des ailes de l’Oiseau-Tonnerre, tu retrouves le bruit de vos courses sous l’orage et cette main qui refusait de lâcher la tienne.","Une braise roule hors des cendres. Tu tends la main pour l’abriter du vent. Lorsque le Phénix ouvre les ailes, c’est toi qui te trouves à l’abri.","Le Qilin s’approche à petits pas. Son regard s’attarde sur un souvenir que tu jugeais insignifiant, le jour où tu as fait preuve de bonté sans que personne ne le sache.","Sous les eaux du lac, une pierre s’allume au front du Serpent cornu. Tu lui confies tout bas la question qui te hante. Dans sa lumière, tu trouves enfin le courage d’écouter la réponse.","Le Zouwu bondit et l’espace se plisse sous ses pattes. Un seul pas te sépare désormais de la cuisine où quelqu’un vient de rire. Tu avais traversé des années pour retrouver cette seconde."]
const $=q=>document.querySelector(q),view=$('#patronus'),button=$('#patronus .invoke'),spirit=$('#patronus .spirit'),caption=$('.patronus-copy'),rite=$('.p46-rite'),mini=$('.patronus-mini'),event=$('#patEvent'),verse=$('.p46-verse'),skip=$('.p46-skip'),story=$('.pat-story')
let key='revelio.patronus.v1'
const calm=matchMedia('(prefers-reduced-motion:reduce)')
const lines=[
 ['Le Prisonnier d’Azkaban, sur la rive','De l’autre côté du lac, une silhouette lève sa baguette. Et si c’était toi ?',4],
 ['Les Reliques de la Mort, dans la forêt','Une biche d’argent surgit entre les arbres. Même dans la nuit, un Patronus peut montrer le chemin.',4.9],
 ['Revelio, la galerie','Le froid te mord les doigts. Retrouve cette voix, ce rire, cette seconde où tu te savais en sécurité.',4.7],
 ['','Spero Patronum !',1.7]
]
const AURA={commun:'190,222,255',inhabituel:'128,229,206','très rare':'245,207,130',exceptionnel:'214,173,255'},PCT={commun:75,inhabituel:20,'très rare':4,exceptionnel:1},ODDS={commun:'Trois tirages sur quatre',inhabituel:'Un tirage sur cinq','très rare':'Un tirage sur vingt-cinq',exceptionnel:'Un tirage sur cent'}
let chosen,stamp
/* avec le serveur, l'animal vient de la fiche ; en démonstration, du navigateur */
function recall(){
 if(window.PONT){const s=window.spiritNow46();chosen=s?animals.find(a=>a[1]===s.name):null;stamp=s?.date;return}
 try{const saved=JSON.parse(localStorage.getItem(key));chosen=animals.find(a=>a[0]===saved?.id);stamp=saved?.date}catch{}
}
recall()
function draw(){
 const n=Math.random()*100,r=n<75?'commun':n<95?'inhabituel':n<99?'très rare':'exceptionnel'
 const group=animals.filter(a=>a[2]===r)
 return group[Math.floor(Math.random()*group.length)]
}

/* ---------- la scène : la clairière, la brume, la lumière ---------- */
const sceneEl=$('.p46-scene'),frost=$('.p46-frost'),wandBox=$('.p46-wand'),cv=sceneEl.querySelector('canvas'),C=cv.getContext('2d')
document.body.append(sceneEl,verse,skip)
const cl=x=>Math.max(0,Math.min(1,x)),mix=(a,b,k)=>a+(b-a)*k,ease=x=>(x=cl(x),x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2),out=x=>1-Math.pow(1-cl(x),3),win=(t,a,b,f=.6)=>cl((t-a)/f)*cl((b-t)/f)
let vw=0,vh=0,phone=false,px=0,py=0,now=0,mode='idle',t0=0,charge=0,holding=false
const cur={x:.67,zoom:1,light:0,dark:.3,cold:0,wand:0},sparks=[],mouse={x:0,y:0,tx:0,ty:0}
const images={}
function load(file){return images[file]??=(()=>{const o={img:new Image(),ok:false};o.img.src='patronus/'+file;o.ready=o.img.decode().then(()=>{
 const s=document.createElement('canvas');s.width=s.height=38;const w=s.getContext('2d');w.imageSmoothingQuality='high';w.drawImage(o.img,7,7,24,24)
 const s2=document.createElement('canvas');s2.width=s2.height=38;const w2=s2.getContext('2d');for(const[i,j,a]of[[0,0,1],[2,0,.5],[-2,0,.33],[0,2,.25],[0,-2,.2],[1.5,1.5,.17],[-1.5,1.5,.14],[1.5,-1.5,.125],[-1.5,-1.5,.11]]){w2.globalAlpha=a;w2.drawImage(s,i,j)}
 const g=document.createElement('canvas');g.width=g.height=200;const x=g.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(s2,0,0,200,200);o.halo=g
 const q=document.createElement('canvas');q.width=q.height=100;const y=q.getContext('2d',{willReadFrequently:true});y.drawImage(o.img,0,0,100,100)
 o.pts=[];try{const d=y.getImageData(0,0,100,100).data;for(let i=0;i<1e4;i++)if(d[i*4+3]>110)o.pts.push([(i%100)/100-.5,(i/100|0)/100-.5,d[i*4]/255])}catch{}
 o.ok=true}).catch(()=>{});return o})()}
function resize(){
 vw=innerWidth;vh=innerHeight;phone=vw<=900
 const dpr=Math.min(devicePixelRatio||1,1.5);cv.width=vw*dpr;cv.height=vh*dpr;C.setTransform(dpr,0,0,dpr,0,0)
 const h=phone?Math.max(vh*.66,vw*1.05):Math.max(vh,vw*.48);sceneEl.style.setProperty('--h',h+'px');resize.h=h
}
function glow(x,y,r,a,rgb,core=1){if(a<=.004||r<=1)return;const g=C.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,255,255,'+cl(a*core)+')');g.addColorStop(.1,'rgba('+rgb+','+cl(a*.85)+')');g.addColorStop(.38,'rgba('+rgb+','+a*.22+')');g.addColorStop(1,'rgba('+rgb+',0)');C.fillStyle=g;C.fillRect(x-r,y-r,r*2,r*2)}
const GOLD='255,205,128',BLUE='188,224,255'
const veil=document.createElement('canvas'),V=veil.getContext('2d');veil.width=960;veil.height=800
// une forme argentée, nette ; « wave » ne sert qu'à la faire naître de la lumière
function ghost(o,x,y,size,a,wave,rgb,flip){
 if(!o?.ok||a<=.004)return
 C.save();C.translate(x,y);if(flip)C.scale(-1,1)
 C.globalCompositeOperation='lighter';C.imageSmoothingEnabled=true
 let src=o.img
 if(wave>=.2){const k=800/size;V.clearRect(0,0,960,800);for(let y=0;y<800;y+=4){const u=y/800,d=(Math.sin(u*9+now*1.7)+Math.sin(u*23-now*2.3)*.35)*wave*k;V.drawImage(o.img,0,y,800,4,80+d,y,800,4)}src=veil}
 const put=(m,dx)=>src===veil?C.drawImage(veil,-size*.6*m+dx,-size/2*m,size*1.2*m,size*m):C.drawImage(src,-size/2*m+dx,-size/2*m,size*m,size*m)
 C.globalCompositeOperation='source-over';C.globalAlpha=a;put(1,0)
 C.restore();C.globalAlpha=1
}
function motes(dt,rgb){
 for(let i=sparks.length;i--;){const b=sparks[i];b.a+=dt;if(b.a>=b.l){sparks.splice(i,1);continue}
 if(b.to){const k=dt*b.pull;b.vx+=(b.to[0]-b.x)*k;b.vy+=(b.to[1]-b.y)*k;b.vx*=1-dt*2.4;b.vy*=1-dt*2.4}else{const d=Math.exp(-dt*b.drag);b.vx=b.vx*d+Math.sin(now*1.4+b.s)*b.w*dt;b.vy=b.vy*d-b.up*dt}
 b.x+=b.vx*dt;b.y+=b.vy*dt
 const q=b.a/b.l,al=Math.min(1,q*6)*Math.pow(1-q,1.2)*b.o
 C.fillStyle='rgba('+(b.c||rgb)+','+al*.22+')';C.beginPath();C.arc(b.x,b.y,b.r*3.2,0,7);C.fill()
 C.fillStyle='rgba(255,253,246,'+al+')';C.beginPath();C.arc(b.x,b.y,b.r,0,7);C.fill()}
}
const puff=(x,y,v,l,r,c,o=1,up=10)=>{const a=Math.random()*6.283,s=v*Math.sqrt(Math.random());sparks.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:l*(.5+Math.random()),a:0,r:r*(.4+Math.random()),c,o,up,w:26,drag:1.1,s:Math.random()*9})}

/* l'apparition : rubans et poussière d'argent qui dessinent l'animal */
let swarm=null
function brew(o,tip){
 const n=phone?2200:4600,p=o.pts||[];if(!p.length)return null
 return{bits:Array.from({length:n},()=>{const q=p[Math.random()*p.length|0],an=Math.random()*6.283,r=.25+Math.random()*.55;return{x:q[0]+(Math.random()-.5)*.01,y:q[1]+(Math.random()-.5)*.01,b:q[2],d:Math.random()*.85+(1-(q[1]+.5))*.3,ax:Math.cos(an)*r,ay:Math.sin(an)*r-.25,s:1+Math.random()*1.7}}),
 rib:Array.from({length:7},(_,i)=>{const q=p[Math.random()*p.length|0],an=i/7*6.283+.4;return{x:q[0],y:q[1],ax:Math.cos(an)*.72,ay:Math.sin(an)*.55-.15,d:i*.09}})}
}
const bez=(a,b,c,k)=>{const m=1-k;return m*m*a+2*m*k*b+k*k*c}
function weave(t,tip,x,y,size,rgb){
 C.globalCompositeOperation='lighter'
 for(const r of swarm.rib){
 const k=(t-r.d)/1.7;if(k<=0||k>=1.5)continue
 for(let i=0;i<22;i++){const a=ease(cl(k-i*.017)),b=ease(cl(k-(i+1)*.017));if(a===b)continue;const f=Math.pow(1-i/22,1.6)*cl((1.5-k)*3)
 const X=q=>bez(tip[0],x+r.ax*size,x+r.x*size,q),Y=q=>bez(tip[1],y+r.ay*size,y+r.y*size,q)
 for(const[w,al,col]of[[16,.12,rgb],[5,.4,rgb],[1.8,.9,'255,255,255']]){C.strokeStyle='rgba('+col+','+al*f+')';C.lineWidth=w*(.3+f*.7);C.beginPath();C.moveTo(X(a),Y(a));C.lineTo(X(b),Y(b));C.stroke()}}
 }
 const fade=1-ease((t-2.5)/1.1)
 if(fade<=0)return
 for(const col of[0,1]){C.fillStyle=col?'rgba(255,255,255,'+.8*fade+')':'rgba('+rgb+','+.6*fade+')'
 for(let i=col;i<swarm.bits.length;i+=2){const b=swarm.bits[i],k=(t-.1-b.d)/1.45;if(k<=0)continue;const q=ease(k)
 const w=(1-q)*.03*size,X=bez(tip[0],x+b.ax*size,x+b.x*size,q)+Math.sin(now*3+i)*w*.4,Y=bez(tip[1],y+b.ay*size,y+b.y*size,q)+Math.cos(now*2.6+i)*w*.4,s=b.s*(.8+b.b*.7)
 C.fillRect(X,Y,s,s)}}
}

let teaser=null,wandKey=''
function dressWand(){
 let raw='';raw=JSON.stringify(window.wandNow46()||'')
 if(raw===wandKey)return;wandKey=raw;wandBox.replaceChildren();const box=window.sealedRod46?.();if(box)wandBox.append(box)
}
function frame(ms){
 requestAnimationFrame(frame)
 if(!view.classList.contains('active')||document.hidden){now=0;return}
 const n=ms/1000,dt=now?Math.max(0,Math.min(.05,n-now)):.016;now=n
 if(innerWidth!==vw||innerHeight!==vh)resize()
 const locked=view.classList.contains('locked'),t=now-t0,still=calm.matches
 let goal={x:phone?.5:.67,zoom:1,light:0,dark:.28,cold:0,wand:0},aura=chosen?AURA[chosen[2]]:BLUE,slow=1.6
 if(locked)goal.dark=.36
 else if(mode==='idle'){goal.wand=1;goal.dark=mix(.36,.12,charge);goal.light=charge*.38;goal.zoom=1+charge*.06;slow=holding?5:2}
 else if(mode==='cast'){const T=t;goal.x=.5;goal.wand=1;goal.zoom=1.1;goal.dark=.5;goal.cold=.35
 if(T>4&&T<8.9){goal.light=.22;goal.dark=.34}
 if(T>=8.9){goal.cold=1;goal.dark=.74;goal.light=0}if(T>13.6){goal.cold=.55;goal.dark=.6;goal.light=.12;goal.zoom=1.16}}
 else if(mode==='born'){goal.x=.5;goal.zoom=1.02;goal.dark=t<.25?0:t<1.7?.5:.16;goal.light=t<.25?1:t<1.7?.16:t<2.6?1:.75;slow=t<.25?14:t<1.7?3:2.6;goal.wand=t<1.5?1:0}
 else if(mode==='shown'){goal.dark=.2;goal.light=.62;slow=1.9}
 for(const k in goal)cur[k]+=(goal[k]-cur[k])*(still?1:1-Math.exp(-dt*(k==='x'?2.1:k==='wand'?3:slow)))
 mouse.x+=(mouse.tx-mouse.x)*.05;mouse.y+=(mouse.ty-mouse.y)*.05
 const h=resize.h,w=h*2400/896,z=cur.zoom,drift=still?0:1
 px=vw*cur.x;py=phone?h*.4:vh*.44
 const X=px-w*.49+mouse.x*-9*drift,Y=(phone?0:(vh-h)*.35)+mouse.y*-5*drift,tf='translate3d('+Math.min(0,Math.max(vw-w,X))+'px,'+Math.min(0,Y)+'px,0) scale('+z+')'
 frost.style.opacity=cur.cold
 C.globalCompositeOperation='source-over';C.globalAlpha=1;C.clearRect(0,0,vw,vh)
 const size=phone?Math.min(vw*.84,h*.74):Math.min(vh*.72,vw*(vw<1181?.43:.48)),bob=still?0:Math.sin(now*.8)*size*.007
 // écran verrouillé : des formes passent dans la brume
 if(locked){
 if(!teaser||now-teaser.t>6.4){const a=animals[Math.random()*animals.length|0];teaser={t:now,o:load(a[0]),y:(Math.random()-.5)*.08,d:Math.random()<.5?-1:1}}
 const k=(now-teaser.t)/6.4,a=still?.3:Math.pow(Math.sin(cl(k)*Math.PI),1.4)*.62,s=size*.62
 if(teaser.o.ok){const x=px+(still?0:(k-.5)*size*.3*teaser.d),y=py+teaser.y*size
 glow(x,y,s*.8,a*.12,BLUE,0);C.globalCompositeOperation='lighter';C.globalAlpha=a*.5;C.drawImage(teaser.o.img,x-s/2,y-s/2,s,s);C.globalAlpha=1}
 }
 // la baguette du personnage, la pointe au centre de la clairière
 const tip=[px+(phone?0:-size*.02),mix(phone?h*.52:vh*.5,phone?h*.46:vh*.45,mode==='idle'?charge:1)],shake=holding&&!still?charge*2.6:0
 tip[0]+=(Math.random()-.5)*shake;tip[1]+=(Math.random()-.5)*shake
 const box=wandBox.firstChild;wandBox.style.opacity=locked||mode==='shown'?Math.min(cur.wand,.0+cur.wand*.4):cur.wand
 if(box){const W=phone?h*1.12:vh*1.12;box.style.width=W+'px';const ox=+box.dataset.x,oy=+box.dataset.y;box.style.transformOrigin=ox+'% '+oy+'%';box.style.transform='translate('+(tip[0]-W*ox/100)+'px,'+(tip[1]-W*parseFloat(box.style.getPropertyValue('--grip58'))/260*oy/100)+'px) rotate('+(phone?-66:-58)+'deg)'}
 if(!locked&&mode==='idle'){
 C.globalCompositeOperation='lighter';const f=still?1:1+.08*Math.sin(now*2.6)
 C.globalCompositeOperation='lighter'
 glow(tip[0],tip[1],size*(.10+.34*charge)*f,(.62+.38*charge)*cur.wand,GOLD)
 glow(tip[0],tip[1],size*(.3+.6*charge),.16+.3*charge,GOLD,.25)
 C.globalCompositeOperation='source-over'
 if(!still&&Math.random()<dt*(5+charge*110)){const an=Math.random()*6.283,r=size*(.3+Math.random()*.42);sparks.push({x:tip[0]+Math.cos(an)*r,y:tip[1]+Math.sin(an)*r,vx:-Math.sin(an)*60,vy:Math.cos(an)*60,to:holding?tip:null,pull:7,l:holding?1.1:2.6,a:0,r:1.1+Math.random(),o:holding?1:.6,c:GOLD,up:7,w:20,drag:.6,s:an})}
 }
 if(mode==='cast'){
 C.globalCompositeOperation='lighter'
 // 1 · sur l'autre rive
 const a1=win(t,.6,4.3,1.1),fx=px+size*.13,fy=py+size*.17;glow(fx,fy,size*.22*(1+.1*Math.sin(now*3)),a1*.95,BLUE);glow(fx,fy,size*.7,a1*.3,BLUE,.1)
 // 2 · la biche entre les arbres
 const doe=load('biche.webp'),k=(t-4)/4.9;if(k>0&&k<1){const a=win(k,0,1,.2),s=size*.34,x=px+mix(size*-.62,size*.62,k),y=py+size*.13-Math.abs(Math.sin(k*13))*size*.035;glow(x,y,s*1.3,a*.4,BLUE,.1);ghost(doe,x,y,s,a*.95,0,BLUE);if(!still&&Math.random()<dt*26)puff(x-s*.2,y,18,1.3,1.1,BLUE,.8)}
 // 3 · le froid : la flamme du souvenir faiblit, puis reprend
 const ember=t<8.9?.5:t<13.6?mix(.42,.12,cl((t-8.9)/2.4))+.1*Math.sin(now*9)*cl((t-10)/2):mix(.2,1,ease((t-13.6)/1.6))
 glow(tip[0],tip[1],size*(.05+.17*ember),cl(ember+.15),GOLD);glow(tip[0],tip[1],size*.5*ember,ember*.3,GOLD,.2)
 if(t>13.6&&!still)for(let i=0;i<90*dt;i++){const an=Math.random()*6.283,r=size*(.25+Math.random()*.3);sparks.push({x:tip[0]+Math.cos(an)*r,y:tip[1]+Math.sin(an)*r,vx:0,vy:0,to:tip,pull:13,l:.8,a:0,r:1.3,o:1,c:GOLD,s:an})}
 if(t>=15.3){birth();return}
 }
 const o=chosen&&images[chosen[0]]
 if(mode==='born'){
 C.globalCompositeOperation='lighter'
 const boom=Math.exp(-t*3.4);glow(tip[0],tip[1],Math.max(vw,vh)*(.25+.55*out(t/.7)),boom,aura);glow(tip[0],tip[1],size*.2,cl(2.3-t),aura)
 if(t<1.2){const k=t/1.2;C.lineWidth=2;for(const[lw,m]of[[60,.08],[24,.14],[2,.5]]){C.strokeStyle='rgba('+aura+','+m*Math.pow(1-k,2)+')';C.lineWidth=lw*(1.05-k);C.beginPath();C.arc(tip[0],tip[1],out(k)*vw*.6,0,7);C.stroke()}}
 const form=ease((t-1.15)/1.5),smoke=1-out((t-1.1)/1.9),s=size*mix(.93,1,out((t-1.7)/1.7))
 glow(px,py+bob,size*.95,Math.exp(-Math.pow((t-2.5)*2.4,2))*.3,aura,0)
 if(o?.ok&&!still){const k=ease((t-.15)/1.5),a=cl(t/.5)*(1-ease((t-1.7)/1.2)),hs=size*mix(.16,1.25,k),hx=mix(tip[0],px,k),hy=mix(tip[1],py+bob,k)-Math.sin(k*Math.PI)*size*.1;C.globalAlpha=a*.1;C.save();C.translate(hx,hy);C.rotate((1-k)*-1.1);C.drawImage(o.halo,-hs*.8,-hs*.8,hs*1.6,hs*1.6);C.restore();C.globalAlpha=1}
 if(swarm&&!still)weave(t,tip,px,py+bob,s,aura)
 ghost(o,px,py+bob,s,form,still?0:smoke*size*.07,aura)
 if(t>3.7){mode='shown';t0=now;tell()}
 }
 if(mode==='shown'&&o){
 const x=px+mouse.x*13*drift,y=py+bob+mouse.y*8*drift
 ghost(o,x,y,size,1,0,aura)
 }
 if(!still&&mode!=='shown'&&Math.random()<dt*7)puff(Math.random()*vw,vh*(.35+Math.random()*.6),9,5,.9,locked||mode==='idle'?BLUE:aura,.45,4)
 C.globalCompositeOperation='lighter';motes(dt,aura);C.globalCompositeOperation='source-over'
}

/* ---------- le parcours ---------- */
const hum=(f,d)=>tune.s||tone(f,d)
const song=(v,g)=>music('invocation',v,g)
function tell(){
 song(0,5)
 const [file,name,rarity]=chosen,pct=PCT[rarity]||75
 view.classList.remove('casting');view.classList.add('revealed');view.dataset.rarity=rarity
 caption.style.setProperty('--aura','rgb('+AURA[rarity]+')')
 rite.hidden=true;caption.hidden=false;verse.hidden=skip.hidden=true
 spirit.src='patronus/'+file;spirit.alt='Patronus : '+name;spirit.hidden=false
 const h=caption.querySelector('h3');let n=0;h.setAttribute('aria-label',name)
 h.innerHTML=name.split(' ').map(x=>'<span aria-hidden="true">'+[...x].map(c=>'<i style="--n:'+n+++'">'+c+'</i>').join('')+'</span>').join(' ')
 let en=caption.querySelector('.p46-en');if(!en){en=document.createElement('p');en.className='p46-en';en.lang='en';h.after(en)}
 const english=chosen[3]||name;en.innerHTML='<b aria-hidden="true">EN</b><span></span>';en.lastChild.textContent=english;en.classList.toggle('long',english.length>14)
 h.classList.toggle('long',name.length>16);h.classList.toggle('short',name.length<9)
 story.textContent=scenes[animals.indexOf(chosen)]
 caption.querySelector('.p46-ring').style.setProperty('--v',Math.max(.03,pct/100));caption.querySelector('.p46-ring b').innerHTML=pct+'<i>%</i>'
 caption.querySelector('.p46-rare strong').textContent='Patronus '+rarity;caption.querySelector('.p46-rare small').textContent=ODDS[rarity]+(stamp?'. Invoqué le '+stamp+'.':'.')
 mini.innerHTML='<img alt="" src="patronus/'+file+'"><div><small>Patronus</small><strong>'+name+'</strong><small>'+rarity+'</small></div>'
 event.hidden=false;event.innerHTML='<time></time><h3>Patronus invoqué</h3><p>'+name+' · '+rarity+'</p>';event.querySelector('time').textContent=stamp
 window.rememberSpirit(name,rarity,stamp)
}
const hint=()=>{button.querySelector('b').textContent='Maintiens le souvenir';button.querySelector('small').textContent='Garde le doigt ou la souris appuyé 4 secondes'}
const startMini=mini.innerHTML
window.resetSpirit22=()=>{song(0,.5);chosen=stamp=null;mini.innerHTML=startMini;spirit.hidden=caption.hidden=event.hidden=true;spirit.removeAttribute('src');spirit.alt='';rite.hidden=false;view.classList.remove('revealed','casting');mode='idle';charge=0;hint()}
window.seatSpirit46=k=>{
 resetSpirit22();key=k
 recall()
 if(chosen){load(chosen[0]).ready.then(()=>t0=now);mode='shown';tell()}
 dressWand()
}
function birth(){
 mode='born';t0=now;song(.8,.2);verse.hidden=true;view.classList.remove('spoken');swarm=brew(images[chosen[0]]||{},null);hum(760,.9)
 const o=images[chosen[0]];for(let i=0;i<(calm.matches?0:phone?70:150);i++)puff(px,py,520,1.9,1.6,AURA[chosen[2]],1,-20)
 if(!o?.ok){o?.ready.then(()=>{if(mode==='born'){swarm=brew(o,null);t0=now}})}
}
async function cast(){
 if(!(chosen||window.canCast())||view.classList.contains('casting')||(!chosen&&window.guest48?.()))return
 if(!chosen&&window.PONT){
 view.classList.add('casting')
 try{const r=await PONT.spirit();chosen=animals.find(a=>a[1]===r.patronus);if(!chosen)throw Error('Ce Patronus n’a pas encore son image.');stamp=new Date().toLocaleDateString('fr-FR',{dateStyle:'long'})}catch(e){view.classList.remove('casting');chosen=null;song(0,.9);return notify(e.message,1)}
 }
 if(!chosen){
 chosen=window.destined46?.()||draw();stamp=new Date().toLocaleDateString('fr-FR',{dateStyle:'long'})
 try{localStorage.setItem(key,JSON.stringify({id:chosen[0],date:stamp}))}catch{}
 }
 load(chosen[0]);load('biche.webp')
 view.classList.remove('revealed');view.classList.add('casting');rite.hidden=caption.hidden=spirit.hidden=true
 scrollTo({top:0,behavior:'instant'})
 if(calm.matches){await load(chosen[0]).ready;mode='shown';t0=now;tell();caption.querySelector('.copy-patronus').focus({preventScroll:true});return}
 dressWand();mode='cast';t0=now;song(.45,.6);charge=0;holding=false;skip.hidden=false;skip.focus({preventScroll:true,focusVisible:false});hum(260,1)
 let at=0
 for(const [i,[title,line,len]] of lines.entries()){
 const due=at;at+=len
 await until(due);if(mode!=='cast')return
 if(i===2)song(.2,2.4);if(i===3)song(.75,1.6)
 verse.hidden=false;verse.classList.toggle('shout',i===3);verse.innerHTML=(title?'<small>'+title+'</small>':'')+'<p>'+line+'</p>';hum([330,392,196,587][i],.5)
 await until(at-(i<3?.45:.1));if(mode!=='cast')return
 verse.firstElementChild&&verse.classList.add('gone');await until(at-.02);verse.classList.remove('gone')
 }
}
const until=s=>new Promise(done=>{const look=()=>mode!=='cast'||now-t0>=s?done():setTimeout(look,40);look()})
skip.onclick=()=>{if(mode==='cast'){birth()}else if(mode==='born'){mode='shown';t0=now;tell()}caption.hidden||caption.querySelector('.copy-patronus').focus({preventScroll:true,focusVisible:false})}
let held=null
const arc=button.querySelector('.arc')
function begin(e){
 if(!window.canCast()||held||chosen||mode!=='idle'||e.button>0||e.isPrimary===false)return
 if(e.pointerId!=null)button.setPointerCapture(e.pointerId)
 held={start:performance.now(),id:e.pointerId};holding=true;song(.45,4);view.classList.add('charging');tick()
}
function tick(){
 if(!held)return
 const p=cl((performance.now()-held.start)/4000);charge=p;arc.style.strokeDashoffset=1-p
 button.querySelector('small').textContent=p<1?'Ne lâche pas…':'';if(p===1){button.querySelector('b').textContent='Relâche pour invoquer'}
 if(p<1)requestAnimationFrame(tick)
}
function end(e,abort=false){
 if(!held||(!abort&&held.id!==e.pointerId))return
 const ok=!abort&&performance.now()-held.start>=4000&&view.classList.contains('active')
 held=null;holding=false;view.classList.remove('charging');arc.style.strokeDashoffset=1;hint()
 if(ok)cast();else{song(0,.9);const from=charge,s=performance.now(),fall=()=>{if(holding||mode!=='idle')return;const k=(performance.now()-s)/700;charge=from*(1-cl(k));if(k<1)requestAnimationFrame(fall)};fall()}
}
button.onpointerdown=begin;button.onpointerup=e=>end(e);button.onlostpointercapture=button.onpointercancel=e=>end(e,true);button.oncontextmenu=e=>e.preventDefault()
addEventListener('blur',e=>end(e,true))
button.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)begin(e)}}
button.onkeyup=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();end(e)}}
button.onblur=e=>{if(held&&held.id==null)end(e,true)}
$('.p46-again').onclick=()=>cast()
$('.rv-id').onclick=()=>$('.nav-btn[data-view="identity"]').click()
const sheet=()=>({nom:chosen[1],img:'patronus/'+chosen[0],tag:'Patronus '+chosen[2],texte:story.textContent,phrase:story.textContent.match(/^.*?[.!?…](?=\s|$)/)?.[0]||story.textContent,rarity:chosen[2],pct:PCT[chosen[2]]||75})
{const copy=$('.copy-patronus'),look=document.createElement('button');look.type='button';look.className='w46-link';look.textContent='Voir le rendu sur le forum'
 copy.textContent='Copier pour le RP';copy.onclick=()=>copy46(copy,'patronus',sheet())();look.onclick=()=>post46('patronus',sheet());copy.after(look)}
addEventListener('pointermove',e=>{mouse.tx=e.clientX/innerWidth*2-1;mouse.ty=e.clientY/innerHeight*2-1},{passive:true})
// quitter la page pendant le rituel : on retrouve directement le résultat
new MutationObserver(()=>{const on=view.classList.contains('active');if(on){dressWand();if(soundOn&&!view.classList.contains('locked'))ring('invocation')}else if(view.classList.contains('casting')&&chosen){mode='shown';t0=now;tell()}}).observe(view,{attributes:true,attributeFilter:['class']})
hint();resize();if(chosen){load(chosen[0]).ready.then(()=>t0=now);mode='shown';tell()}
dressWand();requestAnimationFrame(frame)
if(location.hash==='#patronus')showView('patronus')
})()
