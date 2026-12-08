/* Tapisserie des Lignées pour le forum Revelio : s'affiche dans <div id="rv-tapisserie"></div>, isolée du CSS du forum (Shadow DOM). */
(function(){
var host=document.getElementById('rv-tapisserie');if(!host||host.shadowRoot)return;
if(!document.getElementById('rv-tap-fonts')){var l=document.createElement('link');l.id='rv-tap-fonts';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Lora:ital@1&family=Poppins:wght@400;500;600&display=swap';document.head.appendChild(l);}
var root=host.attachShadow({mode:'open'});
root.innerHTML='<style>'+"\n/* VOICE the forum's own: black parchment, gold thread, quiet ceremony\n   IDEA the family tapestry: lives as gold threads on dark wool, gridlines like warp threads\n   PICTURE the tapestry itself, with the glowing birth window crossing every life line\n   COLOUR near-black #0b0a08, gold #dcbd74, cream ink; green/amber/grey only for possible, to validate, impossible\n   TYPE Cinzel titles, Lora italics, Poppins body (as on the forum)\n   LAYOUT hero with controls, family chips, wide tapestry, options and file side by side; stacked on phone */\n:host{display:block;color-scheme:dark;--bg:#0b0a08;--ink:#f1e9d6;--mute:#a69d88;--line:#2b2518;--card:#14110c;--gold:#dcbd74;--gold2:#f1dfa8;--ok:#7fd1a6;--warn:#e6b25a;--no:#7d776a}\n*{box-sizing:border-box;min-width:0}\n\n.app{background:radial-gradient(1200px 520px at 80% -10%,#2a2112 0,transparent 60%),var(--bg);color:var(--ink);font:15px/1.6 Poppins,system-ui,sans-serif;overflow-x:clip}\n.band{padding:clamp(20px,3vw,44px) max(4vw,16px)}\n.wrap{max-width:1240px;margin:0 auto}\n.eb{display:flex;align-items:center;gap:8px;font:600 11px Poppins,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--gold);margin:0 0 10px}\n.eb:before{content:\"\";width:7px;height:7px;background:var(--gold);transform:rotate(45deg)}\nh1{font:600 clamp(32px,5vw,54px)/1.04 Cinzel,Georgia,serif;letter-spacing:.01em;margin:0 0 8px;text-wrap:balance;text-transform:uppercase}\nh2{font:600 21px/1.2 Cinzel,Georgia,serif;margin:0 0 12px;text-transform:uppercase;letter-spacing:.03em}\nh3{font:600 12px Poppins,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);margin:22px 0 10px}\n.lede{font:italic 17px/1.55 Lora,Georgia,serif;color:var(--mute);margin:0 0 22px;max-width:62ch}\n.ctrl{display:grid;grid-template-columns:minmax(0,1.5fr) repeat(2,minmax(0,1fr)) minmax(0,1.3fr);gap:14px 16px;align-items:end}\nlabel{display:block;font:600 11px Poppins,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--mute);margin-bottom:6px}\nselect,input[type=search]{width:100%;font:15px Poppins,sans-serif;padding:11px 16px;min-height:46px;border:1px solid #dcbd7455;border-radius:999px;background:#0e0c08;color:var(--ink);appearance:none}\nselect{background-image:linear-gradient(45deg,transparent 50%,var(--gold) 50%),linear-gradient(135deg,var(--gold) 50%,transparent 50%);background-position:calc(100% - 20px) 50%,calc(100% - 15px) 50%;background-size:5px 5px;background-repeat:no-repeat;padding-right:38px}\nselect:focus,input:focus,button:focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.agebox{display:flex;gap:12px;align-items:center;min-height:46px}\n.agebox input[type=range]{flex:1;accent-color:var(--gold);height:44px}\n.agebox output{font:600 26px Cinzel,serif;white-space:nowrap;min-width:3.4em;text-align:right;color:var(--gold2)}\n.hint{font-size:13px;color:var(--mute);margin:10px 0 0}\n.res{position:relative}\n.res ul{position:absolute;z-index:5;left:0;right:0;top:100%;margin:6px 0 0;padding:6px;list-style:none;background:#14110c;border:1px solid #dcbd7455;border-radius:14px;max-height:280px;overflow:auto;box-shadow:0 14px 34px #000a}\n.res li button{all:unset;display:block;width:100%;padding:9px 12px;border-radius:8px;cursor:pointer;font-size:14px}\n.res li button:hover,.res li button:focus{background:#dcbd7418}\n.res small{color:var(--mute)}\n.fl{margin-top:14px}.fl summary{color:var(--gold);font:600 12px Poppins,sans-serif;letter-spacing:.12em;text-transform:uppercase}.fl summary small{text-transform:none;letter-spacing:0;color:var(--mute);font-weight:400;margin-left:8px}.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}\n.chips b{flex:0 0 100%;font:600 11px Poppins,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--mute);margin-top:4px}\n.chip{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:8px;min-height:36px;padding:0 14px 0 6px;border:1px solid #dcbd7433;border-radius:999px;font-size:13.5px}\n.chip i{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:linear-gradient(#f1dfa8,#b8902e);color:#1a1409;font:700 12px Cinzel,serif;font-style:normal}\n.chip:hover{border-color:var(--gold)}\n.chip.on{background:var(--gold);color:#1a1409;border-color:var(--gold)}\n.chip.on i{background:#1a1409;color:var(--gold)}\n.chip.two{border-style:dashed;border-color:var(--gold);color:var(--gold2)}\n.tap{padding-top:8px}\n.tap .wrap{border:1px solid #dcbd7433;border-radius:22px;padding:clamp(16px,2.4vw,30px);background:linear-gradient(180deg,#151109,#0e0c08);box-shadow:0 30px 60px #0008, inset 0 1px 0 #dcbd7422}\n.tap h2{font-size:clamp(22px,3vw,32px);color:var(--gold2);margin-bottom:4px}\n.tap .sub{font:italic 15.5px/1.55 Lora,Georgia,serif;color:var(--mute);margin:0 0 16px;max-width:80ch}\n.loom{--nc:250px;border:1px solid #dcbd7426;border-radius:14px;padding:12px 0 6px;background:repeating-linear-gradient(90deg,#ffffff05 0 1px,transparent 1px 7px),#0b0a07;overflow:hidden;margin-bottom:14px}\n.ax,.row{display:grid;grid-template-columns:var(--nc) minmax(0,1fr)}\n.ax{height:26px;font-size:12px;color:var(--mute)}\n.ax .t,.row .t{position:relative}\n.ax span{position:absolute;transform:translateX(-50%);white-space:nowrap;top:3px}\n.ax .fn{font:600 15px Cinzel,serif;color:var(--gold2);padding-left:14px;letter-spacing:.05em;text-transform:uppercase}\n.body{position:relative}\n.gl{position:absolute;top:0;bottom:0;width:1px;background:#dcbd7414}\n.win{position:absolute;top:0;bottom:0;background:linear-gradient(180deg,#dcbd7433,#dcbd7414);border-inline:1px solid #dcbd74aa;pointer-events:none}\n.win b{position:absolute;top:-24px;left:50%;transform:translateX(-50%);font:600 11px Poppins,sans-serif;color:#1a1409;background:var(--gold);border-radius:999px;padding:1px 9px;white-space:nowrap;letter-spacing:.04em}\n.now{position:absolute;top:0;bottom:0;border-left:1px dashed #ffffff30;pointer-events:none}\n.row .t{height:32px}\n.row{min-height:32px;align-items:center;cursor:pointer;border-radius:8px}\n.row:hover,.row.sel{background:#dcbd7414}\n.row.sel .nm{color:var(--gold2)}\n.nm{padding:2px 10px 2px calc(14px + var(--d)*14px);font-size:13.5px;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.nm i{color:var(--mute);font-style:normal;font-size:12px}\n.nm.out{color:#b9b09a;font-style:italic}\n.life{position:absolute;top:50%;height:7px;transform:translateY(-50%);border-radius:4px;background:linear-gradient(#f1dfa8,#b8902e);box-shadow:0 0 12px #dcbd7433}\n.life:before{content:\"\";position:absolute;left:-3px;top:50%;width:9px;height:9px;border-radius:50%;background:var(--gold2);transform:translateY(-50%);box-shadow:0 0 0 2px #0b0a07}\n.life.open{background:linear-gradient(90deg,#f1dfa8,#b8902e 80%,transparent)}\n.life.est{background:repeating-linear-gradient(90deg,#dcbd74 0 6px,transparent 6px 9px);box-shadow:none}\n.life.gone{opacity:.5}\n.ring{position:absolute;top:50%;width:13px;height:13px;transform:translate(-50%,-50%) rotate(45deg);border:2px solid var(--gold2);background:#0b0a07}\n.ring.pr{border-style:dashed}\n.dates{position:absolute;top:50%;transform:translateY(-50%);font-size:11.5px;color:#cfc6b0;white-space:nowrap;padding-left:8px}\n.leg{display:flex;flex-wrap:wrap;gap:6px 20px;font-size:12.5px;color:var(--mute);margin-top:12px}\n.leg span{display:inline-flex;align-items:center;gap:7px}\n.sw{display:inline-block;width:22px;height:6px;border-radius:3px;background:linear-gradient(#f1dfa8,#b8902e)}\n.cols{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:clamp(20px,3vw,40px)}\n.cols aside{position:sticky;top:16px;align-self:start}\n.sum{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 16px}\n.sum div{flex:1 1 120px;border:1px solid var(--line);border-radius:14px;padding:10px 14px;background:var(--card)}\n.sum b{display:block;font:600 28px/1.1 Cinzel,serif;color:var(--gold2)}\n.sum span{font-size:12px;color:var(--mute)}\n.opt{border:1px solid var(--line);border-radius:14px;padding:12px 16px;margin:0 0 10px;background:var(--card);position:relative;overflow:hidden}\n.opt:before{content:\"\";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--c)}\n.opt .h{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap;font:500 16px Cinzel,serif}\n.opt .tag{font:600 10.5px Poppins,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--c);border:1px solid var(--c);border-radius:999px;padding:2px 10px;white-space:nowrap}\n.opt p{margin:6px 0 0;font-size:14px}\n.opt ul{margin:6px 0 0;padding-left:18px;font-size:13px;color:var(--mute)}\n.ok{--c:var(--ok)}.warn{--c:var(--warn)}.no{--c:var(--no)}\n.no{opacity:.75}\ndetails summary{cursor:pointer;font-weight:600;font-size:13px;color:var(--mute);min-height:44px;display:flex;align-items:center}\n.card{border:1px solid #dcbd7433;border-radius:18px;padding:18px 20px;background:linear-gradient(180deg,#171209,#100d08)}\n.card h2{color:var(--gold2)}\n.card dl{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:6px 16px;margin:10px 0 0;font-size:14px}\n.card dt{color:var(--mute);font-size:12px;letter-spacing:.08em;text-transform:uppercase;padding-top:2px}\n.card dd{margin:0}\n.q{font-size:10.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;padding:1px 8px;border-radius:999px;border:1px solid currentColor;white-space:nowrap}\n.qc{color:var(--ok)}.qa{color:#7fb2e6}.qr{color:#d594cf}.qe{color:var(--warn)}\na.lk,button.lk{all:unset;color:var(--gold2);text-decoration:underline;text-decoration-color:#dcbd7466;text-underline-offset:3px;cursor:pointer}\n.empty{color:var(--mute);font:italic 15px Lora,Georgia,serif}\n.model pre{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px;font-size:12.5px;overflow-x:auto;color:var(--mute)}\n@media(max-width:900px){.ctrl{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.res{grid-column:1/-1}}\n@media(max-width:760px){.cols{grid-template-columns:minmax(0,1fr)}.cols aside{position:static}}\n@media(max-width:600px){.ctrl{grid-template-columns:minmax(0,1fr)}.loom{--nc:128px}.nm{font-size:12.5px;padding-left:calc(8px + var(--d)*8px)}.dates{display:none}.ax span:nth-child(even){display:none}h1{font-size:30px}}\n@media(prefers-reduced-motion:no-preference){.win{transition:left .3s,width .3s}.chip{transition:background .15s,border-color .15s}}\n\n/* ---- v4 parcours guid\u00e9 ---- */\n.hero{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:clamp(16px,4vw,56px);align-items:center;padding-bottom:8px}\n.hero h1{font-size:clamp(32px,5.2vw,58px)}\n#hart svg{width:100%;height:auto;max-height:300px;filter:drop-shadow(0 0 22px #dcbd7433)}\n.sh{display:flex;align-items:baseline;gap:14px;margin:0 0 6px}\n.sh .rn{font:600 clamp(34px,5vw,52px)/1 Cinzel,serif;color:var(--gold);opacity:.9}\n.sh h2{margin:0;font-size:clamp(20px,2.6vw,28px)}\n.help{font:italic 15.5px/1.55 Lora,Georgia,serif;color:var(--mute);margin:0 0 18px;max-width:70ch}\n.sbar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:14px}\n.sbar input[type=search]{flex:1 1 260px}\n.ghost,.go{font:600 12px Poppins,sans-serif;letter-spacing:.1em;text-transform:uppercase;border-radius:999px;min-height:44px;padding:0 20px;cursor:pointer;border:1px solid var(--gold);background:transparent;color:var(--gold2)}\n.go{background:linear-gradient(#f1dfa8,#d0a94d);color:#1a1409;border-color:#d0a94d;box-shadow:0 6px 18px #dcbd7433}\n.go:hover{filter:brightness(1.06)}.ghost:hover{background:#dcbd7418}\n.pfound{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:13px;color:var(--mute);margin:-4px 0 12px}\n.pfound:empty{display:none}\n.pf{all:unset;cursor:pointer;border:1px dashed #dcbd7466;border-radius:999px;padding:4px 12px;color:var(--ink)}\n.pf small{color:var(--mute)}\n.gt{margin:18px 0 10px}\n.fg{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:10px}\n.fc{all:unset;box-sizing:border-box;cursor:pointer;position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 6px 10px;border:1px solid var(--line);border-radius:16px;background:var(--card);text-align:center}\n.fc svg{width:42px;height:49px}\n.fc b{font:500 13px/1.15 Poppins,sans-serif;overflow-wrap:anywhere}\n.fc:hover{border-color:#dcbd7488;transform:translateY(-2px)}\n.fc.on{border-color:var(--gold);background:linear-gradient(#2a2112,#16120b);box-shadow:0 0 0 1px var(--gold),0 10px 26px #dcbd7426}\n.fc em{position:absolute;top:6px;right:8px;font:700 11px Cinzel,serif;font-style:normal;color:#1a1409;background:var(--gold);width:18px;height:18px;border-radius:50%;display:grid;place-items:center}\n.fc:focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.chosen{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:16px;font-size:13px}\n.ch{all:unset;cursor:pointer;background:var(--gold);color:#1a1409;font-weight:600;border-radius:999px;padding:4px 6px 4px 14px}\n.ch i{font-style:normal;margin-left:6px;opacity:.7}\n.mut{color:var(--mute)}\n.s2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(18px,3vw,44px)}\n.pre{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}\n.pill{all:unset;cursor:pointer;box-sizing:border-box;min-height:40px;display:inline-flex;align-items:center;padding:0 16px;border:1px solid #dcbd7444;border-radius:999px;font-size:13.5px}\n.pill:hover{border-color:var(--gold)}.pill.on{background:var(--gold);color:#1a1409;border-color:var(--gold);font-weight:600}\n.lkc{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n.lkc .pill{border-radius:14px;flex-direction:column;align-items:flex-start;justify-content:center;padding:10px 14px;gap:2px}\n.lkc .pill small{font-size:12px;opacity:.75}\n.big{font:600 clamp(30px,4vw,42px) Cinzel,serif;color:var(--gold2)}\n.tap h2{margin:0 0 4px}\n.xl{font-size:14px;color:var(--mute);margin:0 0 14px}\n.og{display:grid;gap:12px;margin-top:8px}\n.opt{display:block}\n.oh{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px}\n.oh .ok{font:600 10.5px Poppins,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--mute)}\n.opt h4{font:500 16px/1.25 Cinzel,serif;margin:2px 0 8px}\n.opt.pick{border-color:var(--gold);box-shadow:0 0 0 1px var(--gold),0 12px 30px #dcbd7422}\n.opt .go{margin-top:12px;width:100%}\n.nm2{font-size:13px!important;color:var(--mute)}\n.nm2 b{color:var(--gold2)}\n.tr{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:6px 4px}\n.tr.col{flex-direction:column;align-items:center;flex-wrap:nowrap;gap:0}\n.tr.kids{align-items:flex-start;gap:8px 10px}\n.nd{display:flex;flex-direction:column;align-items:center;gap:2px;width:92px;text-align:center}\n.nd .av{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font:600 16px Cinzel,serif;font-style:normal;border:2px solid var(--gold);background:#1b160c;color:var(--gold2)}\n.nd.b .av{border-color:#8fc3e8;color:#bfe0f5}\n.nd b{font:500 12px/1.2 Poppins,sans-serif;overflow-wrap:anywhere}\n.nd small{font-size:11px;color:var(--mute)}\n.nd.sm{width:74px;opacity:.8}.nd.sm .av{width:34px;height:34px;font-size:13px}\n.nd.u .av{border-style:dashed;color:var(--mute);border-color:#dcbd7466}\n.nd.me .av{width:52px;height:52px;background:linear-gradient(#f1dfa8,#b8902e);color:#1a1409;font-size:13px;border:0;box-shadow:0 0 0 4px #dcbd7433,0 0 26px #dcbd7466}\n.nd.me b{color:var(--gold2)}\n.rg{width:26px;height:2px;background:var(--gold);margin-top:21px;position:relative;flex:0 0 auto}\n.rg.dash{background:repeating-linear-gradient(90deg,var(--gold) 0 4px,transparent 4px 8px)}\n.rg.ring:after{content:\"\";position:absolute;left:50%;top:50%;width:11px;height:11px;transform:translate(-50%,-50%) rotate(45deg);background:#0b0a08;border:2px solid var(--gold2)}\n.vl{width:2px;height:16px;background:var(--gold);opacity:.7}\n.fiche{border:1px solid #dcbd7433;border-radius:20px;padding:18px 20px;background:linear-gradient(180deg,#171209,#100d08)}\n.fiche textarea{width:100%;margin-top:12px;background:#0b0a07;color:var(--ink);border:1px solid var(--line);border-radius:12px;padding:12px;font:13px/1.55 Poppins,sans-serif;resize:vertical}\n.fb{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}\n.empty-f{text-align:center;padding:10px}\n.empty-f svg{width:100%;max-width:260px;height:auto;opacity:.9}\n.empty-f p{font:italic 15px Lora,Georgia,serif;color:var(--mute)}\n.nono summary{margin-top:10px}\n@media(max-width:900px){.hero{grid-template-columns:minmax(0,1fr)}#hart{display:none}.s2{grid-template-columns:minmax(0,1fr)}}\n@media(max-width:600px){.lkc{grid-template-columns:minmax(0,1fr)}.fg{grid-template-columns:repeat(auto-fill,minmax(88px,1fr))}.nd{width:78px}}\n.ogrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px;align-items:start}.ogrid>p,.ogrid>.nono{grid-column:1/-1}.ogrid .opt{margin:0}\n.dwrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:20px;margin-top:18px;align-items:start}\n.hero h1{font-size:clamp(30px,4.3vw,50px)}\n.nd.me{width:112px}\n.cols aside{align-self:start}\n@media(max-width:760px){.dwrap{grid-template-columns:minmax(0,1fr)}}\n\n.app{font-family:Poppins,system-ui,sans-serif;text-transform:none;letter-spacing:normal;text-align:left}.app *{text-transform:none}\nh1,h2,h3,h4.up{text-transform:uppercase}h4{text-transform:none}.eb,label,.tag,.q,.oh .ok,.go,.ghost,.fl summary,.chips b,.gt,.dwrap h3{text-transform:uppercase}.ax .fn{text-transform:uppercase}.dt{text-transform:uppercase}.card dt{text-transform:uppercase}.ch,.pill,.pf,.chip,.fc b{text-transform:none}"+'</style><div class="app">'+"\n<header class=\"band hero\"><div>\n <p class=\"eb\">La Tapisserie des Lign\u00e9es</p>\n <h1>O\u00f9 ton personnage trouve-t-il sa place ?</h1>\n <p class=\"lede\">Dis-moi quelle famille t'attire et quel \u00e2ge tu veux lui donner. La page te montre comment t'y rattacher sans trahir le canon, puis te pr\u00e9pare une fiche \u00e0 coller dans ta pr\u00e9sentation.</p>\n</div><div id=\"hart\"></div></header>\n\n<section class=\"band\" id=\"s1\"><div class=\"wrap\">\n <div class=\"sh\"><span class=\"rn\">I</span><h2>Quelle famille ?</h2></div>\n <p class=\"help\">Par exemple : tu veux jouer un Weasley ? Touche \u00ab Weasley \u00bb. Tu peux en choisir deux pour croiser leurs lign\u00e9es.</p>\n <div class=\"sbar\"><input id=\"q\" type=\"search\" placeholder=\"Chercher une famille ou une personne\u2026\" autocomplete=\"off\" aria-label=\"Chercher une famille ou une personne\"><button class=\"ghost\" id=\"rnd\" type=\"button\">Surprends-moi</button></div>\n <div class=\"pfound\" id=\"pfound\"></div>\n <div id=\"fgrid\"></div>\n <div class=\"chosen\" id=\"chosen\"></div>\n</div></section>\n\n<section class=\"band\" id=\"s2\"><div class=\"wrap s2\">\n <div>\n  <div class=\"sh\"><span class=\"rn\">II</span><h2>Quel \u00e2ge ?</h2></div>\n  <p class=\"help\">L'\u00e2ge en d\u00e9cembre 2026. Les \u00e9tudiants ont entre 18 et 25 ans.</p>\n  <div class=\"agebox\"><input id=\"age\" type=\"range\" min=\"18\" max=\"70\" value=\"20\" aria-label=\"\u00c2ge du personnage\"><output class=\"big\" id=\"ageo\">20 ans</output></div>\n  <div class=\"pre\"><button class=\"pill\" data-age=\"19\">\u00c9tudiant\u00b7e, 19</button><button class=\"pill\" data-age=\"22\">Fin d'\u00e9tudes, 22</button><button class=\"pill\" data-age=\"27\">Jeune actif, 27</button><button class=\"pill\" data-age=\"38\">Adulte, 38</button><button class=\"pill\" data-age=\"55\">A\u00een\u00e9\u00b7e, 55</button></div>\n  <p class=\"hint\" id=\"born\"></p>\n </div>\n <div>\n  <div class=\"sh\"><span class=\"rn\">III</span><h2>Quel lien ?</h2></div>\n  <p class=\"help\">Comment veux-tu t'y rattacher ? Laisse \u00ab Peu importe \u00bb pour tout voir.</p>\n  <div class=\"lkc\">\n   <button class=\"pill\" data-link=\"any\">Peu importe<small>toutes les possibilit\u00e9s</small></button>\n   <button class=\"pill\" data-link=\"born\">N\u00e9 dans la famille<small>enfant d'un couple connu ou \u00e0 inventer</small></button>\n   <button class=\"pill\" data-link=\"cousin\">Cousin \u00e9loign\u00e9<small>une branche qui s'est tue</small></button>\n   <button class=\"pill\" data-link=\"marry\">Par mariage<small>\u00e9pouser un membre de la famille</small></button>\n  </div>\n </div>\n</div></section>\n\n<section class=\"band tap\" id=\"res\"><div class=\"wrap\">\n <p class=\"eb\">Ce que la tapisserie permet</p>\n <h2 id=\"rt\"></h2>\n <p class=\"sub\" id=\"rs\"></p>\n <div id=\"looms\"></div>\n <div class=\"leg\"><span><i class=\"sw\"></i>vie connue</span><span><i class=\"sw\" style=\"background:repeating-linear-gradient(90deg,#dcbd74 0 6px,transparent 6px 9px)\"></i>naissance estim\u00e9e</span><span><i class=\"ring\" style=\"position:static;transform:rotate(45deg);display:inline-block\"></i>mariage</span><span><i class=\"ring pr\" style=\"position:static;transform:rotate(45deg);display:inline-block\"></i>promesse de Lign\u00e9e</span><span>bande dor\u00e9e : ann\u00e9es de naissance possibles pour toi</span></div>\n<div class=\"dwrap\"><div id=\"det\" class=\"card\"><p class=\"empty\">Touche un nom sur la frise pour voir sa fiche : parents, mariages, enfants, fiabilit\u00e9 de ses dates.</p></div>\n <p class=\"hint\">Fiabilit\u00e9 des dates : <span class=\"q qc\">canon</span> avant le 2 novembre 1945 \u00b7 <span class=\"q qa\">canon adaptable</span> apr\u00e8s, le staff peut le revoir \u00b7 <span class=\"q qr\">Revelio</span> d\u00e9cision du forum \u00b7 <span class=\"q qe\">estim\u00e9</span> \u00e0 fixer. Une m\u00e8re a entre 17 et 50 ans \u00e0 la naissance, un p\u00e8re entre 17 et 80.</p></div>\n</div></section>\n\n<main class=\"band\"><div class=\"wrap cols\">\n <div>\n  <p class=\"eb\">Tes options</p>\n  <div class=\"sum\" id=\"sum\"></div>\n  <div id=\"xl\"></div>\n  <div id=\"opts\" class=\"ogrid\"></div>\n </div>\n <aside>\n  <div class=\"fiche\" id=\"fiche\"></div>\n </aside>\n</div></main>\n\n<section class=\"band model\" style=\"border-top:1px solid var(--line)\"><div class=\"wrap\">\n <details><summary>Mod\u00e8le de donn\u00e9es (une fiche par personne)</summary>\n<pre>{ id, prenom, nom, fam,        // famille de naissance\n  sexe: \"M\" | \"F\",\n  b: 1961, bq: \"c\"|\"a\"|\"r\"|\"e\",   // naissance + fiabilit\u00e9\n  d: null | 1979, dq,             // mort (null = vivant)\n  pa: [idP\u00e8re, idM\u00e8re],\n  sp: [{id, y, k:\"mariage\"|\"promesse\"}],\n  st: \"pred\"|\"hors\"|\"staff\"|\"pnj\"|\"libre\",   // qui peut le jouer\n  desc: \"ouverte\"|\"fixe\"|\"close\", // peut-on lui inventer des enfants ?\n  note }</pre>\n  <p class=\"hint\">Ajouter une famille = ajouter des lignes dans la base, sans toucher au reste.</p>\n </details>\n</div></section>\n\n"+'</div>';
(function(){
const NOW=2026;
const FAM={
 black:{n:"Black",s:"Vingt-Huit",note:"La tapisserie du square Grimmaurd 📖 : on y brûle ceux qui déçoivent. Dates d'avant 1945 tirées de l'arbre dessiné par Rowling."},
 weasley:{n:"Weasley",s:"Vingt-Huit",note:"Sang-pur, « traîtres à leur sang » pour les autres Lignées. Les sept enfants d'Arthur et Molly sont des personnages de la saga."},
 prewett:{n:"Prewett",s:"Vingt-Huit",note:"Famille de Molly. Ses frères Fabian et Gideon meurent en 1981 dans le canon, d'une guerre qui n'a pas eu lieu ici."},
 malefoy:{n:"Malefoy",s:"Vingt-Huit",note:"Ralliés à temps en 1975 : Abraxas livre le journal de Tom contre le pardon des siens. Riches, concordistes en public."},
 lestrange:{n:"Lestrange",s:"Vingt-Huit",note:"Deux lignées connues : celle de Corvus (Paris, éteinte avec Leta en 1927) et celle de Rodolphus, dont le lien avec Corvus n'est pas établi."},
 gaunt:{n:"Gaunt",s:"Vingt-Huit",note:"Le nom est imprononçable depuis les procès de 1976. La branche d'Ominis vit dans la discrétion."},
 selwyn:{n:"Selwyn",s:"Vingt-Huit",note:"Famille d'Isolde, la promise d'Elijah ✅. Un Selwyn Auror et un Selwyn Mangemort sont cités dans le canon : branches à inventer."},
 rosier:{n:"Rosier",s:"Vingt-Huit",note:"Druella Rosier épouse Cygnus Black. Les Rosier comptent aussi parmi les premiers Acolytes du Cercle 📖."},
 greengrass:{n:"Greengrass",s:"Vingt-Huit",note:"Astoria et Daphné ne sont jamais décrites en détail par Rowling : tout est à inventer."},
 abbott:{n:"Abbott",s:"Vingt-Huit",note:"Famille discrète. Hannah est la seule Abbott connue du canon."},
 avery:{n:"Avery",s:"Vingt-Huit",note:"Un Avery fréquente Tom à Poudlard dans les années 1940 📖."},
 bulstrode:{n:"Bulstrode",s:"Vingt-Huit",note:"Alliée aux Black par Violetta 📖."},
 burke:{n:"Burke",s:"Vingt-Huit",note:"Les Burke tiennent Barjow et Beurk 📖, où Tom travaille vers 1946-1950."},
 carrow:{n:"Carrow",s:"Vingt-Huit",note:"Ils comptent parmi les premiers Acolytes du Cercle 📖 (Nurmengard, Genève)."},
 cresswell:{n:"Cresswell",s:"Sang-pur",note:"Dirk Cresswell, Liaison avec les gobelins 📖. Son sang est ambigu dans le canon."},
 crouch:{n:"Croupton",s:"Vingt-Huit",note:"Caspar Croupton épouse Charis Black. Barty Croupton père est le Ministère incarné 📖."},
 fawley:{n:"Fawley",s:"Vingt-Huit",note:"Hector, Ministre renvoyé en 1939 📖. Sa petite-nièce Cassiopée est la Ministre actuelle ✅ (PNJ)."},
 flint:{n:"Flint",s:"Vingt-Huit",note:"Famille de Marcus Flint, capitaine de Serpentard 📖."},
 gamp:{n:"Gamp",s:"Sang-pur",note:"Hesper Gamp épouse Sirius Black I 📖. Les Gamp ne sont pas dans la liste officielle des Vingt-Huit."},
 londubat:{n:"Londubat",s:"Vingt-Huit",note:"Neville est un prédéfini de la saga. Le lien entre la branche Harfang/Callidora et celle d’Augusta est « incertain » dans le canon."},
 macmillan:{n:"Macmillan",s:"Vingt-Huit",note:"Melania Macmillan épouse Arcturus Black III 📖. Ernie Macmillan : élève de la saga."},
 nott:{n:"Nott",s:"Vingt-Huit",note:"Cantankerus Nott publie La Noblesse naturelle (1930) 📖, la liste des Vingt-Huit."},
 ollivander:{n:"Ollivander",s:"Vingt-Huit",note:"Fabricants de baguettes depuis 382 av. J.-C. 📖. C'est chez eux qu'on va chercher sa baguette à 18 ans ✅."},
 parkinson:{n:"Parkinson",s:"Vingt-Huit",note:"Famille de Pansy 📖."},
 rowle:{n:"Rowle",s:"Vingt-Huit",note:"Famille de Thorfinn Rowle 📖."},
 shafiq:{n:"Shafiq",s:"Vingt-Huit",note:"Aucun membre canon : seule la famille est citée dans les Vingt-Huit. Place libre."},
 travers:{n:"Travers",s:"Vingt-Huit",note:"Un Travers est Mangemort dans le canon 📖."},
 yaxley:{n:"Yaxley",s:"Vingt-Huit",note:"Lysandra Yaxley épouse Arcturus Black I 📖. Corban Yaxley : Mangemort."},
 potter:{n:"Potter",s:"Sang-pur",note:"Pas dans les Vingt-Huit 📖, mais riches ✅. La Cape d'invisibilité y est un héritage 📖."},
 crabbe:{n:"Crabbe",s:"Sang-pur",note:"Irma Crabbe épouse Pollux Black 📖."},
 goyle:{n:"Goyle",s:"Sang-pur",note:"Famille de Gregory Goyle 📖, amie des Malefoy."},
 lovegood:{n:"Lovegood",s:"Sang-pur",note:"Xenophilius et Luna : excentriques et fidèles à eux-mêmes 📖."},
 diggory:{n:"Diggory",s:"Sang-pur",note:"Amos Diggory travaille au Ministère 📖. Cedric (1977) est vivant ici : pas de Tournoi, pas de Cimetière."},
 bones:{n:"Bones",s:"Sang-pur",note:"Famille d'Amelia (Ministre 2004-2011 dans le canon) et Susan 📖. Ici la Ministre est Fawley depuis 2020 ✅."},
 dragonneau:{n:"Dragonneau",s:"Sang-pur",note:"Norbert est un prédéfini (129 ans) ✅. Son frère Thésée est Auror 📖."},
 dumbledore:{n:"Dumbledore",s:"Sang-mêlé",note:"Albus est le Disparu ✅. Les Dumbledore s'arrêtent presque tous en 1899, sauf Abelforth."},
 rogue:{n:"Rogue",s:"Sang-mêlé",note:"Severus Rogue, fils d'Eileen Prince et d'un Moldu 📖. Fiche prédéfinie à écrire."},
 lupin:{n:"Lupin",s:"Sang-mêlé",note:"Remus Lupin, loup-garou 📖 : la potion Tue-loup est subventionnée ici. Fiche prédéfinie à écrire."},
 mcgonagall:{n:"McGonagall",s:"Sang-mêlé",note:"Minerva (PNJ ✅), née d'un Moldu et d'une sorcière 📖."},
 slughorn:{n:"Slughorn",s:"Vingt-Huit",note:"Dans la liste officielle des Vingt-Huit 📖 (Pottermore, 2015). Horace, maître des Potions : rôle en 2026 à décider."},
 shacklebolt:{n:"Shacklebolt",s:"Vingt-Huit",note:"Dans la liste officielle des Vingt-Huit 📖. Kingsley, Ministre de 2011 à 2020 dans le canon : ici la Ministre est Fawley depuis 2020 ✅."},
 hagrid:{n:"Hagrid",s:"Sang-mêlé",note:"Rubeus, demi-géant 📖, renvoyé en 1943 ✅. Prédéfini."},
 tonks:{n:"Tonks",s:"Sang-mêlé",note:"Ted, né-moldu, épouse Andromeda Black ; Nymphadora est leur fille 📖."},
 granger:{n:"Granger",s:"Né-moldu",note:"Hermione est née-moldue ✅ (prédéfinie). Ses parents sont des dentistes moldus."},
 evans:{n:"Evans",s:"Né-moldu",note:"Lily Evans, née-moldue, épouse James Potter 📖."},
 autre:{n:"Autres",s:"",hide:1}
};
const P={};
const add=(id,prenom,nom,fam,sexe,b,bq,o={})=>{P[id]={id,prenom,nom,fam,sexe,b,bq,d:null,dq:null,pa:[],sp:[],st:"libre",desc:"ouverte",note:"",...o}};
const wed=(a,b,y,k="mariage")=>{P[a].sp.push({id:b,y,k});P[b].sp.push({id:a,y,k})};
// ---- Black
add("phineas","Phineas Nigellus","Black","black","M",1847,"c",{d:1925,dq:"c",st:"pnj",note:"Directeur de Poudlard 📖, le moins aimé de tous. Son portrait parle encore."});
add("ursula","Ursula","Flint","flint","F",1846,"e");
add("sirius2","Sirius","Black","black","M",1877,"c",{d:1952,dq:"a",pa:["phineas","ursula"]});
add("phineas2","Phineas","Black","black","M",1880,"c",{pa:["phineas","ursula"],note:"Brûlé sur la tapisserie pour avoir défendu les droits des Moldus 📖. Mort inconnue, descendance inconnue : une branche cachée possible. En 1945, il avait eu raison trop tôt."});
add("arcturus1","Arcturus","Black","black","M",1884,"c",{d:1959,dq:"a",pa:["phineas","ursula"]});
add("belvina","Belvina","Black","black","F",1886,"c",{d:1962,dq:"a",pa:["phineas","ursula"]});
add("cygnus1","Cygnus","Black","black","M",1889,"c",{d:1943,dq:"c",pa:["phineas","ursula"]});
add("hesper","Hesper","Gamp","gamp","F",1878,"e");wed("sirius2","hesper",1900);
add("herbert","Herbert","Burke","burke","M",1885,"e");wed("belvina","herbert",1910);
add("lysandra","Lysandra","Yaxley","yaxley","F",1890,"e");wed("arcturus1","lysandra",1912);
add("violetta","Violetta","Bulstrode","bulstrode","F",1891,"e");wed("cygnus1","violetta",1911);
add("arcturus3","Arcturus","Black","black","M",1901,"c",{d:1991,dq:"a",pa:["sirius2","hesper"]});
add("lycoris","Lycoris","Black","black","F",1904,"c",{d:1965,dq:"a",pa:["sirius2","hesper"]});
add("regulus1","Regulus","Black","black","M",1906,"c",{d:1959,dq:"a",pa:["sirius2","hesper"]});
add("melania","Melania","Macmillan","macmillan","F",1903,"e");wed("arcturus3","melania",1924);
add("lucretia","Lucretia","Black","black","F",1925,"c",{d:1992,dq:"a",pa:["arcturus3","melania"]});
add("ignatius","Ignatius","Prewett","prewett","M",1922,"e");wed("lucretia","ignatius",1947);
add("orion","Orion","Black","black","M",1929,"c",{d:1979,dq:"a",pa:["arcturus3","melania"],desc:"fixe"});
add("callidora","Callidora","Black","black","F",1915,"c",{pa:["arcturus1","lysandra"],note:"Épouse Harfang Londubat 📖."});
add("cedrella","Cedrella","Black","black","F",1917,"c",{pa:["arcturus1","lysandra"],note:"Brûlée sur la tapisserie pour avoir épousé Septimus Weasley 📖."});
add("charis","Charis","Black","black","F",1919,"c",{d:1973,dq:"a",pa:["arcturus1","lysandra"],note:"Épouse Caspar Croupton 📖."});
add("harfang","Harfang","Londubat","londubat","M",1913,"e");wed("callidora","harfang",1936);
add("caspar","Caspar","Croupton","crouch","M",1916,"e");wed("charis","caspar",1940);
add("pollux","Pollux","Black","black","M",1912,"c",{d:1990,dq:"a",pa:["cygnus1","violetta"],note:"Date de naissance 📖 incohérente avec celle de ses enfants : le staff peut la corriger."});
add("cassiopeia","Cassiopeia","Black","black","F",1915,"c",{d:1992,dq:"a",pa:["cygnus1","violetta"],desc:"close",note:"Jamais mariée."});
add("marius","Marius","Black","black","M",1917,"c",{pa:["cygnus1","violetta"],note:"Cracmol, effacé de la tapisserie 📖. Né ou non vers 1915 : date inconnue."});
add("dorea","Dorea","Black","black","F",1920,"c",{d:1977,dq:"a",pa:["cygnus1","violetta"],note:"Épouse Charlus Potter 📖."});
add("irma","Irma","Crabbe","crabbe","F",1905,"e");wed("pollux","irma",1924);
add("walburga","Walburga","Black","black","F",1925,"c",{d:1985,dq:"a",pa:["pollux","irma"],desc:"fixe",note:"L'arbre de Rowling la fait naître quand son père a 13 ans : incohérence connue du canon."});
add("alphard","Alphard","Black","black","M",1929,"c",{d:1976,dq:"a",pa:["pollux","irma"],note:"Brûlé pour avoir légué son or à Sirius 📖."});
add("cygnus2","Cygnus","Black","black","M",1938,"c",{d:1992,dq:"a",pa:["pollux","irma"],desc:"fixe"});
wed("orion","walburga",1957);
add("druella","Druella","Rosier","rosier","F",1931,"e");wed("cygnus2","druella",1950);
add("sirius3","Sirius","Black","black","M",1959,"c",{pa:["orion","walburga"],st:"pred",note:"Mort en 1996 dans le canon, d'une guerre qui n'a pas eu lieu : vivant ici (67 ans). Fiche prédéfinie à écrire. Aucun enfant connu."});
add("regulus2","Regulus","Black","black","M",1961,"c",{pa:["orion","walburga"],st:"pred",note:"Mort en 1979 dans le canon en volant le médaillon de Tom. Tom tombe en 1975 ici : proposé vivant (65 ans). Aucun enfant connu."});
add("bellatrix","Bellatrix","Black","black","F",1951,"c",{pa:["cygnus2","druella"],st:"hors",desc:"close",note:"Condamnée en 1976, à Azkaban, sort au printemps 2026 ✅. Symbole gardé par le staff. Le canon la dit née quand son père a 13 ans : date du père à revoir. Pas d'enfant (L'Enfant maudit n'existe pas ici)."});
add("andromeda","Andromeda","Black","black","F",1953,"c",{pa:["cygnus2","druella"],note:"Brûlée pour avoir épousé un né-moldu 📖."});
add("narcissa","Narcissa","Black","black","F",1955,"c",{pa:["cygnus2","druella"],st:"pred",desc:"fixe"});
add("ted","Ted","Tonks","tonks","M",1951,"e",{note:"Né-moldu."});wed("andromeda","ted",1972);
add("nymphadora","Nymphadora","Tonks","tonks","F",1973,"c",{pa:["ted","andromeda"],note:"Morte en 1998 dans le canon : vivante ici. Son mariage avec Lupin et Teddy ne sont pas retenus d'office."});
// ---- Weasley / Prewett
add("septimus","Septimus","Weasley","weasley","M",1913,"e",{desc:"fixe",note:"Épouse Cedrella Black 📖. Qu'il soit le père d'Arthur est une lecture courante, jamais confirmée par Rowling."});
wed("septimus","cedrella",1940);
add("arthur","Arthur","Weasley","weasley","M",1950,"c",{pa:["septimus","cedrella"],desc:"fixe",st:"pred",note:"Né le 6 février 1950 📖. Rowling lui donne deux frères."});
add("bilius","Bilius","Weasley","weasley","M",1952,"e",{pa:["septimus","cedrella"],note:"L'oncle Bilius 📖, mort dans le canon après avoir vu un Sinistros, à une date libre. Proposé vivant."});
add("frere3","(frère sans nom)","Weasley","weasley","M",1955,"e",{pa:["septimus","cedrella"],note:"Le troisième frère d'Arthur, jamais nommé 📖. Place libre : un joueur peut lui écrire une vie."});
add("molly","Molly","Prewett","prewett","F",1949,"c",{desc:"fixe",st:"pred",note:"Née le 30 octobre 1949 📖."});
add("gideon","Gideon","Prewett","prewett","M",1951,"e",{note:"Mort en 1981 dans le canon (Mangemorts) : proposé vivant."});
add("fabian","Fabian","Prewett","prewett","M",1953,"e",{note:"Mort en 1981 dans le canon (Mangemorts) : proposé vivant."});
wed("arthur","molly",1969);
const AM=["arthur","molly"];
add("bill","Bill","Weasley","weasley","M",1971,"c",{pa:AM,st:"pred",note:"29 novembre 1971. Son mariage avec Fleur (1997) n'est pas retenu d'office : le Tournoi n'a pas eu lieu."});
add("charlie","Charlie","Weasley","weasley","M",1973,"c",{pa:AM,st:"pred",note:"12 décembre 1973."});
add("percy","Percy","Weasley","weasley","M",1976,"c",{pa:AM,st:"pred",note:"22 août 1976."});
add("fred","Fred","Weasley","weasley","M",1978,"c",{pa:AM,st:"pred",note:"1er avril 1978. Leur boutique, avec George ✅."});
add("george","George","Weasley","weasley","M",1978,"c",{pa:AM,st:"pred",note:"1er avril 1978. Leur boutique, avec Fred ✅."});
add("ron","Ron","Weasley","weasley","M",1980,"c",{pa:AM,st:"pred",note:"1er mars 1980. Capitaine des Canons de Chudley ✅."});
add("ginny","Ginny","Weasley","weasley","F",1981,"c",{pa:AM,st:"pred",note:"11 août 1981."});
// ---- Malefoy
add("abraxas","Abraxas","Malefoy","malefoy","M",1918,"e",{desc:"fixe",note:"Naissance non datée (cité en 1954) 📖. Meurt de variole du dragon entre 1954 et 1996 dans le canon : date libre. Renverse Nobby Leach (1962-1968) 📖, livre le journal de Tom en 1975 ✅."});
add("abrw","(épouse d'Abraxas)","","autre","F",1925,"e",{note:"Jamais nommée."});wed("abraxas","abrw",1952);
add("lucius","Lucius","Malefoy","malefoy","M",1954,"c",{pa:["abraxas","abrw"],st:"pred",desc:"fixe"});
wed("lucius","narcissa",1978);
add("draco","Drago","Malefoy","malefoy","M",1980,"c",{pa:["lucius","narcissa"],st:"pred",note:"5 juin 1980 📖."});
add("astoria","Astoria","Greengrass","greengrass","F",1982,"e",{note:"Épouse de Drago selon Rowling, après 1945 : à confirmer."});
wed("draco","astoria",2005);
add("scorpius","Scorpius H.","Malefoy","malefoy","M",2006,"a",{pa:["draco","astoria"],st:"staff",note:"Fiche du staff en suspens. S'il est retenu, il a 20 ans en 2026 : un étudiant."});
// ---- Lestrange
add("corvus4","Corvus","Lestrange","lestrange","M",1860,"e",{note:"Père de Leta 📖. Enlève Laurena Kama par l'Imperium."});
add("laurena","Laurena","Kama","autre","F",1868,"e",{d:1896,dq:"c",note:"Meurt en donnant naissance à Leta 📖. Ce n'est pas une Rosier."});
add("clarisse","Clarisse","Tremblay","autre","F",1875,"e",{note:"Seconde épouse de Corvus 📖."});
wed("corvus4","laurena",1895);wed("corvus4","clarisse",1899);
add("leta","Leta","Lestrange","lestrange","F",1896,"c",{d:1927,dq:"c",pa:["corvus4","laurena"],desc:"close",note:"Meurt à Paris en 1927, sans enfant, jamais mariée à Thésée 📖. Personne ne descend d'elle."});
add("corvus5","Corvus","Lestrange","lestrange","M",1900,"c",{d:1901,dq:"c",pa:["corvus4","clarisse"],desc:"close",note:"Mort nourrisson dans le naufrage 📖."});
add("lest40","(un Lestrange)","Lestrange","lestrange","M",1926,"e",{note:"Ami de Tom à Poudlard dans les années 1940 📖. Son lien avec Corvus n'est pas connu. Prénom à inventer."});
add("rodolphus","Rodolphus","Lestrange","lestrange","M",1950,"e",{pa:["lest40"],note:"Sort en 2026 à valider : condamné avec Bellatrix en 1976 ?"});
add("rabastan","Rabastan","Lestrange","lestrange","M",1952,"e",{pa:["lest40"],note:"Sort en 2026 à valider. Aucun enfant connu : la branche la plus ouverte de la famille."});
wed("rodolphus","bellatrix",1971);
// ---- Gaunt
add("ominis","Ominis","Gaunt","gaunt","M",1875,"e",{note:"Cinquième année en 1890-1891 📖, fourchelang, hostile à la magie noire. Les générations jusqu'à Elijah restent à écrire."});
add("marvolo","Marvolo","Gaunt","gaunt","M",1866,"e",{d:1927,dq:"c",note:"Meurt peu après sa sortie d'Azkaban 📖."});
add("morfin","Morfin","Gaunt","gaunt","M",1903,"e",{pa:["marvolo"],desc:"close",note:"Meurt à Azkaban 📖, sans descendance."});
add("merope","Merope","Gaunt","gaunt","F",1907,"e",{d:1926,dq:"c",pa:["marvolo"],desc:"fixe",note:"Meurt le 31 décembre 1926 en donnant naissance à Tom 📖."});
add("tomr","Tom","Jedusor","gaunt","M",1926,"c",{d:1975,dq:"r",pa:["merope"],st:"hors",desc:"close",note:"Né le 31 déc. 1926 📖, tué par Gellert le 31 déc. 1975 ✅. Sans descendance."});
add("gpere","(père d'Elijah)","Gaunt","gaunt","M",1955,"e",{st:"staff",note:"À écrire. Entre Ominis et lui, deux ou trois générations restent à inventer : c'est là que des cousins Gaunt peuvent naître."});
add("gmere","(mère d'Elijah)","","autre","F",1960,"e",{note:"À écrire."});wed("gpere","gmere",1985);
add("elijah","Elijah","Gaunt","gaunt","M",1988,"r",{pa:["gpere","gmere"],st:"staff",note:"Auror, descendant d'Ominis ✅. Compte administrateur."});
add("isolde","Isolde","Selwyn","selwyn","F",1988,"r",{note:"Prélien d'Elijah, promise par sa famille ✅."});
wed("elijah","isolde",2026,"promesse");


// ---- v2 : toutes les familles (dates 📖 quand connues, sinon estimées)
const A=(id,pr,nm,fam,sx,b,bq,o)=>add(id,pr,nm,fam,sx,b,bq,o);
// Dumbledore
A("percival","Percival","Dumbledore","dumbledore","M",1850,"e",{d:1890,dq:"c",note:"Meurt à Azkaban en 1890 📖, condamné pour avoir agressé les Moldus qui avaient attaqué Ariana."});
A("kendra","Kendra","Dumbledore","autre","F",1851,"e",{d:1899,dq:"c",note:"Tuée accidentellement par Ariana en juin 1899 📖."});wed("percival","kendra",1879);
A("albus","Albus","Dumbledore","dumbledore","M",1881,"c",{pa:["percival","kendra"],st:"hors",desc:"close",note:"Disparu à Nurmengard le 2 novembre 1945 ✅. Pas de descendance."});
A("abelforth","Abelforth","Dumbledore","dumbledore","M",1884,"c",{pa:["percival","kendra"],st:"hors",desc:"close",note:"Tête de Sanglier ✅. Né en 1884 selon le wiki, 1883 ou 1884 selon la frise 📖. Aucun enfant connu."});
A("ariana","Ariana","Dumbledore","dumbledore","F",1885,"c",{d:1899,dq:"c",pa:["percival","kendra"],desc:"close"});
// Potter / Evans
A("fleamont","Fleamont","Potter","potter","M",1909,"e",{d:1979,dq:"a",note:"Père de James 📖. Meurt de variole du dragon en 1979 dans le canon (le staff peut changer). Naissance non datée."});
A("euphemia","Euphemia","Potter","autre","F",1912,"e",{d:1979,dq:"a",note:"Meurt de variole du dragon en 1979 dans le canon. Naissance non datée."});wed("fleamont","euphemia",1935);
A("charlus","Charlus","Potter","potter","M",1920,"e",{desc:"ouverte",note:"Épouse Dorea Black 📖 (née en 1920, morte en 1977). Leur fils n’est pas nommé : branche cousine à inventer. Dates de Charlus non données."});wed("charlus","dorea",1945);
A("james","James","Potter","potter","M",1960,"c",{pa:["fleamont","euphemia"],st:"pred",note:"Né le 27 mars 1960 📖. Vivant ici ✅. Parents âgés (48 et 51 ans à sa naissance), fait courant dans le canon 📖."});
A("lily","Lily","Evans","evans","F",1960,"c",{st:"pred",note:"Née-moldue, vivante ici ✅."});wed("james","lily",1978);
A("harry","Harry","Potter","potter","M",1980,"c",{pa:["james","lily"],st:"pred",note:"31 juillet 1980 ✅. Pas de cicatrice. Son mariage avec Ginny (2004) n'est pas retenu d'office."});
// Rogue / Prince
A("tobias","Tobias","Rogue","rogue","M",1936,"e",{note:"Moldu 📖."});
A("eileen","Eileen","Prince","autre","F",1938,"e",{note:"Sorcière 📖 : « le Prince de sang-mêlé »."});wed("tobias","eileen",1958);
A("severus","Severus","Rogue","rogue","M",1960,"c",{pa:["tobias","eileen"],st:"pred",note:"9 janvier 1960 📖. Fiche à écrire."});
// Lupin
A("lyall","Lyall","Lupin","lupin","M",1930,"e");A("hope","Hope","Howell","autre","F",1935,"e",{note:"Moldue 📖."});wed("lyall","hope",1957);
A("remus","Remus","Lupin","lupin","M",1960,"c",{pa:["lyall","hope"],st:"pred",note:"10 mars 1960 📖. Mort en 1998 dans le canon : vivant ici. Mariage avec Tonks non retenu d'office."});
// Lovegood
A("xeno","Xenophilius","Lovegood","lovegood","M",1948,"e");A("pandora","Pandora","Lovegood","autre","F",1950,"e",{d:1991,dq:"a",note:"Meurt en 1991 dans le canon, d'une expérience de sort 📖."});wed("xeno","pandora",1977);
A("luna","Luna","Lovegood","lovegood","F",1981,"c",{pa:["xeno","pandora"],st:"pred"});
// Diggory
A("amos","Amos","Diggory","diggory","M",1950,"e");A("mmediggory","(Mme Diggory)","","autre","F",1955,"e");wed("amos","mmediggory",1975);
A("cedric","Cedric","Diggory","diggory","M",1977,"c",{pa:["amos","mmediggory"],note:"Mort en 1995 dans le canon (Tournoi) : vivant ici, 49 ans."});
// Bones
A("edgar","Edgar","Bones","bones","M",1950,"e",{note:"Meurt dans la guerre du canon : vivant ici."});A("mmebones","(Mme Bones)","","autre","F",1953,"e");wed("edgar","mmebones",1978);
A("amelia","Amelia","Bones","bones","F",1948,"e",{note:"Ministre 2004-2011 dans le canon 📖. Ici, la Ministre est Fawley depuis 2020 ✅."});
A("susan","Susan","Bones","bones","F",1980,"c",{pa:["edgar","mmebones"],note:"Élève de la saga 📖."});
// McGonagall, Slughorn, Hagrid, Dragonneau
A("robert","Robert","McGonagall","mcgonagall","M",1900,"e",{note:"Moldu, pasteur 📖."});A("isobel","Isobel","Ross","autre","F",1905,"e",{note:"Sorcière 📖."});wed("robert","isobel",1930);
A("minerva","Minerva","McGonagall","mcgonagall","F",1935,"c",{pa:["robert","isobel"],st:"hors",desc:"close",note:"PNJ ✅, Rectrice. Décision du projet : née en 1935 (promotion 1947-1954). Le canon la fait naître vers le 4 octobre 1925 : écart de dix ans assumé."});
A("horace","Horace","Slughorn","slughorn","M",1910,"e",{note:"Maître des Potions de Tom 📖. Naissance non datée par le canon."});
A("kingsley","Kingsley","Shacklebolt","shacklebolt","M",1960,"e",{note:"Auror puis Ministre dans le canon 📖. Naissance non datée (années 1960)."});
A("hagpere","(M. Hagrid)","Hagrid","hagrid","M",1900,"e",{d:1938,dq:"c",note:"Moldu 📖."});A("frid","Fridwulfa","","autre","F",1895,"e",{note:"Géante 📖, partie après la naissance."});wed("hagpere","frid",1927);
A("rubeus","Rubeus","Hagrid","hagrid","M",1928,"c",{pa:["hagpere","frid"],st:"pred",note:"Renvoyé en 1943 ✅. 98 ans en 2026."});
A("dragp","(père de Norbert)","Dragonneau","dragonneau","M",1860,"e");A("dragm","(mère de Norbert)","","autre","F",1865,"e",{note:"Éleveuse d'hippogriffes 📖."});wed("dragp","dragm",1888);
A("theseus","Thésée","Dragonneau","dragonneau","M",1890,"e",{pa:["dragp","dragm"],note:"Auror 📖."});
A("newt","Norbert","Dragonneau","dragonneau","M",1897,"c",{pa:["dragp","dragm"],st:"pred",note:"129 ans ✅, retiré dans le Dorset."});
// Granger
A("dan","Dan","Granger","granger","M",1950,"e",{note:"Moldu, dentiste."});A("emma","Emma","Granger","autre","F",1952,"e",{note:"Moldue, dentiste."});wed("dan","emma",1976);
A("hermione","Hermione","Granger","granger","F",1979,"c",{pa:["dan","emma"],st:"pred",note:"19 sept. 1979 📖. Parrain de magie : une famille sorcière désignée ✅."});
// Vingt-Huit : Abbott
A("abb1","(M. Abbott)","Abbott","abbott","M",1920,"e");A("abb2","(fils Abbott)","Abbott","abbott","M",1950,"e",{pa:["abb1"]});A("hannah","Hannah","Abbott","abbott","F",1980,"c",{pa:["abb2"],note:"Élève de la saga 📖. Mère à inventer."});
// Avery
A("avery1","Avery","Avery","avery","M",1926,"e",{note:"Camarade de Tom à Poudlard 📖."});A("avery2","(Avery fils)","Avery","avery","M",1955,"e",{pa:["avery1"],note:"Condamné en 1976 ? À décider."});
// Bulstrode
A("bul1","(M. Bulstrode)","Bulstrode","bulstrode","M",1950,"e",{pa:["violetta"],note:"Fils possible de Violetta ? Non établi."});A("millicent","Millicent","Bulstrode","bulstrode","F",1980,"c",{pa:["bul1"],note:"Élève de la saga 📖."});
// Burke
A("caractacus","Caractacus","Burke","burke","M",1912,"e",{pa:["herbert","belvina"],note:"Associé de Borgin 📖. Tom y travaille vers 1946-1950."});
// Carrow
A("car1","(M. Carrow)","Carrow","carrow","M",1925,"e",{note:"Acolyte du Cercle 📖."});A("amycus","Amycus","Carrow","carrow","M",1955,"e",{pa:["car1"],note:"Condamné en 1976 ? À décider."});A("alecto","Alecto","Carrow","carrow","F",1958,"e",{pa:["car1"]});
// Cresswell
A("cres1","(M. Cresswell)","Cresswell","cresswell","M",1940,"e");A("dirk","Dirk","Cresswell","cresswell","M",1970,"e",{pa:["cres1"],note:"Liaison avec les gobelins 📖."});
// Croupton
A("barty1","Bartemius","Croupton","crouch","M",1942,"e",{pa:["caspar","charis"],note:"Père, cadre du Ministère 📖. Naissance et parents non établis par le canon : placé ici par hypothèse."});A("barty2","Bartemius Jr.","Croupton","crouch","M",1962,"e",{pa:["barty1"],note:"Mangemort fanatique 📖. Mort en 1995 dans le canon : à décider."});
// Fawley
A("hector","Hector","Fawley","fawley","M",1885,"e",{note:"Ministre renvoyé en 1939 📖."});A("faw1","(frère d'Hector)","Fawley","fawley","M",1890,"e");A("faw2","(père de Cassiopée)","Fawley","fawley","M",1922,"e",{pa:["faw1"]});A("cassiopee","Cassiopée","Fawley","fawley","F",1962,"e",{pa:["faw2"],st:"hors",note:"Ministre depuis 2020 ✅ (PNJ). Petite-nièce d'Hector."});
// Flint
A("flint1","(M. Flint)","Flint","flint","M",1950,"e");A("marcus","Marcus","Flint","flint","M",1975,"c",{pa:["flint1"],note:"Capitaine de Serpentard 📖."});
// Gamp
A("gamp1","(frère de Hesper)","Gamp","gamp","M",1880,"e");A("gamp2","(fils Gamp)","Gamp","gamp","M",1915,"e",{pa:["gamp1"]});
// Londubat
A("augusta","Augusta","Londubat","londubat","F",1930,"e",{note:"Grand-mère de Neville 📖. Harfang et Callidora Londubat ont un fils et une fille jamais nommés (lien avec Augusta : incertain)."});A("algie","Algie","Londubat","londubat","M",1932,"e",{note:"Frère du père de Frank, grand-oncle de Neville 📖."});
A("longb1","(M. Londubat)","Londubat","londubat","M",1928,"e",{note:"Frère d’Algie, père de Frank 📖."});wed("longb1","augusta",1953);
A("frank","Frank","Londubat","londubat","M",1957,"e",{pa:["longb1","augusta"],note:"Auror 📖. Né entre 1957 et 1959 selon le wiki."});A("alice","Alice","Londubat","autre","F",1957,"e",{note:"Aurore 📖."});wed("frank","alice",1978);
A("neville","Neville","Londubat","londubat","M",1980,"c",{pa:["frank","alice"],st:"pred"});
// Macmillan
A("mac1","(M. Macmillan)","Macmillan","macmillan","M",1950,"e");A("ernie","Ernie","Macmillan","macmillan","M",1980,"c",{pa:["mac1"],note:"Élève de la saga 📖."});
// Nott
A("cantankerus","Cantankerus","Nott","nott","M",1895,"e",{note:"Auteur de la liste des Vingt-Huit (1930) 📖."});A("nott2","(M. Nott)","Nott","nott","M",1950,"e",{pa:["cantankerus"]});A("theodore","Theodore","Nott","nott","M",1980,"c",{pa:["nott2"],note:"Élève de la saga 📖."});
// Ollivander
A("garrick","Garrick","Ollivander","ollivander","M",1915,"e",{note:"Centenaire ✅ si vivant : à confirmer."});A("olli2","(héritier Ollivander)","Ollivander","ollivander","M",1950,"e",{pa:["garrick"]});
// Parkinson
A("park1","(M. Parkinson)","Parkinson","parkinson","M",1950,"e");A("pansy","Pansy","Parkinson","parkinson","F",1980,"c",{pa:["park1"],note:"Élève de la saga 📖."});
// Rosier
A("ros1","(père de Druella)","Rosier","rosier","M",1900,"e",{note:"Père de Druella ✅."});A("evan","Evan","Rosier","rosier","M",1955,"e",{pa:["ros1"],note:"Mangemort tué en 1980 dans le canon : vivant ici, sort à décider."});
// Rowle
A("rowle1","(M. Rowle)","Rowle","rowle","M",1925,"e");A("thorfinn","Thorfinn","Rowle","rowle","M",1955,"e",{pa:["rowle1"]});
// Selwyn
A("sel1","(père d'Isolde)","Selwyn","selwyn","M",1960,"e");A("sel2","(mère d'Isolde)","","autre","F",1962,"e");wed("sel1","sel2",1985);
// Shafiq / Travers / Yaxley / Greengrass / Crabbe / Goyle
A("shafiq1","(un Shafiq)","Shafiq","shafiq","M",1930,"e",{note:"Place libre."});
A("trav1","(M. Travers)","Travers","travers","M",1925,"e");A("trav2","Travers","Travers","travers","M",1950,"e",{pa:["trav1"],note:"Mangemort 📖."});
A("corban","Corban","Yaxley","yaxley","M",1957,"e",{note:"Mangemort 📖."});
A("daphne","Daphné","Greengrass","greengrass","F",1980,"e",{note:"Camarade de Drago 📖."});
A("crabbe1","Vincent","Crabbe","crabbe","M",1950,"e",{pa:["irma"],note:"Mère possible : Irma ? Non établi."});A("crabbe2","Vincent Jr.","Crabbe","crabbe","M",1980,"c",{pa:["crabbe1"]});
A("goyle1","Gregory","Goyle","goyle","M",1950,"e");A("goyle2","Gregory Jr.","Goyle","goyle","M",1980,"c",{pa:["goyle1"]});

const $=s=>root.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const full=p=>(p.prenom+" "+p.nom).trim();
const kids=id=>Object.values(P).filter(c=>c.pa.includes(id)).sort((a,b)=>a.b-b.b);
const famList=Object.entries(FAM).filter(([k,f])=>!f.hide);
const QL={c:["canon","qc"],a:["canon adaptable","qa"],r:["Revelio","qr"],e:["estimé","qe"]};
const qbad=(q,y)=>{if(q==="c"&&y>=1946)q="a";const x=QL[q];return x?`<span class="q ${x[1]}">${x[0]}</span>`:""};
const ST={pred:"personnage de la saga (fiche prédéfinie)",hors:"hors de portée des joueurs",staff:"compte ou fiche du staff",pnj:"PNJ",libre:"libre"};

// ---- tree order
function tree(f){
 const out=[],seen=new Set();
 const inF=p=>p.fam===f;
 const roots=Object.values(P).filter(p=>inF(p)&&!p.pa.some(x=>P[x]&&inF(P[x]))).sort((a,b)=>a.b-b.b);
 const walk=(p,d,outD)=>{if(seen.has(p.id))return;seen.add(p.id);out.push({p,d,out:!inF(p)});
  if(outD>=1)return;kids(p.id).forEach(c=>walk(c,d+1,inF(c)?0:outD+1))};
 roots.forEach(r=>walk(r,0,0));
 return out;
}
function span(rows,B0,B1){let a=Math.min(...rows.map(r=>r.p.b),B0)-24;a=Math.floor(a/10)*10;return[a,Math.max(NOW+4,B1+4)]}
function loom(f,B0,B1){
 const rows=tree(f);if(!rows.length)return"";
 const[a,z]=span(rows,B0,B1),x=y=>((y-a)/(z-a)*100).toFixed(2)+"%";
 let ticks="",gls="";for(let y=Math.ceil(a/20)*20;y<=z;y+=20){if(Math.abs(y-(B0+B1)/2)>(z-a)*.07)ticks+=`<span style="left:${x(y)}">${y}</span>`;gls+=`<i class="gl" style="left:${x(y)}"></i>`}
 const r=rows.map(({p,d,out})=>{
  const end=p.d??NOW,unknownEnd=p.d==null&&p.b<1900;
  const rings=p.sp.filter(s=>s.y).map(s=>`<i class="ring ${s.k==="promesse"?"pr":""}" style="left:${x(s.y)}" title="${esc((s.k==="promesse"?"Promesse : ":"Mariage : ")+full(P[s.id])+" ("+s.y+")")}"></i>`).join("");
  const sp=p.sp.map(s=>P[s.id]).filter(Boolean).map(s=>s.prenom).join(", ");
  const dt=`${p.bq==="e"?"v. ":""}${p.b}${p.d?"–"+p.d:unknownEnd?"–?":""}${sp?" ∞ "+sp:""}`;
  return`<div class="row" data-id="${p.id}" tabindex="0"><div class="nm ${out?"out":""}" style="--d:${d}">${esc(full(p))}${out?" <i>("+esc(FAM[p.fam]?.n||"")+")</i>":""}</div><div class="t"><i class="life ${p.bq==="e"?"est":""} ${unknownEnd?"open":""} ${p.d?"gone":""}" style="left:${x(p.b)};width:calc(${x(end)} - ${x(p.b)})"></i>${rings}${(p.b-a)/(z-a)>.16?`<span class="dates" style="right:calc(100% - ${x(p.b)});padding:0 6px 0 0">${esc(dt)}</span>`:`<span class="dates" style="left:${x(end)}">${esc(dt)}</span>`}</div></div>`}).join("");
 return`<div class="loom"><div class="ax"><div class="fn">${esc(FAM[f].n)}</div><div class="t">${ticks}</div></div><div class="body">${r}<div class="ov" style="position:absolute;inset:0;left:var(--nc);pointer-events:none">${gls}<i class="win" style="left:${x(B0)};width:calc(${x(B1+1)} - ${x(B0)})"><b>${B0}–${B1}</b></i><i class="now" style="left:${x(NOW)}"></i></div></div></div>`;
}

// ---- options
const alive=(p,y,male)=>p.d==null||p.d>=y-(male?1:0);
const fert=(p,y)=>{const g=y-p.b;return p.sexe==="F"?g>=17&&g<=50:g>=17&&g<=80};
function why(p,B0,B1){ // returns [level,reasons]
 const r=[];let lv=2;const mid=(B0+B1)/2;
 const okYears=[];for(let y=B0;y<=B1;y++)if(fert(p,y))okYears.push(y);
 if(!okYears.length){const g=Math.round(mid-p.b);return[0,[g<17?`${p.prenom} aurait ${g} ans`:`${p.prenom} aurait ${g} ans, trop ${p.sexe==="F"?"âgée":"âgé"}`]]}
 if(!alive(p,B0,p.sexe==="M")){if(p.dq==="a"){lv=1;r.push(`mort en ${p.d} dans le canon d'après 1945 : le staff peut revoir cette date`)}else return[0,[`mort${p.sexe==="F"?"e":""} en ${p.d}`]]}
 if(p.desc==="close")return[0,[p.note||"descendance close"]];
 if(p.st==="hors")return[0,[`${full(p)} est ${ST.hors}`]];
 const g=Math.round(mid-p.b);
 if((p.sexe==="F"&&g>44)||(p.sexe==="M"&&g>62)){lv=Math.min(lv,1);r.push(`parent tardif (${g} ans)`)}
 if(p.bq==="e")r.push(`naissance de ${p.prenom} estimée (v. ${p.b})`);
 if(p.st==="pred"){lv=Math.min(lv,1);r.push(`${p.prenom} est un personnage de la saga : à voir avec son joueur et le staff`)}
 if(p.st==="staff"){lv=Math.min(lv,1);r.push(`${p.prenom} est tenu par le staff : à demander`)}
 return[lv,r];
}

// ---- detail
function detail(id){const p=P[id];if(!p)return;
 root.querySelectorAll(".row").forEach(r=>r.classList.toggle("sel",r.dataset.id===id));
 const ln=x=>`<button class="lk" data-go="${x.id}">${esc(full(x))}</button>`;
 const pa=p.pa.map(x=>P[x]).filter(Boolean),k=kids(id);
 $("#det").innerHTML=`<h2 style="margin:0;font-size:24px">${esc(full(p))}</h2><dl>
 <dt>Famille</dt><dd>${esc(FAM[p.fam]?.n||"")}</dd>
 <dt>Naissance</dt><dd>${p.bq==="e"?"vers ":""}${p.b} ${qbad(p.bq,p.b)}</dd>
 <dt>Mort</dt><dd>${p.d?`${p.d} ${qbad(p.dq,p.d)}`:p.b<1900?"inconnue":`vivant${p.sexe==="F"?"e":""}, ${NOW-p.b} ans en 2026`}</dd>
 <dt>Parents</dt><dd>${pa.length?pa.map(ln).join(" et "):"inconnus"}</dd>
 <dt>Union</dt><dd>${p.sp.length?p.sp.map(s=>`${s.k==="promesse"?"promis à ":""}${ln(P[s.id])}${s.y?" ("+(s.k==="promesse"?"":"v. ")+s.y+")":""}`).join("<br>"):"aucune connue"}</dd>
 <dt>Enfants</dt><dd>${k.length?k.map(ln).join(", "):p.desc==="close"?"aucun, et il n'y en aura pas":"aucun connu"}</dd>
 <dt>Jouable</dt><dd>${ST[p.st]}</dd></dl>${p.note?`<p style="margin:10px 0 0;font-size:15px">${esc(p.note)}</p>`:""}`;
 try{localStorage.setItem("tl-sel",id)}catch(e){}
}

let S={fams:["weasley"],age:20,link:"any",pick:null,q:""};
const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
// ======== v4 : parcours guidé ========
const LV=[["no","impossible"],["warn","à valider"],["ok","possible"]];
const GR=["Vingt-Huit","Sang-pur","Sang-mêlé","Né-moldu"];
const GC={"Vingt-Huit":"#dcbd74","Sang-pur":"#cfc8b4","Sang-mêlé":"#c58f62","Né-moldu":"#8fb4d8"};
const sortN=(a,b)=>a[1].n.localeCompare(b[1].n,"fr");
const initial=p=>{const m=(p.prenom||"").match(/[A-Za-zÀ-ÿ]/);return m?m[0].toUpperCase():"?"};
const yrs=p=>`${p.bq==="e"?"v. ":""}${p.b}${p.d?"–"+p.d:""}`;
const studyTxt=(B0,B1)=>{const f=n=>n<1||n>7?null:n===1?"1re":n+"e";const one=y=>{const a=f(2009-y),b=f(2008-y);const t=[a&&`${a} année si né de janvier à août`,b&&`${b} année si né de septembre à décembre`].filter(Boolean);return t.length?`né en ${y} : ${t.join(", ")}`:`né en ${y}`};return[one(B0),one(B1)].join(" · ")};
// ---- options
const sibList=(par)=>par.length?Object.values(P).filter(c=>par.every(x=>c.pa.includes(x.id))).sort((a,b)=>a.b-b.b):[];
function gen(f,B0,B1){
 const rows=tree(f).map(r=>r.p),L=[],done=new Set();
 rows.forEach(p=>{
  const[lv,rs]=why(p,B0,B1);
  const spouses=p.sp.filter(s=>s.k==="mariage").map(s=>P[s.id]);
  spouses.forEach(s=>{const k=[p.id,s.id].sort().join("+");if(done.has(k))return;done.add(k);
   const w=why(s,B0,B1),fa=p.sexe==="M"?p:s,mo=p.sexe==="M"?s:p,l=Math.min(lv,w[0]);
   L.push({k:"naitre",lv:l,par:[fa,mo],nom:fa.nom||"?",fam:f,r:l?[...rs,...w[1]]:[...(lv?[]:rs),...(w[0]?[]:w[1])]})});
  if(p.desc==="fixe"&&spouses.length)return;
  if(lv===0){if(!spouses.length)L.push({k:"naitre",lv:0,par:[p],nom:p.nom,fam:f,r:rs});return}
  const married=spouses.some(s=>alive(s,B0,s.sexe==="M"));
  L.push({k:"naitre",lv:married?Math.min(lv,1):lv,par:[p],nom:p.sexe==="M"?p.nom:`celui du père (ou ${p.nom}, si elle l'élève seule)`,fam:f,r:[...rs,...(married?["hors mariage : un enfant illégitime, scandale assuré dans une Lignée"]:[])]});
 });
 rows.forEach(p=>{if(p.desc!=="ouverte"||p.st==="hors"||p.fam!==f)return;
  const lo=Math.max(B0-45,p.b+20),hi=Math.min(B1-18,p.b+(p.sexe==="F"?48:65),p.d??9999);
  if(lo>hi)return;
  const r=[`le parent intermédiaire serait né entre ${lo} et ${hi}`];
  if(p.st!=="libre")r.push(`${p.prenom} : ${ST[p.st]}, à voir avec le staff`);
  if(p.bq==="e")r.push(`naissance de ${p.prenom} estimée (v. ${p.b})`);
  L.push({k:"cousin",lv:(p.st==="pred"||p.st==="staff")?1:2,par:[p],nom:p.sexe==="M"?p.nom:"celui du père",fam:f,lo,hi,r});
 });
 const age=NOW-B1;
 if(age>=18)rows.filter(p=>p.fam===f&&p.d==null&&Math.abs((NOW-p.b)-age)<=12&&!p.sp.some(s=>s.k==="mariage"&&P[s.id].d==null)).forEach(p=>{
  const pr=p.sp.find(s=>s.k==="promesse");
  L.push({k:"mariage",lv:p.st==="hors"?0:(pr||p.st!=="libre")?1:2,spouse:p,nom:p.nom,fam:f,r:[pr?`déjà promis${p.sexe==="F"?"e":""} à ${full(P[pr.id])}`:"",p.st!=="libre"?ST[p.st]:""].filter(Boolean)})});
 return L;
}
function genCross(fa,fb,B0,B1){
 const A=tree(fa).map(r=>r.p),Bs=tree(fb).map(r=>r.p),U=[],seen=new Set();
 A.forEach(p=>Bs.forEach(q=>{if(p.sexe===q.sexe||p===q)return;const k=[p.id,q.id].sort().join("+");if(seen.has(k))return;seen.add(k);
  const w1=why(p,B0,B1),w2=why(q,B0,B1);if(!w1[0]||!w2[0])return;
  const fat=p.sexe==="M"?p:q,mo=p.sexe==="M"?q:p;
  const wedTo=x=>x.sp.find(s=>s.k==="mariage"&&P[s.id].d==null);
  const other=[p,q].filter(x=>wedTo(x)&&wedTo(x).id!==(x===p?q:p).id);
  const prom=[p,q].map(x=>x.sp.find(s=>s.k==="promesse")).filter(Boolean);
  const pair=wedTo(p)?.id===q.id;
  U.push({k:"croise",lv:Math.min(w1[0],w2[0],other.length||prom.length?1:2),par:[fat,mo],nom:fat.nom,fam:"x",r:[...(pair?["couple déjà marié"]:[]),...other.map(x=>`${x.prenom} est marié${x.sexe==="F"?"e":""} à ${full(P[wedTo(x).id])} : union cachée ou remariage`),...prom.map(()=>"une promesse de Lignée à rompre"),...w1[1],...w2[1]]})}));
 return U;
}
const links=(fa,fb)=>{const A=tree(fa).map(r=>r.p),Bs=tree(fb).map(r=>r.p),ls=new Set(),o=[];A.forEach(p=>p.sp.forEach(s=>{const q=P[s.id],k=[p.id,q.id].sort().join();if(Bs.includes(q)&&!ls.has(k)){ls.add(k);o.push(`${full(p)} ∞ ${full(q)}${s.y?" ("+s.y+")":""}`)}}));return o};
const okey=o=>[o.k,(o.par||[]).map(p=>p.id).join("+"),o.spouse?o.spouse.id:""].join("|");
// ---- drawing
const sig=(k,f)=>{const c=GC[f.s]||"#dcbd74";return`<svg viewBox="0 0 48 56" aria-hidden="true"><defs><linearGradient id="g${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".95"/><stop offset="1" stop-color="${c}" stop-opacity=".45"/></linearGradient></defs><path d="M24 2 44 9v19c0 14-10 23-20 26C14 51 4 42 4 28V9z" fill="url(#g${k})" stroke="${c}" stroke-width="1.5"/><path d="M24 7 39 12v16c0 11-8 18-15 21-7-3-15-10-15-21V12z" fill="none" stroke="#0b0a08" stroke-opacity=".35"/><text x="24" y="34" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="22" fill="#1a1409">${esc(f.n[0])}</text></svg>`};
const nd=(p,x)=>`<div class="nd ${p.fam===S.fams[1]?"b":""} ${x||""}"><i class="av">${esc(initial(p))}</i><b>${esc(p.prenom)}</b><small>${esc(yrs(p))}</small></div>`;
const unk=(t,s)=>`<div class="nd u"><i class="av">?</i><b>${esc(t)}</b>${s?`<small>${esc(s)}</small>`:""}</div>`;
const toi=(B0,B1)=>`<div class="nd me"><i class="av">TOI</i><b>ton personnage</b><small>né en ${B0} ou ${B1}</small></div>`;
function treeHTML(o,B0,B1){
 const rg='<span class="rg"></span>',vl='<span class="vl"></span>';
 if(o.k==="mariage")return`<div class="tr">${nd(o.spouse)}<span class="rg ring"></span>${toi(B0,B1)}</div>`;
 if(o.k==="cousin")return`<div class="tr col">${nd(o.par[0])}${vl}${unk("enfant à inventer",`né ${o.lo}–${o.hi}`)}${vl}${toi(B0,B1)}</div>`;
 const pr=o.par.map(p=>nd(p)).join(rg)+(o.par.length===1?'<span class="rg dash"></span>'+unk("partenaire à inventer"):"");
 const sb=sibList(o.par),bef=sb.filter(c=>c.b<=B1).map(c=>nd(c,"sm")).join(""),aft=sb.filter(c=>c.b>B1).map(c=>nd(c,"sm")).join("");
 return`<div class="tr col"><div class="tr">${pr}</div>${vl}<div class="tr kids">${bef}${toi(B0,B1)}${aft}</div></div>`;
}
const KT={naitre:"Naître dans la famille",croise:"Naître des deux familles",cousin:"Cousin éloigné",mariage:"Entrer par mariage"};
function title(o){if(o.k==="mariage")return`Épouser ${full(o.spouse)}`;if(o.k==="cousin")return`Petit-enfant de ${full(o.par[0])}`;return o.par.length===2?`Enfant de ${full(o.par[0])} et ${full(o.par[1])}`:`Enfant de ${full(o.par[0])} et d'un${o.par[0].sexe==="M"?"e":""} partenaire à inventer`}
function cardHTML(o,B0,B1,i){const[c,lab]=LV[o.lv];const on=S.pick===okey(o);
 return`<article class="opt ${c} ${on?"pick":""}"><div class="oh"><span class="ok">${KT[o.k]}</span><span class="tag">${lab}</span></div><h4>${esc(title(o))}</h4>${treeHTML(o,B0,B1)}<p class="nm2">Nom de famille porté : <b>${esc(o.nom)}</b></p>${o.r.length?`<ul>${o.r.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}${o.lv?`<button class="go" data-pick="${i}">${on?"Choisie ✓":"Choisir cette option"}</button>`:""}</article>`}
let CUR=[];
// ---- hero art
function art(){const W=380,H=250,seed=[0.1,0.7,0.3,0.9,0.5,0.2,0.8];let s='<defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1dfa8"/><stop offset="1" stop-color="#b8902e"/></linearGradient><radialGradient id="ah"><stop offset="0" stop-color="#dcbd74" stop-opacity=".55"/><stop offset="1" stop-color="#dcbd74" stop-opacity="0"/></radialGradient></defs>';
 const lv=[[[190,28]],[[90,100],[190,100],[290,100]],[[40,180],[110,180],[160,180],[220,180],[270,180],[340,180]]],par=[[0,0,0,1,1,2,2]];
 const L=(a,b)=>`<path d="M${a[0]} ${a[1]+9}C${a[0]} ${(a[1]+b[1])/2} ${b[0]} ${(a[1]+b[1])/2} ${b[0]} ${b[1]-9}" fill="none" stroke="#dcbd74" stroke-opacity=".55" stroke-width="1.4"/>`;
 lv[1].forEach(c=>s+=L(lv[0][0],c));[[0,0],[0,1],[1,2],[1,3],[2,4],[2,5]].forEach(([p,c])=>s+=L(lv[1][p],lv[2][c]));
 s+=`<circle cx="${lv[2][2][0]}" cy="${lv[2][2][1]}" r="30" fill="url(#ah)"/>`;
 const node=(p,me)=>`<rect x="${p[0]-7}" y="${p[1]-7}" width="14" height="14" transform="rotate(45 ${p[0]} ${p[1]})" fill="${me?"url(#ag)":"#0b0a08"}" stroke="#dcbd74" stroke-width="${me?0:1.5}"/>`;
 lv.flat().forEach((p,i)=>s+=node(p,i===1+3-1+0&&false));
 s+=node(lv[2][2],true);
 s+=`<text x="${lv[2][2][0]}" y="${lv[2][2][1]+30}" text-anchor="middle" font-family="Cinzel,serif" font-size="12" fill="#f1dfa8" letter-spacing="2">TOI</text>`;
 return`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Un arbre dont un nœud doré représente ton personnage">${s}</svg>`}
// ---- render
const fb0=()=>S.fams[1]||"";
function save(){try{localStorage.setItem("tl4",JSON.stringify({fams:S.fams,age:S.age,link:S.link,pick:S.pick}))}catch(e){}}
function grid(){const q=norm(S.q.trim());
 $("#fgrid").innerHTML=GR.map(g=>{const arr=famList.filter(([k,f])=>f.s===g&&tree(k).length&&(!q||norm(f.n).includes(q))).sort(sortN);if(!arr.length)return"";
  return`<h3 class="gt">${g}</h3><div class="fg">${arr.map(([k,f])=>`<button class="fc ${S.fams.includes(k)?"on":""}" data-f="${k}" aria-pressed="${S.fams.includes(k)}">${sig(k,f)}<b>${esc(f.n)}</b>${S.fams.includes(k)?`<em>${S.fams.indexOf(k)+1}</em>`:""}</button>`).join("")}</div>`}).join("")||`<p class="empty">Aucune famille de ce nom.</p>`;
 const ps=q.length>1?Object.values(P).filter(p=>FAM[p.fam]&&!FAM[p.fam].hide&&norm(full(p)).includes(q)).slice(0,6):[];
 $("#pfound").innerHTML=ps.length?`<span>Personnes :</span>`+ps.map(p=>`<button class="pf" data-pf="${p.fam}">${esc(full(p))} <small>${p.b} · ${esc(FAM[p.fam].n)}</small></button>`).join(""):"";
 $("#chosen").innerHTML=S.fams.map(k=>`<button class="ch" data-rm="${k}">${esc(FAM[k].n)} <i>×</i></button>`).join("")+(S.fams.length===1?`<span class="mut">Tu peux en choisir une deuxième pour croiser deux familles.</span>`:"")}
function render(){
 const a=S.age,B0=2025-a,B1=2026-a,A=S.fams[0],B=S.fams[1]||"";
 $("#ageo").textContent=a+" ans";$("#age").value=a;
 $("#born").textContent=`Né en ${B0} ou ${B1}. `+(a<=25?studyTxt(B0,B1)+".":"Un adulte hors études : un « ancien » de l'Université ou un Sans-Cursus.");
 root.querySelectorAll("[data-age]").forEach(b=>b.classList.toggle("on",+b.dataset.age===a));
 root.querySelectorAll("[data-link]").forEach(b=>b.classList.toggle("on",b.dataset.link===S.link));
 grid();
 let all=[];
 S.fams.forEach(f=>all.push(...gen(f,B0,B1)));
 if(B)all.unshift(...genCross(A,B,B0,B1));
 const want={any:["naitre","croise","cousin","mariage"],born:["naitre","croise"],cousin:["cousin"],marry:["mariage"]}[S.link];
 all=all.filter(o=>want.includes(o.k));
 all.sort((x,y)=>y.lv-x.lv);CUR=all;
 const yes=all.filter(o=>o.lv>0),no=all.filter(o=>o.lv===0);
 $("#rt").textContent=B?`${FAM[A].n} et ${FAM[B].n}`:`Famille ${FAM[A].n}`;
 $("#rs").textContent=[FAM[A].note,B?FAM[B].note:""].filter(Boolean).join(" ");
 $("#looms").innerHTML=loom(A,B0,B1)+(B?loom(B,B0,B1):"");
 $("#sum").innerHTML=`<div><b>${all.filter(o=>o.lv===2).length}</b><span>possibles tout de suite</span></div><div><b>${all.filter(o=>o.lv===1).length}</b><span>à valider avec le staff</span></div><div><b>${no.length}</b><span>impossibles</span></div>`;
 const lk=B?links(A,B):[];
 $("#xl").innerHTML=B?`<p class="xl"><b>Liens déjà tissés :</b> ${lk.length?lk.map(esc).join(" · "):"aucun mariage connu entre les deux familles."}</p>`:"";
 $("#opts").innerHTML=(S.link==="marry"&&a<18?`<p class="empty">On ne se marie pas avant 18 ans.</p>`:"")+(yes.length?yes.map(o=>cardHTML(o,B0,B1,all.indexOf(o))).join(""):`<p class="empty">Rien de possible avec ces choix. Essaie un autre âge, un autre lien ou une autre famille.</p>`)+(no.length?`<details class="nono"><summary>${no.length} option${no.length>1?"s":""} impossible${no.length>1?"s":""}, et pourquoi</summary><div class="og">${no.map(o=>cardHTML(o,B0,B1,all.indexOf(o))).join("")}</div></details>`:"");
 fiche(B0,B1);save();
}
function ficheText(o,B0,B1){
 const fams=[...new Set([...(o.par||[]).map(p=>p.fam),o.spouse?.fam].filter(Boolean))].filter(k=>FAM[k]&&!FAM[k].hide).map(k=>FAM[k].n);
 const sb=o.par?sibList(o.par).map(c=>`${c.prenom} (${c.b})`).join(", "):"";
 const st=o.lv===2?"possible, sans validation nécessaire":"à valider avec le staff";
 return[`FICHE D'ANCRAGE · Tapisserie des Lignées`,``,`Nom de famille : ${o.nom}`,`Naissance : ${B0} ou ${B1} (${NOW-B1} ans en 2026)`,`Rattachement : ${title(o)}`,o.k==="cousin"?`Parent intermédiaire à inventer, né entre ${o.lo} et ${o.hi}`:null,fams.length?`Famille(s) : ${fams.join(", ")}`:null,o.par&&o.k!=="cousin"?`Fratrie connue : ${sb||"aucune, ton personnage serait l'aîné ou l'unique"}`:null,`Statut : ${st}`,o.r.length?`À régler : ${o.r.join(" ; ")}`:null,``,`À toi d'inventer : le prénom, le caractère, l'histoire.`].filter(x=>x!==null).join("\n")}
function fiche(B0,B1){const o=CUR.find(x=>okey(x)===S.pick&&x.lv>0);
 if(!o){$("#fiche").innerHTML=`<div class="empty-f">${art()}<p>Choisis une option à gauche : ta fiche d'ancrage apparaît ici, prête à copier dans ta présentation.</p></div>`;return}
 const t=ficheText(o,B0,B1);
 $("#fiche").innerHTML=`<p class="eb">Ta fiche d'ancrage</p><h2>${esc(title(o))}</h2>${treeHTML(o,B0,B1)}<textarea id="ft" readonly rows="10" aria-label="Fiche d'ancrage">${esc(t)}</textarea><div class="fb"><button class="go" id="cp">Copier la fiche</button><button class="ghost" id="un">Changer d'option</button></div><p class="hint" id="cpm"></p>`;
 $("#cp").onclick=async()=>{const el=$("#ft");try{await navigator.clipboard.writeText(el.value);$("#cpm").textContent="Copié. Colle-la dans ta présentation."}catch(e){el.focus();el.select();$("#cpm").textContent="Sélectionnée : fais Ctrl+C (ou Cmd+C)."}};
 $("#un").onclick=()=>{S.pick=null;render()};
}
// ---- events
root.addEventListener("click",e=>{
 const f=e.target.closest("[data-f]");if(f){const k=f.dataset.f,i=S.fams.indexOf(k);if(i>=0){if(S.fams.length>1)S.fams.splice(i,1)}else{S.fams.push(k);if(S.fams.length>2)S.fams.shift()}S.pick=null;render();return}
 const rm=e.target.closest("[data-rm]");if(rm){if(S.fams.length>1)S.fams=S.fams.filter(k=>k!==rm.dataset.rm);S.pick=null;render();return}
 const pf=e.target.closest("[data-pf]");if(pf){const k=pf.dataset.pf;if(!S.fams.includes(k)){S.fams.push(k);if(S.fams.length>2)S.fams.shift()}S.q="";$("#q").value="";S.pick=null;render();return}
 const ag=e.target.closest("[data-age]");if(ag){S.age=+ag.dataset.age;S.pick=null;render();return}
 const lk=e.target.closest("[data-link]");if(lk){S.link=lk.dataset.link;S.pick=null;render();return}
 const pk=e.target.closest("[data-pick]");if(pk){const o=CUR[+pk.dataset.pick];S.pick=okey(o);render();$("#fiche").scrollIntoView({behavior:"smooth",block:"nearest"});return}
 const r=e.target.closest(".row");if(r)detail(r.dataset.id);
 const g=e.target.closest("[data-go]");if(g){detail(g.dataset.go)}
});
root.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.classList?.contains("row"))detail(e.target.dataset.id)});
$("#age").addEventListener("input",e=>{S.age=+e.target.value;S.pick=null;render()});
$("#q").addEventListener("input",e=>{S.q=e.target.value;grid()});
$("#rnd").addEventListener("click",()=>{const l=famList.filter(([k])=>tree(k).length).map(([k])=>k);S.fams=[l[Math.floor(Math.random()*l.length)]];S.pick=null;render()});
try{const sv=JSON.parse(localStorage.getItem("tl4")||"{}");if(Array.isArray(sv.fams)){const ok=sv.fams.filter(k=>FAM[k]&&!FAM[k].hide).slice(0,2);if(ok.length)S.fams=ok}if(sv.age>=18&&sv.age<=70)S.age=sv.age;if(sv.link)S.link=sv.link;if(sv.pick)S.pick=sv.pick}catch(e){}
$("#hart").innerHTML=art();
render();detail("ron");

})();
})();
