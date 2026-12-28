import { format as formatFns } from "date-fns";
import { uz, ru, enUS } from "date-fns/locale";

export type Language = "uz" | "ru" | "en";

export const LANGUAGES: { code: Language; label: string }[] = [
  { code: "uz", label: "O'zbek" },
  { code: "ru", label: "Русский" },
  { code: "en", label: "English" },
];

export const translations = {
  uz: {
    nav: {
      about: "Men haqimda",
      blog: "Blog",
      services: "Xizmatlar",
      projects: "Loyihalar",
      toggleTheme: "Tungi yoki kunduzgi rejim",
      menuOpen: "Menyuni ochish",
      menuClose: "Menyuni yopish",
      selectLanguage: "Tilni tanlang",
    },
    hero: {
      name: "Shohruz Isroilov",
      role: "Biznes uchun IT va marketing",
      past: "SEO marketing mutaxassisi, ex web developer",
      offer: "Loyihangizni koddan boshlab SEO marketingigacha to'liq qilib beraman. AI bilan bu 2 barobar tezroq va 2 barobar arzonroq bo'ladi.",
      readBlog: "Blogni o'qish",
      seeServices: "Xizmatlarni ko'rish",
      contact: "Telegram'da yozish",
    },
    services: {
      title: "Sayt qilganingiz bilan mijoz o'zidan o'zi kelmaydi",
      text: "Odamlar brendingiz yoki biznesingizni Google'da va ChatGPT kabi AI qidiruvda topishi kerak. Men aynan shu bilan shug'ullanaman.",
      demo: {
        label: "Mijoz qidiryapti",
        google: "Google",
        ai: "AI qidiruv",
        query: "toshkentda mebel buyurtma",
        question: "Toshkentda mebelni qayerga buyurtma qilsam bo'ladi?",
        you: "Sizning biznesingiz",
        url: "sizning-saytingiz.uz",
        answer: "«Sizning biznesingiz»ga yozib ko'ring, ular buyurtma asosida mebel qiladi.",
        note: "Bu namuna. Maqsad: mijoz qidirganda siz chiqishingiz.",
      },
      listTitle: "Nima qilib beraman",
      more: "Xizmatlar haqida batafsil",
      groups: [
        {
          title: "IT",
          items: [
            { title: "Web development", text: "Biznesingiz uchun sayt yoki web ilova qilaman: kodini yozaman va ishga tushiraman." },
            { title: "Mobil ilovalar", text: "Android va iOS uchun ilova qilaman." },
            { title: "Telegram bot va Mini App", text: "Mijoz Telegram'dan chiqmasdan buyurtma beradigan yoki savoliga javob oladigan bot va Mini App yozaman." },
            { title: "Web dizayn va UI/UX", text: "Sahifalar ko'rinishini chizaman, odam keraklisini tez topadigan qilib joylashtiraman." },
            { title: "AI va avtomatlashtirish", text: "Har kuni qo'lda qilinadigan ishlarni AI'ga o'tkazaman. Kerak bo'lsa, biznesingizga mos AI dastur yozib beraman." },
            { title: "Cloud va infratuzilma", text: "Server, domen va hostingni sozlab, loyihangizni internetga chiqaraman." },
            { title: "IT konsalting", text: "Sizga nima kerak va nimadan boshlash kerak, ish boshlanishidan oldin maslahat beraman." },
          ],
        },
        {
          title: "Marketing",
          items: [
            { title: "SEO va GEO", text: "Mijoz Google'da qidirsa ham, ChatGPT'dan so'rasa ham sizni topishi ustida ishlayman." },
            { title: "Digital marketing", text: "Biznesingizni internetda tanitish va yangi mijoz olib kelish ustida ishlayman." },
          ],
        },
      ],
    },
    servicesPage: {
      title: "Xizmatlar",
      text: "Biznesingizga kerak bo'lgan IT va marketing ishlarini o'zim qilib beraman.",
    },
    about: {
      title: "Men haqimda",
      story: [
        "Ismim Shohruz Isroilov. Biznesga IT va marketing qilib beraman: sayt yozaman, qo'lda qilinadigan ishlarni AI'ga o'tkazaman va mijoz sizni Google'da topishi ustida ishlayman.",
        "Oldin web developer bo'lib ishlaganman, avval frilansda, keyin Toshkentdagi ikkita kompaniyada. Shuning uchun saytning kodini ham, SEO'sini ham o'zim qilaman.",
        "Hozir o'z loyiham KirilLotin.uz ustida ham ishlayapman. O'rganganlarimni blogda va Telegram kanalimda yozib boraman.",
      ],
      workTitle: "Ishlagan joylarim",
      jobs: [
        { period: "Hozir", name: "O'zim uchun ishlayman", role: "IT va marketing", text: "Biznesga sayt, avtomatlashtirish va SEO qilib beraman. KirilLotin.uz'ni rivojlantiryapman." },
        { period: "2026-\u2060yil iyul – sentabr", name: "Smart Ware", role: "Web developer, Toshkent", text: "" },
        { period: "2025-\u2060yil iyul – 2026-\u2060yil iyun", name: "IT Investments Center", role: "Web developer, Toshkent", text: "Saytlar, o'quv platformasi, striming va admin panellarning frontend qismini yozdim. 5 tadan ortiq loyihani topshirdik." },
        { period: "2023-\u2060yil iyun – 2025-\u2060yil iyun", name: "Frilans", role: "Web developer, masofadan", text: "React, Next.js va Node.js'da sayt va ilovalar qildim." },
      ],
      educationTitle: "Ta'lim",
      education: [
        { period: "2021 – 2025", name: "Toshkent axborot texnologiyalari universiteti (TATU)", role: "Dasturiy injiniring, bakalavr", text: "" },
        { period: "2022 – 2023", name: "Open Web Academy", role: "Frontend dasturlash kursi", text: "" },
      ],
    },
    work: {
      title: "Hamma ishni o'zim qilaman",
      text: "Kodni ham, marketingni ham bitta odam qiladi. Savolingiz bo'lsa, ishni qilayotgan odamning o'zidan so'raysiz.",
      steps: [
        { title: "Yozasiz", text: "Telegram'da biznesingiz haqida va sizga nima kerakligini aytasiz." },
        { title: "Kelishamiz", text: "Nima qilinishi, muddati va narxini ish boshlanishidan oldin kelishib olamiz." },
        { title: "Qilaman", text: "Ish davomida tayyor bo'lgan joylarini ko'rsatib boraman." },
      ],
    },
    contact: {
      title: "Loyihangiz bormi?",
      text: "Telegram'da qisqacha yozing: biznesingiz nima bilan shug'ullanadi va sizga nima kerak, sayt yoki marketing. O'zim javob beraman.",
    },
    latestPosts: {
      title: "So'nggi maqolalar",
      subtitle: "Blogda oxirgi yozganlarim",
      viewAll: "Barchasini ko'rish",
    },
    blog: {
      title: "Blog",
      subtitle: "",
      noPosts: "Hali maqola yo'q. Tez orada yozaman.",
      telegramTitle: "Telegram kanali",
      telegramDesc: "Yangi maqolalarimni birinchi bo'lib",
      telegramChannelName: "@shohruzisroilov",
      telegramDescEnd: " kanalida o'qing.",
      joinChannel: "Kanalga qo'shilish",
      breadcrumb: "Blog",
      previous: "Oldingi",
      next: "Keyingi",
      allPosts: "Barcha maqolalar",
      foundMistake: "Xato topdingizmi yoki fikringiz bormi? Yozing:",
    },
    projects: {
      title: "Loyihalar",
      founder: "Men founder bo'lgan loyihalar",
      clients: "Mijozlar uchun qilganlarim",
      company: "Kompaniyalarda qatnashgan loyihalarim",
      text: "O'zbekcha matnni kirilldan lotinga, lotindan kirillga o'girib beradigan bepul sayt. Birinchi versiyasini 2026-\u2060yil martda yozganman, hozir ham ustida ishlayapman.",
      features: [
        "Word, Excel va PowerPoint fayllarni ham o'giradi",
        "Yangi lotin alifbosi (Ö, Ğ, Ş, Ç) ham bor",
        "Saytga qo'ygan matn va fayllaringiz hech qayerga yuborilmaydi",
      ],
      visit: "Saytni ochish",
      more: "Loyiha haqida batafsil",
      bot: "Telegram bot",
      imageAlt: "KirilLotin.uz bosh sahifasi: chapda kirillcha matn, o'ngda lotinchasi",
    },
    footer: {
      bio: "",
      explore: "Bo'limlar",
      contact: "Aloqa",
      home: "Bosh sahifa",
      blog: "Blog",
      projects: "Loyihalar",
      rightsReserved: "Barcha huquqlar himoyalangan.",
    },
    notFound: {
      title: "Sahifa topilmadi",
      subtitle: "Bu sahifa yo'q yoki manzili o'zgargan.",
      backHome: "Bosh sahifaga qaytish",
    },
  },
  ru: {
    nav: {
      about: "Обо мне",
      blog: "Блог",
      services: "Услуги",
      projects: "Проекты",
      toggleTheme: "Сменить тему",
      menuOpen: "Открыть меню",
      menuClose: "Закрыть меню",
      selectLanguage: "Выберите язык",
    },
    hero: {
      name: "Шохруз Исроилов",
      role: "IT и маркетинг для бизнеса",
      past: "Специалист по SEO-маркетингу, в прошлом веб-разработчик",
      offer: "Делаю проект полностью: от кода до SEO-маркетинга. С AI это в 2 раза быстрее и в 2 раза дешевле.",
      readBlog: "Читать блог",
      seeServices: "Посмотреть услуги",
      contact: "Написать в Telegram",
    },
    services: {
      title: "Сделать сайт мало: клиенты сами не придут",
      text: "Ваш бренд или бизнес должны находить в Google и в AI-поиске, например в ChatGPT. Именно этим я и занимаюсь.",
      demo: {
        label: "Клиент ищет",
        google: "Google",
        ai: "AI-поиск",
        query: "мебель на заказ ташкент",
        question: "Где в Ташкенте заказать мебель?",
        you: "Ваш бизнес",
        url: "vash-sayt.uz",
        answer: "Напишите в «Ваш бизнес», они делают мебель на заказ.",
        note: "Это пример. Цель: чтобы клиент находил вас, когда ищет.",
      },
      listTitle: "Что я делаю",
      more: "Подробнее об услугах",
      groups: [
        {
          title: "IT",
          items: [
            { title: "Веб-разработка", text: "Делаю для бизнеса сайты и веб-приложения: пишу код и запускаю." },
            { title: "Мобильные приложения", text: "Делаю приложения для Android и iOS." },
            { title: "Telegram-боты и Mini App", text: "Пишу ботов и Mini App, где клиент заказывает или получает ответ, не выходя из Telegram." },
            { title: "Веб-дизайн и UI/UX", text: "Рисую страницы и располагаю всё так, чтобы человек быстро находил нужное." },
            { title: "AI и автоматизация", text: "Передаю AI работу, которую каждый день делают вручную. Если нужно, пишу AI-программу под ваш бизнес." },
            { title: "Cloud и инфраструктура", text: "Настраиваю сервер, домен и хостинг и вывожу проект в интернет." },
            { title: "IT-консалтинг", text: "До начала работы советую, что вам нужно и с чего начать." },
          ],
        },
        {
          title: "Маркетинг",
          items: [
            { title: "SEO и GEO", text: "Работаю над тем, чтобы клиент находил вас и в Google, и в ответах ChatGPT." },
            { title: "Digital-маркетинг", text: "Работаю над тем, чтобы о вашем бизнесе узнавали в интернете и приходили новые клиенты." },
          ],
        },
      ],
    },
    servicesPage: {
      title: "Услуги",
      text: "Сам делаю для вашего бизнеса то, что нужно в IT и маркетинге.",
    },
    about: {
      title: "Обо мне",
      story: [
        "Меня зовут Шохруз Исроилов. Делаю для бизнеса IT и маркетинг: пишу сайты, передаю AI ручную работу и работаю над тем, чтобы клиенты находили вас в Google.",
        "Раньше я работал веб-разработчиком: сначала на фрилансе, потом в двух компаниях в Ташкенте. Поэтому и код сайта, и его SEO делаю сам.",
        "Сейчас работаю и над своим проектом KirilLotin.uz. О том, чему научился, пишу в блоге и в Telegram-канале.",
      ],
      workTitle: "Где я работал",
      jobs: [
        { period: "Сейчас", name: "Работаю на себя", role: "IT и маркетинг", text: "Делаю для бизнеса сайты, автоматизацию и SEO. Развиваю KirilLotin.uz." },
        { period: "июль – сентябрь 2026", name: "Smart Ware", role: "Веб-разработчик, Ташкент", text: "" },
        { period: "июль 2025 – июнь 2026", name: "IT Investments Center", role: "Веб-разработчик, Ташкент", text: "Писал фронтенд сайтов, учебной платформы, стриминга и админ-панелей. Сдали больше 5 проектов." },
        { period: "июнь 2023 – июнь 2025", name: "Фриланс", role: "Веб-разработчик, удалённо", text: "Делал сайты и приложения на React, Next.js и Node.js." },
      ],
      educationTitle: "Образование",
      education: [
        { period: "2021 – 2025", name: "Ташкентский университет информационных технологий (ТУИТ)", role: "Программная инженерия, бакалавр", text: "" },
        { period: "2022 – 2023", name: "Open Web Academy", role: "Курс фронтенд-разработки", text: "" },
      ],
    },
    work: {
      title: "Всё делаю сам",
      text: "И код, и маркетинг делает один человек. Если есть вопрос, вы задаёте его тому, кто делает работу.",
      steps: [
        { title: "Вы пишете", text: "Рассказываете в Telegram о бизнесе и о том, что вам нужно." },
        { title: "Договариваемся", text: "До начала работы решаем, что делаем, в какие сроки и за какую цену." },
        { title: "Делаю", text: "По ходу работы показываю, что уже готово." },
      ],
    },
    contact: {
      title: "Есть проект?",
      text: "Коротко напишите в Telegram: чем занимается ваш бизнес и что вам нужно, сайт или маркетинг. Отвечаю сам.",
    },
    latestPosts: {
      title: "Последние статьи",
      subtitle: "Свежие публикации из блога",
      viewAll: "Смотреть все",
    },
    blog: {
      title: "Блог",
      subtitle: "",
      noPosts: "Пока нет статей. Заходите позже.",
      telegramTitle: "Telegram-канал",
      telegramDesc: "Читайте мои свежие статьи первыми на канале",
      telegramChannelName: "@shohruzisroilov",
      telegramDescEnd: ".",
      joinChannel: "Подписаться на канал",
      breadcrumb: "Блог",
      previous: "Предыдущая",
      next: "Следующая",
      allPosts: "Все статьи",
      foundMistake: "Нашли ошибку или есть мысли? Напишите:",
    },
    projects: {
      title: "Проекты",
      founder: "Проекты, где я основатель",
      clients: "Сделал для клиентов",
      company: "Проекты компаний, в которых я участвовал",
      text: "Бесплатный сайт, который переводит узбекский текст с кириллицы на латиницу и обратно. Первую версию я написал в марте 2026 года и до сих пор над ним работаю.",
      features: [
        "Переводит и файлы Word, Excel и PowerPoint",
        "Есть новый латинский алфавит (Ö, Ğ, Ş, Ç)",
        "На сайте текст и файлы никуда не отправляются",
      ],
      visit: "Открыть сайт",
      more: "Подробнее о проекте",
      bot: "Telegram-бот",
      imageAlt: "Главная страница KirilLotin.uz: слева текст на кириллице, справа на латинице",
    },
    footer: {
      bio: "",
      explore: "Разделы",
      contact: "Контакты",
      home: "Главная",
      blog: "Блог",
      projects: "Проекты",
      rightsReserved: "Все права защищены.",
    },
    notFound: {
      title: "Страница не найдена",
      subtitle: "Такой страницы нет или её адрес изменился.",
      backHome: "На главную",
    },
  },
  en: {
    nav: {
      about: "About",
      blog: "Blog",
      services: "Services",
      projects: "Projects",
      toggleTheme: "Toggle theme",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      selectLanguage: "Select language",
    },
    hero: {
      name: "Shohruz Isroilov",
      role: "IT and marketing for businesses",
      past: "SEO marketing specialist, ex web developer",
      offer: "I take your project all the way, from code to SEO marketing. With AI it's 2x faster and costs half as much.",
      readBlog: "Read the blog",
      seeServices: "See services",
      contact: "Message me on Telegram",
    },
    services: {
      title: "A website alone won't bring you clients",
      text: "People need to find your brand or business on Google and in AI search like ChatGPT. That's what I work on.",
      demo: {
        label: "A client is searching",
        google: "Google",
        ai: "AI search",
        query: "custom furniture tashkent",
        question: "Where can I order furniture in Tashkent?",
        you: "Your business",
        url: "your-site.uz",
        answer: "Try “Your business”, they make furniture to order.",
        note: "This is an example. The goal: clients see you when they search.",
      },
      listTitle: "What I do",
      more: "More about the services",
      groups: [
        {
          title: "IT",
          items: [
            { title: "Web development", text: "I build websites and web apps for your business: I write the code and launch them." },
            { title: "Mobile development", text: "I build apps for Android and iOS." },
            { title: "Telegram bots and Mini Apps", text: "I build bots and Mini Apps where clients order or get answers without leaving Telegram." },
            { title: "Web design and UI/UX", text: "I design the pages and lay them out so people quickly find what they need." },
            { title: "AI and automation", text: "I hand the work you do by hand every day over to AI. If you need it, I build an AI tool for your business." },
            { title: "Cloud and infrastructure", text: "I set up the server, domain and hosting and put your project online." },
            { title: "IT consulting", text: "Before any work starts, I advise you on what you need and where to begin." },
          ],
        },
        {
          title: "Marketing",
          items: [
            { title: "SEO and GEO", text: "I work on clients finding you both on Google and in ChatGPT's answers." },
            { title: "Digital marketing", text: "I work on getting your business known online and bringing in new clients." },
          ],
        },
      ],
    },
    servicesPage: {
      title: "Services",
      text: "I do the IT and marketing work your business needs, myself.",
    },
    about: {
      title: "About me",
      story: [
        "I'm Shohruz Isroilov. I do IT and marketing for businesses: I build websites, hand manual work over to AI, and work on getting you found on Google.",
        "I used to be a web developer, first freelancing and then at two companies in Tashkent. That's why I do both the code and the SEO of a site myself.",
        "I'm also working on my own project, KirilLotin.uz. I write about what I learn on the blog and in my Telegram channel.",
      ],
      workTitle: "Where I've worked",
      jobs: [
        { period: "Now", name: "Working for myself", role: "IT and marketing", text: "I do websites, automation and SEO for businesses, and I'm growing KirilLotin.uz." },
        { period: "Jul – Sep 2026", name: "Smart Ware", role: "Web developer, Tashkent", text: "" },
        { period: "Jul 2025 – Jun 2026", name: "IT Investments Center", role: "Web developer, Tashkent", text: "I wrote the frontend of websites, a learning platform, streaming and admin panels. We delivered more than 5 projects." },
        { period: "Jun 2023 – Jun 2025", name: "Freelance", role: "Web developer, remote", text: "I built websites and apps with React, Next.js and Node.js." },
      ],
      educationTitle: "Education",
      education: [
        { period: "2021 – 2025", name: "Tashkent University of Information Technologies (TUIT)", role: "Software Engineering, bachelor's degree", text: "" },
        { period: "2022 – 2023", name: "Open Web Academy", role: "Frontend development course", text: "" },
      ],
    },
    work: {
      title: "I do all the work myself",
      text: "One person does both the code and the marketing. When you have a question, you ask the person doing the work.",
      steps: [
        { title: "You write", text: "Tell me on Telegram about your business and what you need." },
        { title: "We agree", text: "We settle what gets done, by when and for how much before I start." },
        { title: "I build", text: "I show you the finished parts as I go." },
      ],
    },
    contact: {
      title: "Have a project?",
      text: "Send me a short message on Telegram: what your business does and what you need, a website or marketing. I reply myself.",
    },
    latestPosts: {
      title: "Latest posts",
      subtitle: "Recent writing from the blog",
      viewAll: "View all",
    },
    blog: {
      title: "Blog",
      subtitle: "",
      noPosts: "No posts yet. Check back soon.",
      telegramTitle: "Telegram Channel",
      telegramDesc: "Get my latest articles first on",
      telegramChannelName: "@shohruzisroilov",
      telegramDescEnd: ".",
      joinChannel: "Join channel",
      breadcrumb: "Blog",
      previous: "Previous",
      next: "Next",
      allPosts: "All posts",
      foundMistake: "Found a mistake or have a thought? Write to me:",
    },
    projects: {
      title: "Projects",
      founder: "Projects I founded",
      clients: "Built for clients",
      company: "Company projects I worked on",
      text: "A free website that converts Uzbek text from Cyrillic to Latin and back. I wrote the first version in March 2026 and I'm still working on it.",
      features: [
        "Converts Word, Excel and PowerPoint files too",
        "Supports the new Latin alphabet (Ö, Ğ, Ş, Ç)",
        "On the site, your text and files aren't sent anywhere",
      ],
      visit: "Open the site",
      more: "More about the project",
      bot: "Telegram bot",
      imageAlt: "KirilLotin.uz home page: Cyrillic text on the left, Latin on the right",
    },
    footer: {
      bio: "",
      explore: "Explore",
      contact: "Contact",
      home: "Home",
      blog: "Blog",
      projects: "Projects",
      rightsReserved: "All rights reserved.",
    },
    notFound: {
      title: "Page not found",
      subtitle: "The page you're looking for doesn't exist or has been moved.",
      backHome: "Back to home",
    },
  },
};

const dateLocales = {
  uz,
  ru,
  en: enUS,
};

// Components pass the English order; these are the same dates as Uzbek and Russian write them.
const datePatterns: Partial<Record<Language, Record<string, string>>> = {
  uz: {
    "MMMM d, yyyy": "yyyy-'yil' d-MMMM",
    "MMM d, yyyy": "yyyy-'yil' d-MMMM",
    "MMM d": "d-MMMM",
  },
  ru: {
    "MMMM": "LLLL",
    "MMMM d, yyyy": "d MMMM yyyy",
    "MMM d, yyyy": "d MMMM yyyy",
    "MMM d": "d MMMM",
  },
};

export function formatDate(
  date: Date | string | number,
  formatStr: string,
  lang: Language = "uz"
): string {
  const d = new Date(date);
  if (isNaN(d.getTime())) return "";
  const pattern = datePatterns[lang]?.[formatStr] ?? formatStr;
  const text = formatFns(d, pattern, { locale: dateLocales[lang] || uz });
  // date-fns capitalises Uzbek months; inside a date they are lowercase.
  return lang === "uz" && pattern.includes("d-") ? text.toLowerCase() : text;
}
