/* ============================================================
   i18n.js — all site texts in three languages: kk (Kazakh),
   ru (Russian), en (English). Elements reference a key via
   data-i18n="key". English duplicates the fallback text that
   lives directly in the HTML (works with JavaScript off).
   ============================================================ */

window.I18N = {
  /* -------------------------------------------------------
     KAZAKH (default)
     ------------------------------------------------------- */
  kk: {
    meta: {
      home: {
        title: "Бірғаным Қажыбай — басты бет",
        description: "Қазақ-Британ техникалық университеті (KBTU) студенті Бірғаным Қажыбайдың жеке портфолио сайты."
      },
      education: {
        title: "Білім — Бірғаным Қажыбай",
        description: "KBTU, оқу бағдары, оқыған пәндер және алдыңғы мектеп туралы ақпарат."
      },
      projects: {
        title: "Жобалар — Бірғаным Қажыбай",
        description: "Оқу жобалары: кампус бөлмелерінің бос тұрғанын көрсететін веб-қосымша және дербес портфолио сайт."
      },
      about: {
        title: "Мен туралы — Бірғаным Қажыбай",
        description: "Сурет салу, қолөнер, «Shade» сурет салу клубы және болашақ жоспарлар туралы."
      },
      contact: {
        title: "Байланыс — Бірғаным Қажыбай",
        description: "Бірғаным Қажыбаймен байланысу үшін электрондық пошта немесе байланыс пішіні."
      },
      notfound: {
        title: "404 — бет табылмады",
        description: "Сіз іздеген бет жоқ. Басты бетке өтіңіз."
      }
    },
    brand: "Бірғаным Қажыбай",
    nav: { home: "Басты бет", education: "Білім", projects: "Жобалар", about: "Мен туралы", contact: "Байланыс" },
    skip: "Негізгі мазмұнға өту",
    menuOpen: "Мәзірді ашу",
    menuClose: "Мәзірді жабу",
    aria: { navLabel: "Негізгі навигация", langLabel: "Тіл" },
    footer: {
      made: "Жеке портфолио сайты. Соңғы жаңарту: 2026.",
      backHome: "Басты бетке қайту"
    },

    home: {
      hello: "Сәлеметсіз бе!",
      intro1: "Мен — Бірғаным Қажыбай, Алматы қаласындағы Қазақ-Британ техникалық университетінің (KBTU) 3-курс студентімін.",
      intro2: "Ақпараттық технологиялар және инженерия мектебі, «Есептеу техникасы және бағдарламалық қамтамасыз ету» мамандығы. Бос уақытымда сурет саламын және қолөнермен айналысамын.",
      intro3: "Осы сайтта өз білімім, оқу жобаларым және қызығушылықтарым туралы айтып беремін.",
      seeWork: "Жобаларды көру",
      contact: "Байланысу",
      sectionsTitle: "Сайттың бөлімдері",
      sectionsIntro: "Міне, сайтта не бар:",
      cardEdu: "Білім",
      cardEduText: "KBTU, мамандық, оқу пәндері және мектеп туралы.",
      cardProj: "Жобалар",
      cardProjText: "Оқу барысында жасаған веб-қосымша мен бұл сайт.",
      cardAbout: "Мен туралы",
      cardAboutText: "Сурет, қолөнер, клуб және жоспарлар.",
      cardContact: "Байланыс",
      cardContactText: "Электрондық пошта және байланыс пішіні.",
      open: "Ашу"
    },

    education: {
      h1: "Білім",
      kbtuTitle: "Қазақ-Британ техникалық университеті (KBTU)",
      kbtuMeta: "Алматы қ. · Ақпараттық технологиялар және инженерия мектебі · «Есептеу техникасы және бағдарламалық қамтамасыз ету» мамандығы · 3-курс",
      kbtuText: "KBTU — Алматыдағы техникалық университет, онда мен бағдарламалық қамтамасыз етуді жобалау, архитектура және инженерлік негіздер пәндерін оқимын.",
      subjectsTitle: "Аяқталған пәндер",
      c1t: "Бағдарламалау негіздері I және II",
      c1code: "CSCI1103 · CSCI1204",
      c1d: "Бағдарламалаудың негіздерін меңгердім: айнымалылар, шарттар, циклдер, функциялар және қарапайым деректер құрылымдары.",
      c2t: "Объектіге бағытталған бағдарламалау және жобалау",
      c2code: "CSCI2106",
      c2d: "Класстар, мұраға алу, инкапсуляция және объектіге бағытталған жобалау принциптерін үйрендім.",
      c3t: "Алгоритмдер және деректер құрылымдары",
      c3code: "CSCI2105",
      c3d: "Негізгі алгоритмдер мен деректер құрылымдарын оқыдым және олардың күрделілігін талдауды үйрендім.",
      c4t: "Деректер қоры",
      c4code: "CSCI2104",
      c4d: "Деректер қорын жобалау, SQL сұраулары және деректермен жұмыс істеу негіздерін меңгердім.",
      c5t: "Веб-әзірлеу",
      c5code: "INFT2205",
      c5d: "Веб-беттер мен қосымшаларды жасаудың клиенттік және серверлік жақтарын үйрендім.",
      c6t: "Операциялық жүйелер және жүйелік бағдарламалау",
      c6code: "CSCI3114",
      c6d: "Операциялық жүйелердің құрылымымен және жүйелік бағдарламалаудың негіздерімен таныстым.",
      c7t: "Дискреттік құрылымдар",
      c7code: "CSCI1102",
      c7d: "Информатиканың математикалық негіздері: логика, жиындар, графтар және комбинаторика.",
      c8t: "Математика",
      c8code: "MAT1245 · MAT1246 · MATH1203 · STAT2201",
      c8d: "Математикалық анализ 1 және 2, инженерлерге арналған сызықтық алгебра және статистика курстарын оқыдым.",
      c9t: "Физика I",
      c9code: "FUN1105",
      c9d: "Механика мен физиканың негізгі заңдарын оқыдым.",
      c10t: "3D модельдеу",
      c10code: "MAT1322",
      c10d: "Үш өлшемді модельдер құрудың негізгі әдістерімен жұмыс істедім.",
      c11t: "Ақпараттық-коммуникациялық технологиялар",
      c11code: "INFT1101",
      c11d: "Ақпараттық-коммуникациялық технологиялардың негіздерін үйрендім.",
      currentTitle: "Қазір оқып жатқан пәндер",
      s1t: "Бағдарламалық инженерия",
      s1d: "Талаптарды жинау, UML диаграммалары, Agile әдістемесі және тестілеу негіздерін үйреніп жатырмын.",
      s2t: "Кәсіпорынның АТ архитектурасы",
      s2code: "INFT4148",
      s2d: "TOGAF шеңберін және бизнесті ақпараттық технологиялармен үйлестіру принциптерін зерттеп жатырмын.",
      s3t: "Электротехниканың теориялық негіздері 1",
      s3code: "CEEN2101",
      s3d: "Электр тізбектерін зерттеп, зертханалық жұмыстар бойынша есептер жазып жатырмын.",
      s4t: "Философия",
      s4code: "HUM1102",
      s4d: "Кьеркегор, Шопенгауэр және Ницше еңбектерін оқып, топтық қысқа метражды фильм түсіріп жатырмыз.",
      schoolTitle: "Алдыңғы білім орным",
      schoolName: "№157 мектеп-гимназия, Алматы",
      schoolText: "Жалпы орта білім алдым."
    },

    projects: {
      h1: "Жобалар",
      intro: "Осы екеуі — оқу барысында жасаған және аяқтаған жобаларым.",
      p1t: "Кампус бөлмелерінің бос тұрғанын тексеретін қосымша",
      p1meta: "Веб-қосымша · Software Engineering пәнінің жобасы",
      p1d: "Кампустағы қай оқу бөлмелері қазір бос екенін көрсететін веб-қосымша. Software Engineering пәнінің барысында Bolt.new платформасында жасалды.",
      p1tag1: "Веб-қосымша",
      p1tag2: "Bolt.new",
      p1tag3: "Оқу жобасы",
      p2t: "Осы жеке сайт",
      p2meta: "Веб-сайт · TSIS #01",
      p2d: "Үш тілде (қазақша, орысша, ағылшынша) жұмыс істейтін дербес портфолио сайты. Таза HTML, CSS және JavaScript көмегімен, құрастыру қадамынсыз жазылды.",
      p2tag1: "HTML / CSS / JS",
      p2tag2: "3 тіл",
      p2tag3: "TSIS #01",
      note: "Жобалар — оқу тәжірибем; сайт олардың барысын көрсетеді."
    },

    about: {
      h1: "Мен туралы",
      hobbiesTitle: "Қызығушылықтар",
      h1t: "Сурет салу",
      h1d: "Сурет салу — демалудың және ойымды білдірудің сүйікті жолым; сонымен қатар интерфейс идеяларын эскиздеу үшін де қолданамын.",
      h2t: "Қолөнер",
      h2d: "Шағын қолмен жасалатын бұйымдар мен безендіру элементтерін жасағанды ұнатамын.",
      extraTitle: "Студенттік өмір",
      e1t: "KBTU жанындағы «Shade» сурет салу клубы",
      e1d: "Клубтың белсенді мүшесімін: бірге сурет саламыз, тәжірибе алмасамыз және жұмыстарымызды талқылаймыз.",
      achTitle: "Жетістіктерім",
      a1t: "Негізгі бағдарламалау және математика циклін аяқтау",
      a1d: "Мамандықтың негізгі бағдарламалау және математика пәндерін толық тапсырдым: бағдарламалау, алгоритмдер, деректер қоры, математикалық анализ, сызықтық алгебра және статистика.",
      a2t: "Екі оқу жобасын жасау",
      a2d: "«Кампус бөлмелерінің бос тұрғанын тексеретін қосымша» жобасын және осы үштілді веб-сайтты дайындадым.",
      a3t: "«Shade» клубының белсенді мүшесі",
      a3d: "«Shade» сурет салу клубының жиналыстарына тұрақты қатысамын.",
      planTitle: "Болашақ жоспарлар",
      planText: "Ақпараттық технологиялар саласында жұмыс істегім келеді. Менің қызығушылығым — фронтенд-әзірлеу және UI/UX жобалау: суретшілік дағдым мен бағдарламалау осы жерде тоғысады. Осы бағытта даму үшін «UI/UX Design» (INFT4244) таңдау пәнін алуды жоспарлап отырмын."
    },

    contact: {
      h1: "Байланысу",
      intro: "Пікір, сұрақ немесе ұсыныс болса — жазуға болады.",
      emailTitle: "Электрондық пошта",
      emailNote: "Хат жазудың ең жылдам жолы:",
      writeDirect: "Тікелей хат жазу",
      formTitle: "Пішін арқылы жазу",
      formIntro: "Пішінді толтырғанда пошта бағдарламаңыз ашылып, дайын хат пайда болады. Хатты өзіңіз жібересіз, деректер еш жерде сақталмайды.",
      fName: "Атыңыз",
      fEmail: "Сіздің электрондық поштаңыз",
      fMessage: "Хабарлама",
      fSend: "Хат жасау",
      errName: "Атыңызды жазыңыз (кемінде 2 таңба).",
      errNameLong: "Аты тым ұзын (100 таңбадан аспауы керек).",
      errEmail: "Дұрыс электрондық пошта мекенжайын енгізіңіз.",
      errEmailLong: "Электрондық пошта мекенжайы тым ұзын (254 таңбадан аспауы керек).",
      errMessage: "Хабарламаны жазыңыз (кемінде 10 таңба).",
      errMessageLong: "Хабарлама тым ұзын (2000 таңбадан аспауы керек).",
      successNote: "Пошта бағдарламаңыз ашылды. Егер ашылмаса, жоғарыдағы мекенжайға өзіңіз жазып жіберіңіз.",
      privacyTitle: "Құпиялық туралы қысқаша",
      privacy1: "Мен телефон нөмірі мен үй мекенжайымды жарияламаймын.",
      privacy2: "Сайтта бақылау (трекинг) және cookie файлдары жоқ.",
      privacy3: "Пішін деректерін сервер жинамайды — хат тек сіздің пошта бағдарламаңызда жасалады.",
      privacy4: "Сайт қарпі (Inter) Google Fonts серверінен жүктеледі."
    },

    notfound: {
      h1: "404 — бұл бет табылмады",
      text: "Сіз жоқ бетке өттіңіз немесе мекенжай қате терілген сияқты. Алаңдамаңыз — басты беттен барлық бөлімдерді таба аласыз.",
      homeBtn: "Басты бетке өту"
    }
  },

  /* -------------------------------------------------------
     РУССКИЙ
     ------------------------------------------------------- */
  ru: {
    meta: {
      home: {
        title: "Бирганым Кажыбай — главная",
        description: "Личный сайт-портфолио Бирганым Кажыбай, студентки Казахстанско-Британского технического университета (KBTU)."
      },
      education: {
        title: "Образование — Бирганым Кажыбай",
        description: "KBTU, программа обучения, изученные предметы и прежняя школа."
      },
      projects: {
        title: "Проекты — Бирганым Кажыбай",
        description: "Учебные проекты: веб-приложение о свободных аудиториях кампуса и личный сайт-портфолио."
      },
      about: {
        title: "Обо мне — Бирганым Кажыбай",
        description: "Рисование, рукоделие, клуб «Shade» и планы на будущее."
      },
      contact: {
        title: "Контакты — Бирганым Кажыбай",
        description: "Электронная почта и форма связи, чтобы написать Бирганым Кажыбай."
      },
      notfound: {
        title: "404 — страница не найдена",
        description: "Запрошенная страница не существует. Вернитесь на главную."
      }
    },
    brand: "Бирганым Кажыбай",
    nav: { home: "Главная", education: "Образование", projects: "Проекты", about: "Обо мне", contact: "Контакты" },
    skip: "Перейти к основному содержанию",
    menuOpen: "Открыть меню",
    menuClose: "Закрыть меню",
    aria: { navLabel: "Основная навигация", langLabel: "Язык" },
    footer: {
      made: "Личный сайт-портфолио. Последнее обновление: 2026.",
      backHome: "Вернуться на главную"
    },

    home: {
      hello: "Здравствуйте!",
      intro1: "Я — Бирганым Кажыбай, студентка 3 курса Казахстанско-Британского технического университета (KBTU) в Алматы.",
      intro2: "Школа информационных технологий и инженерии, специальность «Вычислительная техника и программное обеспечение». В свободное время рисую и занимаюсь рукоделием.",
      intro3: "На этом сайте рассказываю о своём образовании, учебных проектах и увлечениях.",
      seeWork: "Смотреть проекты",
      contact: "Связаться",
      sectionsTitle: "Разделы сайта",
      sectionsIntro: "Что можно посмотреть:",
      cardEdu: "Образование",
      cardEduText: "KBTU, специальность, предметы и школа.",
      cardProj: "Проекты",
      cardProjText: "Учебное веб-приложение и этот сайт.",
      cardAbout: "Обо мне",
      cardAboutText: "Рисование, рукоделие, клуб и планы.",
      cardContact: "Контакты",
      cardContactText: "Почта и форма связи.",
      open: "Открыть"
    },

    education: {
      h1: "Образование",
      kbtuTitle: "Казахстанско-Британский технический университет (KBTU)",
      kbtuMeta: "Алматы · Школа информационных технологий и инженерии · специальность «Вычислительная техника и программное обеспечение» · 3 курс",
      kbtuText: "KBTU — технический университет в Алматы, где я изучаю проектирование программного обеспечения, архитектуру и инженерные основы.",
      subjectsTitle: "Пройденные дисциплины",
      c1t: "Основы программирования I и II",
      c1code: "CSCI1103 · CSCI1204",
      c1d: "Освоила основы программирования: переменные, условия, циклы, функции и простые структуры данных.",
      c2t: "Объектно-ориентированное программирование и проектирование",
      c2code: "CSCI2106",
      c2d: "Изучила классы, наследование, инкапсуляцию и принципы объектно-ориентированного проектирования.",
      c3t: "Алгоритмы и структуры данных",
      c3code: "CSCI2105",
      c3d: "Изучила основные алгоритмы и структуры данных и научилась анализировать их сложность.",
      c4t: "Базы данных",
      c4code: "CSCI2104",
      c4d: "Освоила проектирование баз данных, запросы SQL и основы работы с данными.",
      c5t: "Веб-разработка",
      c5code: "INFT2205",
      c5d: "Изучила клиентскую и серверную стороны создания веб-страниц и приложений.",
      c6t: "Операционные системы и системное программирование",
      c6code: "CSCI3114",
      c6d: "Познакомилась с устройством операционных систем и основами системного программирования.",
      c7t: "Дискретные структуры",
      c7code: "CSCI1102",
      c7d: "Изучила математические основы информатики: логику, множества, графы и комбинаторику.",
      c8t: "Математика",
      c8code: "MAT1245 · MAT1246 · MATH1203 · STAT2201",
      c8d: "Изучила математический анализ 1 и 2, линейную алгебру для инженеров и статистику.",
      c9t: "Физика I",
      c9code: "FUN1105",
      c9d: "Повторила механику и основные законы физики в инженерном контексте.",
      c10t: "3D-моделирование",
      c10code: "MAT1322",
      c10d: "Работала с основными методами создания трёхмерных моделей.",
      c11t: "Информационно-коммуникационные технологии",
      c11code: "INFT1101",
      c11d: "Научилась осознанно работать с информационными технологиями и средствами коммуникации.",
      currentTitle: "Изучаю сейчас",
      s1t: "Программная инженерия",
      s1d: "Изучаю сбор требований, UML-диаграммы, методологию Agile и основы тестирования.",
      s2t: "ИТ-архитектура предприятия",
      s2code: "INFT4148",
      s2d: "Изучаю фреймворк TOGAF и принципы согласования бизнеса и ИТ.",
      s3t: "Теоретические основы электротехники 1",
      s3code: "CEEN2101",
      s3d: "Работаю с электрическими цепями и пишу отчёты по лабораторным работам.",
      s4t: "Философия",
      s4code: "HUM1102",
      s4d: "Читаем Кьеркегора, Шопенгауэра и Ницше и снимаем короткометражный фильм в составе группы.",
      schoolTitle: "Прежнее место учёбы",
      schoolName: "Школа-гимназия № 157, Алматы",
      schoolText: "Получила общее среднее образование."
    },

    projects: {
      h1: "Проекты",
      intro: "Это два учебных проекта, которые я выполнила и довела до конца.",
      p1t: "Проверка свободных аудиторий кампуса",
      p1meta: "Веб-приложение · проект по курсу Software Engineering",
      p1d: "Веб-приложение, которое показывает, какие учебные аудитории кампуса сейчас свободны. Создано в рамках курса Software Engineering на платформе Bolt.new.",
      p1tag1: "Веб-приложение",
      p1tag2: "Bolt.new",
      p1tag3: "Учебный проект",
      p2t: "Этот личный сайт",
      p2meta: "Веб-сайт · TSIS #01",
      p2d: "Личный сайт-портфолио, работающий на трёх языках (казахский, русский, английский). Написан на чистых HTML, CSS и JavaScript, без сборки проекта.",
      p2tag1: "HTML / CSS / JS",
      p2tag2: "3 языка",
      p2tag3: "TSIS #01",
      note: "Проекты — часть моей учебной практики; сайт показывает их ход и результат."
    },

    about: {
      h1: "Обо мне",
      hobbiesTitle: "Увлечения",
      h1t: "Рисование",
      h1d: "Рисование — мой любимый способ отдохнуть и выразить идеи; также я использую его для набросков идей интерфейсов.",
      h2t: "Рукоделие",
      h2d: "Люблю делать небольшие вещи ручной работы и элементы декора.",
      extraTitle: "Студенческая жизнь",
      e1t: "Клуб рисования «Shade» при KBTU",
      e1d: "Активный участница клуба: рисуем вместе, обмениваемся приёмами и обсуждаем работы друг друга.",
      achTitle: "Достижения",
      a1t: "Завершённый цикл программирования и математики",
      a1d: "Полностью прошла основные программные и математические дисциплины программы: программирование, алгоритмы, базы данных, матанализ, линейную алгебру и статистику.",
      a2t: "Два учебных проекта",
      a2d: "Выполнила проект «Проверка свободных аудиторий кампуса» и этот трёхъязычный веб-сайт.",
      a3t: "Активная участница клуба «Shade»",
      a3d: "Постоянно участвую в занятиях и встречах клуба рисования «Shade».",
      planTitle: "Планы на будущее",
      planText: "Хочу работать в сфере информационных технологий. Мне интересны фронтенд-разработка и дизайн интерфейсов (UI/UX) — там, где навыки рисования встречаются с программированием. Для развития в этом направлении планирую пройти элективный курс «UI/UX Design» (INFT4244)."
    },

    contact: {
      h1: "Контакты",
      intro: "Если есть вопрос, отзыв или предложение — напишите.",
      emailTitle: "Электронная почта",
      emailNote: "Самый быстрый способ написать мне:",
      writeDirect: "Написать письмо",
      formTitle: "Форма обратной связи",
      formIntro: "После заполнения формы откроется ваша почтовая программа с готовым письмом. Письмо отправляете вы сами, данные нигде не сохраняются.",
      fName: "Ваше имя",
      fEmail: "Ваша электронная почта",
      fMessage: "Сообщение",
      fSend: "Создать письмо",
      errName: "Укажите имя (не менее 2 символов).",
      errNameLong: "Имя слишком длинное (не более 100 символов).",
      errEmail: "Введите корректный адрес электронной почты.",
      errEmailLong: "Адрес электронной почты слишком длинный (не более 254 символов).",
      errMessage: "Напишите сообщение (не менее 10 символов).",
      errMessageLong: "Сообщение слишком длинное (не более 2000 символов).",
      successNote: "Открылась ваша почтовая программа. Если письмо не создалось, напишите сами на адрес выше.",
      privacyTitle: "Коротко о приватности",
      privacy1: "Я не публикую свой телефон и домашний адрес.",
      privacy2: "На сайте нет слежки и файлов cookie.",
      privacy3: "Форма не отправляет данные на сервер — письмо создаётся только в вашей почтовой программе.",
      privacy4: "Шрифт сайта (Inter) загружается с сервера Google Fonts."
    },

    notfound: {
      h1: "404 — страница не найдена",
      text: "Похоже, вы перешли по несуществующей ссылке или в адресе опечатка. Ничего страшного — все разделы есть на главной странице.",
      homeBtn: "Перейти на главную"
    }
  },

  /* -------------------------------------------------------
     ENGLISH
     ------------------------------------------------------- */
  en: {
    meta: {
      home: {
        title: "Byrganym Kazhybay — Home",
        description: "Personal portfolio website of Byrganym Kazhybay, a student at Kazakh-British Technical University (KBTU)."
      },
      education: {
        title: "Education — Byrganym Kazhybay",
        description: "KBTU, my degree programme, the subjects I have completed and my previous school."
      },
      projects: {
        title: "Projects — Byrganym Kazhybay",
        description: "Course projects: a campus room availability web app and this personal portfolio website."
      },
      about: {
        title: "About — Byrganym Kazhybay",
        description: "Drawing, handicrafts, the Shade drawing club and future plans."
      },
      contact: {
        title: "Contact — Byrganym Kazhybay",
        description: "Email and a short contact form to reach Byrganym Kazhybay."
      },
      notfound: {
        title: "404 — page not found",
        description: "The page you requested does not exist. Return to the home page."
      }
    },
    brand: "Byrganym Kazhybay",
    nav: { home: "Home", education: "Education", projects: "Projects", about: "About", contact: "Contact" },
    skip: "Skip to main content",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    aria: { navLabel: "Main navigation", langLabel: "Language" },
    footer: {
      made: "Personal portfolio website. Last updated 2026.",
      backHome: "Back to the home page"
    },

    home: {
      hello: "Hello!",
      intro1: "I am Byrganym Kazhybay, a third-year student at Kazakh-British Technical University (KBTU) in Almaty.",
      intro2: "School of Information Technology and Engineering, majoring in Computer Systems and Software. In my free time I draw and do handicrafts.",
      intro3: "On this site I write about my studies, my course projects and my hobbies.",
      seeWork: "See my projects",
      contact: "Get in touch",
      sectionsTitle: "Site sections",
      sectionsIntro: "Here is what you can read about:",
      cardEdu: "Education",
      cardEduText: "KBTU, my major, completed subjects and school.",
      cardProj: "Projects",
      cardProjText: "A course web app and this website.",
      cardAbout: "About me",
      cardAboutText: "Drawing, handicrafts, club and plans.",
      cardContact: "Contact",
      cardContactText: "Email and a contact form.",
      open: "Open"
    },

    education: {
      h1: "Education",
      kbtuTitle: "Kazakh-British Technical University (KBTU)",
      kbtuMeta: "Almaty · School of Information Technology and Engineering · Computer Systems and Software · 3rd year",
      kbtuText: "KBTU is a technical university in Almaty where I study software engineering, architecture and engineering fundamentals.",
      subjectsTitle: "Completed subjects",
      c1t: "Principles of Programming I & II",
      c1code: "CSCI1103 · CSCI1204",
      c1d: "Learned programming fundamentals: variables, conditions, loops, functions and simple data structures.",
      c2t: "Object-Oriented Programming and Design",
      c2code: "CSCI2106",
      c2d: "Studied classes, inheritance, encapsulation and the principles of object-oriented design.",
      c3t: "Algorithms and Data Structures",
      c3code: "CSCI2105",
      c3d: "Studied core algorithms and data structures and learned to analyse their complexity.",
      c4t: "Databases",
      c4code: "CSCI2104",
      c4d: "Learned database design, SQL queries and the basics of working with data.",
      c5t: "Web Development",
      c5code: "INFT2205",
      c5d: "Studied the client-side and server-side of building web pages and applications.",
      c6t: "Operating Systems and System Programming",
      c6code: "CSCI3114",
      c6d: "Got to know how operating systems are structured and the basics of system programming.",
      c7t: "Discrete Structures",
      c7code: "CSCI1102",
      c7d: "Studied the mathematical foundations of computing: logic, sets, graphs and combinatorics.",
      c8t: "Mathematics",
      c8code: "MAT1245 · MAT1246 · MATH1203 · STAT2201",
      c8d: "Took Calculus 1 and 2, Linear Algebra for Engineers and Statistics.",
      c9t: "Physics I",
      c9code: "FUN1105",
      c9d: "Revisited mechanics and the fundamental laws of physics in an engineering context.",
      c10t: "3D Modelling",
      c10code: "MAT1322",
      c10d: "Worked with the main techniques of creating three-dimensional models.",
      c11t: "Information and Communication Technologies",
      c11code: "INFT1101",
      c11d: "Learned to work deliberately with information technologies and communication tools.",
      currentTitle: "Currently studying",
      s1t: "Software Engineering",
      s1d: "Learning requirements gathering, UML diagrams, the Agile methodology and the basics of testing.",
      s2t: "IT Enterprise Architecture",
      s2code: "INFT4148",
      s2d: "Studying the TOGAF framework and how business goals are aligned with IT.",
      s3t: "Theoretical Foundations of Electrical Engineering 1",
      s3code: "CEEN2101",
      s3d: "Working with electric circuits and writing lab reports for practical sessions.",
      s4t: "Philosophy",
      s4code: "HUM1102",
      s4d: "Reading Kierkegaard, Schopenhauer and Nietzsche and making a group short film project.",
      schoolTitle: "Previous education",
      schoolName: "School-gymnasium No. 157, Almaty",
      schoolText: "I completed my general secondary education."
    },

    projects: {
      h1: "Projects",
      intro: "These are the two course projects I have built and finished.",
      p1t: "Smart Campus Room Availability Checker",
      p1meta: "Web app · Software Engineering course project",
      p1d: "A web application that shows which campus study rooms are free right now. Built on Bolt.new during the Software Engineering course.",
      p1tag1: "Web app",
      p1tag2: "Bolt.new",
      p1tag3: "Course project",
      p2t: "This personal website",
      p2meta: "Website · TSIS #01",
      p2d: "A personal portfolio site that works in three languages (Kazakh, Russian, English). Written in plain HTML, CSS and JavaScript with no build step.",
      p2tag1: "HTML / CSS / JS",
      p2tag2: "3 languages",
      p2tag3: "TSIS #01",
      note: "These projects are part of my coursework; the site shows their current state."
    },

    about: {
      h1: "About me",
      hobbiesTitle: "Hobbies",
      h1t: "Drawing",
      h1d: "Drawing is my favourite way to relax and express ideas; I also use it to sketch interface ideas.",
      h2t: "Handicrafts",
      h2d: "I enjoy making small handmade items and decorations.",
      extraTitle: "Student life",
      e1t: "The \"Shade\" drawing club at KBTU",
      e1d: "I am an active member: we draw together, share techniques and discuss each other's work.",
      achTitle: "Achievements",
      a1t: "Completed the core programming and mathematics track",
      a1d: "Completed the core programming and mathematics subjects of my programme: programming, algorithms, databases, calculus, linear algebra and statistics.",
      a2t: "Built two course projects",
      a2d: "Built the Smart Campus Room Availability Checker and this three-language website.",
      a3t: "Active member of the Shade drawing club",
      a3d: "Regularly take part in the sessions and meetings of the Shade drawing club.",
      planTitle: "Future plans",
      planText: "I want to work in IT. I am interested in frontend development and UI/UX design — the place where drawing skills meet programming. I also plan to take the UI/UX Design elective (INFT4244) to develop in this direction."
    },

    contact: {
      h1: "Contact",
      intro: "If you have a question, feedback or an offer — write to me.",
      emailTitle: "Email",
      emailNote: "The fastest way to reach me:",
      writeDirect: "Write an email",
      formTitle: "Contact form",
      formIntro: "When you submit the form, your own mail app opens with a ready-made message. You send the email yourself; nothing is stored anywhere.",
      fName: "Your name",
      fEmail: "Your email address",
      fMessage: "Message",
      fSend: "Compose email",
      errName: "Please enter your name (at least 2 characters).",
      errNameLong: "The name is too long (maximum 100 characters).",
      errEmail: "Please enter a valid email address.",
      errEmailLong: "The email address is too long (maximum 254 characters).",
      errMessage: "Please write a message (at least 10 characters).",
      errMessageLong: "The message is too long (maximum 2000 characters).",
      successNote: "Your mail app has opened. If nothing happened, write to the address above yourself.",
      privacyTitle: "Privacy in short",
      privacy1: "I do not publish my phone number or home address.",
      privacy2: "This site has no tracking and no cookies.",
      privacy3: "The form does not send data to any server — the email is created only in your own mail app.",
      privacy4: "The site's font (Inter) is loaded from Google Fonts servers."
    },

    notfound: {
      h1: "404 — page not found",
      text: "It looks like you followed a link that does not exist, or the address has a typo. No worries — every section is reachable from the home page.",
      homeBtn: "Go to the home page"
    }
  }
};
