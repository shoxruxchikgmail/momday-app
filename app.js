"use strict";
const WHO={"wfa_boys":[[2.5,3.3,4.4],[3.4,4.5,5.8],[4.3,5.6,7.1],[5.0,6.4,8.0],[5.6,7.0,8.7],[6.0,7.5,9.3],[6.4,7.9,9.8],[6.7,8.3,10.3],[6.9,8.6,10.7],[7.1,8.9,11.0],[7.4,9.2,11.4],[7.6,9.4,11.7],[7.7,9.6,12.0],[7.9,9.9,12.3],[8.1,10.1,12.6],[8.3,10.3,12.8],[8.4,10.5,13.1],[8.6,10.7,13.4],[8.8,10.9,13.7],[8.9,11.1,13.9],[9.1,11.3,14.2],[9.2,11.5,14.5],[9.4,11.8,14.7],[9.5,12.0,15.0],[9.7,12.2,15.3],[9.8,12.4,15.5],[10.0,12.5,15.8],[10.1,12.7,16.1],[10.2,12.9,16.3],[10.4,13.1,16.6],[10.5,13.3,16.9],[10.7,13.5,17.1],[10.8,13.7,17.4],[10.9,13.8,17.6],[11.0,14.0,17.8],[11.2,14.2,18.1],[11.3,14.3,18.3]],"wfa_girls":[[2.4,3.2,4.2],[3.2,4.2,5.5],[3.9,5.1,6.6],[4.5,5.8,7.5],[5.0,6.4,8.2],[5.4,6.9,8.8],[5.7,7.3,9.3],[6.0,7.6,9.8],[6.3,7.9,10.2],[6.5,8.2,10.5],[6.7,8.5,10.9],[6.9,8.7,11.2],[7.0,8.9,11.5],[7.2,9.2,11.8],[7.4,9.4,12.1],[7.6,9.6,12.4],[7.7,9.8,12.6],[7.9,10.0,12.9],[8.1,10.2,13.2],[8.2,10.4,13.5],[8.4,10.6,13.7],[8.6,10.9,14.0],[8.7,11.1,14.3],[8.9,11.3,14.6],[9.0,11.5,14.8],[9.2,11.7,15.1],[9.4,11.9,15.4],[9.5,12.1,15.7],[9.7,12.3,16.0],[9.8,12.5,16.2],[10.0,12.7,16.5],[10.1,12.9,16.8],[10.3,13.1,17.1],[10.4,13.3,17.3],[10.5,13.5,17.6],[10.7,13.7,17.9],[10.8,13.9,18.1]],"lhfa_boys":[[46.1,49.9,53.7],[50.8,54.7,58.6],[54.4,58.4,62.4],[57.3,61.4,65.5],[59.7,63.9,68.0],[61.7,65.9,70.1],[63.3,67.6,71.9],[64.8,69.2,73.5],[66.2,70.6,75.0],[67.5,72.0,76.5],[68.7,73.3,77.9],[69.9,74.5,79.2],[71.0,75.7,80.5],[72.1,76.9,81.8],[73.1,78.0,83.0],[74.1,79.1,84.2],[75.0,80.2,85.4],[76.0,81.2,86.5],[76.9,82.3,87.7],[77.7,83.2,88.8],[78.6,84.2,89.8],[79.4,85.1,90.9],[80.2,86.0,91.9],[81.0,86.9,92.9],[81.7,87.8,93.9],[81.0,87.1,93.2],[81.7,88.0,94.2],[82.5,88.8,95.2],[83.1,89.6,96.1],[83.8,90.4,97.0],[84.5,91.2,97.9],[85.1,91.9,98.7],[85.7,92.7,99.6],[86.4,93.4,100.4],[86.9,94.1,101.2],[87.5,94.8,102.0],[88.1,95.4,102.7],[88.7,96.1,103.5]],"lhfa_girls":[[45.4,49.1,52.9],[49.8,53.7,57.6],[53.0,57.1,61.1],[55.6,59.8,64.0],[57.8,62.1,66.4],[59.6,64.0,68.5],[61.2,65.7,70.3],[62.7,67.3,71.9],[64.0,68.7,73.5],[65.3,70.1,75.0],[66.5,71.5,76.4],[67.7,72.8,77.8],[68.9,74.0,79.2],[70.0,75.2,80.5],[71.0,76.4,81.7],[72.0,77.5,83.0],[73.0,78.6,84.2],[74.0,79.7,85.4],[74.9,80.7,86.5],[75.8,81.7,87.6],[76.7,82.7,88.7],[77.5,83.7,89.8],[78.4,84.6,90.8],[79.2,85.5,91.9],[80.0,86.4,92.9],[79.3,85.7,92.2],[80.0,86.6,93.1],[80.8,87.4,94.1],[81.5,88.3,95.0],[82.2,89.1,96.0],[82.9,89.9,96.9],[83.6,90.7,97.7],[84.3,91.4,98.6],[84.9,92.2,99.4],[85.6,92.9,100.3],[86.2,93.6,101.1],[86.8,94.4,101.9],[87.4,95.1,102.7]]};
const PK={"ru": {"months": {"6": {"t": "Первые ложки", "lead": "Знакомство со вкусом. Главное питание по-прежнему грудное молоко.", "foods": ["Овощи: тыква, морковь, картофель", "Каши без глютена: рисовая, гречневая, кукурузная"], "meals": "1, затем 2", "amount": "от 1–2 ч. л. до 2–3 ст. л.", "texture": "Гладкое густое пюре", "tip": "Начните с одного овоща, например тыквы. Через 1–2 недели добавьте кашу.", "md": "Например, молочная каша Momday рисовая или рис-кукуруза-банан."}, "7": {"t": "Мясо и фрукты", "lead": "Запасы железа, с которыми малыш родился, заканчиваются. Мясо помогает их восполнить.", "foods": ["Мясное пюре: индейка, кролик, говядина, курица", "Фрукты: печёное яблоко, груша, банан", "Яйцо вкрутую: начните с ¼ желтка", "Каши с глютеном: овсяная, пшеничная, из нескольких злаков"], "meals": "2–3", "amount": "постепенно до ½ стакана (125 мл)", "texture": "Густое пюре", "tip": "Добавляйте в овощное пюре немного растительного масла.", "md": "Каша Momday «4 злака с яблоком» содержит глютен: вводите её после каш без глютена."}, "8": {"t": "Мягкие комочки", "lead": "Малыш учится жевать: пора переходить на пюре с мягкими комочками.", "foods": ["Кисломолочное: творог, детский кефир или йогурт без сахара", "Целое яйцо, сваренное вкрутую", "Бобовые: хорошо разваренные маш и чечевица", "Мягкие кусочки в руку: банан, варёная морковь"], "meals": "2–3 и 1–2 перекуса", "amount": "½ стакана (125 мл)", "texture": "Размятое вилкой, с комочками", "tip": "Давайте еду в руку. Так малыш учится есть сам.", "md": "Когда малыш уже знаком с кашами Momday, их удобно давать на завтрак."}, "9": {"t": "Рыба и еда руками", "lead": "Появляются зубы и желание есть самостоятельно.", "foods": ["Рыба: нежирная белая, без костей, 1–2 раза в неделю", "Мягкие кусочки: варёные овощи, банан, груша", "Мелкие макароны, разваренный рис", "Сливочное масло: немного в кашу", "Специальное детское печенье без добавленного сахара: удобный перекус, когда малыш учится держать еду сам. Давайте только сидя и под присмотром"], "meals": "3–4 и 1–2 перекуса", "amount": "½ стакана (125 мл)", "texture": "Мелко рубленое и мягкие кусочки", "tip": "В каждый приём добавляйте продукт, богатый железом: мясо, яйцо, маш или чечевицу."}, "10": {"t": "Пьём из чашки", "lead": "Малыш пробует всё больше блюд семейного стола.", "foods": ["Суп-пюре на овощном бульоне", "Тефтели и котлеты на пару", "Зелень в супе: укроп, петрушка", "Ягоды: размятые или протёртые"], "meals": "3–4 и 1–2 перекуса", "amount": "½ стакана и больше по аппетиту", "texture": "Мелко рубленое", "tip": "Предлагайте воду из открытой чашки, малыш быстро научится."}, "11": {"t": "Сам с ложкой", "lead": "Дайте малышу свою ложку, даже если еда оказывается на столе.", "foods": ["Еда с общего стола: отложите порцию до соли и специй", "Тушёные овощи кусочками", "Мягкие фрукты кусочками: абрикос, персик без кожицы", "Творог и катык без сахара"], "meals": "3–4 и 1–2 перекуса", "amount": "½ стакана и больше по аппетиту", "texture": "Мелкие мягкие кусочки", "tip": "Ешьте вместе с малышом: он учится, глядя на взрослых."}, "12": {"t": "За общим столом", "lead": "Ребёнок ест почти то же, что и семья, но без сахара, острых специй и с минимумом соли.", "foods": ["Коровье молоко как напиток: можно с 12 месяцев", "Мёд: можно после года", "Рубленое мясо, рыба, овощи, крупы", "Шавля, мастава, суп с машем в детском варианте: без острого и лишнего жира"], "meals": "3–4 и 1–2 перекуса", "amount": "¾–1 стакан (180–250 мл)", "texture": "Рубленая еда, мягкие кусочки", "tip": "Грудное вскармливание можно продолжать до 2 лет и дольше."}}, "no": ["соль и сахар", "мёд: риск ботулизма", "грибы", "чай и кофе: чай мешает усваивать железо", "коровье молоко как основной напиток", "соки, сладкие и газированные напитки", "колбасу, копчёности, курт, солёный сыр", "целые орехи, семечки, целый виноград: можно подавиться", "сырые и недоваренные яйца, мясо, рыбу"], "nh": "До года не давайте", "rules": ["Один новый продукт за раз. Если реакции нет, следующий можно дать примерно через 3 дня.", "Начните с 1–2 чайных ложек и за 1–2 недели доведите до нескольких столовых.", "Новое давайте утром или днём, чтобы до вечера видеть реакцию.", "Прикорм — только с ложечки, даже жидкий. Кормите, когда малыш сидит прямо. Грудь предлагайте как обычно, по требованию.", "Не заставляйте. Отказ — это нормально: новый вкус иногда нужно предложить 8–10 раз.", "После прививки или во время болезни отложите новый продукт на несколько дней.", "С 6 месяцев предлагайте несколько глотков кипячёной воды из чашки."], "ui": {"meals": "Приёмов в день", "amount": "Порция", "texture": "Консистенция", "foods": "Что вводим", "tip": "Совет", "page": "стр."}, "ready": ["Ему около 6 месяцев (не раньше 4 месяцев)", "Уверенно держит голову и сидит с опорой", "Не выталкивает ложку языком", "Тянется к еде и открывает рот, когда видит ложку", "Делает жевательные движения"]}, "uz": {"months": {"6": {"t": "Ilk qoşiqlar", "lead": "Ta’m bilan tanişuv. Asosiy ozuqa hali ham ona suti.", "foods": ["Sabzavotlar: qovoq, sabzi, kartoşka", "Glyutensiz bötqalar: guruç, greçka, makkajöxori"], "meals": "1, keyin 2", "amount": "1–2 çoy qoşiqdan 2–3 oş qoşiqqaça", "texture": "Silliq, quyuq pyure", "tip": "Bitta sabzavotdan, masalan qovoqdan boşlang. 1–2 haftadan keyin bötqa qöşing.", "md": "Masalan, Momday sutli guruç bötqasi yoki guruç-makkajöxori-banan bötqasi."}, "7": {"t": "Göşt va mevalar", "lead": "Tuğilgandagi temir zaxirasi kamayadi. Göşt uni töldirişga yordam beradi.", "foods": ["Göşt pyuresi: kurka, quyon, mol göşti, tovuq", "Mevalar: pişirilgan olma, nok, banan", "Qattiq pişirilgan tuxum: ¼ sariğidan boşlang", "Glyutenli bötqalar: suli, buğdoy, köp donli"], "meals": "2–3", "amount": "asta-sekin ½ stakangaça (125 ml)", "texture": "Quyuq pyure", "tip": "Sabzavot pyuresiga ozgina ösimlik yoği qöşing.", "md": "Momday «4 don olma bilan» bötqasi glyuten saqlaydi: uni glyutensiz bötqalardan keyin kiriting."}, "8": {"t": "Yumşoq bölakçalar", "lead": "Çaqaloq çaynaşni örganadi: yumşoq bölakçali pyurega ötiş vaqti keldi.", "foods": ["Sut-qatiq mahsulotlari: tvorog, şakarsiz bolalar qatiği yoki yogurti", "Qattiq pişirilgan butun tuxum", "Dukkaklilar: yaxşi qaynatilgan moş va yasmiq", "Qölga yumşoq bölaklar: banan, qaynatilgan sabzi"], "meals": "2–3 va 1–2 tamaddi", "amount": "½ stakan (125 ml)", "texture": "Vilkada ezilgan, bölakçali", "tip": "Ovqatni qöliga bering. Şunda u özi ovqatlanişni örganadi.", "md": "Çaqaloq Momday bötqalari bilan tanişib olgaç, ularni ertalabki nonuştaga beriş qulay."}, "9": {"t": "Baliq va qölda ovqat", "lead": "Tişlar çiqadi va mustaqil ovqatlaniş istagi paydo böladi.", "foods": ["Baliq: yoğsiz oq baliq, suyaksiz, haftada 1–2 marta", "Yumşoq bölaklar: qaynatilgan sabzavot, banan, nok", "Mayda makaron, yaxşi pişgan guruç", "Sariyoğ: bötqaga ozgina", "Maxsus bolalar peçenyesi (şakar qöşilmagan): çaqaloq ovqatni özi uşlaşni örganayotganda qulay tamaddi. Faqat ötirgan holda va qarab turib bering"], "meals": "3–4 va 1–2 tamaddi", "amount": "½ stakan (125 ml)", "texture": "Mayda töğralgan, yumşoq bölaklar", "tip": "Har bir ovqatga temirga boy mahsulot qöşing: göşt, tuxum, moş yoki yasmiq."}, "10": {"t": "Piyoladan içamiz", "lead": "Bola oilaviy dasturxon taomlaridan tobora köproq tatib köradi.", "foods": ["Sabzavot qaynatmasida pyure-şörva", "Buğda pişirilgan tefteli va kotletlar", "Şörvada kökatlar: şivit, petruşka", "Rezavorlar: ezilgan yoki işqalangan"], "meals": "3–4 va 1–2 tamaddi", "amount": "½ stakan va iştahaga qarab köproq", "texture": "Mayda töğralgan", "tip": "Suvni oçiq piyoladan bering, çaqaloq tez örganadi."}, "11": {"t": "Öz qoşiği bilan", "lead": "Bolaga öz qoşiğini bering, ovqat stolga tökilsa ham.", "foods": ["Umumiy dasturxondan: tuz va ziravordan oldin bir porsiyani ajratib oling", "Bölak-bölak dimlangan sabzavotlar", "Yumşoq mevalar bölaklab: örik, şaftoli, pöstsiz", "Şakarsiz tvorog va qatiq"], "meals": "3–4 va 1–2 tamaddi", "amount": "½ stakan va iştahaga qarab köproq", "texture": "Mayda yumşoq bölaklar", "tip": "Bola bilan birga ovqatlaning: u kattalarga qarab örganadi."}, "12": {"t": "Umumiy dasturxonda", "lead": "Bola deyarli oila bilan bir xil taom yeydi, lekin şakarsiz, aççiq ziravorlarsiz va kam tuz bilan.", "foods": ["Sigir suti içimlik sifatida: 12 oydan mumkin", "Asal: bir yoşdan keyin mumkin", "Töğralgan göşt, baliq, sabzavot, yorma", "Şavla, mastava, moş şörva bolalar varianti: aççiqsiz va ortiqça yoğsiz"], "meals": "3–4 va 1–2 tamaddi", "amount": "¾–1 stakan (180–250 ml)", "texture": "Töğralgan ovqat, yumşoq bölaklar", "tip": "Emizişni 2 yoşgaça va undan köproq davom ettiriş mumkin."}}, "no": ["tuz va şakar", "asal: botulizm xavfi", "qöziqorin", "çoy va qahva: çoy temir sörilişiga xalaqit beradi", "sigir sutini asosiy içimlik sifatida", "şarbatlar, şirin va gazli içimliklar", "kolbasa, dudlangan mahsulotlar, qurt, şör pişloq", "butun yonğoq, uruğlar, butun uzum: tiqilib qoliş xavfi", "xom va çala pişgan tuxum, göşt, baliq"], "nh": "Bir yoşgaça bermang", "rules": ["Bir vaqtda faqat bitta yangi mahsulot. Reaksiya bölmasa, keyingisini taxminan 3 kundan keyin bering.", "1–2 çoy qoşiqdan boşlang va 1–2 hafta içida bir neça oş qoşiqqaça köpaytiring.", "Yangi mahsulotni ertalab yoki kunduzi bering, şunda keçgaça reaksiyani kuzata olasiz.", "Qöşimça ovqat — faqat qoşiq bilan, hatto suyuq bölsa ham. Çaqaloq tik ötirganida ovqatlantiring. Kökrakni odatdagidek, talabiga köra taklif qiling.", "Majbur qilmang. Rad etiş — normal holat: yangi ta’mni 8–10 marta taklif qiliş kerak bölişi mumkin.", "Emlaşdan keyin yoki kasallik paytida yangi mahsulotni bir neça kunga keçiktiring.", "6 oylikdan boşlab piyoladan bir neça qultum qaynatilgan suv bering."], "ui": {"meals": "Kuniga neça marta", "amount": "Porsiya", "texture": "Konsistensiya", "foods": "Nimalar kiritiladi", "tip": "Maslahat", "page": "bet"}, "ready": ["Unga taxminan 6 oy (4 oylikdan oldin emas)", "Boşini dadil tutib, suyanib ötiradi", "Qoşiqni tili bilan itarmaydi", "Ovqatga qöl uzatib, oğzini oçadi", "Çaynaş harakatlarini bajaradi"]}};
{
/* ---------- texts ---------- */
const T={
ru:{
 hi:'Привет! Это Momday',hiSub:'Календарь беременности и малыша: недели, рост и вес, прививки, прикорм и ваш личный дневник.',
 who:'Кто вы сейчас?',pregCh:'Я жду малыша',pregChS:'Посчитаем неделю по дате родов',babyCh:'Малыш уже родился',babyChS:'Рост, вес, умелки, прививки и прикорм',
 edd:'Предполагаемая дата родов (ПДР)',lmp:'или первый день последних месячных',name:'Имя малыша',bd:'Дата рождения',sex:'Пол',boy:'Мальчик',girl:'Девочка',
 start:'Начать',next:'Дальше',disc:'Momday не заменяет консультацию врача. Все решения о здоровье мамы и малыша принимайте вместе с педиатром или акушером-гинекологом.',
 privacy:'Данные хранятся только на этом устройстве.',
 tabs:{home:'Главная',weeks:'Недели',growth:'Рост',vac:'Здоровье',food:'Прикорм',diary:'Дневник'},
 week:'неделя',weekOf:'неделя из 40',tri:['1-й триместр','2-й триместр','3-й триместр'],step:'этап',leftAt:'С начала этой недели до встречи',yourWeek:'Это ваша неделя сегодня',backWeek:'Вернуться к моей неделе',prep:'организм готовится',cell:'крошечная клеточка',left:'До встречи осталось',days:'дн.',
 size:'Малыш размером с',len:'Рост',wt:'Вес',cm:'см',g:'г',kg:'кг',baby:'Малыш',mom:'Мама',todo:'Важно на этой неделе',
 born:'Малыш родился!',bornS:'Переключить на календарь малыша',
 age:'Возраст',m:'мес',w:'нед',d:'дн.',skills:'Умелки этого месяца',skillsM:'Умелки',skPast:'Малыш уже подрос? Выберите прошлый месяц выше и отметьте, что он уже умеет.',skAll:'Отметить все',skDone:'отмечено',skWhen:'Когда впервые?',skUnk:'дата не указана',skAt:'в',skEarly:n=>`на ${n} мес раньше, чем в календаре`,skLate:n=>`на ${n} мес позже, чем в календаре. Каждый малыш в своём темпе`,skOn:'в срок по календарю',whoE:'раньше многих малышей',whoN:'в обычные сроки',whoL:'чуть позже обычного, это тоже бывает. Обсудите на осмотре у педиатра',whoW:(a,b)=>`окно ВОЗ: ${a}–${b} мес`,skFirst:'Впервые:',skillsS:'Отмечайте, что уже получается. Каждый малыш развивается в своём темпе.',
 nextVac:'Ближайшая прививка',allVac:'Весь календарь',lastM:'Последний замер',addM:'Добавить замер',noM:'Замеров пока нет',
 report:'Итоги недели',reportS:'Красивая сводка, которую бот будет присылать каждое воскресенье',open:'Открыть',
 weight:'Вес',height:'Рост',date:'Дата',save:'Сохранить',del:'Удалить',inNorm:'в пределах нормы ВОЗ',low:'ниже нормы ВОЗ: обсудите с педиатром',high:'выше нормы ВОЗ: обсудите с педиатром',
 chartW:'Вес по возрасту, кг',chartH:'Рост по возрасту, см',band:'Норма ВОЗ (от −2 до +2 SD)',median:'Середина нормы',yours:'Ваш малыш',
 vacTitle:'Календарь прививок',vacSub:'Национальный календарь Узбекистана. Даты рассчитаны от дня рождения, точный день назначает поликлиника.',
 done:'Сделано',overdue:'Просрочена',doneOn:'Сделано',changeDate:'дата прививки',shiftNote:'Прошлая прививка сдвинулась: дату этой назначит педиатр. Между дозами нужен интервал не меньше 4 недель.',illVacNote:'Недавно болели: дату ближайшей прививки определяет педиатр.',segVac:'Прививки',segIll:'Болезни',illTitle:'Болезни',illAdd:'Записать болезнь',illS:'Записи для врача. Приложение не ставит диагноз и не советует лечение.',illStart:'Началось',illEnd:'Закончилось',illOngoing:'Ещё болеем',illSym:'Что было',illT:'Макс. температура, °C',illMed:'Лекарства (по назначению врача)',illNote:'Заметки с приёма',illNone:'Записей о болезнях нет. И пусть так будет!',illNow:'Болеем с',illDays:'дн.',recovered:'Выздоровели',sym:{fever:'Температура',nose:'Насморк',cough:'Кашель',rash:'Сыпь',diar:'Понос',vomit:'Рвота',other:'Другое'},illFood:'Во время болезни новые продукты не вводим: подождите несколько дней после выздоровления.',measDue:'Были у педиатра? Внесите рост и вес',measDueS:'Обычно в первый год малыша взвешивают и меряют раз в месяц.',measAgo:'Последний замер',daysAgo:'дн. назад',rIll:'дн. болели',mine:'своя',addVac:'Добавить прививку сверх календаря',addVacS:'Прививки национального календаря уже в списке ниже. Здесь добавляйте дополнительные: платные или по назначению врача. Они встанут в список по дате.',vacName:'Название',vacPh:'Например, грипп',vacNote:'Заметка',vacDoneQ:'Уже сделана',soon:'Скоро',late:'Пора сделать',plan:'План',vacSrc:'Источник: Санэпиднадзор РУз, 23.09.2026. Календарь может дополняться.',
 foodTitle:'Календарь прикорма',foodSub:'По рекомендациям ВОЗ и ЮНИСЕФ, из брошюры Momday «Календарь прикорма».',ready:'Как понять, что малыш готов',rulesH:'Как вводить новый продукт',
 pre6:'До 6 месяцев малышу нужно только грудное молоко. Прикорм начинаем около 6 месяцев, после разговора с педиатром.',
 diaryTitle:'Мой дневник',diaryPh:'Что сегодня было? Первая улыбка, новый продукт, как спали…',moodQ:'Настроение',moodL:['Грустно','Так себе','Нормально','Хорошо','Прекрасно'],noEntries:'Записей пока нет. Первая запись — самая ценная.',
 settings:'Настройки',reset:'Начать заново',resetQ:'Удалить все данные на этом устройстве?',yes:'Да, удалить',no:'Отмена',editProfile:'Профиль',
 copied:'Скопировано',copy:'Скопировать текст',close:'Закрыть',
 rTitle:'Неделя',rSkWk:'новых умелок',rNew:'Новое на этой неделе',rDiary:'записей в дневнике',rSkills:'новых умелок',rVac:'прививок сделано',rNext:'Что ждёт на следующей неделе',rPdf:'В рабочей версии бот пришлёт это PDF-файлом или коротким роликом в Telegram.',
 proto:'Прототип. Тексты ждут проверки врача.',
 weeksTitle:'Беременность по неделям',stage:'Что происходит',forMom:'Маме',checks:'Обследования',
 mdNote:'Продукт 6+. Перед введением посоветуйтесь с педиатром.'
},
uz:{
 hi:'Salom! Bu Momday',hiSub:'Homiladorlik va çaqaloq taqvimi: haftalar, böy va vazn, emlaşlar, qöşimça ovqat va şaxsiy kundaligingiz.',
 who:'Hozir siz kimsiz?',pregCh:'Men çaqaloq kutyapman',pregChS:'Tuğruq sanasi böyiça haftani hisoblaymiz',babyCh:'Çaqaloq tuğilgan',babyChS:'Böy, vazn, könikmalar, emlaşlar va qöşimça ovqat',
 edd:'Taxminiy tuğruq sanasi',lmp:'yoki oxirgi hayzning birinçi kuni',name:'Çaqaloq ismi',bd:'Tuğilgan sana',sex:'Jinsi',boy:'Öğil bola',girl:'Qiz bola',
 start:'Boşlaş',next:'Keyingisi',disc:'Momday şifokor maslahatining örnini bosmaydi. Ona va çaqaloq sağliği haqidagi barça qarorlarni pediatr yoki akuşer-ginekolog bilan birga qabul qiling.',
 privacy:'Ma’lumotlar faqat şu qurilmada saqlanadi.',
 tabs:{home:'Asosiy',weeks:'Haftalar',growth:'Böy',vac:'Sağliq',food:'Ovqat',diary:'Kundalik'},
 week:'hafta',weekOf:'hafta, 40 tadan',tri:['1-trimestr','2-trimestr','3-trimestr'],step:'bosqiç',leftAt:'Şu hafta boşidan uçraşuvgaça',yourWeek:'Bugun sizning haftangiz',backWeek:'Mening haftamga qaytiş',prep:'organizm tayyorlanmoqda',cell:'jajji hujayra',left:'Uçraşuvgaça qoldi',days:'kun',
 size:'Çaqaloq kattaligi',len:'Böyi',wt:'Vazni',cm:'sm',g:'g',kg:'kg',baby:'Çaqaloq',mom:'Ona',todo:'Şu haftada muhim',
 born:'Çaqaloq tuğildi!',bornS:'Çaqaloq taqvimiga ötiş',
 age:'Yoşi',m:'oy',w:'hafta',d:'kun',skills:'Şu oyning könikmalari',skillsM:'Könikmalar',skPast:'Çaqaloq allaqaçon ulğaydimi? Yuqorida ötgan oyni tanlang va u nimalarni uddalashini belgilang.',skAll:'Hammasini belgilash',skDone:'belgilandi',skWhen:'Qaçon birinçi marta?',skUnk:'sana körsatilmagan',skAt:'',skEarly:n=>`taqvimdagidan ${n} oy oldinroq`,skLate:n=>`taqvimdagidan ${n} oy keyinroq. Har bir çaqaloq öz sur’atida rivojlanadi`,skOn:'taqvim böyiça öz vaqtida',whoE:'köp çaqaloqlardan oldinroq',whoN:'odatiy muddatlarda',whoL:'odatdagidan biroz keyinroq, bu ham boladi. Pediatr körigida maslahatlaşing',whoW:(a,b)=>`JSST oynasi: ${a}–${b} oy`,skFirst:'Birinçi marta:',skillsS:'Nima uddalayotganini belgilang. Har bir çaqaloq öz sur’atida rivojlanadi.',
 nextVac:'Navbatdagi emlaş',allVac:'Butun taqvim',lastM:'Oxirgi ölçov',addM:'Ölçov qöşiş',noM:'Hali ölçovlar yöq',
 report:'Hafta yakunlari',reportS:'Bot har yakşanba yuboradigan çiroyli xulosa',open:'Oçiş',
 weight:'Vazn',height:'Böy',date:'Sana',save:'Saqlaş',del:'Öçiriş',inNorm:'JSST meyori doirasida',low:'JSST meyoridan past: pediatr bilan maslahatlaşing',high:'JSST meyoridan yuqori: pediatr bilan maslahatlaşing',
 chartW:'Yoşga nisbatan vazn, kg',chartH:'Yoşga nisbatan böy, sm',band:'JSST meyori (−2 dan +2 SD gaça)',median:'Meyor örtasi',yours:'Sizning çaqalogingiz',
 vacTitle:'Emlaş taqvimi',vacSub:'Özbekiston milliy taqvimi. Sanalar tuğilgan kundan hisoblangan, aniq kunni poliklinika belgilaydi.',
 done:'Qilindi',overdue:'Muddati ötgan',doneOn:'Qilindi',changeDate:'emlaş sanasi',shiftNote:'Oldingi emlaş surildi: bu emlaş sanasini pediatr belgilaydi. Dozalar orasida kamida 4 hafta bölişi kerak.',illVacNote:'Yaqinda kasal böldi: navbatdagi emlaş sanasini pediatr belgilaydi.',segVac:'Emlaşlar',segIll:'Kasalliklar',illTitle:'Kasalliklar',illAdd:'Kasallikni yoziş',illS:'Şifokor uçun yozuvlar. Ilova taşxis qöymaydi va davolaşni maslahat bermaydi.',illStart:'Boşlandi',illEnd:'Tugadi',illOngoing:'Hali kasalmiz',illSym:'Nima böldi',illT:'Eng yuqori harorat, °C',illMed:'Dorilar (şifokor tayinlagan)',illNote:'Qabuldagi izohlar',illNone:'Kasallik haqida yozuvlar yöq. Şunday bölib qolsin!',illNow:'Kasalmiz:',illDays:'kun',recovered:'Tuzaldik',sym:{fever:'Harorat',nose:'Tumov',cough:'Yötal',rash:'Toşma',diar:'Içi ketiş',vomit:'Qusiş',other:'Boşqa'},illFood:'Kasallik paytida yangi mahsulot kiritmaymiz: tuzalgandan keyin bir necha kun kuting.',measDue:'Pediatrda böldingizmi? Böy va vaznni kiriting',measDueS:'Odatda birinçi yilda çaqaloq oyiga bir marta tortiladi va ölçanadi.',measAgo:'Oxirgi ölçov',daysAgo:'kun oldin',rIll:'kun kasal böldi',mine:'özim',addVac:'Taqvimdan taşqari emlaş qöşiş',addVacS:'Milliy taqvim emlaşlari pastdagi röyxatda bor. Bu yerga qöşimçalarini kiriting: pullik yoki şifokor tayinlaganlarini. Ular röyxatga sana böyiça qöşiladi.',vacName:'Nomi',vacPh:'Masalan, gripp',vacNote:'Izoh',vacDoneQ:'Allaqaçon qilingan',soon:'Yaqinda',late:'Qiliş vaqti keldi',plan:'Reja',vacSrc:'Manba: ÖzR Sanitariya-epidemiologik xizmati, 23.09.2026. Taqvim töldirilişi mumkin.',
 foodTitle:'Qöşimça ovqat taqvimi',foodSub:'JSST va YUNISEF tavsiyalari asosida, Momday «Qöşimça ovqat taqvimi» broşurasidan.',ready:'Çaqaloq tayyorligini qanday bilish mumkin',rulesH:'Yangi mahsulotni qanday kiritiş kerak',
 pre6:'6 oygaça çaqaloqqa faqat ona suti kerak. Qöşimça ovqatni taxminan 6 oyda, pediatr bilan maslahatlaşgandan keyin boşlaymiz.',
 diaryTitle:'Mening kundaligim',diaryPh:'Bugun nima böldi? Birinçi tabassum, yangi mahsulot, qanday uxladik…',moodQ:'Kayfiyat',moodL:['Ğamgin','Unçalik emas','Yaxşi','Juda yaxşi','Ajoyib'],noEntries:'Hali yozuvlar yöq. Birinçi yozuv eng qimmatlisi.',
 settings:'Sozlamalar',reset:'Qaytadan boşlaş',resetQ:'Şu qurilmadagi barça ma’lumotlar öçirilsinmi?',yes:'Ha, öçirilsin',no:'Bekor qiliş',editProfile:'Profil',
 copied:'Nusxa olindi',copy:'Matndan nusxa oliş',close:'Yopiş',
 rTitle:'Hafta',rSkWk:'yangi könikma',rNew:'Bu hafta yangilik',rDiary:'ta kundalik yozuvi',rSkills:'ta yangi könikma',rVac:'ta emlaş qilindi',rNext:'Keyingi haftada nima kutmoqda',rPdf:'Işçi versiyada bot buni Telegramda PDF fayl yoki qisqa video qilib yuboradi.',
 proto:'Prototip. Matnlar şifokor tekşiruvini kutmoqda.',
 weeksTitle:'Homiladorlik haftama-hafta',stage:'Nima bölyapti',forMom:'Onaga',checks:'Tekşiruvlar',
 mdNote:'Mahsulot 6+. Kiritişdan oldin pediatr bilan maslahatlaşing.'
}};

/* pregnancy sizes: week, ru, uz, cm, g */
const SIZE=[[4,'маковое зёрнышко','köknori doni',.1,0],[5,'кунжутное семечко','kunjut doni',.2,0],[6,'чечевица','yasmiq doni',.5,0],[7,'горошина нута','noxat doni',1,0],[8,'малина','malina',1.6,1],[9,'вишня','olça',2.3,2],[10,'клубника','qulupnay',3.1,4],[11,'инжир','anjir',4.1,7],[12,'слива','olxöri',5.4,14],[13,'лимон','limon',7.4,23],[14,'персик','şaftoli',8.7,43],[15,'яблоко','olma',10.1,70],[16,'авокадо','avokado',11.6,100],[17,'гранат','anor',13,140],[18,'болгарский перец','bolgar qalampiri',14.2,190],[19,'манго','mango',15.3,240],[20,'банан','banan',25.6,300],[21,'морковь','sabzi',26.7,360],[22,'початок кукурузы','makkajöxori söta',27.8,430],[23,'грейпфрут','greypfrut',28.9,500],[24,'айва','behi',30,600],[25,'цветная капуста','gulkaram',34.6,660],[26,'баклажан','baqlajon',35.6,760],[27,'кочан капусты','karam boşi',36.6,875],[28,'кокос','kokos',37.6,1000],[29,'ананас','ananas',38.6,1150],[30,'небольшая тыква','kiçik qovoq',39.9,1300],[31,'крупный кочан капусты','katta karam boşi',41.1,1500],[32,'небольшая дыня','kiçik qovun',42.4,1700],[33,'крупный ананас','katta ananas',43.7,1900],[34,'дыня','qovun',45,2100],[35,'крупная дыня','katta qovun',46.2,2400],[36,'тыква','qovoq',47.4,2600],[37,'небольшой арбуз','kiçik tarvuz',48.6,2900],[38,'крупная тыква','katta qovoq',49.8,3100],[39,'арбуз','tarvuz',50.7,3300],[40,'крупный арбуз','katta tarvuz',51.2,3500]];

/* stages: from week, ru{baby,mom,checks}, uz{...} */
const STAGE=[
[1,{b:'Организм готовится к беременности. Срок считают от первого дня последних месячных, поэтому первые 2 недели малыша ещё нет.',m:'Если планируете беременность, обсудите с врачом приём фолиевой кислоты.',c:['Визит к акушеру-гинекологу при планировании']},
   {b:'Organizm homiladorlikka tayyorlanmoqda. Muddat oxirgi hayzning birinçi kunidan hisoblanadi, şuning uçun birinçi 2 haftada çaqaloq hali yöq.',m:'Homiladorlikni rejalaştirayotgan bölsangiz, foliy kislotasini qabul qilişni şifokor bilan maslahatlaşing.',c:['Rejalaştirişda akuşer-ginekologga borish']}],
[4,{b:'Плодное яйцо закрепилось в матке. Около 6 недель начинает биться крошечное сердце.',m:'Может появиться тошнота, усталость, сонливость. Отдыхайте и пейте воду маленькими глотками.',c:['Встать на учёт к акушеру-гинекологу до 12 недель','Фолиевая кислота по назначению врача']},
   {b:'Homila baçadonga mahkamlandi. Taxminan 6 haftada kiçkina yurak ura boşlaydi.',m:'Köngil aynişi, holsizlik, uyquçanlik bölişi mumkin. Dam oling va suvni kiçik qultumlab içing.',c:['12 haftagaça akuşer-ginekologda hisobga turiş','Şifokor tavsiyasi bilan foliy kislotasi']}],
[9,{b:'Сформированы все главные органы, малыш уже двигает ручками и ножками, хотя вы этого ещё не чувствуете.',m:'Токсикоз обычно ослабевает к концу 1-го триместра.',c:['Первый скрининг: УЗИ и анализ крови в 11–14 недель']},
   {b:'Barça asosiy organlar şakllangan, çaqaloq qöl-oyoqlarini qimirlatadi, garçi siz buni hali sezmasangiz ham.',m:'Toksikoz odatda 1-trimestr oxirida kamayadi.',c:['Birinçi skrining: 11–14 haftada UTT va qon tahlili']}],
[14,{b:'Начался 2-й триместр. Малыш активно растёт, у него появляются отпечатки пальцев.',m:'Обычно это самое спокойное время: больше сил и меньше тошноты.',c:['Плановый визит к врачу, анализы по назначению']},
   {b:'2-trimestr boşlandi. Çaqaloq tez ösmoqda, barmoq izlari paydo bölmoqda.',m:'Odatda bu eng xotirjam vaqt: kuç köproq, köngil aynişi kamroq.',c:['Şifokorga rejali tasrif, tahlillar tavsiya böyiça']}],
[18,{b:'Малыш слышит звуки и может икать. Многие мамы впервые чувствуют шевеления.',m:'Отмечайте в дневнике первые толчки: это одна из самых тёплых записей.',c:['Второй скрининг: УЗИ в 18–21 неделю']},
   {b:'Çaqaloq tovuşlarni eşitadi va hiçqirişi mumkin. Köp onalar birinçi marta qimirlaşni sezadi.',m:'Birinçi turtkilarni kundalikka yozing: bu eng iliq yozuvlardan biri.',c:['Ikkinçi skrining: 18–21 haftada UTT']}],
[23,{b:'Малыш узнаёт голос мамы, у него формируются лёгкие.',m:'Может появиться отёчность ног. Больше гуляйте, отдыхайте с приподнятыми ногами.',c:['Тест на толерантность к глюкозе в 24–28 недель, если назначит врач']},
   {b:'Çaqaloq onasining ovozini taniydi, öpkalari şakllanmoqda.',m:'Oyoqlar şişişi mumkin. Köproq sayr qiling, oyoqlarni kötarib dam oling.',c:['Şifokor tayinlasa, 24–28 haftada glyukozaga sezgirlik testi']}],
[28,{b:'Начался 3-й триместр. Малыш открывает глаза и набирает вес.',m:'Считайте шевеления: если малыш затих надолго, позвоните врачу.',c:['УЗИ в 30–34 недели','Анализы третьего триместра по назначению']},
   {b:'3-trimestr boşlandi. Çaqaloq közlarini oçadi va vazn yiğadi.',m:'Qimirlaşlarni sanang: agar çaqaloq uzoq vaqt jim bölsa, şifokorga qöngiroq qiling.',c:['30–34 haftada UTT','Şifokor tavsiyasi bilan uçinçi trimestr tahlillari']}],
[33,{b:'Малыш тренируется дышать и сосать, обычно поворачивается головкой вниз.',m:'Соберите сумку в роддом к 36 неделе и держите документы под рукой.',c:['Визиты к врачу чаще, по графику консультации']},
   {b:'Çaqaloq nafas oliş va emişni maşq qiladi, odatda boşi pastga aylanadi.',m:'36-haftagaça tuğruqxona sumkasini yiğing, hujjatlarni yoningizda saqlang.',c:['Şifokorga tez-tez tasrif, maslahatxona jadvali böyiça']}],
[37,{b:'Срок доношенный: малыш готов к встрече.',m:'Регулярные схватки, отхождение вод или кровянистые выделения: сразу в роддом.',c:['Еженедельный визит к врачу']},
   {b:'Muddat töliq: çaqaloq uçraşuvga tayyor.',m:'Muntazam tölğoqlar, suv ketişi yoki qonli ajralma bölsa, darhol tuğruqxonaga.',c:['Har hafta şifokorga tasrif']}]];

/* milestones by month */
const SK={ru:{1:['Ненадолго поднимает голову, лёжа на животе','Смотрит на лицо мамы'],2:['Улыбается в ответ','Гулит: «агу»'],3:['Уверенно держит голову','Следит глазами за игрушкой','Тянет ручки к игрушке'],4:['Смеётся вслух','Переворачивается со спины на бок'],5:['Хватает игрушку и тянет в рот','Переворачивается на живот'],6:['Сидит с опорой','Лепечет «ба-ба», «ма-ма»','Интересуется едой взрослых'],7:['Сидит без опоры','Перекладывает игрушку из руки в руку'],8:['Ползает','Откликается на имя'],9:['Встаёт, держась за опору','Машет «пока-пока»'],10:['Ходит вдоль опоры','Берёт мелкие предметы двумя пальцами'],11:['Стоит без опоры несколько секунд','Понимает простые просьбы'],12:['Первые шаги','Первые слова: «мама», «дай»']},
uz:{1:['Qorni bilan yotganda boşini qisqa vaqt kötaradi','Onasining yuziga qaraydi'],2:['Javoban jilmayadi','Ğuldiraydi: «ağu»'],3:['Boşini işonçli tutadi','Öyinçoqni köz bilan kuzatadi','Öyinçoqqa qöl uzatadi'],4:['Ovoz çiqarib kuladi','Orqasidan yonboşiga ağdariladi'],5:['Öyinçoqni uşlab oğziga oladi','Qorniga ağdariladi'],6:['Suyançiq bilan ötiradi','«ba-ba», «ma-ma» deb ğödiraydi','Kattalar ovqatiga qiziqadi'],7:['Suyançiqsiz ötiradi','Öyinçoqni bir qöldan ikkinçisiga ötkazadi'],8:['Emaklaydi','Ismiga javob beradi'],9:['Suyançiqqa uşlanib turadi','«xayr» deb qöl siltaydi'],10:['Suyançiq böylab yuradi','Mayda narsalarni ikki barmoği bilan oladi'],11:['Bir necha soniya suyançiqsiz turadi','Oddiy iltimoslarni tuşunadi'],12:['Birinçi qadamlar','Birinçi sözlar: «ona», «ber»']}};

/* WHO MGRS motor milestone windows, months (1st-99th pct), Acta Paediatr 2006 */
const WHOW={'7-0':[3.8,9.2],'8-0':[5.2,13.5],'9-0':[4.8,11.4],'10-0':[5.9,13.7],'11-0':[6.9,16.9],'12-0':[8.2,17.6]};

/* vaccines: days after birth, codes, ru, uz */
const VAC=[[0,'ВГВ-1','Гепатит B','Gepatit B'],[3,'БЦЖ','Туберкулёз','Sil'],[61,'Пента-1 · ОПВ-1 · Рота-1 · Пневмо-1','Дифтерия, коклюш, столбняк, гепатит B, Hib, полиомиелит, ротавирус, пневмококк','Difteriya, kökyötal, qoqşol, gepatit B, Hib, poliomiyelit, rotavirus, pnevmokokk'],[91,'Пента-2 · ОПВ-2 · Рота-2 · Пневмо-2','Вторая доза тех же прививок','Şu emlaşlarning ikkinçi dozasi'],[122,'Пента-3 · ОПВ-3 · Рота-3 · ИПВ-1','Третья доза и первая инактивированная полио','Uçinçi doza va birinçi inaktivlangan polio'],[274,'ИПВ-2','Полиомиелит','Poliomiyelit'],[365,'КПК-1 · Пневмо-3','Корь, паротит, краснуха, пневмококк','Qizamiq, tepki, qizilça, pnevmokokk'],[487,'АКДС-4 · ОПВ-4','Дифтерия, коклюш, столбняк, полиомиелит','Difteriya, kökyötal, qoqşol, poliomiyelit'],[2191,'КПК-2','Корь, паротит, краснуха','Qizamiq, tepki, qizilça'],[2557,'АДС-М · ОПВ-5','Дифтерия, столбняк, полиомиелит','Difteriya, qoqşol, poliomiyelit'],[3287,'ВПЧ','Вирус папилломы человека (девочки)','Odam papillomavirusi (qizlar)'],[5844,'АДС-М','Дифтерия, столбняк','Difteriya, qoqşol']];
const VACUZ={'ВГВ-1':'VGV-1','БЦЖ':'BSJ','Пента-1 · ОПВ-1 · Рота-1 · Пневмо-1':'Penta-1 · OPV-1 · Rota-1 · Pnevmo-1','Пента-2 · ОПВ-2 · Рота-2 · Пневмо-2':'Penta-2 · OPV-2 · Rota-2 · Pnevmo-2','Пента-3 · ОПВ-3 · Рота-3 · ИПВ-1':'Penta-3 · OPV-3 · Rota-3 · IPV-1','ИПВ-2':'IPV-2','КПК-1 · Пневмо-3':'QPQ-1 · Pnevmo-3','АКДС-4 · ОПВ-4':'AKDS-4 · OPV-4','КПК-2':'QPQ-2','АДС-М · ОПВ-5':'ADS-M · OPV-5','ВПЧ':'OPV (papilloma)','АДС-М':'ADS-M'};
VACUZ['ВПЧ']='HPV';


/* crayon fruits: key -> svg body in 0..120 box */
const FR=(()=>{
 const b=(d,f,k)=>`<path d="${d}" fill="${f}"/><path d="${d}" fill="url(#hh)"/><path d="${d}" fill="none" stroke="${k}" stroke-width="3" stroke-linejoin="round"/>`;
 const c=(x,y,r,f,k)=>b(`M${x-r},${y}a${r},${r} 0 1,0 ${2*r},0a${r},${r} 0 1,0 ${-2*r},0z`,f,k);
 const e=(x,y,rx,ry,f,k)=>b(`M${x-rx},${y}a${rx},${ry} 0 1,0 ${2*rx},0a${rx},${ry} 0 1,0 ${-2*rx},0z`,f,k);
 const leaf=(x,y,r=0)=>`<g transform="rotate(${r} ${x} ${y})">${b(`M${x},${y}c8,-14 24,-14 30,-8c-8,10 -22,14 -30,8z`,'#7CC36B','#3F8F3A')}</g>`;
 const stem=(x,y,h=12)=>`<path d="M${x},${y}c2,-${h/2} 0,-${h} 4,-${h}" stroke="#7A5532" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 const R='#E2574C',RK='#A8322B',Y='#F7C43A',YK='#C08E14',O='#F39A3B',OK='#B5641A',G='#7CC36B',GK='#3F8F3A',P='#8E5AA8',PK='#5A3570',BR='#9A6A44',BK='#5E3D22';
 return {
 prep:`<circle cx="60" cy="60" r="30" fill="none" stroke="#5DBB80" stroke-width="3" stroke-dasharray="6 6"/>`+b('M60,78c-16,-10 -24,-18 -24,-28c0,-8 6,-13 12,-13c5,0 9,3 12,8c3,-5 7,-8 12,-8c6,0 12,5 12,13c0,10 -8,18 -24,28z','#E98AA6','#B5506F'),
 cell:`<circle cx="60" cy="60" r="30" fill="none" stroke="#5DBB80" stroke-width="3" stroke-dasharray="6 6"/>`+c(60,60,2.5,'#E98AA6','#B5506F'),
 poppy:`<circle cx="60" cy="60" r="30" fill="none" stroke="#5DBB80" stroke-width="3" stroke-dasharray="6 6"/>`+c(60,60,3.5,'#3A3A3A','#222'),
 sesame:`<circle cx="60" cy="60" r="30" fill="none" stroke="#5DBB80" stroke-width="3" stroke-dasharray="6 6"/>`+e(60,60,7,4,'#F3E2B3','#B89A55'),
 lentil:`<circle cx="60" cy="60" r="30" fill="none" stroke="#5DBB80" stroke-width="3" stroke-dasharray="6 6"/>`+e(60,60,11,8,'#E8893A','#A85A1C'),
 chickpea:c(60,62,20,'#EFD29A','#B48D45')+`<path d="M60,44c-3,6 -1,10 4,12" stroke="#B48D45" stroke-width="3" fill="none"/>`,
 raspberry:[[50,56],[64,52],[78,58],[56,70],[70,68],[62,84],[48,74],[76,74]].map(([x,y])=>c(x,y,9,'#E0466A','#9E2343')).join('')+leaf(60,44,-30),
 cherry:`<path d="M45,72C50,45 60,30 72,22M80,74C78,50 76,35 72,22" stroke="#7A5532" stroke-width="4" fill="none"/>`+c(44,80,17,R,RK)+c(80,82,17,R,RK)+leaf(72,22,-10),
 strawberry:b('M30,44c20,-10 40,-10 60,0c4,30 -12,52 -30,62c-18,-10 -34,-32 -30,-62z',R,RK)+[[44,56],[60,52],[76,56],[52,70],[68,70],[60,86]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.5" ry="3.5" fill="#F7E07A"/>`).join('')+b('M38,44l10,-12l8,10l6,-14l6,14l10,-8l6,12z',G,GK),
 fig:b('M60,26c6,0 6,10 10,18c16,10 24,26 18,44c-6,18 -50,18 -56,0c-6,-18 2,-34 18,-44c4,-8 4,-18 10,-18z',P,PK)+stem(60,28,8),
 plum:e(60,66,30,32,'#6E5BB8','#40327A')+`<path d="M60,36c-6,14 -6,40 0,60" stroke="#40327A" stroke-width="2.5" fill="none"/>`+stem(60,36)+leaf(64,26,-20),
 lemon:b('M18,62c6,-8 10,-10 14,-12c20,-18 54,-18 70,0c6,2 8,6 12,12c-4,6 -6,10 -12,12c-16,18 -50,18 -70,0c-4,-2 -8,-4 -14,-12z',Y,YK),
 peach:c(60,66,32,'#F7A26B','#C06A35')+`<path d="M60,36c-10,16 -10,42 -2,60" stroke="#C06A35" stroke-width="2.5" fill="none"/>`+leaf(60,34,-25),
 apple:b('M60,40c14,-10 38,-6 40,20c2,26 -16,44 -28,44c-6,0 -8,-3 -12,-3s-6,3 -12,3c-12,0 -30,-18 -28,-44c2,-26 26,-30 40,-20z',R,RK)+stem(58,40)+leaf(64,28,-15),
 avocado:b('M60,18c14,0 18,20 22,34c10,10 16,22 14,36c-4,22 -68,22 -72,0c-2,-14 4,-26 14,-36c4,-14 8,-34 22,-34z','#6FA64A','#3E6B25')+c(60,80,14,'#B98250','#7A5232'),
 pomegranate:c(60,68,32,'#D9414B','#962731')+b('M48,40l4,-14l8,8l8,-8l4,14z','#D9414B','#962731'),
 pepper:b('M30,46c6,-10 24,-8 30,-4c6,-4 24,-6 30,4c8,18 4,46 -10,56c-6,4 -14,0 -20,-4c-6,4 -14,8 -20,4c-14,-10 -18,-38 -10,-56z',R,RK)+b('M54,42c0,-8 4,-14 12,-18c2,6 0,12 -6,18z',G,GK),
 mango:`<g transform="rotate(-20 60 64)">${e(60,66,36,26,'#F6B53B','#BF7C14')}</g>`+`<path d="M70,44c10,-6 14,-4 20,2" stroke="${R}" stroke-width="10" stroke-linecap="round" opacity=".45" fill="none"/>`+leaf(84,42,-30),
 banana:b('M20,48c10,40 70,52 92,22c4,-4 6,-4 6,2c-14,46 -88,50 -104,-18c0,-6 4,-8 6,-6z',Y,YK),
 carrot:b('M40,36c10,-6 30,-6 40,0c-4,30 -12,56 -20,74c-8,-18 -16,-44 -20,-74z',O,OK)+`<path d="M48,52h10M62,66h8M52,80h8" stroke="${OK}" stroke-width="2.5"/>`+b('M50,34c-6,-14 -2,-22 6,-26c2,10 2,18 0,26zM58,34c0,-14 6,-22 14,-24c0,10 -4,18 -10,24zM64,36c6,-10 14,-14 22,-12c-4,8 -12,12 -20,14z',G,GK),
 corn:e(60,58,20,40,Y,YK)+[0,1,2,3,4,5,6].map(i=>`<path d="M44,${30+i*9}h32" stroke="${YK}" stroke-width="1.5" opacity=".6"/>`).join('')+b('M40,60c-12,20 -4,42 20,52c-6,-18 -8,-34 -4,-50zM80,60c12,20 4,42 -20,52c6,-18 8,-34 4,-50z',G,GK),
 grapefruit:c(60,62,36,'#F68A5E','#BF5530')+`<path d="M38,44c6,-8 14,-12 22,-12" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5" fill="none"/>`,
 quince:b('M60,24c16,0 20,16 22,28c14,8 20,22 16,38c-6,20 -70,20 -76,0c-4,-16 2,-30 16,-38c2,-12 6,-28 22,-28z','#E8C93A','#A88B14')+stem(60,26,8)+leaf(64,20,-20),
 cauliflower:b('M18,74c-4,18 12,30 24,30l36,0c12,0 28,-12 24,-30z',G,GK)+[[40,56],[56,46],[72,48],[84,62],[30,70],[50,66],[66,64],[80,76],[46,80],[64,80]].map(([x,y])=>c(x,y,12,'#FBF1D2','#C4AE76')).join(''),
 eggplant:`<g transform="rotate(30 60 60)">${b('M60,24c10,0 14,12 14,26c10,14 14,30 10,46c-4,16 -44,16 -48,0c-4,-16 0,-32 10,-46c0,-14 4,-26 14,-26z',P,PK)}${b('M46,28c6,-6 22,-6 28,0c-4,6 -8,10 -14,10s-10,-4 -14,-10z',G,GK)}${stem(60,26,10)}</g>`,
 cabbage:c(60,64,38,'#9ED37D','#4E8F35')+`<path d="M60,30c-8,14 -8,46 0,68M60,64c-14,-10 -24,-12 -32,-8M60,64c14,-10 24,-12 32,-8M60,80c-12,-6 -20,-4 -28,2M60,80c12,-6 20,-4 28,2" stroke="#4E8F35" stroke-width="2.5" fill="none"/>`,
 coconut:c(60,64,36,BR,BK)+[[50,50],[66,48],[58,62]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="${BK}"/>`).join(''),
 pineapple:e(60,74,28,36,'#F4B33A','#B5781A')+`<path d="M38,52l44,48M34,70l38,40M48,42l38,42M82,52l-44,48M86,70l-38,40M72,42l-38,42" stroke="#B5781A" stroke-width="2" opacity=".7"/>`+b('M60,40l-14,-20l10,4l-2,-16l8,12l8,-12l-2,16l10,-4z',G,GK),
 pumpkin:e(42,70,22,30,O,OK)+e(78,70,22,30,O,OK)+e(60,70,22,32,'#F7A847',OK)+b('M56,40c0,-10 2,-16 10,-20l4,4c-6,4 -8,10 -8,16z','#7CA23A','#4E6B1E'),
 melon:`<g transform="rotate(-15 60 64)">${e(60,64,44,32,'#F2D46A','#B9982A')}<path d="M24,50q36,20 72,0M20,64q40,20 80,0M24,78q36,20 72,0M44,36q-8,28 0,56M76,36q8,28 0,56" stroke="#B9982A" stroke-width="1.8" fill="none" opacity=".7"/></g>`,
 watermelon:`<g transform="rotate(-10 60 64)">${e(60,64,48,34,'#4E9E4A','#2E6A2B')}<path d="M24,46q8,18 0,36M40,34q10,30 0,60M60,30q8,34 0,68M80,34q-10,30 0,60M96,46q-8,18 0,36" stroke="#2E6A2B" stroke-width="5" fill="none" opacity=".8"/></g>`
 }})();
const FRUIT=(k,sc=1)=>`<svg viewBox="0 0 120 120" class="fruit" aria-hidden="true"><defs><pattern id="hh" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="7" stroke="#fff" stroke-width="2.2" opacity=".35"/></pattern><filter id="cr"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.5"/></filter></defs><g filter="url(#cr)" transform="translate(60 60) scale(${sc}) translate(-60 -60)">${FR[k]||''}</g></svg>`;
const FKEY={4:['poppy'],5:['sesame'],6:['lentil'],7:['chickpea'],8:['raspberry'],9:['cherry'],10:['strawberry'],11:['fig'],12:['plum'],13:['lemon'],14:['peach'],15:['apple'],16:['avocado'],17:['pomegranate'],18:['pepper'],19:['mango'],20:['banana'],21:['carrot'],22:['corn'],23:['grapefruit'],24:['quince'],25:['cauliflower'],26:['eggplant'],27:['cabbage'],28:['coconut'],29:['pineapple'],30:['pumpkin',.8],31:['cabbage',1.08],32:['melon',.85],33:['pineapple',1.08],34:['melon',.95],35:['melon',1.05],36:['pumpkin',.95],37:['watermelon',.85],38:['pumpkin',1.08],39:['watermelon',.97],40:['watermelon',1.08]};
const bellyStep=w=>w<=4?1:w<=9?2:w<=13?3:w<=18?4:w<=23?5:w<=27?6:w<=31?7:w<=36?8:9;

/* ---------- state ---------- */
const KEY='momday.v1';
let S;
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
{const D={lang:'ru',mode:null,edd:'',name:'',bd:'',sex:'girl',meas:[],vac:{},vacD:{},cvac:[],ill:[],skills:{},diary:[]};
 const isD=v=>typeof v=='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v),obj=v=>v&&typeof v=='object'&&!Array.isArray(v)?v:{},arr=v=>Array.isArray(v)?v:[];
 S=Object.assign({},D,obj(S));
 if(!['ru','uz'].includes(S.lang))S.lang='ru';if(!['preg','baby',null].includes(S.mode))S.mode=null;if(!['boy','girl'].includes(S.sex))S.sex='girl';
 if(!isD(S.edd))S.edd='';if(!isD(S.bd))S.bd='';S.name=String(S.name||'').slice(0,40);
 if(S.mode=='preg'&&!S.edd||S.mode=='baby'&&!S.bd)S.mode=null;
 S.meas=arr(S.meas).filter(r=>r&&isD(r.d)&&isFinite(+r.w)&&isFinite(+r.h)).map(r=>({id:String(r.id),d:r.d,w:+r.w,h:+r.h}));
 S.diary=arr(S.diary).filter(r=>r&&isD(r.d)&&typeof r.x=='string').map(r=>({ts:+r.ts||0,d:r.d,x:r.x.slice(0,2000),m:Math.max(0,Math.min(4,+r.m||0))}));
 S.cvac=arr(S.cvac).filter(c=>c&&isD(c.d)&&typeof c.n=='string').map(c=>({id:String(c.id),n:c.n.slice(0,60),d:c.d,note:String(c.note||'').slice(0,80),done:!!c.done}));
 S.ill=arr(S.ill).filter(r=>r&&isD(r.s)).map(r=>({id:String(r.id),s:r.s,e:isD(r.e)?r.e:'',sy:arr(r.sy).filter(k=>typeof k=='string').slice(0,10),t:isFinite(+r.t)&&+r.t>0?+r.t:'',med:String(r.med||'').slice(0,120),note:String(r.note||'').slice(0,300)}));
 S.vacD=Object.fromEntries(Object.entries(obj(S.vacD)).filter(([k,v])=>isD(v)));
 S.vac=obj(S.vac);S.skills=obj(S.skills);}
let vOpen=false,tab='home',selWeek=null,selMonth=null,chartKind='w',ob={step:0,mode:null},mood=2,showReport=false,confirmReset=false;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const t=()=>T[S.lang];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate())};
const pd=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const addD=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const dd=(a,b)=>Math.round((b-a)/864e5);
const MON={ru:['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек'],uz:['yan','fev','mar','apr','may','iyun','iyul','avg','sen','okt','noy','dek']};
const fmt=d=>`${d.getDate()} ${MON[S.lang][d.getMonth()]} ${d.getFullYear()}`;
const toast=m=>{const e=document.getElementById('toast');e.textContent=m;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),1600)};
const pregWeek=()=>{const start=addD(pd(S.edd),-280);return Math.max(1,Math.min(42,Math.floor(dd(start,today())/7)+1))};
const ageDays=()=>dd(pd(S.bd),today());
const ageMonths=()=>{const b=pd(S.bd),n=today();let m=(n.getFullYear()-b.getFullYear())*12+n.getMonth()-b.getMonth();if(n.getDate()<b.getDate())m--;return Math.max(0,m)};
const sizeFor=w=>SIZE.filter(s=>s[0]<=w).pop();
const stageFor=w=>STAGE.filter(s=>s[0]<=w).pop();
const IMG=k=>`<img class="pic" decoding="async" src="img/${k}.webp" alt="">`;
const ICON={home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',weeks:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',growth:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',vac:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',food:'<path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/>',diary:'<path d="M5 3h12a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2z"/><path d="M9 8h6M9 12h6"/>'};

