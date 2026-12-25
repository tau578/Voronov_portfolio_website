// Every text is an [English, Russian] pair.
// group: any project with a group shows as a card on the home page, in this order; the rest only on the projects page.
// team: number of people, 1 means solo. did: optional, what else I worked on.
export const projects = [
  {
    group: 'lead', title: 'TannenBoom!', media: 'tannenboom', url: 'https://sergeivoronov.itch.io/tannenboom',
    team: 1, tools: ['Unity 3D'],
    summary: ['A New Year balancing game, like Jenga with a Christmas tree: every ornament makes it lean, and the twelfth one brings midnight.',
      'Новогодняя игра на равновесие, как дженга, только с ёлкой: от каждой игрушки её клонит, а двенадцатая приносит полночь. По-русски игра называется «Ёлка, стоять!».'],
    story: ['I designed and implemented the system that balances the tree: the weight of each ornament, the length of the branch and its height decide how far the tree leans, how it swings and when it falls. I also took my own approach to localisation: the English and Russian versions have different assets, not just different text.',
      'Я разработал и имплементировал систему балансирования ёлки: вес игрушки, длина ветки и её высота решают, как сильно ёлка наклонится, как будет качаться и когда упадёт. И подошёл к локализации по-своему: у английской и русской версий разные ассеты, а не только разный текст.'],
    did: [['English version: an American living room with its own ornaments and film on the TV', 'Английская версия: американская гостиная, свои игрушки и свой фильм в телевизоре'],
      ['Russian version: a Soviet flat, also with its own ornaments and film', 'Русская версия: советская квартира, тоже со своими игрушками и фильмом'],
      ['Balance checked with bots that played a thousand trees each', 'Баланс, проверенный ботами: каждый сыграл тысячу ёлок'],
      ['A short lesson on a small tree before the first game', 'Короткое обучение на маленькой ёлке перед первой игрой']]
  },
  {
    group: 'lead', title: 'Fair Share', media: 'fair-share', url: 'https://sergeivoronov.itch.io/fair-share',
    team: 1, tools: ['Unity 3D'],
    summary: ['A short comedy puzzle: you run a cheese counter and divide everything by eye, from a wheel of cheese for twins to the robbers’ gold.',
      'Короткая комедийная головоломка: вы стоите за сырным прилавком и делите всё на глаз, от круга сыра для близнецов до золота грабителей.'],
    story: ['I came up with the cutting mechanic and built it: the knife follows your line through the 3D model, and the scales compare each piece with the share the customer is owed. It took three iterations to get from the prototype to the finished game.',
      'Я придумал и реализовал механику разрезания: нож проходит через 3D-модель по вашей линии, а весы сравнивают каждый кусок с долей, которая положена покупателю. От прототипа до готовой игры прошло три итерации.'],
    did: [['The first playable prototype', 'Первый играбельный прототип'],
      ['Balance of the shares, shapes and number of cuts', 'Баланс долей, форм и числа разрезов'],
      ['The art style: a clay puppet film', 'Визуальный стиль: пластилиновый мультфильм']]
  },
  {
    group: 'lead', title: 'Effacement', media: 'effacement', url: 'https://sergeivoronov.itch.io/effacement',
    team: 1, tools: ['Unity 3D', 'Visual Scripting', 'Realtime-CSG'],
    summary: ['A short detective game: a house in the pouring rain, a locked office and the maid who called the police.',
      'Короткий детектив: дом под ливнем, запертый кабинет и горничная, которая вызвала полицию.'],
    story: ['Detective games often lose players in their own clues. I built a way to collect evidence and link it together, then ran playtests until people solved the case without hints.',
      'В детективах игрок часто теряется в собственных уликах. Я сделал систему, где улики собирают и связывают между собой, и проводил плейтесты, пока люди не начали раскрывать дело без подсказок.'],
    did: [['Investigation progress, designed and scripted', 'Ход расследования: дизайн и скрипты'],
      ['Branching dialogue and several endings', 'Ветвящиеся диалоги и несколько концовок'],
      ['The house and its grounds, paced to tell the story', 'Дом и двор, выстроенные под темп истории']]
  },
  {
    group: 'pair', title: 'Operator!', media: 'operator', url: 'https://duckmaniac.itch.io/operator',
    team: 4, tools: ['Technical design'],
    summary: ['You run a town’s telephone switchboard: find the caller in the book, plug in the right line and put emergencies first.',
      'Вы работаете на городском коммутаторе: ищете абонента в книге, втыкаете нужный провод и первыми соединяете экстренные вызовы.'],
    story: ['I built the system that ties slots, wires, bonuses and incoming calls together, and the interface you play it through.',
      'Я сделал систему, которая связывает гнёзда, провода, бонусы и входящие звонки, и интерфейс, через который в неё играют.']
  },
  {
    group: 'pair', title: 'Errate den Dialekt 2.0', media: 'dialekt', url: 'https://sergeivoronov.itch.io/errate-den-dialekt',
    team: 1, tools: ['Unity 2D'],
    summary: ['A quiz about German dialects, played on a map of Germany.',
      'Викторина о немецких диалектах на карте Германии.'],
    story: ['Version 2.0 is a rework of my own quiz: one medieval look throughout, a new order of play, hints and clearer feedback.',
      'В версии 2.0 я переделал свою же викторину: единый средневековый стиль, новый ход игры, подсказки и более понятная обратная связь.'],
    did: [['Data structures and content management for the questions', 'Структуры данных и управление вопросами'],
      ['Easier to use interface', 'Более удобный интерфейс']]
  },
  {
    group: 'home', title: 'Breath of the Damned', media: 'breath', url: 'https://shervin-shafizad.itch.io/breath-of-the-dammed',
    team: 4, tools: ['Unity 3D'], event: ['Global Game Jam 2026', 'Global Game Jam 2026'],
    summary: ['First-person horror, playable after 48 hours.', 'Хоррор от первого лица, готовый к игре через 48 часов.'],
    story: ['I designed the combat and the resources so that you are always short of something, and took the level from blockout to final.',
      'Я придумал бой и ресурсы так, чтобы чего-то всегда не хватало, и довёл уровень от блокаута до финала.'],
    did: [['World logic and progression triggers', 'Логика мира и триггеры продвижения'],
      ['Difficulty and the order of encounters', 'Сложность и порядок столкновений']]
  },
  {
    title: 'What "actually" makes us Punk?', media: 'punk', url: 'https://lol-wal.itch.io/what-actually-makes-us-punk',
    team: 2, tools: ['Unity 3D'],
    summary: ['A remake of a game that was nothing but dialogue.', 'Ремейк игры, в которой были одни диалоги.'],
    story: ['I added a rhythm game and wove it into the scenes, so there is something to play and the talk still leads.',
      'Я добавил ритм-игру и вплёл её в сцены: теперь есть во что играть, а главным остался разговор.'],
    did: [['Timing windows, input checks and player feedback', 'Тайминги, проверка ввода и обратная связь'],
      ['The level itself', 'Сам уровень']]
  },
  {
    title: 'BDD: Berlin Delivery Driver', media: 'bdd', url: 'https://prabhdeep-chhatwal.itch.io/berlin-delivery-driver',
    team: 3, tools: ['Unity 2D', 'Visual Scripting'],
    summary: ['Deliveries across Berlin, with traffic and a clock against you.', 'Доставка по Берлину: против вас трафик и часы.'],
    story: ['Traffic and time pressure had to feel fair, so I designed the route scoring, penalties and bonuses and built the traffic AI.',
      'Трафик и спешка должны были казаться честными, поэтому я придумал оценку маршрутов, штрафы и бонусы и сделал ИИ машин.'],
    did: [['The delivery loop and mission logic', 'Цикл доставки и логика заданий'], ['Difficulty balance', 'Баланс сложности']]
  },
  {
    title: 'Cheese-Grater', media: 'cheese', url: 'https://imfawbn.itch.io/cheese-grader',
    team: 4, tools: ['Unity 2D'], event: ['Berlin Mini Jam', 'Berlin Mini Jam'],
    summary: ['A 2D platformer made in a few hours.', '2D-платформер, сделанный за несколько часов.'],
    story: ['I laid out the level and its goal, built the interactions and balanced difficulty and rewards.',
      'Я собрал уровень и его цель, сделал взаимодействия и настроил сложность и награды.']
  },
  {
    title: 'Room 2.21', media: 'room', url: 'https://sergeivoronov.itch.io/room-221',
    team: 1, tools: ['Unity 3D'],
    summary: ['A set of minigames about my university classmates.', 'Сборник мини-игр о моих однокурсниках.'],
    story: ['Each minigame needed its own rules that you understand at once. I designed them, the scoring and rounds, the interface and the difficulty.',
      'Каждой мини-игре нужны были свои правила, понятные сразу. Я придумал их, подсчёт очков и раунды, интерфейс и сложность.']
  },
  {
    title: 'Critique Mécontent', media: 'critique', url: 'https://sergeivoronov.itch.io/critique-mecontent',
    team: 1, tools: ['Unity 3D'],
    summary: ['An exhibition of abstract paintings to praise or to criticise.', 'Выставка абстрактных картин, которые можно хвалить или ругать.'],
    story: ['The paintings are generated by rules I wrote. The game remembers your verdicts and leads to one of two endings.',
      'Картины генерируются по правилам, которые я написал. Игра запоминает ваши оценки и приводит к одной из двух концовок.']
  },
  {
    title: 'The Duel', media: 'duel', url: 'https://sergeivoronov.itch.io/the-duel',
    team: 1, tools: ['Unity 2D'],
    summary: ['A turn-based duel about timing and what is in the revolver’s cylinder.', 'Пошаговая дуэль о тайминге и о том, что осталось в барабане револьвера.'],
    story: ['I built a complete match on simple rules: the turn phases, the timing windows, the cylinder checks and the win and loss conditions.',
      'На простых правилах я собрал полноценный матч: фазы хода, временные окна, проверку барабана и условия победы и поражения.']
  },
  {
    title: 'Wasteland Gladiators', media: 'wasteland', url: 'https://sergeivoronov.itch.io/wasteland-gladiators',
    team: 1, tools: ['Unity 3D'],
    summary: ['Fast car combat, reworked from an existing Unity framework.', 'Быстрые бои на машинах, переделанные из готового фреймворка Unity.'],
    story: ['To give it a character of its own I added power-ups, mines, exploding hazards and a berserk mode that burns your health.',
      'Чтобы у игры появился свой характер, я добавил усиления, мины, взрывоопасные объекты и режим берсерка, который сжигает здоровье.'],
    did: [['Car collisions', 'Столкновения машин'], ['Ability balance', 'Баланс способностей']]
  },
  {
    title: 'Panzer Pets', media: 'panzer', url: 'https://sergeivoronov.itch.io/panzer-pets',
    team: 2, tools: ['Unity 3D'],
    summary: ['A cat and a dog in home-made tanks, two players on one gamepad.', 'Кот и собака на самодельных танках, два игрока на одном геймпаде.'],
    story: ['I designed the levels and made the 3D models.', 'Я сделал уровни и 3D-модели.']
  },
  {
    title: 'Drunk Driving Simulator 3D', image: 'drunk-driving.png', url: 'https://ooleks111.itch.io/drunk-driving-simulator-3d',
    team: 5, tools: ['Technical design'], event: ['Berlin Mini Jam', 'Berlin Mini Jam'],
    summary: ['Arcade driving through cartoon streets, steered with two keys.', 'Аркадное вождение по мультяшным улицам на двух клавишах.'],
    story: ['I was in charge of the project structure and built the interface.', 'Я отвечал за структуру проекта и сделал интерфейс.']
  }
];
