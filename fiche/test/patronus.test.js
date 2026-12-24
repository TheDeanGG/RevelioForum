import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { tirerPatronus, infoPatronus } from '../src/fiches.js';
import catalogue from '../src/patronus.json' with { type: 'json' };

const js = readFileSync(new URL('../front/fiche.js', import.meta.url), 'utf8');
const part = (start, end) => js.slice(js.indexOf(start), js.indexOf(end, js.indexOf(start)));
const noop = () => {};
const ui = { BASE:'', S:{}, esc:String, dateLong:noop, patBloque:()=>false, sonExplosion:noop,
  sonRevelation:noop, render:noop, setTimeout:noop, appel:()=>assert.fail('Nouveau tirage interdit') };
runInNewContext(part('var RAR =', '/* Son du Patronus') + part('function invoquerPatronus()', '/* Orbe à maintenir'), ui);

test('150 formes, images, descriptions et choix du staff concordent', () => {
  assert.deepEqual(JSON.parse(JSON.stringify(ui.FORMES)), catalogue);
  assert.equal(ui.PATLIST('').length, 150);
  for (const key of ['fr','image','id','description']) assert.equal(new Set(catalogue.map(x=>x[key])).size,150);
  for (const x of catalogue) {
    const html = ui.patronus({patronus:x.fr, patronus_info:{...x, choisi:true}});
    assert.ok(html.includes('img/patronus/'+x.image) && html.includes(x.description), x.fr);
    assert.equal(readFileSync(new URL('../front/img/patronus/'+x.image,import.meta.url)).toString('ascii',8,12),'WEBP');
  }
});
test('Seuils et sélection uniforme du serveur et de la démo', () => {
  for (const [k,min,max,n] of [['commun',0,75,98],['inhabituel',75,95,32],['très rare',95,99,15],['exceptionnel',99,100,5]]) {
    const pool = catalogue.filter(x=>x.rarete===k);
    assert.equal(pool.length,n);
    for(const draw of [tirerPatronus,ui.tirageDemo]) for(const r of [min/100,max/100-1e-8]){
      pool.forEach((x,i)=>{const seq=[r,(i+.5)/n];assert.equal(draw(()=>seq.shift()).id,x.id);});
    }
  }
});
test('Ancienne forme conservée sans image arbitraire',()=>{
  const nom='Biche / Cerf';
  assert.equal(infoPatronus(nom).rarete,'inhabituel');
  assert.equal(ui.patImg({patronus:nom}),'');
  assert.equal(ui.PATLIST(nom)[0][0],nom);
});
test('Revoir et passer sans POST ni révélation anticipée',async()=>{
  ui.S.fiche={patronus:'Phénix',patronus_info:{choisi:true,rarete:'exceptionnel'}};
  ui.invoquerPatronus();
  assert.doesNotMatch(ui.patronus(ui.S.fiche),/phoenix.webp|Phénix/i);
  ui.S.pat.passer();
  await new Promise(resolve=>setImmediate(resolve));
  assert.match(ui.patronus(ui.S.fiche),/phoenix.webp/);
});