/* ---------- views ---------- */
const head=()=>`<header><div class="brand"><img src="img/logo.webp" alt="Momday"><div class="tag">${S.lang=='ru'?'Забота с первых дней':'Ilk kunlardan ğamxörlik'}</div>${(S.mode||ob.mode)=='preg'?`<div class="tag tag2">${S.lang=='ru'?'…и ещё раньше':'…va undan ham oldinroq'}</div>`:''}</div><div class="row" style="gap:6px"><div class="lang">${['ru','uz'].map(l=>`<button data-lang="${l}" class="${S.lang==l?'on':''}">${l.toUpperCase()}</button>`).join('')}</div>${S.mode?`<button class="icon" id="gear" aria-label="${t().settings}"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></button>`:''}</div></header>`;
const disc=()=>`<div class="disc">${t().disc}</div><p class="proto">${t().proto}</p>`;

function onboarding(){
 const x=t();
 if(ob.step===0)return head()+`<div class="ob"><div class="hero"><img src="img/logo.webp" alt="Momday" style="width:78%;margin:28px auto 6px;display:block"><div class="slogan">${S.lang=='ru'?'Забота с первых дней':'Ilk kunlardan ğamxörlik'}</div><img class="pic" src="img/d/family.webp" alt="" style="margin-top:18px"><h2 style="margin-top:16px">${x.hi}</h2><p>${x.hiSub}</p></div>
 <h2>${x.who}</h2><div class="choice">
 <button data-ob="preg" class="${ob.mode=='preg'?'on':''}"><b>${x.pregCh}</b><span class="sub">${x.pregChS}</span></button>
 <button data-ob="baby" class="${ob.mode=='baby'?'on':''}"><b>${x.babyCh}</b><span class="sub">${x.babyChS}</span></button></div>
 <button class="btn" id="obNext" ${ob.mode?'':'disabled style="opacity:.5"'}>${x.next}</button>${disc()}</div>`;
 const def=iso(addD(today(),ob.mode=='preg'?150:-120));
 if(ob.mode=='preg')return head()+`<div class="ob"><div class="hero"><h2>${x.pregCh}</h2>${IMG('preg2')}</div>
 <form id="obForm"><label class="lbl" for="edd">${x.edd}</label><input type="date" id="edd" required value="${esc(S.edd||def)}">
 <label class="lbl" for="lmp">${x.lmp}</label><input type="date" id="lmp">
 <p class="note">${x.privacy}</p><button class="btn" style="margin-top:12px">${x.start}</button></form>${disc()}</div>`;
 return head()+`<div class="ob"><div class="hero"><h2>${x.babyCh}</h2>${IMG('stroller')}</div>
 <form id="obForm"><label class="lbl" for="nm">${x.name}</label><input type="text" id="nm" value="${esc(S.name)}" maxlength="40">
 <label class="lbl" for="bd">${x.bd}</label><input type="date" id="bd" required value="${esc(S.bd||def)}" max="${iso(today())}">
 <label class="lbl">${x.sex}</label><div class="seg" id="sexSeg"><button type="button" data-sex="girl" class="${S.sex=='girl'?'on':''}">${x.girl}</button><button type="button" data-sex="boy" class="${S.sex=='boy'?'on':''}">${x.boy}</button></div>
 <p class="note">${x.privacy}</p><button class="btn" style="margin-top:12px">${x.start}</button></form>${disc()}</div>`;
}

