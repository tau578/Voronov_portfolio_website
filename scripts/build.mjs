import {mkdir,copyFile,cp,writeFile,rm} from 'node:fs/promises';
import {projects} from '../src/projects.mjs';
import {current,entries} from '../src/devlog.mjs';

const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
// Both languages are in the page; CSS hides the inactive one.
const t=(en,ru)=>en===ru?esc(en):`<span lang="en">${esc(en)}</span><span lang="ru">${esc(ru)}</span>`;
const labels=(en,ru)=>`aria-label="${esc(en)}" data-label-en="${esc(en)}" data-label-ru="${esc(ru)}"`;
const email='sergei.voronov.workspace.1991@gmail.com';
const cv={en:'https://drive.google.com/file/d/1Hyd0Bq7-K-N-PKi4pYX-pfpdj29cwKjO/view?usp=sharing',ru:'https://drive.google.com/file/d/1lfiEdCHl0LCKf37o1m2PY-wemMJuIbZG/view?usp=sharing'};
const steam='https://store.steampowered.com/app/2058730/The_Darkest_Files/';
const newTab='target="_blank" rel="noopener noreferrer"';

// The signature detail: the red pencil ring from the main menu of Three Nights in Whitechapel.
// It marks only two things, the open page in the navigation and the current milestone.
const ring='<svg class="ring" aria-hidden="true" viewBox="0 0 200 60" preserveAspectRatio="none"><path d="M22 47C2 40 1 22 24 13 58 1 150 1 179 13c24 10 20 30-6 38C138 61 52 61 17 46 4 38 8 22 34 12 60 4 96 3 128 5"/></svg>';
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
const ruTools={'Visual Scripting':'Visual Scripting','Technical design':'Технический дизайн'};
const meta=p=>{
 const parts=[team(p.team),...(p.event?[p.event]:[]),...p.tools.map(x=>[x,ruTools[x]||x])];
 return `<p class="meta">${t(parts.map(x=>x[0]).join(', '),parts.map(x=>x[1]).join(', '))}</p>`;
};
const also=p=>p.did?`<details class="also"><summary>${t('What else I did','Что ещё я сделал')}</summary><ul>${p.did.map(x=>`<li>${t(...x)}</li>`).join('')}</ul></details>`:'';
const project=(p,base,cls,h='h3')=>`<article class="project ${cls}">${clip(p,base)}<div class="project-copy"><${h}><a href="${p.url}" ${newTab}>${esc(p.title)}${arrow}</a></${h}>${meta(p)}<p class="summary">${t(...p.summary)}</p><p class="story">${t(...p.story)}</p>${also(p)}</div></article>`;
const byGroup=g=>projects.filter(p=>p.group===g);

/* ---------- devlog ---------- */
const monthsEn=['January','February','March','April','May','June','July','August','September','October','November','December'];
const monthsRu=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const day=iso=>{const[,m,d]=iso.split('-').map(Number);return [`${d} ${monthsEn[m-1]}`,`${d} ${monthsRu[m-1]}`]};
const kinds={level:['Level','Уровень'],design:['Design','Дизайн'],playtest:['Playtest','Плейтест'],milestone:['Milestone','Веха']};
const log=list=>{
 const days=[...new Set(list.map(e=>e.date))];
 return `<ol class="log">${days.map(d=>`<li><time datetime="${d}">${t(...day(d))}</time><ul>${list.filter(e=>e.date===d).map(e=>`<li><span class="kind kind-${e.kind}">${t(...kinds[e.kind])}</span><p>${t(...e.text)}</p></li>`).join('')}</ul></li>`).join('')}</ol>`;
};
const road=()=>`<ol class="road">${current.stages.map(s=>`<li class="${s.status}"${s.status==='now'?' aria-current="step"':''}><span class="road-name">${t(...s.name)}${s.status==='now'?ring:''}</span><small>${t(...s.note)}</small></li>`).join('')}</ol>`;
const updated=()=>{const[en,ru]=day(entries[0].date);return t(`Updated ${en}`,`Обновлено ${ru}`)};
const teaser=base=>`<figure class="teaser">${trailer(current.teaser,base)}<figcaption>${t(...current.teaser.caption)}. ${t(...current.teaser.credit)}</figcaption></figure>`;
const cap=s=>s[0].toUpperCase()+s.slice(1);
const points=()=>`<dl class="points">${current.points.map(([en,ru])=>`<div><dt>${t(en[0].replace(/:$/,''),ru[0].replace(/:$/,''))}</dt><dd>${t(cap(en[1]),cap(ru[1]))}</dd></div>`).join('')}</dl>`;

