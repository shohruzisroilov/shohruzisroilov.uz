import { format as formatFns } from "date-fns";
import { uz as uzLocale, ru as ruLocale, enUS } from "date-fns/locale";
import type { Script } from "@/lib/kirillotin/converter";
import { SKILLS } from "@/lib/profile";

export type Language = "uz" | "ru" | "en";

export const LANGUAGES: { code: Language; label: string; short: string }[] = [
  { code: "uz", label: "O‘zbekcha", short: "O‘z" },
  { code: "ru", label: "Русский", short: "Ру" },
  { code: "en", label: "English", short: "En" },
];

/** A row of a ruled list: name on the left, text next to it, a short note on the right. */
export interface Row {
  title: string;
  text?: string;
  note?: string;
}

export type Topic = "seo" | "ai" | "growth";

// Text between asterisks is set in the accent colour: one word per heading at most.
interface Copy {
  nav: {
    blog: string;
    project: string;
    about: string;
    links: string;
    theme: string;
    menuOpen: string;
    menuClose: string;
    language: string;
    skip: string;
  };
  hero: { lead: string; blog: string; channel: string; photoAlt: string };
  minutes: (n: number) => string;
  project: {
    title: string;
    intro: string;
    inputLabel: string;
    outputLabel: string;
    scripts: Record<Script, string>;
    placeholder: string;
    sample: string;
    clear: string;
    visit: string;
    more: string;
    facts: Row[];
    page: {
      title: string;
      lead: string;
      doesTitle: string;
      does: Row[];
      seoTitle: string;
      seo: Row[];
      detailsTitle: string;
      details: Row[];
    };
  };
  topics: { title: string; items: Record<Topic, { title: string; text: string }> };
  channel: { title: string; all: string };
  work: { title: string; more: string; rows: Row[] };
  contact: { title: string; text: string; action: string };
  about: {
    title: string;
    lead: string;
    story: string[];
    educationTitle: string;
    education: Row[];
    toolsTitle: string;
    tools: Row[];
    skillsTitle: string;
    skills: Row[];
    languagesTitle: string;
    languages: Row[];
  };
  blog: {
    title: string;
    lead: string;
    latest: string;
    all: string;
    empty: string;
    previous: string;
    next: string;
    mistake: string;
  };
  links: { title: string; site: string; share: string; copied: string };
  notFound: { title: string; text: string; home: string; blog: string };
}

