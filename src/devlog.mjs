// "Now in development" section on the home page.
// To post a devlog entry: add it to the top of `entries` and run `npm run build`.
// `date` is ISO (YYYY-MM-DD); the newest entry also drives the "Updated" label.
export const current = {
  title: 'Three Nights in Whitechapel',
  genre: ['Detective RPG · Whitechapel, 1888 · Unreal Engine 5', 'Детективная RPG · Уайтчепел, 1888 · Unreal Engine 5'],
  intro: [
    'A detective RPG I am building solo, from design to C++ code. My focus is on systems that turn an investigation into player decisions.',
    'Детективная RPG, которую я делаю один, от дизайна до кода на C++. Сосредоточен на системах, которые превращают расследование в решения игрока.'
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
    src: 'tniw-trailer.mp4', poster: 'tniw-trailer-yard.jpg', width: 1280, height: 720,
    label: ['Three Nights in Whitechapel trailer', 'Трейлер Three Nights in Whitechapel'],
    caption: ['Trailer · 18+', 'Трейлер · 18+'],
    credit: ['Music: “Hour of the Witch” by Scott Buckley, CC BY 4.0', 'Музыка: «Hour of the Witch», Scott Buckley, CC BY 4.0']
  },
  // Screenshots: the first one is shown large, the rest as thumbnails below it.
  // `src` is one file for both languages, or [en, ru] when the shot has in-game text.
  images: [
    {src: 'tniw-press.jpg', width: 1500, height: 844,
     caption: ['The loading screen is a real room in the game: a newspaper press at work, with fresh sheets on the floor.', 'Экран загрузки стал настоящей комнатой в игре: работает газетная машина, на полу лежат свежие листы.'],
     alt: ['A dark print shop lit by two hanging lamps: a large rotary press with exposed gears, stacks of paper and newspaper sheets on the floorboards', 'Тёмная типография с двумя подвесными лампами: большая печатная машина с открытыми шестернями, стопки бумаги и газетные листы на дощатом полу']},
    {src: 'tniw-hearth.jpg', width: 966, height: 544,
     caption: ['Morning in the dosshouse: three women on the bench by the fire.', 'Утро в ночлежке: три женщины на лавке у огня.'],
     alt: ['Three women seen from behind on a bench in front of a glowing brick hearth, long shadows on the floorboards', 'Три женщины со спины на лавке перед горящим кирпичным очагом, длинные тени на дощатом полу']},
    {src: 'tniw-washing.jpg', width: 1130, height: 636,
     caption: ['The streets now have people at work who are not part of the case.', 'На улицах теперь работают люди, которые не связаны с делом.'],
     alt: ['A washerwoman in a shawl and apron stirs linen in a wooden tub by a brick wall; baskets and a handcart stand nearby', 'Прачка в платке и переднике мешает бельё в деревянной кадке у кирпичной стены, рядом корзины и тележка']},
    {src: 'tniw-upstairs.jpg', width: 1500, height: 844,
     caption: ['Upstairs in the dosshouse: moonlight from the window, one candle by the bed.', 'Второй этаж ночлежки: луна в окне и одна свеча у кровати.'],
     alt: ['A dark room from above: one woman stands by an open door, another sits on a bed with a patchwork quilt, a candle burns on a crate', 'Тёмная комната сверху: одна женщина стоит у открытой двери, другая сидит на кровати с лоскутным одеялом, на ящике горит свеча']},
    {src: 'tniw-warehouse.jpg', width: 1100, height: 619,
     caption: ['The warehouse by the river got its brick front and a lamp over the gate.', 'Склад у реки получил кирпичный фасад и фонарь у ворот.'],
     alt: ['Night view from above of a brick warehouse with an arched gate under a wall lamp; the detective walks away from it', 'Ночной вид сверху на кирпичный склад с арочными воротами под настенным фонарём, рядом идёт детектив']},
    {src: 'tniw-district.jpg', width: 1240, height: 698,
     caption: ['The district in the rain, from the flight over the roofs.', 'Район под дождём, кадр из пролёта над крышами.'],
     alt: ['Rainy night over slate roofs: the dosshouse front, the lit stockyard with hay and a street lamp on wet setts', 'Дождливая ночь над сланцевыми крышами: фасад ночлежки, освещённый скотный двор с сеном и фонарь на мокрой брусчатке']},
    {src: 'tniw-lane.jpg', width: 1500, height: 844,
     caption: ['A Whitechapel lane at night: wet setts, brick and one gas lamp. The colour rule: only the light is warm, the shadows stay cool.', 'Переулок Уайтчепела ночью: мокрая брусчатка, кирпич и один газовый фонарь. Правило цвета: тёплый только свет, тени остаются холодными.'],
     alt: ['Top-down night view of a cobbled lane with brick houses, doors and a gas lamp; the detective in a coat stands in the lamplight', 'Ночной переулок сверху: брусчатка, кирпичные дома, двери и газовый фонарь; детектив в пальто стоит в круге света']},
    {src: 'tniw-gate-times.jpg', width: 1500, height: 846,
     caption: ['One street, four times of day: morning fog, day, evening, night. The colour rule is the same for every hour.', 'Одна улица в четыре времени суток: утренний туман, день, вечер, ночь. Правило цвета одно на все часы.'],
     alt: ['Four views of the same street by the stockyard gate with a lamp and the detective: foggy morning, day, evening and night', 'Четыре вида одной улицы у ворот скотного двора с фонарём и детективом: туманное утро, день, вечер и ночь']},
    {src: 'tniw-laundry.jpg', width: 1500, height: 844,
     caption: ['Inside the laundry: coppers, mangles and drying lines under lamplight.', 'Внутри прачечной: котлы, катки и верёвки с бельём при свете ламп.'],
     alt: ['A laundry hall seen from above: stone floor, a brick wall with coppers, wooden mangles and a washerwoman at work', 'Зал прачечной сверху: каменный пол, кирпичная стена с котлами, деревянные катки и прачка за работой']},
    {src: ['tniw-map.jpg', 'tniw-map-ru.jpg'], width: 1500, height: 804,
     caption: ['The district map in the case book, drawn after Charles Booth’s 1889 poverty maps.', 'Карта района в деле, нарисованная по картам бедности Чарльза Бута 1889 года.'],
     alt: ['An open notebook with a hand-hatched map of the district: the dosshouse, the pub, the barnyard and the workhouse yard, with handwritten notes and the player’s position marker', 'Раскрытая записная книжка с заштрихованной от руки картой района: ночлежка, паб, скотный двор и двор работного дома, рукописные пометки и метка игрока']},
    {src: 'tniw-menu.jpg', width: 1280, height: 720,
     caption: ['Main menu: The Illustrated Police News, 22 September 1888.', 'Главное меню: выпуск The Illustrated Police News от 22 сентября 1888 года.'],
     alt: ['Main menu: an 1888 Illustrated Police News front page with engravings and the New Game and Load Game items', 'Главное меню: газетная полоса The Illustrated Police News 1888 года с гравюрами и пунктами New Game и Load Game']}
  ],
  // status: done | now | next
  stages: [
    {status: 'done', name: ['S4 · Feature cut', 'S4 · Срез фич'], note: ['trailer, build 1 Dec', 'трейлер, билд 01.12']},
    {status: 'done', name: ['S5 · Night 2', 'S5 · Ночь 2'], note: ['playtest 5 Dec', 'плейтест 05.12']},
    {status: 'done', name: ['S6 · Night 3', 'S6 · Ночь 3'], note: ['build with all nights', 'билд со всеми ночами']},
    {status: 'now', name: ['S7 · Look and sound', 'S7 · Картинка и звук'], note: ['14–20 Dec', '14–20.12']},
    {status: 'next', name: ['S8 · Tests', 'S8 · Тесты'], note: ['21–27 Dec', '21–27.12']},
    {status: 'next', name: ['Submission', 'Сдача'], note: ['28 Dec', '28.12']}
  ],
  currentStage: ['sprint 7 · look and sound', 'спринт 7 · картинка и звук']
};

