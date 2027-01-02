import {statSync} from 'node:fs';
// 2026-12-11 ちきんの決定：もみじの もりの 大ゴールの 先に「雪の道」（新しい マップでは なく 続き）
//  - 20マス・1マス 30pt（合計 600pt）
//  - 1マス目：去年の クリスマスの おもいで「配達しゅっぱつ！」（season-07）
//  - 日常本 37〜41話・スクラッチ 5マス（10・10・10・15・40。5pt は なし）・マック券・シュークリーム券
//  - のこり 7マスは「ゆきの みちの ❓」：開けられて 道は すすむ。中身は あとで ちきんが きめる
//  - おとしだま（season-08）は 1月まで とっておく
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {REWARDS,MOMIJI,CHICKEN_POINTS,YUKI_LATER,emptyCubePlayer,season,sanitizeCubePlayer,nodeById,openGate,nodeState,mangaOf,mangaPlan,mergeCubePlayer} from '../src/drill/cosmicube.js';
import {parentLabel,openedLabel} from '../src/drill/parent-mode.js';
import {rewardFace} from '../src/drill/cosmicube-ui.js';
import {episodeById} from '../src/manga/catalog.js';

const DAY='2026-12-12';
const YUKI=Array.from({length:20},(_,i)=>`yuki-${String(i+1).padStart(2,'0')}`);
const PLAN={ // マス → 中身
 '01':'anime-1','02':'manga-51','03':'manga-50','04':'chicken-yuki-04','05':'manga-52',
 '06':'yuki-mac','07':'anime-2','08':'chicken-yuki-08','09':'manga-53','10':'anime-3',
 '11':'anime-4','12':'chicken-yuki-12','13':'manga-54','14':'yuki-cream','15':'yuki-15-later',
 '16':'chicken-yuki-16','17':'manga-55','18':'yuki-18-later','19':'yuki-19-later','20':'chicken-yuki-20'};
const BEFORE_GOAL=['momiji-01','momiji-02','momiji-morisaku','momiji-usako','momiji-03','momiji-04','momiji-05','momiji-34','momiji-35','momiji-secret','momiji-37','momiji-song','momiji-36','momiji-st2','momiji-st1','momiji-41','momiji-40',
 ...Array.from({length:14},(_,i)=>`momiji-oku-${String(i+1).padStart(2,'0')}`),'momiji-goal'];
function rich(pt){const p=emptyCubePlayer();for(let i=0;pt>0;i++,pt-=500)season(p).earned.push({id:`r${i}`,day:'2026-12-01',pt:Math.min(500,pt)});return sanitizeCubePlayer(p);}
function openPath(p,ids,day=DAY){for(const id of ids){const r=openGate(p,id,day);assert.ok(r.ok,`${id} ${r.reason}`);p=r.player;}return p;}

test('雪の道：大ゴールの 先に 20マス・1マス 30pt（合計 600pt）の 1本道', ()=>{
 const nodes=MOMIJI.nodes.filter(n=>n.id.startsWith('yuki-'));
 assert.deepEqual(nodes.map(n=>n.id),YUKI);
 assert.ok(nodes.every(n=>n.cost===30&&n.small));
 assert.equal(nodes.reduce((a,n)=>a+n.cost,0),600);
 assert.deepEqual(nodeById('yuki-01').requires,['momiji-goal']);
 for(let i=1;i<20;i++)assert.deepEqual(nodes[i].requires,[YUKI[i-1]]);
 // マップの 上（y が 小さい）へ すすむ。大ゴールより 上
 const goal=nodeById('momiji-goal');
 assert.ok(nodes.every(n=>n.y<goal.y&&n.y>=3),'大ゴールより 上、マップの 中');
 for(let i=1;i<20;i++)assert.ok(nodes[i].y<nodes[i-1].y);
});

test('雪の道の 中身は ちきんの 表の とおり', ()=>{
 for(const [k,reward] of Object.entries(PLAN)){assert.equal(nodeById(`yuki-${k}`).reward,reward,k);assert.ok(REWARDS[reward],reward);}
 assert.deepEqual(['03','02','05','09','13','17'].map(k=>REWARDS[PLAN[k]].manga[0]),['season-07','daily-37','daily-38','daily-39','daily-40','daily-41']);
 for(const ep of ['season-07','daily-37','daily-38','daily-39','daily-40','daily-41'])assert.ok(episodeById(ep),ep);
 assert.equal(episodeById('season-07').title,'配達しゅっぱつ！');
});

