// 3DPハウスの本だな：マンガの本（シリーズ）と話の一覧。DOM なし。
// 本はシリーズごとに1冊。ピヨドリルのピヨ探検で ごほうびを ひらくと、その話が本に ふえる
// （どの ごほうびで どの話が ふえるかは src/drill/cosmicube.js の REWARDS[].manga）。
// 話を足すとき：ここに話を足す → piyodrill/manga/<folder>/ に「…_タイトル.png」 → npm run manga（scripts/build-manga.mjs）
// → cosmicube.js の ごほうびに話IDを書く。総話数は どこにも出さない（あとから ふえるため）。
import {MANGA_PAGES} from './pages.js';

export const SERIES=[
 {id:'mc',title:'マイクラ本',folder:'01_minecraft',color:'#5c9a3c',ink:'#2f4a1f',paper:'#eef6e4',
  episodes:[
   {id:'mc-01',no:1,title:'自動化の沼'},
   {id:'mc-02',no:2,title:'寝る場所'},
   {id:'mc-03',no:3,title:'宝さがし'},
   {id:'mc-04',no:4,title:'おともだち'},
   {id:'mc-05',no:5,title:'近道'},
   {id:'mc-06',no:6,title:'人気者'},
   {id:'mc-07',no:7,title:'いいながめ'},
   {id:'mc-08',no:8,title:'ねこの指定席'},
   {id:'mc-09',no:9,title:'ひみつの入口'},
   {id:'mc-10',no:10,title:'おかわり'},
   {id:'mc-11',no:11,title:'かくれんぼ'},
   {id:'mc-12',no:12,title:'まんしつ'},
  ]},
 {id:'daily',title:'まったり日常本',folder:'02_slowlife',color:'#e7a6a0',ink:'#6b3f3a',paper:'#fdf3ea',
  episodes:[
   {id:'daily-01',no:1,title:'葉っぱの行き先'},
   {id:'daily-02',no:2,title:'かげのせいくらべ'},
   {id:'daily-03',no:3,title:'くものおやつ'},
   {id:'daily-04',no:4,title:'いしのひなた'},
   {id:'daily-05',no:5,title:'かたつむりのかさ'},
   {id:'daily-06',no:6,title:'みずたまりのそら'},
   {id:'daily-07',no:7,title:'おなかのおへんじ'},
   {id:'daily-08',no:8,title:'かぜのかくれんぼ'},
   {id:'daily-09',no:9,title:'くものいす'},
   {id:'daily-10',no:10,title:'くしゃみのしゅっぱつ'},
   {id:'daily-11',no:11,title:'しずくのまちあわせ'},
   {id:'daily-12',no:12,title:'おさんぽのおきゃくさん'},
   {id:'daily-13',no:13,title:'かえりみちのおと'},
   {id:'daily-14',no:14,title:'とんぼのとまりぎ'},
   {id:'daily-15',no:15,title:'どんぐりのぼうし'},
   {id:'daily-16',no:16,title:'ありさんのさんぽみち'},
   {id:'daily-17',no:17,title:'はっぱのおめん'},
   {id:'daily-18',no:18,title:'ちいさなふね'},
   {id:'daily-19',no:19,title:'ゴールがにげた'},
   {id:'daily-20',no:20,title:'ふーのあと'},
   {id:'daily-21',no:21,title:'ちかみち'},
   {id:'daily-22',no:22,title:'めじるし'},
   {id:'daily-23',no:23,title:'くさのトンネル'},
   {id:'daily-24',no:24,title:'ちず'},
   {id:'daily-25',no:25,title:'いちばんのり'},
   {id:'daily-26',no:26,title:'きのぼり'},
   {id:'daily-27',no:27,title:'おいてけない'},
   {id:'daily-28',no:28,title:'みてて'},
   {id:'daily-29',no:29,title:'ひみつきち'},
   {id:'daily-30',no:30,title:'とくべつ'},
   {id:'daily-31',no:31,title:'おみせやさん'},
   {id:'daily-32',no:32,title:'おかねもち'},
   {id:'daily-33',no:33,title:'ふかふかベッド'},
   {id:'daily-34',no:34,title:'もうちょっとだけ'},
   {id:'daily-35',no:35,title:'おやつのじかん'},
   {id:'daily-36',no:36,title:'さいごのいっぽん'},
   // 2026-12-10 到着。雪の道（yuki-02・05・09・13・17）
   {id:'daily-37',no:37,title:'ゆげがにげた'},
   {id:'daily-38',no:38,title:'きのうのだん'},
   {id:'daily-39',no:39,title:'まがったとこ'},
   {id:'daily-40',no:40,title:'おへやでも'},
   {id:'daily-41',no:41,title:'さむいひ'},
  ]},
 // 季節の本：イベントの話。ピヨ探検の マップの マス（ハロウィンは slot-e）で ふえる
 {id:'season',title:'季節の本',folder:'03_event',color:'#e8893a',ink:'#4a2d5c',paper:'#fbf0e2',
  hint:'ピヨ探検の マップで みつかるかも？',
  episodes:[
   {id:'season-01',no:1,title:'ハロウィン攻略法'},
   // クリスマス編（もみじの 奥の道 oku-04・06・08・10・12。2026-11-24 到着）
   // 見出しは 季節の本の 通し番号ではなく「クリスマス 第1〜5話」（ちきんの 決定 2026-11-24）。no は 画像の フォルダ・ならび順用
   {id:'season-02',no:2,title:'どっちから？',label:'クリスマス 第1話'},
   {id:'season-03',no:3,title:'サンタさんへの手紙',label:'クリスマス 第2話'},
   {id:'season-04',no:4,title:'ツリーの星',label:'クリスマス 第3話'},
   {id:'season-05',no:5,title:'ケンタッキー',label:'クリスマス 第4話'},
   {id:'season-06',no:6,title:'イブのごちそう',label:'クリスマス 第5話'},
   // 2026-11-29・30 到着の 1ページ4コマ（絵の中に タイトルなし。タイトルは 実装側で つけた）。
   // season-07：去年の クリスマスの おもいで（クリスマス編の 続きでは ない。2026-12-11 ちきん）。雪の道の 1マス目（yuki-01）
   // season-08：おとしだま。1月まで とっておく（2026-12-11 ちきん）。ごほうびの マスが できるまで 本だなには 出ない
   {id:'season-07',no:7,title:'配達しゅっぱつ！',label:'クリスマスの おもいで'},
   {id:'season-08',no:8,title:'おとしだま',label:'お正月 第1話'},
  ]},
];
export const seriesById=id=>SERIES.find(s=>s.id===id)??null;
export const allEpisodes=()=>SERIES.flatMap(s=>s.episodes.map(e=>({...e,series:s.id})));
export const episodeById=id=>allEpisodes().find(e=>e.id===id)??null;
// 本だなに 出す 話数の 見出し。label が あれば それ（クリスマス編は「クリスマス 第1話」など）、なければ「第N話」
export const epLabel=e=>e.label??`第${e.no}話`;

// ピヨドリルのプレイヤー（src/drill/questions.js の PLAYERS と同じ。ドリルの問題データまで読みこまないよう、ここに名前だけ持つ）
export const MANGA_PLAYERS=[{id:'piyokichi',name:'ぴよきち'},{id:'piyomi',name:'ぴよみ'}];

// 配信用の画像（public/manga/ 以下）。GitHub Pages のサブディレクトリでも動くよう Vite の BASE_URL を前につける
function baseUrl(){
 const base=typeof import.meta!=='undefined'&&import.meta.env?.BASE_URL||'/';
 return base.endsWith('/')?base:base+'/';
}
// 話のページ一覧 [{src,w,h}]。まだ画像が とどいていない話は []
export function episodePages(id,base=baseUrl()){
 return (MANGA_PAGES[id]??[]).map(p=>({src:base+p.src,w:p.w,h:p.h}));
}

// シリーズの中で よめる話（catalog の順）。unlocked は話IDの Set
export function readableEpisodes(seriesId,unlocked){
 return (seriesById(seriesId)?.episodes??[]).filter(e=>unlocked.has(e.id));
}
