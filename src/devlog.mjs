// "Now in development" section on the home page.
// To post a devlog entry: add it to the top of `entries` and run `npm run build`.
// `date` is ISO (YYYY-MM-DD); the newest entry also drives the "Updated" label.
export const current = {
  title: 'Three Nights in Whitechapel',
  genre: ['Detective RPG · Whitechapel, 1888 · Unreal Engine 5', 'Детективная RPG · Уайтчепел, 1888 · Unreal Engine 5'],
  intro: [
    'A detective RPG I am building solo, from design to C++ code. My focus is on systems that turn an investigation into player decisions:',
    'Детективная RPG, которую я делаю один, от дизайна до кода на C++. Мой фокус — системы, которые превращают расследование в решения игрока:'
  ],
  points: [
    [['Fact system:', 'the game remembers every find and every dialogue answer and changes the world from night to night.'],
     ['Система фактов:', 'игра помнит каждую находку и каждый ответ в диалоге и меняет мир от ночи к ночи.']],
    [['2d6 checks:', 'before each roll you see which clues and choices give a bonus.'],
     ['Проверки 2d6:', 'перед броском видно, какие улики и выборы дают бонус.']],
    [['Reconstruction:', 'in the evening the hero tells his own version of events, and the scene replays from his words.'],
     ['Реконструкция:', 'вечером герой сам рассказывает версию событий, и сцена проигрывается по его словам.']]
  ],
  meta: [
    [['Role', 'solo development'], ['Роль', 'соло-разработка']],
    [['Engine', 'Unreal Engine 5, C++'], ['Движок', 'Unreal Engine 5, C++']],
    [['Bachelor project', ''], ['Бакалаврский проект', '']]
  ],
  tags: ['Unreal Engine 5', 'C++', 'Systems Design', 'Narrative Design', 'Level Design'],
  teaser: {
    src: 'tniw-trailer.mp4', poster: 'tniw-trailer-poster.jpg', width: 1280, height: 720,
    label: ['Three Nights in Whitechapel trailer', 'Трейлер Three Nights in Whitechapel'],
    caption: ['Trailer · 18+', 'Трейлер · 18+'],
    credit: ['Music: “Hour of the Witch” by Scott Buckley, CC BY 4.0', 'Музыка: «Hour of the Witch», Scott Buckley, CC BY 4.0']
  },
  // Screenshots: the first one is shown large, the rest as thumbnails below it.
  // `src` is one file for both languages, or [en, ru] when the shot has in-game text.
  images: [
    {src: 'tniw-check.jpg', width: 1500, height: 844,
     caption: ['A 2d6 check over the body: the dice are thrown right in the scene, and a success adds a new finding to the inspection.', 'Проверка 2d6 над телом: кости бросаются прямо в сцене, успех добавляет к осмотру новую находку.'],
     alt: ['Top-down night scene: the detective and a constable with a lantern over a body on the cobbles, two dice and the word Success; on the right, the inspection text', 'Ночная сцена сверху: детектив и констебль с фонарём над телом на брусчатке, два кубика и надпись Success; справа текст осмотра']},
    {src: 'tniw-reconstruction.jpg', width: 1500, height: 844,
     caption: ['Reconstruction: the hero’s version of events is drawn over the scene, link by link.', 'Реконструкция: версия героя рисуется поверх сцены, звено за звеном.'],
     alt: ['A yard in pale light with chalk-like figures, a handcart and dashed tracks, and numbered paper labels for each link of the version', 'Двор в бледном свете: меловые фигуры, тачка и пунктирный след, пронумерованные бумажные ярлыки для каждого звена версии']},
    {src: 'tniw-voices.jpg', width: 1500, height: 844,
     caption: ['Magpie tunes in to voices behind a wall: bring the two smoke waves together, and the words come through.', 'Мегпай настраивается на голоса за стеной: сведите две дымные волны — и слова станут слышны.'],
     alt: ['A laundry seen from above, steaming coppers and washerwomen, a glowing wave at the bottom and overheard words in the middle', 'Прачечная сверху: дымящиеся котлы и прачки, внизу светящаяся волна, посередине подслушанные слова']},
    {src: 'tniw-window.jpg', width: 1500, height: 844,
     caption: ['Night: from her window Magpie sees a body in the yard.', 'Ночь: из своего окна Мегпай видит тело во дворе.'],
     alt: ['A view through a window frame down into a yard: a constable with a lantern and two men in plain clothes over a body; on the right, Magpie’s line', 'Вид через оконную раму вниз во двор: констебль с фонарём и двое в штатском над телом; справа реплика Мегпай']},
    {src: 'tniw-gate.jpg', width: 1500, height: 844,
     caption: ['Day 1 at the stockyard gate: the partner wants to go in without a warrant, and the game remembers your answer.', 'День 1 у ворот скотного двора: напарник хочет войти без ордера, и игра запомнит ваш ответ.'],
     alt: ['The detective and his partner at a locked yard gate at night; on the right, the partner’s portrait and the dialogue', 'Детектив и напарник у запертых ворот двора ночью; справа портрет напарника и диалог']},
    {src: 'tniw-journal.jpg', width: 1500, height: 844,
     caption: ['The case journal: every piece of evidence is a luggage tag with what you actually saw.', 'Журнал дела: каждая улика — бирка с тем, что вы действительно увидели.'],
     alt: ['An open journal with paper tags tied by string, each with a clue title and a short note; tabs Case, Facts, Evidence, Hero, Map', 'Раскрытый журнал с бумажными бирками на нитках, на каждой название улики и короткая запись; закладки Case, Facts, Evidence, Hero, Map']},
    {src: 'tniw-map.jpg', width: 1500, height: 804,
     caption: ['The district map in the case book, drawn after Charles Booth’s 1889 poverty maps.', 'Карта района в деле — по картам бедности Чарльза Бута 1889 года.'],
     alt: ['An open notebook with a hand-hatched map of the district: the dosshouse, the pub, the barnyard and the workhouse yard, with handwritten notes and the player’s position marker', 'Раскрытая записная книжка с заштрихованной от руки картой района: ночлежка, паб, скотный двор и двор работного дома, рукописные пометки и метка игрока']},
    {src: 'tniw-menu.jpg', width: 1280, height: 720,
     caption: ['Main menu — The Illustrated Police News, 22 September 1888.', 'Главное меню — выпуск The Illustrated Police News от 22 сентября 1888 года.'],
     alt: ['Main menu: an 1888 Illustrated Police News front page with engravings and the New Game and Load Game items', 'Главное меню: газетная полоса The Illustrated Police News 1888 года с гравюрами и пунктами New Game и Load Game']}
  ],
  // status: done | now | next
  stages: [
    {status: 'done', name: ['S3 · Prototype 2', 'S3 · Прототип 2'], note: ['shown 23 Nov', 'показ 23.11']},
    {status: 'done', name: ['S4 · Feature cut', 'S4 · Срез фич'], note: ['trailer, build 1 Dec', 'трейлер, билд 01.12']},
    {status: 'now', name: ['S5 · Night 2', 'S5 · Ночь 2'], note: ['30 Nov – 6 Dec', '30.11–6.12']},
    {status: 'next', name: ['S6 · Night 3', 'S6 · Ночь 3'], note: ['7–13 Dec', '7–13.12']},
    {status: 'next', name: ['Polish', 'Полировка'], note: ['visuals, sound, tests', 'визуал, звук, тесты']},
    {status: 'next', name: ['Submission', 'Сдача'], note: ['28 Dec', '28.12']}
  ],
  currentStage: ['sprint 5 · night 2', 'спринт 5 · ночь 2']
};