function pregHome(){
 const x=t(),w=selWeek||pregWeek(),now=pregWeek(),sz=sizeFor(w),st=stageFor(w)[S.lang=='ru'?1:2],tri=w<14?0:w<28?1:2,isNow=w==now,left=isNow?Math.max(0,dd(today(),pd(S.edd))):Math.max(0,280-(w-1)*7);
 return `<div class="hero"><div class="row" style="justify-content:space-between;align-items:flex-end"><div><div class="big">${w}</div><div class="slogan" style="margin-top:4px">${x.weekOf}</div></div><div style="text-align:end"><span class="pill">${x.tri[tri]}</span><p class="sub" style="margin:6px 0 0">${isNow?x.left:x.leftAt}<br><b style="font-size:24px;color:var(--g);font-weight:900">${isNow?'':'≈ '}${left} ${x.days}</b></p></div></div>
 <div class="bar" style="margin-top:12px"><i style="width:${Math.min(100,w/40*100)}%"></i></div>${isNow?`<p class="sub" style="margin:8px 0 0">${x.yourWeek}</p>`:`<button class="pill" data-week="${now}" style="border:0;margin-top:10px;min-height:36px;padding:6px 14px">← ${x.backWeek} ${now}</button>`}<div class="pregpic"><div><img class="pic belly" src="img/belly${bellyStep(w)}.webp" alt=""><p class="sub" style="text-align:center;margin:4px 0 0">${x.tri[tri]} · ${x.step} ${(bellyStep(w)-1)%3+1}/3</p></div><div class="fruitbox">${sz&&FKEY[sz[0]]?FRUIT(...FKEY[sz[0]]):FRUIT(w<3?'prep':'cell')}<span>${sz?(S.lang=='ru'?sz[1]:sz[2]):(w<3?x.prep:x.cell)}</span></div></div></div>
 <div class="weeks" id="wk">${Array.from({length:40},(_,i)=>i+1).map(n=>`<button data-week="${n}" class="${n==w?'on':''} ${n==now?'now':''}">${n}<small>${x.week.slice(0,3)}</small></button>`).join('')}</div>
 ${sz?`<div class="card"><p class="sub">${x.size}</p><h2>${S.lang=='ru'?sz[1]:sz[2]}</h2><div class="grid2" style="margin-top:12px"><div class="stat"><span class="sub">${x.len}</span><b>≈ ${sz[3]} ${x.cm}</b></div><div class="stat"><span class="sub">${x.wt}</span><b>${sz[4]?'≈ '+sz[4].toLocaleString('ru')+' '+x.g:'< 1 '+x.g}</b></div></div></div>`:''}
 <div class="card"><h3>${x.baby}</h3><p>${st.b}</p><h3 style="margin-top:12px">${x.mom}</h3><p>${st.m}</p></div>
 <div class="card"><h3>${x.todo}</h3><ul class="clean">${st.c.map(c=>`<li><span class="pill g">✓</span><span>${c}</span></li>`).join('')}</ul></div>
 <button class="btn ghost" id="born">${x.born} <span class="sub" style="display:block;font-weight:600">${x.bornS}</span></button>${disc()}`;
}