// kind: level | design | playtest | milestone
export const entries = [
  {date: '2026-12-15', kind: 'design', text: ['The journal grows with the case: a tab appears with its first entry, and the card of a finished day lists what was missed.', 'Журнал растёт вместе с делом: вкладка появляется с первой записью, а на карточке прошедшего дня видно, что упущено.']},
  {date: '2026-12-15', kind: 'design', text: ['Magpie’s checks were reviewed one by one: each now costs something when it fails, or has no roll at all.', 'Проверки Мегпай пересмотрены по одной: провал теперь чего-то стоит, а где цены нет, убран и бросок.']},
  {date: '2026-12-14', kind: 'playtest', text: ['Playtest 14.12: the opening was too slow. The first talk is shorter, a failed check in the morning now closes that path, and the same fact can be reached another way.', 'Плейтест 14.12: начало слишком медленное. Первый разговор стал короче, проваленная утренняя проверка закрывает путь, а к тому же факту ведёт другой.']},
  {date: '2026-12-14', kind: 'design', text: ['The coroner is in a hurry: he answers three questions out of five, so the player has to choose what to ask.', 'Коронер спешит и отвечает на три вопроса из пяти, так что игроку приходится выбирать, о чём спросить.']},
  {date: '2026-12-14', kind: 'milestone', text: ['The players’ build now runs through all three nights, from the prologue to the end screen.', 'Сборка для игроков теперь идёт все три ночи, от пролога до экрана «Конец».']},
  {date: '2026-12-14', kind: 'level', text: ['The loading screen became a room in the game: a newspaper press drawn after a Victorian engraving prints while the level loads.', 'Экран загрузки стал комнатой в игре: пока грузится уровень, работает газетная машина, сделанная по викторианской гравюре.']},
  {date: '2026-12-14', kind: 'level', text: ['The warehouse blockout is replaced with a brick building with an arched gate.', 'Блок-аут склада заменён кирпичным зданием с арочными воротами.']},
  {date: '2026-12-13', kind: 'level', text: ['The pub is rebuilt as a corner house with a wing and two doors: one to the public bar, one to the saloon.', 'Паб перестроен: угловой дом с крылом и двумя дверями, в общий зал и в салун.']},
  {date: '2026-12-13', kind: 'design', text: ['The district has its own sound: each area has its ambience, the tower bell rings, and you can hear people at work.', 'У района появился звук: у каждой зоны свой фон, на башне бьёт колокол, слышно, как работают люди.']},
  {date: '2026-12-13', kind: 'level', text: ['Thirteen silent people now work in the streets: sweepers, a laundress, a lamplighter whose lamps really go out at dawn and come on at dusk.', 'На улицах появились тринадцать молчаливых работников: метельщики, прачка, фонарщик, за которым фонари и правда гаснут на рассвете и зажигаются в сумерках.']},
  {date: '2026-12-13', kind: 'design', text: ['Bills, notices and chalk marks of 1888 hang in the district. The Rookie reads them; Magpie cannot read and sees them her own way.', 'В районе висят объявления, афиши и меловые пометки 1888 года. Стажёр их читает, а Мегпай читать не умеет и видит их по-своему.']},
  {date: '2026-12-13', kind: 'design', text: ['Magpie’s map is redrawn in charcoal on the back of a playbill, so each hero reads the district from their own paper.', 'Карта Мегпай нарисована углём на обороте афиши: у каждого героя теперь своя бумага с районом.']},
  {date: '2026-12-11', kind: 'level', text: ['The morgue is rebuilt with real models and a door that opens. Characters’ feet now stand on the floor instead of sinking into it.', 'Морг собран заново из настоящих моделей, с открывающейся дверью. Ноги персонажей теперь стоят на полу, а не проваливаются в него.']},
  {date: '2026-12-11', kind: 'design', text: ['When the two heroes compare notes in the laundry, the camera flies over the district to the places they talk about.', 'Когда герои сверяют находки в прачечной, камера летит над районом к местам, о которых они говорят.']},
  {date: '2026-12-10', kind: 'playtest', text: ['Playtest 10.12: 44 minutes from the prologue into day 2 and more than 70 notes. The prologue now takes 30% fewer clicks.', 'Плейтест 10.12: 44 минуты от пролога до второго дня и больше 70 замечаний. В прологе стало на 30% меньше кликов.']},
  {date: '2026-12-10', kind: 'design', text: ['The skills window is three equal paper cards on a lamp-lit desk; under each one it says what the skill does.', 'В окне навыков три одинаковые бумажные карточки на столе под лампой, под каждой написано, что даёт навык.']},
  {date: '2026-12-08', kind: 'design', text: ['Mouse and key prompts now share one look across the game, including the loading screen; a play test checks that they stay that way.', 'Подсказки мыши и клавиш нарисованы в одном стиле по всей игре, включая загрузочный экран; отдельный тест в игре следит, чтобы так и оставалось.']},
  {date: '2026-12-08', kind: 'level', text: ['Magpie’s sash window is modelled in Blender after a reference, cut into the wall of her room, and its lower sash really lifts.', 'Подъёмное окно в комнате Мегпай смоделировано в Blender по референсу и врезано в стену, а нижняя створка действительно поднимается.']},
  {date: '2026-12-07', kind: 'design', text: ['Fewer rolls: searching things no longer throws dice. Only conversations and reasoning roll, so each throw matters more.', 'Меньше бросков: обыск вещей больше не бросает кости. Бросают только разговоры и рассуждения, поэтому каждый бросок весомее.']},
  {date: '2026-12-07', kind: 'design', text: ['Eavesdropping got simpler: once a voice is caught it stays caught, and the extra step closer is gone.', 'Подслушивание стало проще: пойманный голос больше не теряется, а лишний шаг «подойти ближе» убран.']},
  {date: '2026-12-07', kind: 'design', text: ['Interface pass: titles in a period serif, three text sizes (90/100/115%), a soft rim highlight on hover and one marker per object.', 'Проход по интерфейсу: заголовки в шрифте эпохи, три размера текста (90/100/115%), мягкий контур при наведении и один маркер на предмет.']},
  {date: '2026-12-07', kind: 'level', text: ['The morgue slab is raised to a real 85 cm post-mortem table, and mornings start with ground fog.', 'Стол в морге поднят до настоящих 85 см секционного стола, а утро начинается с тумана у земли.']},
  {date: '2026-12-06', kind: 'level', text: ['The laundry is weathered after photographs of real slums and repainted to a reference; its door now has a light.', 'Прачечную состарили по фотографиям настоящих трущоб и перекрасили по референсу; у двери появился свет.']},
  {date: '2026-12-05', kind: 'milestone', text: ['Playtest 05.12: 52 minutes from the main menu to the third day. The second night plays through from start to end.', 'Плейтест 05.12: 52 минуты от главного меню до третьего дня. Вторая ночь проходится целиком.']},
  {date: '2026-12-05', kind: 'design', text: ['A colour rule for evening and night: only the light is warm, the shadows stay cool; the night rim light comes from the moon and the nearest lamp.', 'Правило цвета для вечера и ночи: тёплый только свет, тени холодные; ночной контур дают луна и ближайший фонарь.']},
  {date: '2026-12-04', kind: 'design', text: ['Rain, fog and snow stay outdoors; an automated test checks that rooms have no weather.', 'Дождь, туман и снег остаются только на улице; автотест проверяет, что в комнатах погоды нет.']},
  {date: '2026-12-03', kind: 'design', text: ['Characters breathe while idle, each out of step with the others, so a crowd never breathes in unison.', 'Персонажи дышат в простое, и у каждого своё дыхание, чтобы толпа не дышала в такт.']},
  {date: '2026-12-03', kind: 'level', text: ['Most of the cast now have their own 3D models: Magpie, the landlady, the butcher, the doctor, the washerwomen. New places too: the yard square and the dosshouse’s upper floors.', 'У большинства персонажей теперь свои 3D-модели: Мегпай, хозяйка, мясник, доктор, прачки. И новые места: площадь у двора и верхние этажи ночлежки.']},
  {date: '2026-12-03', kind: 'design', text: ['Every check now throws physical dice right in the scene: they fall, bounce and knock into each other.', 'Каждая проверка теперь бросает настоящие кости прямо в сцене: они падают, подпрыгивают и стукаются друг о друга.']},
  {date: '2026-12-01', kind: 'milestone', text: ['The trailer is done and built into the game: it plays in the main menu after three idle minutes. New playtest build with an 18+ card before New Game.', 'Трейлер готов и встроен в игру: он запускается в главном меню после трёх минут без ввода. Новый билд для плейтеста с карточкой 18+ перед «Новой игрой».']},
  {date: '2026-12-01', kind: 'playtest', text: ['Playtest 01.12: fixed missed clicks and a softlock; the prologue got a washerwoman, a night sky and a lived-in alley.', 'Плейтест 01.12: починены пропадающие клики и тупик в прохождении; в прологе появились прачка, ночное небо и обжитой переулок.']},
  {date: '2026-11-30', kind: 'level', text: ['The yard seen from Magpie’s window is dressed and lit. The constables got their own figure and a proper police lantern.', 'Двор, который Мегпай видит из окна, обставлен и освещён. У констеблей появилась своя фигура и настоящий полицейский фонарь.']},
  {date: '2026-11-29', kind: 'level', text: ['The hero and his partner are modelled and rigged; extra half bones keep coat sleeves round in motion.', 'Герой и напарник смоделированы и заригованы; дополнительные полукости держат рукава пальто круглыми в движении.']},
  {date: '2026-11-29', kind: 'level', text: ['Laundry and yard houses modelled in Blender after research into Victorian laundries; setts sink into the earth where the pavement is broken.', 'Прачечная и дома у двора смоделированы в Blender по разбору викторианских прачечных; брусчатка уходит в землю там, где мостовая разбита.']},
  {date: '2026-11-28', kind: 'design', text: ['Tuning in to voices behind a wall is now drawn in smoke: two waves you bring together.', 'Настройка на голоса за стеной теперь нарисована дымом: две волны, которые нужно свести.']},
  {date: '2026-11-27', kind: 'design', text: ['Silhouettes behind walls and listening at a door left ajar; a small star marks checks you have not tried yet.', 'Силуэты за стенами и подслушивание у приоткрытой двери; маленькая звёздочка отмечает проверки, которые вы ещё не пробовали.']},
  {date: '2026-11-26', kind: 'level', text: ['Paved and lit the district: single setts, a ringed plaza, puddles, gas lamps and weather. The stockyard gate now swings open.', 'Район замощён и освещён: брусчатка, круглая площадь, лужи, газовые фонари и погода. Ворота скотного двора теперь открываются.']},
  {date: '2026-11-25', kind: 'design', text: ['Newspaper-style menus: settings and sound open as newspaper windows, and the pause menu is a pile of clippings.', 'Меню в газетном стиле: настройки и звук открываются газетными окнами, а меню паузы сделано стопкой вырезок.']},
  {date: '2026-11-25', kind: 'design', text: ['The first reconstruction now teaches itself: walk the yard, and the partner writes down the first link.', 'Первая реконструкция теперь обучает сама: пройдитесь по двору, и напарник запишет первое звено.']},
  {date: '2026-11-25', kind: 'level', text: ['Detailed blockouts of the pawnshop, the laundry and the carpenter’s workshop.', 'Детальные блок-ауты ломбарда, прачечной и мастерской столяра.']},
  {date: '2026-11-23', kind: 'playtest', text: ['Playtest 23.11: reworked Magpie’s day route and the voices behind the wall; rooms now stay dark from outside.', 'Плейтест 23.11: переделаны маршрут дня Мегпай и голоса за стеной, комнаты снаружи теперь тёмные.']},
  {date: '2026-11-23', kind: 'milestone', text: ['Prototype 2: the whole game runs as a skeleton from New Game to the ending; an automated test walks the routes through it.', 'Прототип 2: вся игра проходится каркасом от «Новой игры» до финала, автотест проверяет маршруты прохождения.']},
  {date: '2026-11-22', kind: 'level', text: ['Blockout gave way to interiors: the dosshouse, the gambling den “The Burrow”, the pub’s back yard.', 'Блок-аут уступил место интерьерам: ночлежка, игорный дом «Нора», задний двор паба.']},
  {date: '2026-11-21', kind: 'design', text: ['New district map based on Charles Booth’s poverty maps: street classes and handwritten notes.', 'Новая карта района по картам бедности Чарльза Бута: классы улиц и пометки от руки.']},
  {date: '2026-11-20', kind: 'playtest', text: ['Searching the butcher’s became the strongest moment of the day. The evening reconstruction now plays piece by piece as the hero tells it.', 'Обыск у мясника стал самым сильным моментом дня. Вечерняя реконструкция теперь идёт по кускам, по мере рассказа героя.']},
  {date: '2026-11-20', kind: 'design', text: ['Magpie’s journal: a memory that helped in a roll is marked on the board.', 'Журнал Мегпай: воспоминание, которое помогло в броске, отмечается на доске.']},
  {date: '2026-11-19', kind: 'playtest', text: ['First playtest of day 1: removed unnecessary interface hints.', 'Первый плейтест дня 1: убраны лишние подсказки в интерфейсе.']},
  {date: '2026-11-16', kind: 'design', text: ['Interface frames and ornaments taken from 1880s magazines (CC0).', 'Рамки и орнаменты интерфейса взяты из журналов 1880-х (CC0).']}
];