// kind: level | design | playtest | milestone
export const entries = [
  {date: '2026-12-03', kind: 'level', text: ['Most of the cast now have their own 3D models: Magpie, the landlady, the butcher, the doctor, the washerwomen. New places too: the yard square and the dosshouse’s upper floors.', 'У большинства персонажей теперь свои 3D-модели: Мегпай, хозяйка, мясник, доктор, прачки. И новые места: площадь у двора и верхние этажи ночлежки.']},
  {date: '2026-12-03', kind: 'design', text: ['Every check now throws physical dice right in the scene: they fall, bounce and knock into each other.', 'Каждая проверка теперь бросает настоящие кости прямо в сцене: они падают, подпрыгивают и стукаются друг о друга.']},
  {date: '2026-12-01', kind: 'milestone', text: ['The trailer is done and built into the game: it plays in the main menu after three idle minutes. New playtest build with an 18+ card before New Game.', 'Трейлер готов и встроен в игру: он запускается в главном меню после трёх минут без ввода. Новый билд для плейтеста с карточкой 18+ перед «Новой игрой».']},
  {date: '2026-12-01', kind: 'playtest', text: ['Playtest 01.12: fixed missed clicks and a softlock; the prologue got a washerwoman, a night sky and a lived-in alley.', 'Плейтест 01.12: починены пропадающие клики и тупик в прохождении; в прологе появились прачка, ночное небо и обжитой переулок.']},
  {date: '2026-11-30', kind: 'level', text: ['The yard seen from Magpie’s window is dressed and lit. The constables got their own figure and a proper police lantern.', 'Двор, который Мегпай видит из окна, обставлен и освещён. У констеблей появилась своя фигура и настоящий полицейский фонарь.']},
  {date: '2026-11-29', kind: 'level', text: ['The hero and his partner are modelled and rigged; extra half bones keep coat sleeves round in motion.', 'Герой и напарник смоделированы и заригованы; дополнительные полукости держат рукава пальто круглыми в движении.']},
  {date: '2026-11-29', kind: 'level', text: ['Laundry and yard houses modelled in Blender after research into Victorian laundries; setts sink into the earth where the pavement is broken.', 'Прачечная и дома у двора смоделированы в Blender по разбору викторианских прачечных; брусчатка уходит в землю там, где мостовая разбита.']},
  {date: '2026-11-28', kind: 'design', text: ['Tuning in to voices behind a wall is now drawn in smoke: two waves you bring together.', 'Настройка на голоса за стеной теперь нарисована дымом: две волны, которые нужно свести.']},
  {date: '2026-11-27', kind: 'design', text: ['Silhouettes behind walls and listening at a door left ajar; a quiet star marks checks you have not tried yet.', 'Силуэты за стенами и подслушивание у приоткрытой двери; тихая звёздочка отмечает проверки, которые вы ещё не пробовали.']},
  {date: '2026-11-26', kind: 'level', text: ['Paved and lit the district: single setts, a ringed plaza, puddles, gas lamps and weather. The stockyard gate now swings open.', 'Район замощён и освещён: брусчатка, круглая площадь, лужи, газовые фонари и погода. Ворота скотного двора теперь открываются.']},
  {date: '2026-11-25', kind: 'design', text: ['Newspaper-style menus: settings and sound open as newspaper windows, and the pause menu is a pile of clippings.', 'Меню в газетном стиле: настройки и звук открываются газетными окнами, а пауза — стопка вырезок.']},
  {date: '2026-11-25', kind: 'design', text: ['The first reconstruction now teaches itself: walk the yard, and the partner writes down the first link.', 'Первая реконструкция теперь обучает сама: пройдитесь по двору — и напарник запишет первое звено.']},
  {date: '2026-11-25', kind: 'level', text: ['Detailed blockouts of the pawnshop, the laundry and the carpenter’s workshop.', 'Детальные блок-ауты ломбарда, прачечной и мастерской столяра.']},
  {date: '2026-11-23', kind: 'playtest', text: ['Playtest 23.11: reworked Magpie’s day route and the voices behind the wall; rooms now stay dark from outside.', 'Плейтест 23.11: переделаны маршрут дня Мегпай и голоса за стеной, комнаты снаружи теперь тёмные.']},
  {date: '2026-11-23', kind: 'milestone', text: ['Prototype 2: the whole game runs as a skeleton from New Game to the ending; an automated test walks the routes through it.', 'Прототип 2: вся игра проходится каркасом от «Новой игры» до финала, автотест проверяет маршруты прохождения.']},
  {date: '2026-11-22', kind: 'level', text: ['Blockout gave way to interiors: the dosshouse, the gambling den “The Burrow”, the pub’s back yard.', 'Блок-аут уступил место интерьерам: ночлежка, игорный дом «Нора», задний двор паба.']},
  {date: '2026-11-21', kind: 'design', text: ['New district map based on Charles Booth’s poverty maps: street classes and handwritten notes.', 'Новая карта района по картам бедности Чарльза Бута: классы улиц и пометки от руки.']},
  {date: '2026-11-20', kind: 'playtest', text: ['Searching the butcher’s became the strongest moment of the day. The evening reconstruction now plays piece by piece as the hero tells it.', 'Обыск у мясника стал самым сильным моментом дня. Вечерняя реконструкция теперь идёт по кускам — по мере рассказа героя.']},
  {date: '2026-11-20', kind: 'design', text: ['Magpie’s journal: a memory that helped in a roll is marked on the board.', 'Журнал Мегпай: воспоминание, которое помогло в броске, отмечается на доске.']},
  {date: '2026-11-19', kind: 'playtest', text: ['First playtest of day 1: removed unnecessary interface hints.', 'Первый плейтест дня 1: убраны лишние подсказки в интерфейсе.']},
  {date: '2026-11-16', kind: 'design', text: ['Interface frames and ornaments taken from 1880s magazines (CC0).', 'Рамки и орнаменты интерфейса — из журналов 1880-х (CC0).']}
];