function illActive(){return S.ill.find(r=>!r.e)}
function illRecent(){const td=today();return S.ill.some(r=>!r.e||dd(pd(r.e),td)<=14)}
function illDaysInWeek(){const td=today(),from=addD(td,-6);let n=0;for(let d=from;d<=td;d=addD(d,1))if(S.ill.some(r=>pd(r.s)<=d&&(!r.e||pd(r.e)>=d)))n++;return n}
function lastMeas(){return [...S.meas].sort((a,b)=>a.d<b.d?-1:1).pop()}
function zText(kind,ageM,val){const tb=WHO[(kind=='w'?'wfa_':'lhfa_')+(S.sex=='boy'?'boys':'girls')];const r=tb[Math.min(36,Math.round(ageM))];if(!r)return'';return val<r[0]?t().low:val>r[2]?t().high:t().inNorm}
function mAge(d){return dd(pd(S.bd),pd(d))/30.4375}

const skDate=k=>typeof S.skills[k]=='string'?S.skills[k]:'';
function ageAt(dt){const b=pd(S.bd),e=pd(dt),n=dd(b,e);let m=(e.getFullYear()-b.getFullYear())*12+e.getMonth()-b.getMonth();if(e.getDate()<b.getDate())m--;m=Math.max(0,m);const r=dd(new Date(b.getFullYear(),b.getMonth()+m,b.getDate()),e);return {n,m,txt:`${m} ${t().m}${r>0?' '+r+' '+t().d:''}`}}
function skNote(k){const x=t(),d=skDate(k);if(!d)return `<span class="sub">${x.skUnk}</span>`;
 const a=ageAt(d),mon=+k.split('-')[0],mo=a.n/30.44,w=WHOW[k];
 let rel=mo<mon-1?x.skEarly(Math.round(mon-1-mo)||1):mo>=mon+1?x.skLate(Math.floor(mo-mon)||1):x.skOn;
 if(w)rel=(mo<w[0]?x.whoE:mo>w[1]?x.whoL:x.whoN)+` (${x.whoW(Math.floor(w[0]),Math.ceil(w[1]))})`;
 return `<span class="sub"><b>${x.skAt} ${a.txt}</b> · ${rel}</span>`}