test('スクラッチ：いちばん 小さいのは 15pt。ぜんぶで 200pt', ()=>{
 assert.deepEqual(Object.fromEntries(Object.entries(CHICKEN_POINTS).filter(([k])=>k.startsWith('yuki-'))),{'yuki-04':15,'yuki-08':15,'yuki-12':15,'yuki-16':15,'yuki-20':40});
 assert.equal(Math.min(...Object.values(CHICKEN_POINTS)),15);
 assert.equal(Object.values(CHICKEN_POINTS).reduce((a,v)=>a+v,0),200);
 for(const k of ['04','08','12','16','20']){
  const r=REWARDS[`chicken-yuki-${k}`];assert.equal(r.chickenPoints,CHICKEN_POINTS[`yuki-${k}`]);assert.equal(r.icon,'🪙');
  // 通帳の 取り込み（creative-chicken-points の piyo-rewards.mjs）は chicken-<ノードID> で ノードIDが この形なら 読む
  assert.match(`yuki-${k}`,/^[a-z0-9-]{1,60}$/);
 }
 assert.deepEqual(Object.fromEntries(Object.entries(CHICKEN_POINTS).filter(([k])=>k.startsWith('momiji-'))),{'momiji-oku-02':15,'momiji-oku-05':15,'momiji-oku-09':40,'momiji-oku-13':15,'momiji-oku-14':15});
});

test('券：雪の道の マック券・シュークリーム券は 奥の道とは べつの 記録。開けた子にも 中身が 見え、親モードにも のる', ()=>{
 for(const [id,name] of [['yuki-mac','マクドナルド ランチ券'],['yuki-cream','シュークリーム券']]){
  const r=REWARDS[id];assert.ok(!r.secret);assert.deepEqual(r.effects,[]);assert.ok(!r.house);
  for(const who of ['piyomi','piyokichi']){assert.equal(rewardFace(id,who,null,openedLabel).name,name);assert.equal(parentLabel(id,who).name,name);}
 }
 assert.notEqual(REWARDS['yuki-mac'],REWARDS['momiji-oku-mac']);
});

test('ゆきの みちの ❓：3マス。開ける前も 開けたあとも 子どもには ❓、親には「未定」。開けられるので 道は 止まらない', ()=>{
 assert.deepEqual(YUKI_LATER,['yuki-15','yuki-18','yuki-19']);
 for(const n of YUKI_LATER){
  const id=`${n}-later`,r=REWARDS[id];
  assert.ok(r.secret);assert.deepEqual(r.effects,[]);assert.ok(!r.manga&&!r.chickenPoints&&!r.house);
  assert.equal(rewardFace(id,'piyomi',null,openedLabel).name,'ゆきの みちの ❓');
  assert.equal(openedLabel(id,'piyomi'),null);
  assert.match(parentLabel(id,'piyokichi').name,/未定/);
 }
 // 大ゴールまで 行った子は 雪の道を さいごまで 開けられる（じゅんびちゅうで 止まらない）
 let p=openPath(rich(840+600),BEFORE_GOAL);
 assert.equal(nodeState(season(p),nodeById('yuki-01'),DAY),'ready');
 p=openPath(p,YUKI);
 const s=season(p);
 assert.equal(Object.keys(s.gates).filter(k=>k.startsWith('yuki-')).length,20);
 assert.deepEqual(s.rewards['yuki-15-later'],{on:DAY,house:false});
 assert.deepEqual(s.rewards['chicken-yuki-20'],{on:DAY,house:false,chickenPoints:40});
 assert.deepEqual(s.rewards['yuki-mac'],{on:DAY,house:false});
 // マンガ：おもいでが 本だなに。日常本は 連載の じゅんで 5話 ふえる
 const m=mangaOf(p,DAY);
 assert.ok(m.has('season-07'));
 assert.equal(['manga-51','manga-52','manga-53','manga-54','manga-55'].flatMap(id=>mangaPlan(p,DAY).byReward[id]??[]).length,5);
 assert.ok(!m.has('season-08'),'おとしだまは 1月まで');
});

test('雪の道は 大ゴールを 開けるまで 見えない（もみじの 途中の 子は きりの まま）', ()=>{
 const p=openPath(rich(1000),BEFORE_GOAL.slice(0,-1));
 assert.equal(nodeState(season(p),nodeById('momiji-goal'),DAY),'ready');
 assert.equal(nodeState(season(p),nodeById('yuki-01'),DAY),'fog');
 const r=openGate(p,'yuki-01',DAY);assert.equal(r.ok,false);assert.equal(r.reason,'locked');
});

