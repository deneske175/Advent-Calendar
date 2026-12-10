import { StrictMode, useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

type Note = { title:string; text:string; mood:string };
const notes: Note[] = [
 {title:'Egy apró emlékeztető',text:'Dalma, ma csak annyit szeretnék mondani: nagyon jó, hogy vagy. Remélem, ma legalább annyiszor mosolyogsz, ahányszor én mosolygok, amikor rád gondolok.',mood:'✦'},
 {title:'A kedvenc mosolyom',text:'Van az a mosolyod, amitől még egy teljesen átlagos nap is kicsit ünnepibb lesz. Ezt a képességedet kérlek, soha ne becsüld alá.',mood:'♡'},
 {title:'Decemberi fény',text:'A tél hideg, de te valahogy mindig melegebbé teszed. Köszönöm a sok kis pillanatot, amikből a legjobb napok összeállnak.',mood:'❄'},
 {title:'Mahjong-mester',text:'Ha az élet egy Mahjong-parti lenne, te lennél az a lap, amit mindenki keres, de csak a legszerencsésebb talál meg. Én ma szerencsésnek érzem magam.',mood:'♢'},
 {title:'Ficsúr-jelentés',text:'Sürgős közlemény: a Ficsúr hivatalosan is hiányol téged. A bizottság egyhangúlag megállapította, hogy nélküled kevésbé vicces minden.',mood:'☻'},
 {title:'HASONLÓ',text:'Néha egészen hihetetlen, mennyi mindenben vagyunk hasonlóak. És ami még jobb: ahol nem, ott pont attól leszünk jó páros.',mood:'∞'},
 {title:'Csak neked',text:'Nem kell ma semmit bizonyítanod. Elég, hogy önmagad vagy — abból már így is egy nagyon szerethető ember lett.',mood:'♡'},
 {title:'Egy kis büszkeség',text:'Büszke vagyok rád a nagy dolgokért, de még inkább azokért a csendes, láthatatlan küzdelmekért, amiket mások talán észre sem vesznek.',mood:'✦'},
 {title:'A kérdés',text:'Hogy hívják a lábatlan lovat? Mindegy, a poén akkor is jobb, ha te mondod. (És igen, még mindig nevetek rajta.)',mood:'☻'},
 {title:'Bal oldali hely',text:'Ha valaha választani kellene az ágyban, ki aludjon bal oldalon, természetesen átadom. De csak mert tudom, mennyire fontos küldetés ez.',mood:'☾'},
 {title:'Kis szerencse',text:'A mai nap szerencseszáma: 3. Véletlen? Talán. Február 3. viszont biztosan egy olyan nap, amit érdemes várni.',mood:'03'},
 {title:'Lassú nap',text:'Ma engedd meg magadnak, hogy kicsit lassíts. A világ megvár, a forró ital kihűlhet, a takaró pedig pontosan tudja, mit kell tennie.',mood:'☕'},
 {title:'Egy titkos mosoly',text:'Ezt a napot most elrejtem neked egy apró kártyába. Ha elmosolyodtál, a küldetés teljesítve.',mood:'✧'},
 {title:'Te vagy az otthonos',text:'Vannak emberek, akik mellett nem kell szerepet játszani. Te ilyen vagy. Melletted valahogy könnyebb csak úgy lenni.',mood:'♡'},
 {title:'Ficsúr újra',text:'A Ficsúr ma azt üzente, hogy nagyon fontos vagy. Nem tudom, ő mondta-e vagy én, de mindkettőnk nevében igaz.',mood:'☻'},
 {title:'Ketten',text:'A legjobb beszélgetések néha teljesen értelmetlenek. A legjobb csendek pedig egyáltalán nem kínosak. Veled mindkettőből jutott.',mood:'∞'},
 {title:'Pici bátorság',text:'Bármit is hoz a holnap, ne feledd: sokkal erősebb és különlegesebb vagy, mint ahogy a nehezebb napokon érzed.',mood:'✦'},
 {title:'A kedvenc részlet',text:'Szeretem benned a nagy dolgokat, de a kis részletekbe vagyok igazán belefeledkezve. Abba, ahogy nevetsz, ahogy figyelsz, ahogy egyszerűen Dalma vagy.',mood:'♡'},
 {title:'Kacagásra fel',text:'Mai hivatalos feladat: találni valamit, amin indokolatlanul sokáig lehet nevetni. Ha nincs ötlet, a lábatlan ló továbbra is rendelkezésre áll.',mood:'☻'},
 {title:'A mi kis világunk',text:'Néha elég egy szó, egy pillantás vagy egy teljesen értelmetlen belső poén, és máris megvan a saját kis világunk. Ezt nagyon szeretem.',mood:'✧'},
 {title:'Téli kívánság',text:'Azt kívánom, hogy a következő napokban sok melegség, nyugalom és olyan ember vegyen körül, aki valóban lát téged.',mood:'❄'},
 {title:'Majdnem karácsony',text:'Már csak két ajtó maradt, de az ajándék nem a végén van. Az ajándék az, hogy minden nap egy kicsit jobban megismerhettelek.',mood:'✦'},
 {title:'Holnap',text:'Holnap már itt lesz az utolsó ajtó. Addig is tartsd meg ezt a kis mosolyt — jól áll neked, és titokban remélem, hogy én is hozzátettem egy keveset.',mood:'♡'},
 {title:'Neked, szeretettel',text:'Dalma, ez a 24 apró meglepetés mind azért készült, hogy emlékeztessen: fontos vagy, szerethető vagy, és rengeteg fényt hozol azok életébe, akik közel állnak hozzád. Köszönöm, hogy vagy nekem. Boldog karácsonyt — és ne feledd: a legjobb dolgok sokszor a legkisebb pillanatokban bújnak meg.',mood:'♥'}
];

function availableDay(){const d=new Date(); const testMode=new URLSearchParams(location.search).get('test')==='1'; return testMode&&import.meta.env.DEV ? 24 : d.getMonth()===11 ? Math.min(24,Math.max(0,d.getDate())) : 0}
function App(){
 const [opened,setOpened]=useState<number[]>(()=>JSON.parse(localStorage.getItem('dalma-opened')||'[]'));
 const [selected,setSelected]=useState<number|null>(null);
 const maxDay=availableDay(); const complete=opened.length===24;
 const dateLabel=(n:number)=>`December ${n}, 2026`;
 const open=(n:number)=>{if(n>maxDay)return; if(!opened.includes(n)) {const next=[...opened,n];setOpened(next);localStorage.setItem('dalma-opened',JSON.stringify(next));} setSelected(n); navigator.vibrate?.(16)};
 useEffect(()=>{if('serviceWorker' in navigator) navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(()=>{});},[]);
 const flakes=useMemo(()=>Array.from({length:18},(_,i)=><i key={i} style={{left:`${(i*37)%100}%`,animationDelay:`${(i%8)*.8}s`,animationDuration:`${7+(i%5)}s`}}>✦</i>),[]);
 return <main className="app"><div className="snow" aria-hidden>{flakes}</div><header><div className="crest">✦</div><div className="eyebrow">A LITTLE DECEMBER MAGIC</div><h1>24 DAYS<br/><em>FOR DALMA</em></h1><p className="tagline">For you, with a little love.</p><p className="sub">24 apró meglepetés, csak neked.</p></header>
 <section className="progress"><span><i>December 10.</i> · {opened.length} / 24 megnyitva</span><div><b style={{width:`${opened.length/24*100}%`}}/></div></section>
 <section className="calendar">{notes.map((note,i)=>{const n=i+1, can=n<=maxDay, isOpen=opened.includes(n);return <button key={n} className={`door d${(n%4)+1} ${isOpen?'opened':''} ${!can?'locked':''}`} onClick={()=>open(n)} aria-label={`${n}. nap${!can?' — még zárva':''}`}><small>{isOpen?'MEGNYITVA':can?'NYISD KI':'ZÁRVA'}</small><strong>{String(n).padStart(2,'0')}</strong><span>{isOpen?note.mood:can?'✧':'•'}</span></button>})}</section>
 <footer><span>Made with warmth, just for you</span><span>♡</span></footer>
 {selected&&<div className="overlay" onClick={()=>setSelected(null)}><article className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}>×</button><div className="modal-mark">{notes[selected-1].mood}</div><div className="eyebrow">{dateLabel(selected)}</div><h2>{notes[selected-1].title}</h2><p>{notes[selected-1].text}</p><div className="signature">neked, szeretettel <span>♡</span></div></article></div>}
 {complete&&<div className="final-badge">24/24<br/><small>all for you</small></div>}</main>
}
createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>);