/* ---------- sections ---------- */
const hero=base=>`<section class="hero"><div class="hero-art"><img src="${base}assets/tniw-lane.jpg" ${`alt="${esc(current.images[0].alt[0])}" data-alt-en="${esc(current.images[0].alt[0])}" data-alt-ru="${esc(current.images[0].alt[1])}"`} width="1500" height="844" fetchpriority="high"></div><div class="shell hero-copy"><h1>${t('Sergei Voronov','Сергей Воронов')}</h1><p class="role">${t('Technical game designer, Berlin','Технический геймдизайнер, Берлин')}</p><p class="lead">${t('I make detective games where the player gathers the evidence and decides what it means.','Делаю детективные игры, где игрок сам собирает улики и решает, что они значат.')}</p><p class="sub">${t('Systems, levels and the logic behind them, in Unity and Unreal.','Системы, уровни и логика, на которой они держатся. Unity и Unreal.')}</p><div class="actions"><a class="button primary" href="${cv.en}" data-href-en="${cv.en}" data-href-ru="${cv.ru}" ${newTab}>${t('View CV','Открыть резюме')}</a><a class="button" href="mailto:${email}">${t('Write to me','Написать мне')}</a></div></div><a class="hero-note" href="#now">${t('A lane from Three Nights in Whitechapel, the game I am making now','Переулок из Three Nights in Whitechapel, игры, которую я делаю сейчас')}</a></section>`;

const homeShots=['tniw-gate-times.jpg','tniw-laundry.jpg','tniw-map.jpg'];
const now=base=>`<section class="section" id="now"><div class="section-head"><h2>${t('Now in development','Сейчас в разработке')}</h2><p class="meta">${updated()}</p></div><div class="now-grid">${teaser(base)}<div class="now-copy"><h3 class="game-title">${esc(current.title)}</h3><p class="meta">${t(...current.genre)}</p><p class="summary">${t(...current.intro)}</p>${points()}</div></div><div class="shots">${homeShots.map(s=>shot(current.images.find(i=>i.src===s),base)).join('')}</div>${road()}<div class="log-block"><h3>${t('Devlog','Девлог')}</h3><div>${log(entries.slice(0,3))}<a data-nav class="more" href="${base}devlog/">${t(`All ${entries.length} entries and more screenshots`,`Все записи (${entries.length}) и остальные скриншоты`)}</a></div></div></section>`;

const work=base=>`<section class="section"><h2>${t('Commercial experience','Коммерческий опыт')}</h2><div class="job"><div class="job-copy"><a class="studio" href="https://paintbucket.de/en" ${newTab} ${labels('Paintbucket Games website (opens in a new tab)','Сайт Paintbucket Games (откроется в новой вкладке)')}><img src="${base}assets/paintbucket.png" alt="" width="56" height="56"><span>Paintbucket Games</span></a><p class="meta">${t('Technical design intern, March to July 2026','Стажёр по техническому дизайну, март — июль 2026')}</p><p class="summary">${t('I worked on Battalion, the DLC for The Darkest Files.','Работал над Battalion, дополнением к The Darkest Files.')}</p><p class="story">${t('The story had to react to what the player had already discovered. I set up that logic in the studio’s own Articy framework, worked with the dialogue system, balancing tables and configs, and assembled scenes in Unity 3D.','Сюжет должен был реагировать на то, что игрок уже узнал. Я настраивал эту логику в собственном Articy-фреймворке студии, работал с диалоговой системой, балансными таблицами и конфигами и собирал сцены в Unity 3D.')}</p><p class="meta">Unity, Articy, Plastic SCM</p></div><figure class="teaser">${trailer({src:'darkest-files-trailer.mp4',poster:'darkest-files-trailer-poster.jpg',label:['The Darkest Files official trailer','Официальный трейлер The Darkest Files']},base)}<figcaption>${t('Trailer of the original game.','Трейлер оригинальной игры.')} <a href="${steam}" ${newTab}>${t('The Darkest Files on Steam','The Darkest Files в Steam')}</a></figcaption></figure></div></section>`;

const selected=base=>`<section class="section"><h2>${t('Selected projects','Избранные проекты')}</h2>${byGroup('lead').map(p=>project(p,base,'is-lead')).join('')}<div class="pair">${byGroup('pair').map(p=>project(p,base,'is-pair')).join('')}</div></section>`;
const more=base=>`<section class="section"><div class="section-head"><h2>${t('More projects','Ещё проекты')}</h2><a data-nav class="more" href="${base}projects/">${t(`All ${projects.length} projects`,`Все проекты (${projects.length})`)}</a></div><div class="rows">${byGroup('home').map(p=>project(p,base,'is-row')).join('')}</div></section>`;
const contact=base=>`<section class="section contact" id="contact"><div><h2>${t('Looking for a technical game design role','Ищу роль технического геймдизайнера')}</h2><p>${t('Systems and level design suit me too, and so do working student positions. Based in Berlin, open to remote work and to moving.','Подойдут и системный дизайн, и дизайн уровней, и позиция работающего студента (Working Student). Живу в Берлине, готов к удалёнке и переезду.')}</p></div><ul class="contact-links"><li><a href="mailto:${email}">${email}</a></li><li><a href="https://www.linkedin.com/in/sergei-voronov-96aa3284" ${newTab}><img src="${base}assets/linkedin.svg" alt="" width="18" height="18">LinkedIn</a></li><li><a href="https://sergeivoronov.itch.io/" ${newTab}><img src="${base}assets/itchio.svg" alt="" width="18" height="18">itch.io</a></li></ul></section>`;