export const translations: Record<Language, Copy> = {
  uz: {
    nav: {
      blog: "Blog",
      project: "Loyiha",
      about: "Men haqimda",
      links: "Havolalar",
      theme: "Yorug‘ yoki to‘q ko‘rinish",
      menuOpen: "Menyuni ochish",
      menuClose: "Menyuni yopish",
      language: "Tilni tanlang",
      skip: "Asosiy qismga o‘tish",
    },
    hero: {
      lead: "SEO mutaxassisiman. AI va shaxsiy rivojlanish haqida ham yozaman: avval o‘zim sinab ko‘raman, keyin yozaman.",
      blog: "Blogni o‘qish",
      channel: "Telegram kanal",
      photoAlt: "Shohruz Isroilov",
    },
    minutes: (n) => `${n} daqiqa`,
    project: {
      title: "Kirillcha yozing, *lotincha* chiqadi",
      intro: "Bu mening loyiham, KirilLotin.uz. Hozir shuning ustida ishlayapman. Shu yerning o‘zida sinab ko‘ring.",
      inputLabel: "Kirillcha yoki lotincha matn yozing",
      outputLabel: "O‘girilgani",
      scripts: { cyrillic: "Kirill", "latin-old": "Lotin", "latin-new": "Yangi lotin" },
      placeholder: "Matnni shu yerga yozing",
      sample: "Ўзбекча матнни шу ерга ёзинг",
      clear: "Tozalash",
      visit: "Saytni ochish",
      more: "Loyiha haqida",
      facts: [
        { title: "Matn", text: "Kirill, lotin va yangi lotin. Qaysi alifboligini sayt o‘zi ajratadi." },
        { title: "Fayl", text: "Word, Excel va PowerPoint jadval va rasmlari bilan o‘giriladi." },
        { title: "Telegram bot", text: "Matn va fayllarni botning o‘zida ham o‘girsa bo‘ladi." },
        { title: "Maxfiylik", text: "Saytda matn va fayl hech qayerga yuborilmaydi." },
      ],
      page: {
        title: "KirilLotin.uz",
        lead: "O‘zbekcha matn va fayllarni kirilldan lotinga, lotindan kirillga o‘giradigan bepul sayt. G‘oyasi, kodi, maqolalari va SEO’si o‘zimniki.",
        doesTitle: "Nimalarni o‘giradi",
        does: [
          { title: "Matn", text: "Yozishingiz bilan o‘giriladi. 2027-yildan kiradigan yangi lotin alifbosi ham bor." },
          { title: "Fayl", text: "Word, Excel, PowerPoint va TXT. Jadval va rasmlar joyida qoladi." },
          { title: "Ism-familiya", text: "Ismingiz lotinda qanday yozilishini ko‘rsatadi." },
          { title: "Telegram bot", text: "Matn va fayllarni @kirillotinuz_bot ham o‘girib beradi." },
        ],
        seoTitle: "SEO uchun nima qilganman",
        seo: [
          {
            title: "Har bir qidiruvga alohida sahifa",
            text: "Word, Excel, ism-familiya, klaviatura, yangi alifbo. Odam nimani qidirsa, o‘sha sahifa ochiladi.",
          },
          {
            title: "To‘rt til",
            text: "O‘zbekcha lotin, o‘zbekcha kirill, rus va ingliz versiyalari hreflang bilan bog‘langan.",
          },
          { title: "Maqolalar", text: "Alifbo va imlo haqida odamlar ko‘p so‘raydigan savollarga javob yozaman." },
          { title: "Strukturali ma’lumotlar", text: "Qidiruv tizimi sahifa nima haqidaligini aniq tushunadi." },
        ],
        detailsTitle: "Qisqacha",
        details: [
          { title: "Boshlangan", text: "2026-yil mart" },
          { title: "Holati", text: "Ishlab turibdi" },
          { title: "Texnologiya", text: "Next.js, React, TypeScript" },
          { title: "Narxi", text: "Bepul, ro‘yxatdan o‘tish shart emas" },
        ],
      },
    },
    topics: {
      title: "Nima haqida yozaman",
      items: {
        seo: {
          title: "SEO",
          text: "Sayt Google va Yandex’da qanday topiladi. Hammasini avval KirilLotin.uz’da sinayman.",
        },
        ai: {
          title: "Sun’iy intellekt",
          text: "Claude, ChatGPT va boshqa vositalarni har kuni ishlataman. Qaysi biri nimaga yarashini yozaman.",
        },
        growth: {
          title: "Shaxsiy rivojlanish",
          text: "Odatlar, diqqat va o‘rganish haqida o‘zim chiqargan xulosalar.",
        },
      },
    },
    channel: { title: "Kanaldan", all: "Kanalni ochish" },
    work: {
      title: "Tajriba",
      more: "Men haqimda to‘liqroq",
      rows: [
        { title: "O‘z loyihalarim", text: "SEO mutaxassisi", note: "hozir" },
        { title: "Smart Ware", text: "Veb-dasturchi", note: "2026" },
        { title: "IT Investments Center", text: "Veb-dasturchi", note: "2025 – 2026" },
        { title: "Frilans", text: "Veb-dasturchi", note: "2023 – 2025" },
      ],
    },
    contact: {
      title: "Telegramda yozing",
      text: "Ish, SEO yoki shunchaki savol bo‘lsa ham.",
      action: "Xabar yozish",
    },
    about: {
      title: "Men haqimda",
      lead: "Oldin sayt yasardim, endi ularni qidiruvda topiladigan qilaman",
      story: [
        "Ismim Shohruz Isroilov. 2021-yildan beri IT sohasidaman: TATU’da dasturiy injiniringni o‘qidim, frilansda va IT kompaniyalarda veb-dasturchi bo‘lib ishladim.",
        "Hozir SEO bilan shug‘ullanaman. Kod yozganim uchun saytdagi xatoni faqat ko‘rsatib qo‘ymayman, o‘zim tuzataman.",
        "O‘rganganimni avval o‘z loyiham KirilLotin.uz’da sinayman. Uning kodini ham, maqolalarini ham o‘zim yozganman.",
        "Chiqargan xulosalarimni blogda va Telegram kanalimda yozib boraman.",
      ],
      educationTitle: "Ta’lim",
      education: [
        {
          title: "TATU",
          text: "Toshkent axborot texnologiyalari universiteti. Dasturiy injiniring, bakalavr",
          note: "2021 – 2025",
        },
        { title: "Open Web Academy", text: "Frontend dasturlash kursi", note: "2022 – 2023" },
      ],
      toolsTitle: "Nimalarni ishlataman",
      tools: [
        { title: "Claude", text: "Loyihalar va matnlar uchun. Asosiy yordamchim" },
        { title: "ChatGPT", text: "Matn va rasmlar uchun" },
        { title: "Antigravity", text: "Claude limiti tugab qolganda" },
        { title: "Google Flow", text: "Video uchun" },
      ],
      skillsTitle: "Ko‘nikmalar",
      skills: [
        { title: "SEO", text: "Texnik SEO, kalit so‘zlar, kontent, strukturali ma’lumotlar, hreflang, IndexNow" },
        { title: "Frontend", text: SKILLS.frontend },
        { title: "Backend", text: SKILLS.backend },
        { title: "Server", text: SKILLS.server },
      ],
      languagesTitle: "Tillar",
      languages: [
        { title: "O‘zbek", text: "Ona tilim" },
        { title: "Ingliz", text: "Ish uchun yetarli" },
        { title: "Rus", text: "Boshlang‘ich" },
      ],
    },
    blog: {
      title: "Blog",
      lead: "O‘rganganlarim va o‘zim chiqargan xulosalar.",
      latest: "Oxirgi maqolalar",
      all: "Hamma maqolalar",
      empty: "Hali maqola yo‘q. Qisqa fikrlarni Telegram kanalda yozib turaman.",
      previous: "Oldingi maqola",
      next: "Keyingi maqola",
      mistake: "Xato topdingizmi yoki fikringiz bormi? Yozing:",
    },
    links: { title: "Havolalar", site: "Sayt va blog", share: "Sahifani ulashish", copied: "Havola nusxalandi" },
    notFound: {
      title: "Bunday sahifa yo‘q",
      text: "Manzil noto‘g‘ri yozilgan yoki sahifa olib tashlangan.",
      home: "Bosh sahifa",
      blog: "Blogni o‘qish",
    },
  },

  ru: {
    nav: {
      blog: "Блог",
      project: "Проект",
      about: "Обо мне",
      links: "Ссылки",
      theme: "Светлая или тёмная тема",
      menuOpen: "Открыть меню",
      menuClose: "Закрыть меню",
      language: "Выберите язык",
      skip: "Перейти к содержанию",
    },
    hero: {
      lead: "Я SEO-специалист. Ещё пишу об AI и личном развитии: сначала пробую сам, потом рассказываю.",
      blog: "Читать блог",
      channel: "Telegram-канал",
      photoAlt: "Шохруз Исроилов",
    },
    minutes: (n) => `${n} мин`,
    project: {
      title: "Пишете кириллицей, получаете *латиницу*",
      intro: "Это мой проект KirilLotin.uz, сейчас я работаю над ним. Узбекский текст можно перевести прямо здесь.",
      inputLabel: "Введите узбекский текст кириллицей или латиницей",
      outputLabel: "Результат",
      scripts: { cyrillic: "Кириллица", "latin-old": "Латиница", "latin-new": "Новая латиница" },
      placeholder: "Введите текст",
      sample: "Ўзбекча матнни шу ерга ёзинг",
      clear: "Очистить",
      visit: "Открыть сайт",
      more: "О проекте",
      facts: [
        { title: "Текст", text: "Кириллица, латиница и новая латиница. Алфавит сайт определяет сам." },
        { title: "Файлы", text: "Word, Excel и PowerPoint сохраняют таблицы и картинки." },
        { title: "Telegram-бот", text: "Текст и файлы можно перевести и в боте." },
        { title: "Приватность", text: "На сайте текст и файлы никуда не отправляются." },
      ],
      page: {
        title: "KirilLotin.uz",
        lead: "Бесплатный сайт, который переводит узбекский текст и файлы между кириллицей и латиницей. Идея, код, статьи и SEO мои.",
        doesTitle: "Что он переводит",
        does: [
          { title: "Текст", text: "Перевод появляется сразу. Есть и новый латинский алфавит, который вводят с 2027 года." },
          { title: "Файлы", text: "Word, Excel, PowerPoint и TXT. Таблицы и картинки остаются на месте." },
          { title: "Имя и фамилия", text: "Показывает, как имя пишется латиницей." },
          { title: "Telegram-бот", text: "Текст и файлы переводит и @kirillotinuz_bot." },
        ],
        seoTitle: "Что я сделал для SEO",
        seo: [
          {
            title: "Отдельная страница под каждый запрос",
            text: "Word, Excel, имя и фамилия, клавиатура, новый алфавит. Человек сразу попадает на то, что искал.",
          },
          {
            title: "Четыре языка",
            text: "Узбекский на латинице и кириллице, русский и английский связаны через hreflang.",
          },
          { title: "Статьи", text: "Отвечаю на частые вопросы об узбекском алфавите и правописании." },
          { title: "Структурированные данные", text: "Поисковик точно понимает, о чём страница." },
        ],
        detailsTitle: "Коротко",
        details: [
          { title: "Начало", text: "Март 2026" },
          { title: "Статус", text: "Работает" },
          { title: "Технологии", text: "Next.js, React, TypeScript" },
          { title: "Цена", text: "Бесплатно, без регистрации" },
        ],
      },
    },
    topics: {
      title: "О чём я пишу",
      items: {
        seo: { title: "SEO", text: "Как сайты находят в Google и Яндексе. Всё сначала проверяю на KirilLotin.uz." },
        ai: {
          title: "Искусственный интеллект",
          text: "Каждый день пользуюсь Claude, ChatGPT и другими инструментами. Пишу, какой для чего подходит.",
        },
        growth: { title: "Личное развитие", text: "Мои выводы о привычках, внимании и учёбе." },
      },
    },
    channel: { title: "Из канала", all: "Открыть канал" },
    work: {
      title: "Опыт",
      more: "Подробнее обо мне",
      rows: [
        { title: "Собственные проекты", text: "SEO-специалист", note: "сейчас" },
        { title: "Smart Ware", text: "Веб-разработчик", note: "2026" },
        { title: "IT Investments Center", text: "Веб-разработчик", note: "2025 – 2026" },
        { title: "Фриланс", text: "Веб-разработчик", note: "2023 – 2025" },
      ],
    },
    contact: {
      title: "Напишите в Telegram",
      text: "По работе, по SEO или просто с вопросом.",
      action: "Написать сообщение",
    },
    about: {
      title: "Обо мне",
      lead: "Раньше делал сайты, теперь делаю так, чтобы их находили",
      story: [
        "Меня зовут Шохруз Исроилов. Я в IT с 2021 года: изучал программную инженерию в ТУИТ, работал веб-разработчиком на фрилансе и в IT-компаниях.",
        "Сейчас занимаюсь SEO. Я умею писать код, поэтому не просто нахожу ошибку на сайте, а сам её исправляю.",
        "Всё новое сначала проверяю на своём проекте KirilLotin.uz. И код, и статьи там написал сам.",
        "Выводы записываю в блоге и в Telegram-канале.",
      ],
      educationTitle: "Образование",
      education: [
        {
          title: "ТУИТ",
          text: "Ташкентский университет информационных технологий. Программная инженерия, бакалавр",
          note: "2021 – 2025",
        },
        { title: "Open Web Academy", text: "Курс фронтенд-разработки", note: "2022 – 2023" },
      ],
      toolsTitle: "Чем я пользуюсь",
      tools: [
        { title: "Claude", text: "Для проектов и текстов. Мой основной помощник" },
        { title: "ChatGPT", text: "Для текстов и картинок" },
        { title: "Antigravity", text: "Когда заканчивается лимит Claude" },
        { title: "Google Flow", text: "Для видео" },
      ],
      skillsTitle: "Навыки",
      skills: [
        { title: "SEO", text: "Техническое SEO, ключевые слова, контент, структурированные данные, hreflang, IndexNow" },
        { title: "Фронтенд", text: SKILLS.frontend },
        { title: "Бэкенд", text: SKILLS.backend },
        { title: "Сервер", text: SKILLS.server },
      ],
      languagesTitle: "Языки",
      languages: [
        { title: "Узбекский", text: "Родной" },
        { title: "Английский", text: "Рабочий" },
        { title: "Русский", text: "Начальный" },
      ],
    },
    blog: {
      title: "Блог",
      lead: "Чему я учусь и к каким выводам прихожу. Статьи на узбекском.",
      latest: "Последние статьи",
      all: "Все статьи",
      empty: "Статей пока нет. Короткие мысли пишу в Telegram-канале.",
      previous: "Предыдущая статья",
      next: "Следующая статья",
      mistake: "Нашли ошибку или есть что сказать? Напишите:",
    },
    links: { title: "Ссылки", site: "Сайт и блог", share: "Поделиться страницей", copied: "Ссылка скопирована" },
    notFound: {
      title: "Такой страницы нет",
      text: "Адрес введён с ошибкой, или страницу убрали.",
      home: "На главную",
      blog: "Читать блог",
    },
  },

  en: {
    nav: {
      blog: "Blog",
      project: "Project",
      about: "About me",
      links: "Links",
      theme: "Light or dark theme",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      language: "Choose a language",
      skip: "Skip to content",
    },
    hero: {
      lead: "I’m an SEO specialist. I also write about AI and personal growth: I try things myself first, then write about them.",
      blog: "Read the blog",
      channel: "Telegram channel",
      photoAlt: "Shohruz Isroilov",
    },
    minutes: (n) => `${n} min`,
    project: {
      title: "Type in Cyrillic, get it in *Latin*",
      intro: "This is KirilLotin.uz, the project I’m working on now. You can convert Uzbek text right here.",
      inputLabel: "Type Uzbek text in Cyrillic or Latin",
      outputLabel: "Converted text",
      scripts: { cyrillic: "Cyrillic", "latin-old": "Latin", "latin-new": "New Latin" },
      placeholder: "Type your text here",
      sample: "Ўзбекча матнни шу ерга ёзинг",
      clear: "Clear",
      visit: "Open the site",
      more: "About the project",
      facts: [
        { title: "Text", text: "Cyrillic, Latin and the new Latin alphabet. The site detects which one you typed." },
        { title: "Files", text: "Word, Excel and PowerPoint keep their tables and images." },
        { title: "Telegram bot", text: "The bot converts text and files too." },
        { title: "Privacy", text: "On the site, text and files are not sent anywhere." },
      ],
      page: {
        title: "KirilLotin.uz",
        lead: "A free site that converts Uzbek text and files between Cyrillic and Latin. The idea, code, articles and SEO are mine.",
        doesTitle: "What it converts",
        does: [
          { title: "Text", text: "Converted as you type, including the new Latin alphabet that starts in 2027." },
          { title: "Files", text: "Word, Excel, PowerPoint and TXT. Tables and images stay in place." },
          { title: "Names", text: "Shows how a name is spelled in Latin." },
          { title: "Telegram bot", text: "@kirillotinuz_bot converts text and files too." },
        ],
        seoTitle: "What I did for SEO",
        seo: [
          {
            title: "A separate page for each search",
            text: "Word, Excel, names, keyboard, the new alphabet. People land on exactly what they searched for.",
          },
          { title: "Four languages", text: "Uzbek in Latin and Cyrillic, Russian and English, linked with hreflang." },
          { title: "Articles", text: "Answers to common questions about the Uzbek alphabet and spelling." },
          { title: "Structured data", text: "Search engines can tell exactly what each page is about." },
        ],
        detailsTitle: "In short",
        details: [
          { title: "Started", text: "March 2026" },
          { title: "Status", text: "Live" },
          { title: "Built with", text: "Next.js, React, TypeScript" },
          { title: "Price", text: "Free, no sign-up" },
        ],
      },
    },
    topics: {
      title: "What I write about",
      items: {
        seo: { title: "SEO", text: "How sites get found on Google and Yandex. I test everything on KirilLotin.uz first." },
        ai: {
          title: "Artificial intelligence",
          text: "I use Claude, ChatGPT and other tools every day, and write about what each one is good for.",
        },
        growth: { title: "Personal growth", text: "My own conclusions about habits, focus and learning." },
      },
    },
    channel: { title: "From the channel", all: "Open the channel" },
    work: {
      title: "Experience",
      more: "More about me",
      rows: [
        { title: "My own projects", text: "SEO specialist", note: "now" },
        { title: "Smart Ware", text: "Web developer", note: "2026" },
        { title: "IT Investments Center", text: "Web developer", note: "2025 – 2026" },
        { title: "Freelance", text: "Web developer", note: "2023 – 2025" },
      ],
    },
    contact: {
      title: "Message me on Telegram",
      text: "About work, SEO or just a question.",
      action: "Write a message",
    },
    about: {
      title: "About me",
      lead: "I used to build websites, now I help people find them",
      story: [
        "I’m Shohruz Isroilov. I’ve been in IT since 2021: I studied software engineering at TUIT, then worked as a web developer, freelance and at IT companies.",
        "Now I do SEO. I can write code, so I don’t just point at a problem on a site, I fix it.",
        "I try new things on my own project first. I wrote both the code and the articles on KirilLotin.uz.",
        "I write down what I learn on the blog and in my Telegram channel.",
      ],
      educationTitle: "Education",
      education: [
        {
          title: "TUIT",
          text: "Tashkent University of Information Technologies. Software Engineering, bachelor’s degree",
          note: "2021 – 2025",
        },
        { title: "Open Web Academy", text: "Frontend development course", note: "2022 – 2023" },
      ],
      toolsTitle: "What I use",
      tools: [
        { title: "Claude", text: "For projects and writing. My main helper" },
        { title: "ChatGPT", text: "For writing and images" },
        { title: "Antigravity", text: "When my Claude limit runs out" },
        { title: "Google Flow", text: "For video" },
      ],
      skillsTitle: "Skills",
      skills: [
        { title: "SEO", text: "Technical SEO, keywords, content, structured data, hreflang, IndexNow" },
        { title: "Frontend", text: SKILLS.frontend },
        { title: "Backend", text: SKILLS.backend },
        { title: "Server", text: SKILLS.server },
      ],
      languagesTitle: "Languages",
      languages: [
        { title: "Uzbek", text: "Native" },
        { title: "English", text: "Working level" },
        { title: "Russian", text: "Beginner" },
      ],
    },
    blog: {
      title: "Blog",
      lead: "What I learn and the conclusions I reach. Posts are in Uzbek.",
      latest: "Latest posts",
      all: "All posts",
      empty: "No posts yet. I write short thoughts in the Telegram channel.",
      previous: "Previous post",
      next: "Next post",
      mistake: "Found a mistake or have a thought? Write to",
    },
    links: { title: "Links", site: "Site and blog", share: "Share this page", copied: "Link copied" },
    notFound: {
      title: "This page doesn’t exist",
      text: "The address is wrong, or the page was removed.",
      home: "Home",
      blog: "Read the blog",
    },
  },
};

export function formatDate(date: Date | string | number, lang: Language = "uz"): string {
  const d = new Date(date);
  if (isNaN(d.getTime())) return "";
  // date-fns capitalises Uzbek months; in a date they are lower case.
  if (lang === "uz") return formatFns(d, "yyyy-'yil' d-MMMM", { locale: uzLocale }).toLowerCase();
  if (lang === "en") return formatFns(d, "MMMM d, yyyy", { locale: enUS });
  return formatFns(d, "d MMMM yyyy", { locale: ruLocale });
}