function skillsCard(cur){
 const x=t(),sm=skM||cur,sk=SK[S.lang][sm]||[];
 const cnt=k=>(SK[S.lang][k]||[]).filter((_,i)=>S.skills[k+'-'+i]).length;
 const past=Array.from({length:cur-1},(_,i)=>i+1),noPast=cur>1&&past.every(k=>!cnt(k));
 const chips=`<div class="months">${Array.from({length:12},(_,i)=>i+1).map(k=>{const n=(SK[S.lang][k]||[]).length,c=cnt(k);return `<button data-skm="${k}" class="${k==sm?'on':''}">${k} ${x.m}${c?` · ${c}/${n}`:''}</button>`}).join('')}</div>`;
 return `<div class="card"><h3>${sm==cur?x.skills:x.skillsM} · ${sm} ${x.m}</h3><p class="sub">${x.skillsS}</p>${chips}${noPast&&sm==cur?`<p class="sub" style="background:var(--yl);border-radius:12px;padding:8px 10px">${x.skPast}</p>`:''}<ul class="clean">${sk.map((s,i)=>{const k=sm+'-'+i;return `<li style="flex-wrap:wrap"><input type="checkbox" class="chk" id="sk${k}" data-skill="${k}" ${S.skills[k]?'checked':''}><label for="sk${k}">${s}</label>${S.skills[k]?`<div class="sknote"><label class="sub" for="skd${k}">${x.skFirst}</label> <input type="date" class="vd" id="skd${k}" data-skdate="${k}" value="${esc(skDate(k))}" min="${esc(S.bd)}" max="${iso(today())}"><div>${skNote(k)}</div></div>`:''}</li>`}).join('')}</ul>${sm<cur&&cnt(sm)<sk.length?`<button class="btn ghost" data-skall="${sm}" style="margin-top:8px">${x.skAll}</button>`:''}</div>`;
}
function babyHome(){
 const x=t(),m=ageMonths(),days=ageDays(),wks=Math.floor(days/7),mm=Math.min(12,Math.max(1,m+1));
 const sk=SK[S.lang][mm]||[],nv=VAC.map((v,i)=>({v,i,d:addD(pd(S.bd),v[0])})).find(o=>!S.vac[o.i]),lm=lastMeas();
 const ageStr=m<3?`${wks} ${x.w}`:`${m} ${x.m}${days-Math.round(m*30.44)>0?' '+(days-Math.round(m*30.44))+' '+x.d:''}`;
 return `<div class="hero"><p class="sub" style="margin:0">${x.age}</p><div class="row" style="justify-content:space-between;align-items:flex-end"><div><h1 style="color:var(--ink)">${esc(S.name||x.baby)}</h1><div class="big" style="font-size:44px;margin-top:6px">${ageStr}</div></div><span class="pill p">${S.sex=='boy'?x.boy:x.girl}</span></div>${IMG(m>=6?'kasha':'stroller')}</div>
 ${illActive()?`<div class="card" style="background:var(--pl);border-color:var(--p)"><b>${x.illNow} ${fmt(pd(illActive().s))}</b><div class="grid2" style="margin-top:10px"><button class="btn" data-recover="${esc(illActive().id)}">${x.recovered}</button><button class="btn ghost" data-go="vac" data-hseg="ill">${x.segIll}</button></div></div>`:''}
 ${(!lm||dd(pd(lm.d),today())>30)&&ageDays()>14?`<div class="card" style="background:var(--bl);border-color:var(--b)"><b>${x.measDue}</b><p class="sub">${x.measDueS}${lm?` ${x.measAgo}: ${dd(pd(lm.d),today())} ${x.daysAgo}.`:''}</p><button class="btn" data-go="growth">${x.addM}</button></div>`:''}
 <div class="card" style="background:var(--yl);border-color:var(--y)"><div class="row" style="justify-content:space-between"><div><h3>${x.report}</h3><p class="sub" style="margin:4px 0 0">${x.reportS}</p></div></div><button class="btn y" id="openReport" style="margin-top:12px">${x.open}</button></div>
 ${skillsCard(mm)}
 <div class="grid2">
  <div class="card" style="margin:0"><p class="sub">${x.nextVac}</p>${nv?`<h3>${S.lang=='ru'?nv.v[1]:VACUZ[nv.v[1]]}</h3><p class="sub">${fmt(nv.d)}${nv.d<today()?` <span class="pill p">${x.overdue}</span>`:''}</p>`:'—'}<button class="btn ghost" data-go="vac" style="margin-top:8px">${x.allVac}</button></div>
  <div class="card" style="margin:0"><p class="sub">${x.lastM}</p>${lm?`<h3>${lm.w} ${x.kg} · ${lm.h} ${x.cm}</h3><p class="sub">${fmt(pd(lm.d))}</p>`:`<h3>${x.noM}</h3>`}<button class="btn ghost" data-go="growth" style="margin-top:8px">${x.addM}</button></div>
 </div>${disc()}`;
}