// The devlog gallery opens with the second shot: the first one repeats the trailer poster right above it.
/* ---------- pages ---------- */
const pages={
 home:{dir:'',title:['Technical Game Designer','Технический геймдизайнер'],
  description:['Sergei Voronov, technical game designer in Berlin. Detective games, gameplay systems and levels in Unity and Unreal.','Сергей Воронов, технический геймдизайнер в Берлине. Детективные игры, игровые системы и уровни на Unity и Unreal.'],
  body:base=>`${hero(base)}<div class="shell">${now(base)}${work(base)}${selected(base)}${more(base)}${contact(base)}</div>`},
 projects:{dir:'projects/',title:['Projects','Проекты'],
  description:[`All ${projects.length} games and prototypes by Sergei Voronov, technical game designer in Berlin.`,`Все игры и прототипы Сергея Воронова, технического геймдизайнера из Берлина: ${projects.length} проектов.`],
  body:base=>`<div class="shell"><div class="page-head"><h1>${t('Thirteen games and prototypes','Тринадцать игр и прототипов')}</h1><p>${t('Game jams, university projects and things I made on my own. All of them can be played on itch.io.','Геймджемы, университетские проекты и то, что я делал сам. Во все можно поиграть на itch.io.')}</p></div><div class="rows">${projects.map(p=>project(p,base,'is-row','h2')).join('')}</div>${contact(base)}</div>`},
 devlog:{dir:'devlog/',title:['Devlog: Three Nights in Whitechapel','Девлог: Three Nights in Whitechapel'],
  description:['Screenshots and development notes of Three Nights in Whitechapel, a detective RPG by Sergei Voronov.','Скриншоты и заметки о разработке Three Nights in Whitechapel, детективной RPG Сергея Воронова.'],
  body:base=>`<div class="shell"><div class="page-head"><h1>${esc(current.title)}</h1><p>${t(...current.genre)}</p></div>${teaser(base)}${road()}<section class="section"><h2>${t('Screenshots','Скриншоты')}</h2><div class="gallery">${[current.images[1],current.images[0],...current.images.slice(2)].map(i=>shot(i,base)).join('')}</div></section><section class="section"><div class="section-head"><h2>${t('Devlog','Девлог')}</h2><p class="meta">${updated()}</p></div>${log(entries)}</section>${contact(base)}</div>`}
};
if(projects.length!==13)throw Error('The projects page headline says thirteen; update it');

const navItems=[['home','Hello','Привет'],['projects','Projects','Проекты'],['devlog','Devlog','Девлог']];
function page(key){
 const p=pages[key],base=p.dir?'../':'./';
 const titleEn=`${p.title[0]} — Sergei Voronov`,titleRu=`${p.title[1]} — Сергей Воронов`;
 const nav=navItems.map(([k,en,ru])=>`<a data-nav href="${base}${pages[k].dir}"${k===key?' aria-current="page"':''}>${t(en,ru)}${k===key?ring:''}</a>`).join('');
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${esc(p.description[0])}" data-content-en="${esc(p.description[0])}" data-content-ru="${esc(p.description[1])}"><meta name="theme-color" content="#090d12"><title data-title-en="${esc(titleEn)}" data-title-ru="${esc(titleRu)}">${esc(titleEn)}</title><script>try{const q=new URLSearchParams(location.search).get('lang');document.documentElement.lang=(q==='ru'||q==='en')?q:(localStorage.getItem('portfolio-language')==='ru'?'ru':'en')}catch{document.documentElement.lang=new URLSearchParams(location.search).get('lang')==='ru'?'ru':'en'}</script><link rel="stylesheet" href="${base}styles.css"><script src="${base}app.js" defer></script><script data-goatcounter="https://tau578.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script></head><body class="page-${key}"><a class="skip" href="#main">${t('Skip to content','Перейти к содержимому')}</a><header class="shell"><nav ${labels('Main navigation','Основная навигация')}>${nav}<button class="language-toggle" type="button" ${labels('Switch to Russian','Переключить на английский')}>${t('Русский','English')}</button></nav></header><main id="main">${p.body(base)}</main><footer class="shell">${t('Sergei Voronov, Berlin','Сергей Воронов, Берлин')}</footer></body></html>`;
}

// Old fonts and renamed files must not linger in the deployed copy.
await rm('dist/assets',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
await cp('assets','dist/assets',{recursive:true,filter:p=>!p.endsWith('.gif')});
await copyFile('src/styles.css','dist/styles.css');
await copyFile('src/app.js','dist/app.js');
for(const key of Object.keys(pages)){
 await mkdir(`dist/${pages[key].dir}`,{recursive:true});
 await writeFile(`dist/${pages[key].dir}index.html`,page(key));
}
await writeFile('dist/.nojekyll','');
console.log(`Built ${Object.keys(pages).length} bilingual pages with ${projects.length} projects in dist/`);
