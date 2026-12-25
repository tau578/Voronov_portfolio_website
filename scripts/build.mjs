import {mkdir,copyFile,cp,writeFile,rm} from 'node:fs/promises';
import {projects} from '../src/projects.mjs';
import {current,entries} from '../src/devlog.mjs';

const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
// Both languages are in the page; CSS hides the inactive one.
const t=(en,ru)=>en===ru?esc(en):`<span lang="en">${esc(en)}</span><span lang="ru">${esc(ru)}</span>`;
const labels=(en,ru)=>`aria-label="${esc(en)}" data-label-en="${esc(en)}" data-label-ru="${esc(ru)}"`;
const email='sergei.voronov.workspace.1991@gmail.com';
const cv={en:'https://drive.google.com/file/d/1z0ZzWUUq4j3KIU97HE4HOl7lUvv0CBEV/view?usp=sharing',ru:'https://drive.google.com/file/d/1syTzQxrnSgEMJ3fre0avdNpCpy3VRBh6/view?usp=sharing'};
const steam='https://store.steampowered.com/app/2058730/The_Darkest_Files/';
const newTab='target="_blank" rel="noopener noreferrer"';

const arrow='<svg class="arrow" aria-hidden="true" viewBox="0 0 16 16"><path d="M5 11 11 5M6 5h5v5"/></svg>';
const playIcon='<svg aria-hidden="true" viewBox="0 0 16 16"><path class="i-play" d="M5 3.2v9.6L12.8 8z"/><path class="i-pause" d="M4.5 3.5h2.4v9H4.5zM9.1 3.5h2.4v9H9.1z"/></svg>';

/* ---------- media ---------- */
// Short silent gameplay loop: plays on hover, the button is for touch and keyboard.
const clip=(p,base)=>p.media
 ?`<div class="clip"><video muted loop playsinline preload="none" poster="${base}assets/${p.media}-poster.jpg" data-src="${base}assets/${p.media}.mp4" width="640" height="360" ${labels(`${p.title} gameplay`,`Игровой процесс ${p.title}`)}></video><button class="clip-play" type="button" aria-pressed="false" ${labels(`Play or pause the ${p.title} clip`,`Запустить или остановить ролик ${p.title}`)}>${playIcon}</button></div>`
 :`<div class="clip"><img src="${base}assets/${p.image}" alt="${esc(p.title)} cover" data-alt-en="${esc(p.title)} cover" data-alt-ru="Обложка ${esc(p.title)}" loading="lazy" width="800" height="450"></div>`;
// Trailer with sound: one play button until it starts, then the browser's own controls. Without JS the controls are there from the start.
const trailer=({src,poster,label,width=1280,height=720},base)=>`<div class="trailer"><video controls playsinline preload="none" poster="${base}assets/${poster}" src="${base}assets/${src}" width="${width}" height="${height}" ${labels(...label)}></video><button class="trailer-play" type="button" hidden ${labels(`Play: ${label[0]}`,`Смотреть: ${label[1]}`)}>${playIcon}</button></div>`;
// A shot with in-game text has one file per language; the inactive language's <a> is hidden by CSS, so its lazy image is never fetched.
const shot=(i,base)=>{
 const one=(src,alt,lang)=>`<a class="dev-shot"${lang?` lang="${lang}"`:''} href="${base}assets/${src}" ${newTab}><img src="${base}assets/${src}" alt="${esc(alt)}"${lang?'':` data-alt-en="${esc(i.alt[0])}" data-alt-ru="${esc(i.alt[1])}"`} width="${i.width}" height="${i.height}" loading="lazy"></a>`;
 return `<figure class="shot">${Array.isArray(i.src)?one(i.src[0],i.alt[0],'en')+one(i.src[1],i.alt[1],'ru'):one(i.src,i.alt[0])}<figcaption>${t(...i.caption)}</figcaption></figure>`;
};