function growth(){
 const x=t(),list=[...S.meas].sort((a,b)=>a.d<b.d?1:-1);
 return `<div class="hero" style="padding-bottom:18px"><h1>${x.tabs.growth}</h1><p class="sub">${x.band}</p></div>
 <div class="card"><div class="seg"><button data-ck="w" class="${chartKind=='w'?'on':''}">${x.weight}</button><button data-ck="h" class="${chartKind=='h'?'on':''}">${x.height}</button></div>
 <h3 style="margin:14px 0 6px">${chartKind=='w'?x.chartW:x.chartH}</h3><svg class="chart" id="chart"></svg>
 <div class="legend"><span><i style="background:var(--gl);border:1px solid var(--g)"></i>${x.band}</span><span><i style="background:var(--g);height:3px"></i>${x.median}</span><span><i style="background:var(--b);border-radius:50%;width:10px"></i>${x.yours}</span></div></div>
 <form class="card" id="mForm"><h3>${x.addM}</h3><label class="lbl" for="md">${x.date}</label><input type="date" id="md" value="${iso(today())}" max="${iso(today())}" min="${esc(S.bd)}" required>
 <div class="grid2"><div><label class="lbl" for="mw">${x.weight}, ${x.kg}</label><input type="number" id="mw" step="0.01" min="1" max="30" inputmode="decimal" required></div><div><label class="lbl" for="mh">${x.height}, ${x.cm}</label><input type="number" id="mh" step="0.1" min="30" max="120" inputmode="decimal" required></div></div>
 <button class="btn" style="margin-top:12px">${x.save}</button></form>
 ${list.length?`<div class="card"><ul class="clean">${list.map(r=>{const a=mAge(r.d);return `<li style="justify-content:space-between"><div><b>${r.w} ${x.kg} · ${r.h} ${x.cm}</b><div class="sub">${fmt(pd(r.d))} · ${a.toFixed(1)} ${x.m}</div><div class="sub">${x.weight}: ${zText('w',a,r.w)}<br>${x.height}: ${zText('h',a,r.h)}</div></div><button class="icon" data-delm="${esc(r.id)}" aria-label="${x.del}">×</button></li>`}).join('')}</ul></div>`:''}
 ${disc()}`;
}

function drawChart(){
 const svg=document.getElementById('chart');if(!svg)return;
 const W=svg.clientWidth||320,H=260,pl=34,pr=8,pt=8,pb=26;
 const tb=WHO[(chartKind=='w'?'wfa_':'lhfa_')+(S.sex=='boy'?'boys':'girls')];
 const pts=S.meas.map(r=>({a:mAge(r.d),v:chartKind=='w'?+r.w:+r.h})).filter(p=>p.a>=0);
 const maxA=Math.min(36,Math.max(12,Math.ceil(Math.max(ageMonths()+2,...pts.map(p=>p.a+1))/3)*3));
 const rows=tb.slice(0,maxA+1),lo=Math.floor(Math.min(...rows.map(r=>r[0]),...pts.map(p=>p.v))*0.95),hi=Math.ceil(Math.max(...rows.map(r=>r[2]),...pts.map(p=>p.v))*1.03);
 const X=a=>pl+a/maxA*(W-pl-pr),Y=v=>pt+(hi-v)/(hi-lo)*(H-pt-pb);
 const band=rows.map((r,i)=>`${X(i)},${Y(r[2])}`).join(' ')+' '+rows.map((r,i)=>`${X(i)},${Y(r[0])}`).reverse().join(' ');
 const med=rows.map((r,i)=>`${X(i)},${Y(r[1])}`).join(' ');
 const cs=getComputedStyle(document.body),mute=cs.getPropertyValue('--mute'),line=cs.getPropertyValue('--line');
 let g='';const step=chartKind=='w'?(hi-lo>12?4:2):10;
 for(let v=Math.ceil(lo/step)*step;v<=hi;v+=step)g+=`<line x1="${pl}" x2="${W-pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="${line}"/><text x="${pl-6}" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="${mute}">${v}</text>`;
 for(let a=0;a<maxA;a+=maxA>12?6:3)g+=`<text x="${X(a)}" y="${H-8}" text-anchor="middle" font-size="11" fill="${mute}">${a}</text>`;
 const sp=[...pts].sort((a,b)=>a.a-b.a);
 svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
 svg.innerHTML=g+`<polygon points="${band}" fill="var(--gl)" stroke="var(--g)" stroke-opacity=".5"/><polyline points="${med}" fill="none" stroke="var(--g)" stroke-width="2.5"/>`+(sp.length>1?`<polyline points="${sp.map(p=>X(p.a)+','+Y(p.v)).join(' ')}" fill="none" stroke="var(--b)" stroke-width="2"/>`:'')+sp.map(p=>`<circle cx="${X(p.a)}" cy="${Y(p.v)}" r="6" fill="var(--b)" stroke="#fff" stroke-width="2"/>`).join('')+`<text x="${W-pr}" y="${H-8}" text-anchor="end" font-size="11" fill="${mute}">${t().m}</text>`;
}

