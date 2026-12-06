(() => {
  "use strict";

  const STORAGE_KEY = "portfolio_lang";
  const DEFAULT_LANG = "en";
  const SUPPORTED_LANGS = ["kk", "ru", "en"];
  const CONTACT_EMAIL = "nurkhatsaparali@gmail.com";
  const MAX_LENGTHS = {
    name: 100,
    email: 150,
    message: 800
  };

  const TRANSLATIONS = {
    kk: {
      pageTitle: "Сапарали Нұрхат — Портфолио",
      metaDescription:
        "Сапарали Нұрхаттың жеке портфолиосы — ҚБТУ (SITE) «Ақпараттық жүйелер» мамандығының бакалавриат студенті және АТ бөлімінің тағылымдамашысы.",
      skipToContent: "Негізгі мазмұнға өту",
      brandName: "Сапарали Нұрхат",
      langSwitcherLabel: "Тілді таңдау",
      navLabel: "Негізгі навигация",
      navAbout: "Мен туралы",
      navEducation: "Білімім",
      navSubjects: "Пәндер",
      navProjects: "Жобалар",
      navExperience: "Тәжірибе",
      navPlans: "Жоспарлар",
      navContact: "Байланыс",
      profileAlt: "Сапарали Нұрхаттың портреттік суреті",
      heroName: "Сапарали Нұрхат",
      heroRole:
        "ҚБТУ (SITE) «Ақпараттық жүйелер» мамандығының бакалавриат студенті · АТ бөлімінің тағылымдамашысы",
      heroSummary:
        "Мен Қазақстан-Британ техникалық университетінің (ҚБТУ) Ақпараттық технологиялар және инженерия мектебінде (SITE) «Ақпараттық жүйелер» мамандығы бойынша бакалавриатта оқимын және АТ бөлімінің тағылымдамашысымын. Оқу бағытым бағдарламалық инженерия негіздерін, деректер қорын, веб-әзірлеуді, сондай-ақ алдағы уақытта машиналық оқыту мен терең оқытуды меңгеруді қамтиды.",
      educationHeading: "Білімім",
      eduKbtuTitle: "Қазақстан-Британ техникалық университеті (ҚБТУ)",
      eduKbtuMeta:
        "Ақпараттық технологиялар және инженерия мектебі (SITE) — мамандығы: «Ақпараттық жүйелер»",
      eduSchoolTitle: "Орта білім (Атырау)",
      eduSchoolMeta:
        "Атырау қаласындағы жалпы білім беретін орта мектеп, сондай-ақ 11-сыныпта ҰБТ-ға дайындайтын жеке мектеп.",
      subjectsHeading: "Өтілген пәндер",
      subjectsIntro: "ҚБТУ-да меңгерілген негізгі пәндер:",
      subjOop: "Объектіге бағытталған бағдарламалау және жобалау",
      subjWeb: "Веб-әзірлеу",
      subjDb: "Деректер қоры",
      subjAds: "Алгоритмдер және деректер құрылымдары",
      projectsHeading: "Академиялық жобалар",
      projWebTitle: "Student Internship & Pet-Project Finder",
      projWebTag: "Веб-әзірлеу",
      projWebDesc:
        "Әзірлеуші профильдерін құруға, тағылымдамалар мен пет-жобаларды бағдарламалау тілі мен технологиялық стек бойынша сүзгіден өткізуге және команда құруға арналған веб-платформа.",
      projOopTitle: "Research-Oriented University System",
      projOopTag: "ОББ және жобалау",
      projOopDesc:
        "Рөлге негізделген қолжетімділік, пәндерге тіркелу, бағалау, h-индексті есептеу, ғылыми жарияланымдар, жобалау үлгілері және деректерді сериализациялау функцияларын қамтитын консольдық Java жүйесі.",
      viewRepository: "GitHub репозиторийін қарау",
      projWebRepoAria:
        "GitHub-тағы Student Internship & Pet-Project Finder репозиторийін қарау",
      projOopRepoAria:
        "GitHub-тағы Research-Oriented University System репозиторийін қарау",
      experienceHeading: "Тәжірибе, еріктілік және хобби",
      expRoleTitle: "АТ бөлімінің тағылымдамашысы — AVC Group",
      expRoleDesc:
        "АТ бөлімінде тағылымдамадан өту арқылы практикалық тәжірибе жинақтау.",
      volTitle: "Еріктілік",
      volDesc:
        "ATP 250 теннис турнирінде және Алматы марафонында ерікті ретінде қатыстым.",
      hobbyTitle: "Хобби",
      hobbyDesc: "Бейнеойындар.",
      plansHeading: "Болашақ жоспарлар",
      plansDesc:
        "Магистратураға түсуді, машиналық оқыту (Machine Learning) және терең оқыту (Deep Learning) бойынша элективті пәндерді оқуды, сондай-ақ жасанды интеллект дәуірінде бағдарламалық инженерия саласындағы мансаптық бағыттарды айқындауды жоспарлаймын.",
      contactHeading: "Байланыс",
      contactIntro: "Маған тікелей",
      contactIntroEnd: "мекенжайына жаза аласыз немесе төмендегі нысан арқылы хат дайындай аласыз.",
      formNameLabel: "Аты-жөніңіз",
      formNamePlaceholder: "Аты-жөніңіз",
      formEmailLabel: "Электрондық пошта",
      formEmailPlaceholder: "you@example.com",
      formMessageLabel: "Хабарлама",
      formMessagePlaceholder: "Хабарламаңызды осында жазыңыз...",
      formSubmit: "Пошта арқылы жіберу",
      errNameRequired: "Аты-жөніңізді енгізіңіз.",
      errNameTooLong: "Аты-жөніңіз 100 таңбадан аспауы тиіс.",
      errEmailRequired: "Электрондық пошта мекенжайыңызды енгізіңіз.",
      errEmailTooLong: "Электрондық пошта мекенжайы 150 таңбадан аспауы тиіс.",
      errEmailInvalid: "Жарамды электрондық пошта мекенжайын енгізіңіз.",
      errMessageRequired: "Хабарлама мәтінін енгізіңіз.",
      errMessageTooLong: "Хабарлама 800 таңбадан аспауы тиіс.",
      statusFormError: "Жібермес бұрын белгіленген өрістерді түзетіңіз.",
      statusMailOpened: "Құрылғыңыздағы пошта бағдарламасы ашылуда...",
      mailSubjectPrefix: "Портфолио сайтынан хабарлама:",
      mailBodySender: "Жіберуші",
      mailBodyEmail: "Электрондық пошта",
      mailBodyMessage: "Хабарлама",
      privacyHeading: "Құпиялылық туралы мәлімдеме",
      privacyText:
        "Бұл статикалық сайт жеке деректерді серверде сақтамайды және бақылау cookie файлдарын қолданбайды. Тек таңдалған интерфейс тілі браузеріңіздегі localStorage жадында сақталады. Байланыс нысаны енгізілген деректерді браузерде тексеріп, әдепкі пошта бағдарламаңызды mailto: арқылы ашады.",
      footerCopyright: "© 2026 Сапарали Нұрхат",
      backToTop: "Жоғарыға оралу"
    },

    ru: {
      pageTitle: "Сапарали Нурхат — Портфолио",
      metaDescription:
        "Личное портфолио Сапарали Нурхата — студента бакалавриата по специальности «Информационные системы» в КБТУ (SITE) и стажёра ИТ-отдела.",
      skipToContent: "Перейти к основному содержанию",
      brandName: "Сапарали Нурхат",
      langSwitcherLabel: "Выбор языка",
      navLabel: "Основная навигация",
      navAbout: "О себе",
      navEducation: "Образование",
      navSubjects: "Дисциплины",
      navProjects: "Проекты",
      navExperience: "Опыт",
      navPlans: "Планы",
      navContact: "Контакты",
      profileAlt: "Портретная фотография Сапарали Нурхата",
      heroName: "Сапарали Нурхат",
      heroRole:
        "Студент бакалавриата по специальности «Информационные системы» в КБТУ (SITE) · Стажёр ИТ-отдела",
      heroSummary:
        "Я учусь на бакалавриате по специальности «Информационные системы» в Школе информационных технологий и инженерии (SITE) Казахстанско-Британского технического университета (КБТУ) и прохожу стажировку в ИТ-отделе. В фокусе моей учёбы — основы программной инженерии, базы данных, веб-разработка, а также дальнейшее изучение машинного и глубокого обучения.",
      educationHeading: "Образование",
      eduKbtuTitle: "Казахстанско-Британский технический университет (КБТУ)",
      eduKbtuMeta:
        "Школа информационных технологий и инженерии (SITE) — специальность «Информационные системы»",
      eduSchoolTitle: "Среднее образование (Атырау)",
      eduSchoolMeta:
        "Средняя общеобразовательная школа в Атырау, а также частная школа подготовки к ЕНТ в 11 классе.",
      subjectsHeading: "Пройденные дисциплины",
      subjectsIntro: "Основные курсы, пройденные в КБТУ:",
      subjOop: "Объектно-ориентированное программирование и проектирование",
      subjWeb: "Веб-разработка",
      subjDb: "Базы данных",
      subjAds: "Алгоритмы и структуры данных",
      projectsHeading: "Учебные проекты",
      projWebTitle: "Student Internship & Pet-Project Finder",
      projWebTag: "Веб-разработка",
      projWebDesc:
        "Веб-платформа для создания профилей разработчиков, фильтрации стажировок и пет-проектов по языкам программирования и стеку технологий, а также формирования команд.",
      projOopTitle: "Research-Oriented University System",
      projOopTag: "ООП и проектирование",
      projOopDesc:
        "Консольная система на Java с ролевым доступом, регистрацией на курсы, выставлением оценок, расчётом h-индекса, научными публикациями, паттернами проектирования и сериализацией данных.",
      viewRepository: "Открыть репозиторий на GitHub",
      projWebRepoAria:
        "Открыть репозиторий Student Internship & Pet-Project Finder на GitHub",
      projOopRepoAria:
        "Открыть репозиторий Research-Oriented University System на GitHub",
      experienceHeading: "Опыт, волонтёрство и хобби",
      expRoleTitle: "Стажёр ИТ-отдела — AVC Group",
      expRoleDesc:
        "Практический опыт стажировки в ИТ-отделе.",
      volTitle: "Волонтёрство",
      volDesc:
        "Волонтёр на теннисном турнире ATP 250 и Алматы марафоне.",
      hobbyTitle: "Хобби",
      hobbyDesc: "Видеоигры.",
      plansHeading: "Планы на будущее",
      plansDesc:
        "Планирую поступление в магистратуру, изучение элективных курсов по машинному обучению (Machine Learning) и глубокому обучению (Deep Learning), а также осмысленное развитие карьеры в разработке ПО в эпоху ИИ.",
      contactHeading: "Контакты",
      contactIntro: "Вы можете написать мне напрямую на",
      contactIntroEnd: "или подготовить письмо через форму ниже.",
      formNameLabel: "Имя",
      formNamePlaceholder: "Ваше имя",
      formEmailLabel: "Электронная почта",
      formEmailPlaceholder: "you@example.com",
      formMessageLabel: "Сообщение",
      formMessagePlaceholder: "Введите ваше сообщение...",
      formSubmit: "Отправить по почте",
      errNameRequired: "Пожалуйста, введите ваше имя.",
      errNameTooLong: "Имя не должно превышать 100 символов.",
      errEmailRequired: "Пожалуйста, введите адрес электронной почты.",
      errEmailTooLong: "Адрес электронной почты не должен превышать 150 символов.",
      errEmailInvalid: "Пожалуйста, введите корректный адрес электронной почты.",
      errMessageRequired: "Пожалуйста, введите текст сообщения.",
      errMessageTooLong: "Сообщение не должно превышать 800 символов.",
      statusFormError: "Пожалуйста, исправьте отмеченные поля перед отправкой.",
      statusMailOpened: "Открываем ваш почтовый клиент...",
      mailSubjectPrefix: "Сообщение с сайта-портфолио:",
      mailBodySender: "Отправитель",
      mailBodyEmail: "Электронная почта",
      mailBodyMessage: "Сообщение",
      privacyHeading: "Заявление о конфиденциальности",
      privacyText:
        "Этот статический сайт не хранит персональные данные на сервере и не использует отслеживающие файлы cookie. В localStorage браузера сохраняется только выбранный язык интерфейса. Форма обратной связи проверяет введённые данные в браузере и открывает ваш почтовый клиент по умолчанию через mailto:.",
      footerCopyright: "© 2026 Сапарали Нурхат",
      backToTop: "Наверх"
    },

    en: {
      pageTitle: "Saparali Nurkhat — Portfolio",
      metaDescription:
        "Personal portfolio of Saparali Nurkhat — Bachelor's student in Information Systems at KBTU (SITE) and IT Department Intern.",
      skipToContent: "Skip to main content",
      brandName: "Saparali Nurkhat",
      langSwitcherLabel: "Language selector",
      navLabel: "Primary navigation",
      navAbout: "About",
      navEducation: "Education",
      navSubjects: "Subjects",
      navProjects: "Projects",
      navExperience: "Experience",
      navPlans: "Future Plans",
      navContact: "Contact",
      profileAlt: "Portrait photograph of Saparali Nurkhat",
      heroName: "Saparali Nurkhat",
      heroRole:
        "Bachelor's student in Information Systems at KBTU (SITE) · IT Department Intern",
      heroSummary:
        "I am an undergraduate Information Systems student at the School of Information Technology and Engineering (SITE), Kazakh-British Technical University (KBTU), and an IT Department Intern. My academic focus spans software engineering fundamentals, databases, web development, and future study in machine learning and deep learning.",
      educationHeading: "Education",
      eduKbtuTitle: "Kazakh-British Technical University (KBTU)",
      eduKbtuMeta:
        "School of Information Technology and Engineering (SITE) — Major: Information Systems",
      eduSchoolTitle: "Secondary Education (Atyrau)",
      eduSchoolMeta:
        "Secondary general school in Atyrau, followed by a private UNT (ENT) preparatory school in 11th grade.",
      subjectsHeading: "Completed Subjects",
      subjectsIntro: "Core coursework completed at KBTU:",
      subjOop: "Object-Oriented Programming and Design",
      subjWeb: "Web Development",
      subjDb: "Databases",
      subjAds: "Algorithms and Data Structures",
      projectsHeading: "Academic Projects",
      projWebTitle: "Student Internship & Pet-Project Finder",
      projWebTag: "Web Development",
      projWebDesc:
        "Web platform for creating developer profiles, filtering internships and pet-projects by programming language and technology stack, and forming project teams.",
      projOopTitle: "Research-Oriented University System",
      projOopTag: "OOP & Design",
      projOopDesc:
        "Console Java system featuring role-based access, course registration, grading, h-index calculation, research publications, design patterns, and data serialization.",
      viewRepository: "View repository on GitHub",
      projWebRepoAria:
        "View Student Internship & Pet-Project Finder repository on GitHub",
      projOopRepoAria:
        "View Research-Oriented University System repository on GitHub",
      experienceHeading: "Experience, Volunteering & Hobbies",
      expRoleTitle: "IT Department Intern — AVC Group",
      expRoleDesc:
        "Gaining practical experience as an intern in the IT department.",
      volTitle: "Volunteering",
      volDesc:
        "Volunteer at the ATP 250 tennis tournament and the Almaty Marathon.",
      hobbyTitle: "Hobby",
      hobbyDesc: "Video games.",
      plansHeading: "Future Plans",
      plansDesc:
        "I plan to apply for a Master's degree, take electives in Machine Learning and Deep Learning, and thoughtfully navigate software engineering career paths in the AI era.",
      contactHeading: "Contact",
      contactIntro: "You can reach me directly at",
      contactIntroEnd: "or compose a message using the form below.",
      formNameLabel: "Name",
      formNamePlaceholder: "Your name",
      formEmailLabel: "Email",
      formEmailPlaceholder: "you@example.com",
      formMessageLabel: "Message",
      formMessagePlaceholder: "Write your message here...",
      formSubmit: "Send via Email",
      errNameRequired: "Please enter your name.",
      errNameTooLong: "Name must be 100 characters or fewer.",
      errEmailRequired: "Please enter your email address.",
      errEmailTooLong: "Email address must be 150 characters or fewer.",
      errEmailInvalid: "Please enter a valid email address.",
      errMessageRequired: "Please enter your message.",
      errMessageTooLong: "Message must be 800 characters or fewer.",
      statusFormError: "Please fix the highlighted fields before sending.",
      statusMailOpened: "Opening your email client...",
      mailSubjectPrefix: "Portfolio inquiry from",
      mailBodySender: "Name",
      mailBodyEmail: "Email",
      mailBodyMessage: "Message",
      privacyHeading: "Privacy Statement",
      privacyText:
        "This is a static website that does not store personal data on any server or use tracking cookies. Only your preferred display language is saved locally in your browser's localStorage. Submitting the contact form validates your input locally and opens your default mail client via mailto:.",
      footerCopyright: "© 2026 Saparali Nurkhat",
      backToTop: "Back to top"
    }
  };

  let currentLang = DEFAULT_LANG;
  const activeFieldErrors = {
    name: null,
    email: null,
    message: null
  };
  let activeStatus = { key: null, type: "" };

  const dom = {
    metaDesc: null,
    i18nNodes: [],
    placeholderNodes: [],
    altNodes: [],
    ariaLabelNodes: [],
    langButtons: [],
    form: null,
    fields: {
      name: { input: null, error: null },
      email: { input: null, error: null },
      message: { input: null, error: null }
    },
    statusEl: null
  };

  function cacheDomElements() {
    dom.metaDesc = document.querySelector('meta[name="description"]');
    dom.i18nNodes = Array.from(document.querySelectorAll("[data-i18n]"));
    dom.placeholderNodes = Array.from(document.querySelectorAll("[data-i18n-placeholder]"));
    dom.altNodes = Array.from(document.querySelectorAll("[data-i18n-alt]"));
    dom.ariaLabelNodes = Array.from(document.querySelectorAll("[data-i18n-aria-label]"));
    dom.langButtons = Array.from(document.querySelectorAll(".lang-btn[data-lang]"));
    dom.form = document.getElementById("contact-form");
    dom.fields.name.input = document.getElementById("contact-name");
    dom.fields.name.error = document.getElementById("error-name");
    dom.fields.email.input = document.getElementById("contact-email");
    dom.fields.email.error = document.getElementById("error-email");
    dom.fields.message.input = document.getElementById("contact-message");
    dom.fields.message.error = document.getElementById("error-message");
    dom.statusEl = document.getElementById("form-status");
  }

  function normalizeLang(lang) {
    if (typeof lang !== "string") {
      return DEFAULT_LANG;
    }
    const cleaned = lang.trim().toLowerCase();
    return SUPPORTED_LANGS.includes(cleaned) ? cleaned : DEFAULT_LANG;
  }

  function readSavedLang() {
    try {
      if (window.localStorage) {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        return normalizeLang(saved);
      }
    } catch (_err) {
      // Ignore storage access errors in restricted browser contexts.
    }
    return DEFAULT_LANG;
  }

  function saveLang(lang) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, lang);
      }
    } catch (_err) {
      // Ignore storage write errors in restricted browser contexts.
    }
  }

  function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS[DEFAULT_LANG];
    if (Object.prototype.hasOwnProperty.call(dict, key)) {
      return dict[key];
    }
    const fallback = TRANSLATIONS[DEFAULT_LANG];
    return Object.prototype.hasOwnProperty.call(fallback, key) ? fallback[key] : "";
  }

  function renderValidationMessages() {
    Object.keys(dom.fields).forEach((field) => {
      const { input, error } = dom.fields[field];
      if (!input || !error) {
        return;
      }
      const errKey = activeFieldErrors[field];
      if (errKey) {
        error.textContent = t(errKey);
        input.setAttribute("aria-invalid", "true");
      } else {
        error.textContent = "";
        input.removeAttribute("aria-invalid");
      }
    });

    if (dom.statusEl) {
      dom.statusEl.textContent = activeStatus.key ? t(activeStatus.key) : "";
      dom.statusEl.className = activeStatus.type
        ? `form-status ${activeStatus.type}`
        : "form-status";
    }
  }

  function setLanguage(lang) {
    const nextLang = normalizeLang(lang);
    currentLang = nextLang;

    document.documentElement.lang = nextLang;
    document.title = t("pageTitle");

    if (dom.metaDesc) {
      dom.metaDesc.setAttribute("content", t("metaDescription"));
    }

    dom.i18nNodes.forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) {
        el.textContent = t(key);
      }
    });

    dom.placeholderNodes.forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) {
        el.setAttribute("placeholder", t(key));
      }
    });

    dom.altNodes.forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (key) {
        el.setAttribute("alt", t(key));
      }
    });

    dom.ariaLabelNodes.forEach((el) => {
      const key = el.getAttribute("data-i18n-aria-label");
      if (key) {
        el.setAttribute("aria-label", t(key));
      }
    });

    dom.langButtons.forEach((btn) => {
      const isSelected = btn.getAttribute("data-lang") === nextLang;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    renderValidationMessages();
    saveLang(nextLang);
  }

  function isValidEmail(value) {
    return /^[^\s@]+@(?:[^\s@.]+\.)+[^\s@.]{2,}$/.test(value);
  }

  function validateField(field, value) {
    const trimmed = value.trim();
    if (field === "name") {
      if (!trimmed) {
        return "errNameRequired";
      }
      return trimmed.length <= MAX_LENGTHS.name ? null : "errNameTooLong";
    }
    if (field === "email") {
      if (!trimmed) {
        return "errEmailRequired";
      }
      if (trimmed.length > MAX_LENGTHS.email) {
        return "errEmailTooLong";
      }
      return isValidEmail(trimmed) ? null : "errEmailInvalid";
    }
    if (field === "message") {
      if (!trimmed) {
        return "errMessageRequired";
      }
      return trimmed.length <= MAX_LENGTHS.message ? null : "errMessageTooLong";
    }
    return null;
  }

  function validateForm() {
    const nameVal = dom.fields.name.input ? dom.fields.name.input.value : "";
    const emailVal = dom.fields.email.input ? dom.fields.email.input.value : "";
    const messageVal = dom.fields.message.input ? dom.fields.message.input.value : "";

    activeFieldErrors.name = validateField("name", nameVal);
    activeFieldErrors.email = validateField("email", emailVal);
    activeFieldErrors.message = validateField("message", messageVal);

    const firstInvalidKey = ["name", "email", "message"].find(
      (key) => activeFieldErrors[key] !== null
    );

    if (firstInvalidKey) {
      activeStatus = { key: "statusFormError", type: "is-error" };
      renderValidationMessages();
      if (dom.fields[firstInvalidKey].input) {
        dom.fields[firstInvalidKey].input.focus();
      }
      return null;
    }

    return {
      name: nameVal.trim(),
      email: emailVal.trim(),
      message: messageVal.trim()
    };
  }

  function buildMailtoUrl({ name, email, message }) {
    const subject = `${t("mailSubjectPrefix")} ${name}`;
    const body = [
      `${t("mailBodySender")}: ${name}`,
      `${t("mailBodyEmail")}: ${email}`,
      "",
      `${t("mailBodyMessage")}:`,
      message
    ].join("\r\n");

    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    cacheDomElements();
    setLanguage(readSavedLang());

    dom.langButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (lang && lang !== currentLang) {
          setLanguage(lang);
        }
      });
    });

    if (dom.form) {
      ["name", "email", "message"].forEach((field) => {
        const input = dom.fields[field].input;
        if (!input) {
          return;
        }
        input.addEventListener("input", () => {
          if (activeFieldErrors[field]) {
            activeFieldErrors[field] = validateField(field, input.value);
            if (!activeFieldErrors.name && !activeFieldErrors.email && !activeFieldErrors.message) {
              activeStatus = { key: null, type: "" };
            }
            renderValidationMessages();
          } else if (activeStatus.type === "is-success") {
            activeStatus = { key: null, type: "" };
            renderValidationMessages();
          }
        });
      });

      dom.form.addEventListener("submit", (event) => {
        event.preventDefault();
        const validData = validateForm();
        if (!validData) {
          return;
        }

        activeStatus = { key: "statusMailOpened", type: "is-success" };
        renderValidationMessages();
        window.location.href = buildMailtoUrl(validData);
      });
    }
  });
})();