/* ---------- projects ---------- */
const team=n=>n===1?['Solo','Соло']:[`Team of ${n}`,`Команда: ${n}`];
const ruTools={'Technical design':'Технический дизайн'};
const tags=items=>`<ul class="tags">${items.map(x=>`<li>${t(...x)}</li>`).join('')}</ul>`;
const projectTags=p=>tags([team(p.team),...(p.event?[p.event]:[]),...p.tools.map(x=>[x,ruTools[x]||x])]);
const also=p=>p.did?`<details class="also"><summary>${t('More details','Подробнее')}</summary><ul>${p.did.map(x=>`<li>${t(...x)}</li>`).join('')}</ul></details>`:'';
const card=(p,base,h='h3')=>`<article class="card">${clip(p,base)}<${h}><a href="${p.url}" ${newTab}>${esc(p.title)}</a></${h}><p class="summary">${t(...p.summary)}</p><p class="label">${t('My contribution','Мой вклад')}</p><p class="story">${t(...p.story)}</p>${also(p)}<div class="card-foot">${projectTags(p)}<a class="play-link" href="${p.url}" ${newTab} ${labels(`Play ${p.title} on itch.io`,`Играть в ${p.title} на itch.io`)}>${t('Play on itch.io','Играть на itch.io')}${arrow}</a></div></article>`;
const cards=(list,base,h)=>`<div class="grid">${list.map(p=>card(p,base,h)).join('')}</div>`;

/* ---------- devlog ---------- */
const monthsEn=['January','February','March','April','May','June','July','August','September','October','November','December'];
const monthsRu=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const day=iso=>{const[,m,d]=iso.split('-').map(Number);return [`${d} ${monthsEn[m-1]}`,`${d} ${monthsRu[m-1]}`]};
const kinds={level:['Level','Уровень'],design:['Design','Дизайн'],playtest:['Playtest','Плейтест'],milestone:['Milestone','Веха']};
const log=list=>{
 const days=[...new Set(list.map(e=>e.date))];
 return `<ol class="log">${days.map(d=>`<li><time datetime="${d}">${t(...day(d))}</time><ul>${list.filter(e=>e.date===d).map(e=>`<li><span class="kind kind-${e.kind}">${t(...kinds[e.kind])}</span><p>${t(...e.text)}</p></li>`).join('')}</ul></li>`).join('')}</ol>`;
};
const road=()=>`<ol class="road" style="--p:${(current.stages.findIndex(s=>s.status==='now')/(current.stages.length-1)).toFixed(3)}">${current.stages.map(s=>`<li class="${s.status}"${s.status==='now'?' aria-current="step"':''}><b>${t(...s.name)}</b><small>${t(...s.note)}</small></li>`).join('')}</ol>`;
const updated=()=>{const[en,ru]=day(entries[0].date);return t(`Updated ${en}`,`Обновлено ${ru}`)};
const teaser=base=>`<figure class="teaser">${trailer(current.teaser,base)}<figcaption>${t(...current.teaser.caption)}. ${t(...current.teaser.credit)}</figcaption></figure>`;
const points=()=>`<ul class="points">${current.points.map(([en,ru])=>`<li><b>${t(en[0],ru[0])}</b> ${t(...[en[1],ru[1]])}</li>`).join('')}</ul>`;

/* ---------- sections ---------- */
// The level is drawn by src/level.js.
const level=()=>`<div class="level"><canvas width="460" height="290" tabindex="0" role="application" ${labels('Mini level: click a tile or use the arrow keys to move the character','Мини-уровень: нажмите на клетку или используйте стрелки, чтобы вести персонажа')}></canvas></div><noscript><style>.level{display:none}</style></noscript>`;
const hero=()=>`<section class="panel hero"><div class="hero-copy"><h1>${t('Sergei Voronov','Сергей Воронов')}</h1><p class="role">${t('Technical Game Designer','Технический геймдизайнер')}</p><p class="specialties">${t('Game Systems · Level Design · Gameplay Implementation','Игровые системы · Дизайн уровней · Реализация игровых механик')}</p><div class="intro"><p>${t('Hello! I am a Technical Game Designer based in Berlin, Germany.','Привет! Я технический геймдизайнер из Берлина, Германия.')}</p><p>${t('I design and implement gameplay systems and turn design concepts into mechanics you can play.','Проектирую и реализую игровые системы, превращаю дизайнерские идеи в работающие механики.')}</p></div><a class="button primary" href="${cv.en}" data-href-en="${cv.en}" data-href-ru="${cv.ru}" ${newTab}>${t('View CV','Открыть резюме')}${arrow}</a></div>${level()}</section>`;

