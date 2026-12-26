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
      groups: [
        {
          title: "IT",
          items: [
            { title: "Sayt", text: "Loyihangiz kodini yozaman va saytni ishga tushiraman." },
            { title: "Avtomatlashtirish", text: "Har kuni qo'lda qilinadigan ishlarni AI'ga o'tkazaman. Kerak bo'lsa, biznesingizga mos AI dastur yozib beraman." },
          ],
        },
        {
          title: "Marketing",
          items: [
            { title: "SEO marketing", text: "Mijoz Google'da qidirganda sizni topishi uchun saytingiz ustida ishlayman." },
            { title: "AI qidiruv", text: "Odamlar ChatGPT'dan so'raganda ham sizning nomingiz chiqishi ustida ishlayman." },
          ],
        },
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
      groups: [
        {
          title: "IT",
          items: [
            { title: "Сайт", text: "Пишу код проекта и запускаю сайт." },
            { title: "Автоматизация", text: "Передаю AI работу, которую каждый день делают вручную. Если нужно, пишу AI-программу под ваш бизнес." },
          ],
        },
        {
          title: "Маркетинг",
          items: [
            { title: "SEO-маркетинг", text: "Работаю над тем, чтобы клиенты находили вас, когда ищут в Google." },
            { title: "AI-поиск", text: "Работаю над тем, чтобы ваше имя звучало и в ответах ChatGPT." },
          ],
        },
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
      groups: [
        {
          title: "IT",
          items: [
            { title: "Website", text: "I write the code for your project and launch the site." },
            { title: "Automation", text: "I hand the work you do by hand every day over to AI. If you need it, I build an AI tool for your business." },
          ],
        },
        {
          title: "Marketing",
          items: [
            { title: "SEO marketing", text: "I work on your site so clients find you when they search on Google." },
            { title: "AI search", text: "I work on getting your name into ChatGPT's answers too." },
          ],
        },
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