const EXTRA={ru:['Грипп','Ветряная оспа','Гепатит A','Менингококковая инфекция','Клещевой энцефалит','Пневмококк (доп. доза)','Ротавирус (доп. доза)'],uz:['Gripp','Suvçeçak','Gepatit A','Meningokokk infeksiyasi','Kana ensefaliti','Pnevmokokk (qöşimça doza)','Rotavirus (qöşimça doza)']};
let hSeg='vac',illOpen=false,skM=null;
function vac(){
 const x=t(),td=today();let nextFound=false,shift=false,shown=false;
 const items=VAC.map((v,i)=>({k:'n'+i,d:addD(pd(S.bd),v[0]),n:S.lang=='ru'?v[1]:VACUZ[v[1]],s:S.lang=='ru'?v[2]:v[3],done:!!S.vac[i],vi:i}))
  .concat((S.cvac||[]).map(c=>({k:'c'+c.id,d:pd(c.d),n:esc(c.n),s:esc(c.note||''),done:!!c.done,cid:c.id})))
  .sort((a,b)=>a.d-b.d);
 const row=o=>{let cls='',tag=x.plan,note='';
  if(o.done){cls='done';tag=x.done}else if(o.d<td){cls='late';tag=x.overdue}else if(!nextFound){nextFound=true;cls='next';tag=x.soon}
  if(!o.cid&&!o.done&&shift){shift=false;shown=true;note=`<div class="sub" style="color:var(--ink);background:var(--pl);border-radius:10px;padding:6px 10px;margin-top:6px">${x.shiftNote}</div>`}
  if(!o.cid&&!shown){const late=o.done?(S.vacD[o.vi]&&dd(o.d,pd(S.vacD[o.vi]))>14):o.d<td;if(late)shift=true}
  const chk=o.cid?`data-cvac="${esc(o.cid)}"`:`data-vac="${o.vi}"`;
  const when=o.done&&!o.cid?`${x.doneOn} <input type="date" class="vd" data-vacdate="${o.vi}" value="${esc(S.vacD[o.vi]||iso(o.d))}" max="${iso(td)}" aria-label="${x.changeDate}">`:`${fmt(o.d)}`;
  return `<div class="vac ${cls}"><div class="row"><div style="flex:1"><b>${o.n}</b>${o.cid?` <span class="pill c1" style="color:#fff">${x.mine}</span>`:''}<div class="sub">${o.s}</div><div class="sub">${when} · <span class="pill ${o.done?'g':cls=='late'?'p':''}">${tag}</span>${o.cid?` <button class="icon" style="width:36px;height:36px;display:inline-grid;vertical-align:middle" data-delc="${esc(o.cid)}" aria-label="${x.del}">×</button>`:''}</div>${note}</div><input type="checkbox" class="chk" ${chk} ${o.done?'checked':''} aria-label="${x.done}"></div></div>`};
 const seg=`<div class="seg" style="margin:4px 0 10px"><button data-hseg="vac" class="${hSeg=='vac'?'on':''}">${x.segVac}</button><button data-hseg="ill" class="${hSeg=='ill'?'on':''}">${x.segIll}</button></div>`;
 if(hSeg=='ill')return `<div class="hero"><h1>${x.illTitle}</h1><p class="sub">${x.illS}</p>${IMG('ped')}</div>${seg}${illView()}${disc()}`;
 return `<div class="hero"><h1>${x.vacTitle}</h1><p class="sub">${x.vacSub}</p>${IMG('ped')}</div>${seg}
 ${illRecent()?`<div class="card" style="background:var(--pl);border-color:var(--p)">${x.illVacNote}</div>`:''}
 <details class="card" ${vOpen?"open":""}><summary><h3>${x.addVac}</h3></summary><form id="vForm"><p class="sub" style="margin-top:10px">${x.addVacS}</p>
 <label class="lbl" for="vn">${x.vacName}</label><input type="text" id="vn" list="vlist" maxlength="60" required placeholder="${x.vacPh}"><datalist id="vlist">${EXTRA[S.lang].map(e=>`<option value="${e}">`).join('')}</datalist>
 <div class="grid2"><div><label class="lbl" for="vd">${x.date}</label><input type="date" id="vd" value="${iso(today())}" required></div><div><label class="lbl" for="vno">${x.vacNote}</label><input type="text" id="vno" maxlength="80"></div></div>
 <label class="row" style="margin-top:12px;gap:10px"><input type="checkbox" class="chk" id="vdone"><span>${x.vacDoneQ}</span></label>
 <button class="btn" style="margin-top:12px">${x.save}</button></form></details>
 <div class="card">${items.map(row).join('')}<p class="note">${x.vacSrc}</p></div>${disc()}`;
}
const SYM=['fever','nose','cough','rash','diar','vomit','other'];
function illView(){
 const x=t(),list=[...S.ill].sort((a,b)=>a.s<b.s?1:-1),td=today();
 return `<details class="card" ${illOpen||!S.ill.length?'open':''}><summary><h3>${x.illAdd}</h3></summary><form id="iForm">
 <div class="grid2"><div><label class="lbl" for="is">${x.illStart}</label><input type="date" id="is" value="${iso(td)}" max="${iso(td)}" required></div><div><label class="lbl" for="ie">${x.illEnd}</label><input type="date" id="ie" max="${iso(td)}"></div></div>
 <p class="note" style="margin-top:4px">${x.illOngoing}: ${S.lang=='ru'?'оставьте «Закончилось» пустым':'«Tugadi» ni böş qoldiring'}</p>
 <label class="lbl">${x.illSym}</label><div class="row" style="gap:6px">${SYM.map(k=>`<label class="pill" style="display:inline-flex;gap:6px;align-items:center;min-height:40px;padding:6px 12px;background:var(--gl);cursor:pointer"><input type="checkbox" name="sy" value="${k}">${x.sym[k]}</label>`).join('')}</div>
 <div class="grid2"><div><label class="lbl" for="it">${x.illT}</label><input type="number" id="it" step="0.1" min="35" max="43" inputmode="decimal"></div><div><label class="lbl" for="im">${x.illMed}</label><input type="text" id="im" maxlength="120"></div></div>
 <label class="lbl" for="in">${x.illNote}</label><textarea id="in" maxlength="300" style="min-height:70px"></textarea>
 <button class="btn" style="margin-top:12px">${x.save}</button></form></details>
 <div class="card">${list.length?list.map(r=>{const end=r.e?pd(r.e):td,n=dd(pd(r.s),end)+1;
  return `<div class="entry"><div class="row" style="justify-content:space-between"><b>${fmt(pd(r.s))}${r.e?' – '+fmt(pd(r.e)):''}</b><span>${r.e?`<span class="pill">${n} ${x.illDays}</span>`:`<span class="pill p">${x.illOngoing}</span>`}<button class="icon" data-deli="${esc(r.id)}" aria-label="${x.del}">×</button></span></div>
  <div class="row" style="gap:6px;margin-top:4px">${r.sy.map(k=>`<span class="pill g">${x.sym[k]||''}</span>`).join('')}${r.t?`<span class="pill">${r.t} °C</span>`:''}</div>
  ${r.med?`<p class="sub">${x.illMed}: ${esc(r.med)}</p>`:''}${r.note?`<p style="white-space:pre-wrap">${esc(r.note)}</p>`:''}
  ${r.e?'':`<button class="btn ghost" data-recover="${esc(r.id)}" style="margin-top:6px">${x.recovered}</button>`}</div>`}).join(''):`<p class="sub">${x.illNone}</p>`}</div>`;
}

function food(){
 const x=t(),P=PK[S.lang],m=S.mode=='baby'?ageMonths():6,sel=selMonth||String(Math.min(12,Math.max(6,m))),M=P.months[sel];
 return `<div class="hero"><h1>${x.foodTitle}</h1><p class="sub">${x.foodSub}</p>${IMG('kasha')}</div>
 ${S.mode=='baby'&&illActive()?`<div class="card" style="background:var(--pl);border-color:var(--p)">${x.illFood}</div>`:''}
 ${S.mode=='baby'&&m<6?`<div class="card" style="background:var(--gl)">${x.pre6}</div>`:''}
 <div class="months">${Object.keys(P.months).map(k=>`<button data-month="${k}" class="${k==sel?'on':''}">${k} ${x.m}</button>`).join('')}</div>
 <div class="card"><span class="pill">${sel} ${x.m}</span><h2 style="margin-top:8px">${M.t}</h2><p>${M.lead}</p>
 <div class="grid2" style="margin:10px 0"><div class="stat"><span class="sub">${P.ui.meals}</span><b style="font-size:17px">${M.meals}</b></div><div class="stat"><span class="sub">${P.ui.amount}</span><b style="font-size:17px">${M.amount}</b></div></div>
 <p class="sub">${P.ui.texture}: <b style="color:var(--ink)">${M.texture}</b></p>
 <h3 style="margin-top:12px">${P.ui.foods}</h3><ul class="clean food">${M.foods.map(f=>`<li>${f}</li>`).join('')}</ul>
 <div class="stat" style="background:var(--yl)"><b style="font-size:15px">${P.ui.tip}</b>${M.tip}</div>
 ${M.md?`<p class="note">${M.md} ${x.mdNote}</p>`:''}</div>
 <details class="card"><summary><h3>${x.ready}</h3></summary><ul class="clean food">${P.ready.map(f=>`<li>${f}</li>`).join('')}</ul></details>
 <details class="card"><summary><h3>${x.rulesH}</h3></summary><ul class="clean food">${P.rules.map(f=>`<li>${f}</li>`).join('')}</ul></details>
 <details class="card"><summary><h3>${P.nh}</h3></summary><ul class="clean no">${P.no.map(f=>`<li>${f}</li>`).join('')}</ul></details>${disc()}`;
}

const MOODS=['😔','😐','🙂','😊','🥰'];
function skEvents(){if(S.mode!='baby')return [];return Object.keys(S.skills).filter(skDate).map(k=>{const [m,i]=k.split('-');return {k,d:skDate(k),s:(SK[S.lang][m]||[])[i]}}).filter(e=>e.s)}
function diary(){
 const x=t(),list=[...S.diary,...skEvents().map(e=>({d:e.d,sk:e,ts:pd(e.d).getTime()+1}))].sort((a,b)=>b.d<a.d?-1:b.d>a.d?1:b.ts-a.ts);
 return `<div class="hero"><h1>${x.diaryTitle}</h1>${IMG('tea')}</div>
 <form class="card" id="dForm"><label class="lbl" for="dt">${x.date}</label><input type="date" id="dt" value="${iso(today())}">
 <label class="lbl" for="dx">${x.diaryTitle}</label><textarea id="dx" placeholder="${x.diaryPh}" required maxlength="2000"></textarea>
 <label class="lbl">${x.moodQ}</label><div class="moods">${MOODS.map((e,i)=>`<button type="button" data-mood="${i}" class="${i==mood?'on':''}" aria-label="${x.moodL[i]}">${e}</button>`).join('')}</div>
 <button class="btn" style="margin-top:12px">${x.save}</button></form>
 <div class="card">${list.length?list.map(r=>r.sk?`<div class="entry"><div class="row" style="justify-content:space-between"><span class="sub">${fmt(pd(r.d))}</span><span class="pill g">⭐ ${x.skillsM}</span></div><p><b>${r.sk.s}</b></p>${skNote(r.sk.k)}</div>`:`<div class="entry"><div class="row" style="justify-content:space-between"><span class="sub">${fmt(pd(r.d))}</span><span><span class="mood" role="img" aria-label="${x.moodL[r.m]||''}">${MOODS[r.m]||''}</span><button class="icon" data-deld="${r.ts}" aria-label="${x.del}">×</button></span></div><p style="white-space:pre-wrap">${esc(r.x)}</p></div>`).join(''):`<p class="sub">${x.noEntries}</p>`}</div>${disc()}`;
}