const homeShots=['tniw-hearth.jpg','tniw-washing.jpg','tniw-press.jpg'];
const now=base=>`<section class="section game" id="now"><div class="section-head"><h2>${t('Now in development','Сейчас в разработке')}</h2><p class="meta">${updated()}</p></div><div class="panel"><div class="now-grid">${teaser(base)}<div class="now-copy"><h3 class="game-title">${esc(current.title)}</h3><p class="genre">${t(...current.genre)}</p><p class="story">${t(...current.intro)}</p>${points()}${tags([['Solo','Соло'],['Bachelor project','Бакалаврский проект'],['Unreal Engine 5','Unreal Engine 5'],['C++','C++']])}</div></div><div class="shots">${homeShots.map(s=>shot(current.images.find(i=>i.src===s),base)).join('')}</div>${road()}<div class="latest"><div class="section-head"><h3>${t('Devlog','Девлог')}</h3><a data-nav class="more" href="${base}devlog/">${t(`All ${entries.length} entries`,`Все записи (${entries.length})`)}</a></div><ul>${entries.slice(0,3).map(e=>`<li><p class="meta"><time datetime="${e.date}">${t(...day(e.date))}</time> <span class="kind kind-${e.kind}">${t(...kinds[e.kind])}</span></p><p>${t(...e.text)}</p></li>`).join('')}</ul></div></div></section>`;

const work=base=>`<section class="section"><h2>${t('Commercial experience','Коммерческий опыт')}</h2><div class="panel job"><div class="job-copy"><a class="studio" href="https://paintbucket.de/en" ${newTab} ${labels('Paintbucket Games website (opens in a new tab)','Сайт Paintbucket Games (откроется в новой вкладке)')}><img src="${base}assets/paintbucket.png" alt="" width="72" height="72"><span>Paintbucket Games</span></a><p class="meta">${t('Technical design intern, March to July 2026','Стажёр по техническому дизайну, с марта по июль 2026')}</p><p class="summary">${t('I worked on Battalion, the DLC for The Darkest Files.','Работал над Battalion, дополнением к The Darkest Files.')}</p><p class="story">${t('The story had to react to what the player had already discovered. I set up that logic in the studio’s own Articy framework, worked with the dialogue system, balancing tables and configs, and assembled scenes in Unity 3D.','Сюжет должен был реагировать на то, что игрок уже узнал. Я настраивал эту логику в собственном Articy-фреймворке студии, работал с диалоговой системой, балансными таблицами и конфигами и собирал сцены в Unity 3D.')}</p>${tags([['Unity','Unity'],['Articy','Articy'],['Plastic SCM','Plastic SCM']])}</div><figure class="teaser">${trailer({src:'darkest-files-trailer.mp4',poster:'darkest-files-trailer-poster.jpg',label:['The Darkest Files official trailer','Официальный трейлер The Darkest Files']},base)}<figcaption>${t('Trailer of the original game.','Трейлер оригинальной игры.')} <a href="${steam}" ${newTab}>${t('The Darkest Files on Steam','The Darkest Files в Steam')}</a></figcaption></figure></div></section>`;

const onHome=projects.filter(p=>p.group);
const selected=base=>`<section class="section"><div class="section-head"><h2>${t('Selected projects','Избранные проекты')}</h2><a data-nav class="more" href="${base}projects/">${t(`All ${projects.length} projects`,`Все проекты (${projects.length})`)}</a></div>${cards(onHome,base)}</section>`;
const contact=base=>`<section class="panel contact" id="contact"><div><h2>${t('Let’s make something memorable together.','Давайте вместе создадим что-то запоминающееся.')}</h2><p>${t('Open to technical game design, systems and level design, and to working student positions. Based in Berlin, remote work and moving are fine.','Открыт к техническому геймдизайну, системному дизайну и дизайну уровней, а также к позиции работающего студента (Working Student). Живу в Берлине, готов к удалёнке и переезду.')}</p></div><ul class="contact-links"><li><a href="mailto:${email}">${email}</a></li><li><a href="https://www.linkedin.com/in/sergei-voronov-96aa3284" ${newTab}><img src="${base}assets/linkedin.svg" alt="" width="18" height="18">LinkedIn</a></li><li><a href="https://sergeivoronov.itch.io/" ${newTab}><img src="${base}assets/itchio.svg" alt="" width="18" height="18">itch.io</a></li></ul></section>`;