test('今までの もみじの マス：id・pt・中身・つながりは そのまま（位置だけ 下へ）。記録も そのまま 読める', ()=>{
 const old=MOMIJI.nodes.filter(n=>!n.id.startsWith('yuki-'));
 assert.equal(old.length,33);
 assert.ok(old.every(n=>n.y>41&&n.y<=100),'下の 175/300 に おさまる');
 // 11/30 に 奥の道まで 開けた 記録（雪の道が できる 前）
 let p=openPath(rich(900),BEFORE_GOAL,'2026-11-30');
 const before=JSON.stringify(season(p));
 p=sanitizeCubePlayer(JSON.parse(JSON.stringify(p)));
 assert.equal(JSON.stringify(season(p)),before);
 assert.equal(JSON.stringify(season(mergeCubePlayer(p,p))),before);
});

test('雪の道の 日常本も 連載の じゅん（とばした 話が あれば そこから うめる）', ()=>{
 // ほしぞらの マップの 日常本を ひらいていない子は、雪の道の マンガでも 若い話から ふえる（MANGA_ORDER_FROM のあと）
 let p=openPath(rich(1500),BEFORE_GOAL);
 const before=[...mangaOf(p,DAY)].filter(e=>e.startsWith('daily-')).length;
 p=openPath(p,YUKI.slice(0,3));
 const plan=mangaPlan(p,DAY);
 assert.equal([...plan.set].filter(e=>e.startsWith('daily-')).length,before+1);
 assert.ok(!plan.set.has('daily-37'),'37話より 前に よめない 話が ある');
 assert.equal(plan.byReward['manga-51'].length,1);
 assert.ok(plan.set.has('season-07'),'季節の本（おもいで）は 連載では ないので そのまま');
});

test('マップ：もみじの 高さは 300%（雪の道の ぶん）。雪の 背景は マスと いっしょに スクロール', ()=>{
 const css=readFileSync(new URL('../src/drill/drill.css',import.meta.url),'utf8');
 assert.match(css,/\.dq-map-space\.is-momiji \.dq-map-stars\{bottom:auto;height:300%\}/);
 assert.match(css,/\.dq-map-space\.is-momiji \.dq-map-nodes::before\{/);
 assert.ok(!/#000\b|#000000|black/i.test(css.slice(css.indexOf('雪の道'),css.indexOf('雪の道')+600)),'黒は つかわない');
});

test('1マス目は アニメ「さいごのプリン」（動画ファイルが あり、開けた 記録は のこる）',()=>{
 const r=REWARDS[nodeById('yuki-01').reward];
 assert.equal(r.anime,'saigo-no-purin-cel');
 assert.ok(statSync(new URL(`../public/anime/${r.anime}.mp4`,import.meta.url)).size>1e6);
 const p=sanitizeCubePlayer({seasons:{'2026-10':{gates:{'yuki-01':{on:'2026-12-26',cost:30}},rewards:{'anime-1':{on:'2026-12-26'}}}}});
 assert.ok(season(p).gates['yuki-01']);assert.ok(season(p).rewards['anime-1']);
});

test('7・10・11マス目も アニメ（動画ファイルが あり、開けた 記録は のこる）',()=>{
 for(const [node,id,file] of [['yuki-07','anime-2','ikura-soudatsusen'],['yuki-10','anime-3','quest3-suikomareta'],['yuki-11','anime-4','nenmatsu-osouji']]){
  assert.equal(nodeById(node).reward,id);assert.equal(REWARDS[id].anime,file);
  assert.ok(statSync(new URL(`../public/anime/${file}.mp4`,import.meta.url)).size>1e6);
  const p=sanitizeCubePlayer({seasons:{'2026-10':{gates:{[node]:{on:'2026-12-29',cost:30}},rewards:{[id]:{on:'2026-12-29'}}}}});
  assert.ok(season(p).gates[node]);assert.ok(season(p).rewards[id]);
 }
});

test('金額を 上げる 前に 開けた マス：記録の 金額は そのまま（読みなおし・2台を 合わせても 消えない）', ()=>{
 const old=emptyCubePlayer(),s=season(old);
 s.gates['momiji-oku-02']={on:'2026-12-20',cost:20};
 s.rewards['chicken-momiji-oku-02']={on:'2026-12-20',house:false,chickenPoints:5};
 const read=sanitizeCubePlayer(JSON.parse(JSON.stringify(old)));
 assert.deepEqual(season(read).rewards['chicken-momiji-oku-02'],{on:'2026-12-20',house:false,chickenPoints:5});
 for(const m of [mergeCubePlayer(old,old),mergeCubePlayer(old,emptyCubePlayer()),mergeCubePlayer(emptyCubePlayer(),old)])
  assert.deepEqual(season(m).rewards['chicken-momiji-oku-02'],{on:'2026-12-20',house:false,chickenPoints:5});
 // 前の 金額でも いまの 金額でもない 数は 入れない
 s.rewards['chicken-momiji-oku-02'].chickenPoints=999;
 assert.equal(season(sanitizeCubePlayer(old)).rewards['chicken-momiji-oku-02'].chickenPoints,undefined);
});