function weeksList(){
 const x=t(),now=pregWeek();
 return `<div class="hero" style="padding-bottom:18px"><h1>${x.weeksTitle}</h1></div>${STAGE.map((s,i)=>{const to=(STAGE[i+1]?.[0]||41)-1,st=s[S.lang=='ru'?1:2],cur=now>=s[0]&&now<=to;
 return `<div class="card" ${cur?'style="border:2px solid var(--g)"':''}><span class="pill ${cur?'g':''}">${s[0]}–${to} ${x.week}</span><p>${st.b}</p><p class="sub">${x.forMom}: ${st.m}</p><ul class="clean">${st.c.map(c=>`<li><span class="pill">✓</span><span>${c}</span></li>`).join('')}</ul></div>`}).join('')}${disc()}`;
}

function report(){
 const x=t(),wkAgo=addD(today(),-7),dn=S.diary.filter(r=>pd(r.d)>wkAgo).length;
 let feats,title,nextTxt,newTxt='';
 const F=(c,v,l)=>`<div class="feat"><i class="c${c}">${v}</i><span>${l}</span></div>`;
 if(S.mode=='preg'){const w=pregWeek(),sz=sizeFor(w),nz=sizeFor(w+1),st=stageFor(w+1)[S.lang=='ru'?1:2];title=`${w} ${x.week}`;
  feats=F(2,w,x.weekOf)+F(0,sz?Math.round(sz[3]):'—',`${x.len}, ${x.cm}`)+F(1,dn,x.rDiary);
  nextTxt=`${w+1} ${x.week}: ${nz?(S.lang=='ru'?nz[1]:nz[2])+'. ':''}${st.b}`;
 }else{const m=ageMonths(),mm=Math.min(12,m+1),sk=Object.keys(S.skills).filter(k=>S.skills[k]).length,vd=Object.values(S.vac).filter(Boolean).length,lm=lastMeas(),nsk=SK[S.lang][Math.min(12,mm+1)]||[];
  title=`${esc(S.name||x.baby)} · ${Math.floor(ageDays()/7)} ${x.w}`;
  const ago=lm?dd(pd(lm.d),today()):0,idn=illDaysInWeek(),wsk=skEvents().filter(e=>pd(e.d)>wkAgo);feats=F(0,dn,x.rDiary)+F(1,wsk.length||sk,wsk.length?x.rSkWk:x.rSkills)+F(2,vd,x.rVac)+(lm?(ago<=7?F(3,lm.w,`${x.kg} · ${zText('w',mAge(lm.d),lm.w)}`):F(3,ago,`${x.daysAgo}: ${x.measAgo.toLowerCase()}`)):'')+(idn?F(0,idn,x.rIll):'');
  newTxt=wsk.map(e=>`⭐ ${e.s} · ${ageAt(e.d).txt}`).join('<br>');nextTxt=nsk.filter((_,i)=>!S.skills[Math.min(12,mm+1)+'-'+i]).join(' · ')||'—';}
 return `<div class="report"><p class="sub">${fmt(wkAgo)} – ${fmt(today())}</p><img class="logo" src="img/logo.webp" alt="Momday"><div class="slogan">${S.lang=='ru'?'Забота с первых дней':'Ilk kunlardan ğamxörlik'}</div>
 <h1>${x.report}</h1><p style="font-weight:800;font-size:20px;margin:2px 0 0">${title}</p>
 <img class="pic" src="img/d/family.webp" alt="" style="width:86%;margin:12px auto 0;display:block">
 <div class="feats">${feats}</div>
 ${newTxt?`<h3 style="border-bottom:1.5px solid var(--g);padding-bottom:6px">${x.rNew}</h3><p>${newTxt}</p>`:''}
 <h3 style="border-bottom:1.5px solid var(--g);padding-bottom:6px">${x.rNext}</h3><p>${nextTxt}</p></div>
 <p class="note">${x.rPdf}</p><div class="grid2"><button class="btn ghost" id="copyRep">${x.copy}</button><button class="btn" id="closeRep">${x.close}</button></div>`;
}

function settings(){
 const x=t();
 return `<div class="hero" style="padding-bottom:18px"><h1>${x.settings}</h1></div><div class="card"><h3>${x.editProfile}</h3>
 <p>${S.mode=='preg'?`${x.edd}: <b>${fmt(pd(S.edd))}</b>`:`${esc(S.name||x.baby)} · ${fmt(pd(S.bd))}`}</p>
 ${confirmReset?`<p><b>${x.resetQ}</b></p><div class="grid2"><button class="btn" id="resetNo">${x.no}</button><button class="btn ghost" id="resetYes" style="border-color:var(--p);color:var(--ink)">${x.yes}</button></div>`:`<button class="btn ghost" id="reset">${x.reset}</button>`}
 <p class="note">${x.privacy}</p></div><button class="btn" data-go="home">${x.close}</button>${disc()}`;
}

/* ---------- render ---------- */
const NAVC={home:2,weeks:1,growth:1,vac:0,food:3,diary:0};
const TABS=()=>S.mode=='preg'?['home','weeks','food','diary']:['home','growth','vac','food','diary'];
function render(){
 document.documentElement.lang=S.lang=='uz'?'uz':'ru';
 const app=document.getElementById('app'),nav=document.getElementById('nav');
 if(!S.mode){app.innerHTML=onboarding();nav.hidden=true;return}
 let v;
 if(showReport)v=report();else if(tab=='settings')v=settings();
 else v={home:S.mode=='preg'?pregHome:babyHome,weeks:weeksList,growth,vac,food,diary}[tab]();
 app.innerHTML=head()+v;
 nav.hidden=false;const tb=TABS();
 document.getElementById('navin').style.gridTemplateColumns=`repeat(${tb.length},minmax(0,1fr))`;
 document.getElementById('navin').innerHTML=tb.map(k=>`<button data-go="${k}" class="${k==tab&&!showReport?'on':''}"><span class="c${NAVC[k]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg></span>${t().tabs[k]}</button>`).join('');
 if(tab=='growth')drawChart();
 deco();
 document.querySelectorAll('.months button.on').forEach(b=>{const m=b.parentElement;m.scrollLeft=b.offsetLeft-m.offsetLeft-(m.clientWidth-b.offsetWidth)/2});
 if(tab=='home'&&S.mode=='preg'){const b=document.querySelector('#wk .on');if(b)b.scrollIntoView({inline:'center',block:'nearest'})}
}
function deco(){
 const sets=[[['scribble','top:8%;left:-10px;width:84px'],['sun','top:0;right:-4px;width:110px']],[['cloud','top:6%;right:-6px;width:92px'],['star','bottom:6px;left:2px;width:42px']],[['star','top:10%;left:2px;width:40px'],['duck','bottom:4px;right:2px;width:42px']],[['cloud','top:4%;left:-6px;width:86px'],['house','bottom:4px;right:-2px;width:64px']]];
 const solo=['duck','star','cloud','shoot'];
 document.querySelectorAll('#app .hero,#app .report').forEach((h,i)=>{if(h.querySelector('.belly'))return;const k=(['home','weeks','growth','vac','food','diary','settings'].indexOf(tab)+i+(S.mode?0:2))%sets.length;
  const pic=h.querySelector('.pic');
  if(pic){const w=document.createElement('div');w.className='pw';pic.replaceWith(w);w.appendChild(pic);
   w.insertAdjacentHTML('afterbegin',sets[k].map(([n,st])=>`<img class="dd" loading="lazy" decoding="async" src="img/d/${n}.webp" alt="" style="${st}">`).join(''))}
  else h.insertAdjacentHTML('afterbegin',`<img class="dd" loading="lazy" decoding="async" src="img/d/${solo[k]}.webp" alt="" style="top:22px;right:0;width:46px">`)});
}
const chartObs=new ResizeObserver(()=>{if(tab=='growth')drawChart()});chartObs.observe(document.getElementById('app'));

/* ---------- events ---------- */
document.addEventListener('click',e=>{
 const b=e.target.closest('button,input[type=checkbox]');if(!b)return;const d=b.dataset;
 if(d.lang){S.lang=d.lang;save();render();return}
 if(d.ob){ob.mode=d.ob;render();return}
 if(b.id=='obNext'&&ob.mode){ob.step=1;render();return}
 if(d.sex){S.sex=d.sex;document.querySelectorAll('[data-sex]').forEach(x=>x.classList.toggle('on',x==b));save();return}
 if(d.go){if(d.hseg)hSeg=d.hseg;tab=d.go;showReport=false;confirmReset=false;render();scrollTo(0,0);return}
 if(d.week){selWeek=+d.week;render();return}
 if(d.month){selMonth=d.month;render();return}
 if(d.skm){skM=+d.skm;render();return}
 if(d.skall){(SK[S.lang][+d.skall]||[]).forEach((_,i)=>S.skills[d.skall+'-'+i]=true);save();render();return}
 if(d.ck){chartKind=d.ck;render();return}
 if(d.mood){mood=+d.mood;document.querySelectorAll('[data-mood]').forEach(x=>x.classList.toggle('on',x==b));return}
 if(d.skill){const mon=+d.skill.split('-')[0];S.skills[d.skill]=b.checked?(mon>=Math.min(12,ageMonths()+1)?iso(today()):true):false;if(!b.checked)delete S.skills[d.skill];save();render();return}
 if(d.vac){S.vac[d.vac]=b.checked;if(b.checked){const pl=addD(pd(S.bd),VAC[d.vac][0]);S.vacD[d.vac]=iso(pl<today()?pl:today())}else delete S.vacD[d.vac];save();render();return}
 if(d.hseg){hSeg=d.hseg;render();return}
 if(d.deli){S.ill=S.ill.filter(r=>r.id!=d.deli);save();render();return}
 if(d.recover){const r=S.ill.find(r=>r.id==d.recover);if(r){r.e=iso(today());save();render()}return}
 if(d.cvac){const c=(S.cvac||[]).find(c=>c.id==d.cvac);if(c){c.done=b.checked;save();render()}return}
 if(d.delc){S.cvac=(S.cvac||[]).filter(c=>c.id!=d.delc);save();render();return}
 if(d.delm){S.meas=S.meas.filter(r=>r.id!=d.delm);save();render();return}
 if(d.deld){S.diary=S.diary.filter(r=>r.ts!=+d.deld);save();render();return}
 if(b.id=='born'){S.mode=null;ob={step:1,mode:'baby'};S.bd=iso(today());render();return}
 if(b.id=='gear'){tab='settings';showReport=false;render();return}
 if(b.id=='reset'){confirmReset=true;render();return}
 if(b.id=='resetNo'){confirmReset=false;render();return}
 if(b.id=='resetYes'){const l=S.lang;S={lang:l,mode:null,edd:'',name:'',bd:'',sex:'girl',meas:[],vac:{},vacD:{},cvac:[],ill:[],skills:{},diary:[]};save();tab='home';confirmReset=false;ob={step:0,mode:null};render();return}
 if(b.id=='openReport'){showReport=true;render();scrollTo(0,0);return}
 if(b.id=='closeRep'){showReport=false;render();return}
 if(b.id=='copyRep'){const txt=document.querySelector('.report').innerText;navigator.clipboard.writeText(txt).then(()=>toast(t().copied)).catch(()=>{});return}
});
document.addEventListener('change',e=>{
 if(e.target.dataset.skdate){const k=e.target.dataset.skdate,v=e.target.value;if(S.skills[k]){S.skills[k]=/^\d{4}-\d\d-\d\d$/.test(v)&&v>=S.bd&&pd(v)<=today()?v:true;save();render()}return}
 if(e.target.dataset.vacdate&&e.target.value){S.vacD[e.target.dataset.vacdate]=e.target.value;save();render();return}
 if(e.target.id=='lmp'&&e.target.value){document.getElementById('edd').value=iso(addD(pd(e.target.value),280))}
});
document.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target;
 if(f.id=='obForm'){
  if(ob.mode=='preg'){S.edd=document.getElementById('edd').value;if(!S.edd)return}
  else{S.name=document.getElementById('nm').value.trim();S.bd=document.getElementById('bd').value;if(!S.bd)return}
  S.mode=ob.mode;tab='home';selWeek=null;save();render();scrollTo(0,0);return}
 if(f.id=='iForm'){const st=document.getElementById('is').value,en=document.getElementById('ie').value;if(!st)return;S.ill.push({id:String(Date.now()),s:st,e:en&&en>=st?en:'',sy:[...f.querySelectorAll('[name=sy]:checked')].map(c=>c.value),t:+document.getElementById('it').value||'',med:document.getElementById('im').value.trim(),note:document.getElementById('in').value.trim()});illOpen=false;save();render();toast('✓');return}
 if(f.id=='vForm'){const n=document.getElementById('vn').value.trim(),dv=document.getElementById('vd').value;if(!n||!dv)return;vOpen=false;(S.cvac=S.cvac||[]).push({id:String(Date.now()),n,d:dv,note:document.getElementById('vno').value.trim(),done:document.getElementById('vdone').checked});save();render();toast('✓');return}
 if(f.id=='mForm'){const r={id:String(Date.now()),d:document.getElementById('md').value,w:+(+document.getElementById('mw').value).toFixed(2),h:+(+document.getElementById('mh').value).toFixed(1)};if(!r.d)return;S.meas.push(r);save();render();toast('✓');return}
 if(f.id=='dForm'){const x=document.getElementById('dx').value.trim();if(!x)return;S.diary.push({ts:Date.now(),d:document.getElementById('dt').value||iso(today()),x,m:mood});save();render();toast('✓');return}
});
try{const tg=window.Telegram&&window.Telegram.WebApp;if(tg){tg.ready();tg.expand()}}catch(e){}
render();
}