/* ---------- pages ---------- */
const pages={
 home:{dir:'',title:['Technical Game Designer','Технический геймдизайнер'],
  description:['Sergei Voronov, technical game designer in Berlin. Detective games, gameplay systems and levels in Unity and Unreal.','Сергей Воронов, технический геймдизайнер в Берлине. Детективные игры, игровые системы и уровни на Unity и Unreal.'],
  body:base=>`${hero()}${now(base)}${work(base)}${selected(base)}${contact(base)}`},
 projects:{dir:'projects/',title:['Projects','Проекты'],
  description:[`All ${projects.length} games and prototypes by Sergei Voronov, technical game designer in Berlin.`,`Все игры и прототипы Сергея Воронова, технического геймдизайнера из Берлина: ${projects.length} проектов.`],
  body:base=>`<div class="page-head"><h1>${t('Fifteen games and prototypes','Пятнадцать игр и прототипов')}</h1><p>${t('Game jams, university projects and things I made on my own. All of them can be played on itch.io.','Геймджемы, университетские проекты и то, что я делал сам. Во все можно поиграть на itch.io.')}</p></div>${cards(projects,base,'h2')}${contact(base)}`},
 devlog:{dir:'devlog/',title:['Devlog: Three Nights in Whitechapel','Девлог: Three Nights in Whitechapel'],
  description:['Screenshots and development notes of Three Nights in Whitechapel, a detective RPG by Sergei Voronov.','Скриншоты и заметки о разработке Three Nights in Whitechapel, детективной RPG Сергея Воронова.'],
  body:base=>`<div class="game"><div class="page-head"><h1>${esc(current.title)}</h1><p>${t(...current.genre)}</p></div><div class="panel">${teaser(base)}${road()}</div><section class="section"><h2>${t('Screenshots','Скриншоты')}</h2><div class="gallery">${current.images.map(i=>shot(i,base)).join('')}</div></section><section class="section"><div class="section-head"><h2>${t('Devlog','Девлог')}</h2><p class="meta">${updated()}</p></div><div class="panel">${log(entries)}</div></section></div>${contact(base)}`}
};
if(projects.length!==15)throw Error('The projects page headline says fifteen; update it');

const navItems=[['home','Hello','Привет'],['projects','Projects','Проекты'],['devlog','Devlog','Девлог']];
function page(key){
 const p=pages[key],base=p.dir?'../':'./';
 const titleEn=`${p.title[0]} | Sergei Voronov`,titleRu=`${p.title[1]} | Сергей Воронов`;
 const nav=navItems.map(([k,en,ru])=>`<a data-nav href="${base}${pages[k].dir}"${k===key?' aria-current="page"':''}>${t(en,ru)}</a>`).join('');
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${esc(p.description[0])}" data-content-en="${esc(p.description[0])}" data-content-ru="${esc(p.description[1])}"><meta name="theme-color" content="#080d12"><title data-title-en="${esc(titleEn)}" data-title-ru="${esc(titleRu)}">${esc(titleEn)}</title><script>try{const q=new URLSearchParams(location.search).get('lang');document.documentElement.lang=(q==='ru'||q==='en')?q:(localStorage.getItem('portfolio-language')==='ru'?'ru':'en')}catch{document.documentElement.lang=new URLSearchParams(location.search).get('lang')==='ru'?'ru':'en'}</script><link rel="stylesheet" href="${base}styles.css"><script src="${base}app.js" defer></script><script src="${base}snow.js" defer></script>${key==='home'?`<script src="${base}level.js" defer></script>`:''}<script data-goatcounter="https://tau578.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script></head><body class="page-${key}"><a class="skip" href="#main">${t('Skip to content','Перейти к содержимому')}</a><header class="shell"><nav ${labels('Main navigation','Основная навигация')}>${nav}<button class="language-toggle" type="button" ${labels('Switch to Russian','Переключить на английский')}>${t('RU','ENG')}</button></nav></header><main id="main" class="shell">${p.body(base)}</main><footer class="shell">${t('Sergei Voronov, Berlin','Сергей Воронов, Берлин')}</footer></body></html>`;
}

// Old fonts and renamed files must not linger in the deployed copy.
await rm('dist/assets',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
await cp('assets','dist/assets',{recursive:true,filter:p=>!p.endsWith('.gif')});
await copyFile('src/styles.css','dist/styles.css');
await copyFile('src/app.js','dist/app.js');
await copyFile('src/snow.js','dist/snow.js');
await copyFile('src/level.js','dist/level.js');
for(const key of Object.keys(pages)){
 await mkdir(`dist/${pages[key].dir}`,{recursive:true});
 await writeFile(`dist/${pages[key].dir}index.html`,page(key));
}
await writeFile('dist/.nojekyll','');
console.log(`Built ${Object.keys(pages).length} bilingual pages with ${projects.length} projects in dist/`);
