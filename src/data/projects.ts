import type { ImageMetadata } from 'astro';

// ── Изображения ───────────────────────────────────────────────────────────────
import crmLogin from '../assets/projects/aromatika-crm/login.png';
import crmQueue from '../assets/projects/aromatika-crm/queue.png';
import crmDashboard from '../assets/projects/aromatika-crm/dashboard.png';
import kubyshkaPreview from '../assets/projects/kubyshka/preview.png';
import pmOverview from '../assets/projects/pricemaster/overview.png';
import pmMatching from '../assets/projects/pricemaster/matching.png';
import pmPrices from '../assets/projects/pricemaster/prices.png';
import pmSavings from '../assets/projects/pricemaster/savings.png';
import myBudgetCover from '../assets/projects/my-budget/cover.jpg';
import ndsCover from '../assets/projects/nds-calculator/cover.jpg';
import annaCover from '../assets/projects/anna-levina/cover.jpg';
import aromatikaCover from '../assets/projects/aromatika-landing/cover.jpg';
import modulaCover from '../assets/projects/modula/cover.png';
import salonCover from '../assets/projects/salon/cover.jpg';
import interiorCover from '../assets/projects/interior/cover.png';
import paletteCover from '../assets/projects/palette-studio/cover.jpg';
import giftCover from '../assets/projects/gift-helper/cover.png';
import gadalkaCover from '../assets/projects/gadalka/cover.png';
import newyearCover from '../assets/projects/newyear-guide/cover.png';

export type CategoryId = 'systems' | 'desktop' | 'sites' | 'interactive';

export interface Feature {
  title: string;
  text: string;
}

export interface Shot {
  src: ImageMetadata;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  type: string;
  category: CategoryId;
  kind: 'case' | 'compact';
  featured?: boolean;
  /** Ширина карточки в 12-колоночной сетке каталога */
  cols: number;
  /** Разные экраны одного проекта для композиции из нескольких устройств */
  deviceScreens?: {
    monitor: Shot;
    tablet?: Shot;
    phone?: Shot;
  };
  statusLabel: string;
  summary: string;
  lead: string;
  task: string;
  audience?: string;
  features: Feature[];
  stack: string[];
  repoUrl: string;
  demoUrl?: string;
  demoLabel?: string;
  installerUrl?: string;
  installerLabel?: string;
  cover: ImageMetadata;
  coverAlt: string;
  gallery: Shot[];
  badges?: string[];
  status?: string[];
  note?: string;
}

export const categories: { id: CategoryId; label: string; short: string }[] = [
  { id: 'systems', label: 'Системы и сервисы', short: 'Системы' },
  { id: 'desktop', label: 'Настольные приложения', short: 'Настольные' },
  { id: 'sites', label: 'Сайты и лендинги', short: 'Сайты' },
  { id: 'interactive', label: 'Интерактив и мини-приложения', short: 'Интерактив' },
];

export const projects: Project[] = [
  {
    slug: 'aromatika-crm',
    title: 'АРОМАТИКА CRM',
    type: 'CRM для кофейни',
    category: 'systems',
    kind: 'case',
    featured: true,
    cols: 8,
    statusLabel: 'Демо + исходники',
    summary:
      'CRM для кофейни: заказы, очередь, оплата и роли сотрудников в одном окне.',
    lead:
      'CRM для кофейни, в которой собраны заказы, рабочая очередь, оплата, роли сотрудников и финансовая информация. Проект демонстрирует полный рабочий цикл системы - от оформления заказа до его выдачи.',
    task:
      'Кофейне нужен единый учёт заказов на всех рабочих местах: администратор, официант и бариста работают в одном окне - без таблиц и переписки в мессенджере.',
    audience:
      'Владелец кофейни или небольшой сети, администратор, официанты и бариста.',
    features: [
      {
        title: 'Очередь заказов',
        text: 'Заказы по статусам, взятие в работу, распределение позиций, сборка и выдача. Статусы обновляются у всех сразу, без перезагрузки страницы.',
      },
      {
        title: 'Оплата и возвраты',
        text: 'Карта, наличные, СБП. Возврат и замена оформляются с согласием клиента.',
      },
      {
        title: 'Роли и доступы',
        text: 'Администратор, официант и бариста: каждый видит и делает своё.',
      },
      {
        title: 'Финансы и журнал',
        text: 'Выручка за день, возвраты, операции и журнал действий - кто и что изменил, с временем и деталями.',
      },
      {
        title: 'Каталог',
        text: '5 категорий, 34 позиции и 5 добавок. Цены хранятся в копейках, суммы считает сервер.',
      },
      {
        title: 'Защита и проверки',
        text: 'Пароли под scrypt-хешем, CSRF-защита, сессии в базе, лимит попыток входа. 39 автотестов, включая конкурентное взятие заказа двумя сотрудниками.',
      },
    ],
    stack: ['Node.js', 'Express 5', 'SQLite', 'JavaScript ES-модули', 'SSE'],
    repoUrl: 'https://github.com/DzDariya/AROMATIKA_CRM',
    demoUrl: 'https://aromatika-crm.onrender.com',
    demoLabel: 'Открыть демо',
    cover: crmDashboard,
    coverAlt: 'Панель CRM АРОМАТИКА: заказы по статусам, финансы дня и последние операции',
    deviceScreens: {
      monitor: {
        src: crmDashboard,
        alt: 'Главная панель CRM: заказы, финансы и последние операции',
        caption: 'Главная панель',
      },
      tablet: {
        src: crmQueue,
        alt: 'Очередь заказов CRM с колонками рабочих статусов',
        caption: 'Очередь заказов',
      },
      phone: {
        src: crmLogin,
        alt: 'Экран входа в CRM с гостевым доступом для демонстрации',
        caption: 'Гостевой вход',
      },
    },
    gallery: [
      {
        src: crmQueue,
        alt: 'Рабочая очередь заказов в CRM с колонками по статусам',
        caption: 'queue.png · рабочая очередь и загрузка бариста',
      },
      {
        src: crmDashboard,
        alt: 'Главная панель CRM: заказы по статусам, финансовые показатели и операции',
        caption: 'dashboard.png · панель: заказы, финансы, операции',
      },
      {
        src: crmLogin,
        alt: 'Экран входа в CRM с гостевым доступом демо-режима',
        caption: 'login.png · вход и гостевой доступ',
      },
    ],
    badges: ['ФЛАГМАН'],
    status: [
      'Демонстрационный режим: данные учебные, заказы, сотрудники и суммы вымышлены.',
      'Данные могут сбрасываться при деплое.',
      'Бесплатный инстанс Render может «засыпать» после простоя - первый запуск иногда занимает до минуты.',
    ],
  },
  {
    slug: 'kubyshka',
    title: 'КУБЫШКА',
    type: 'Система управления семейным бюджетом',
    category: 'systems',
    kind: 'case',
    featured: true,
    cols: 4,
    statusLabel: 'Исходный код',
    summary:
      'Семейный финансовый трекер: общие и личные деньги, платежи, цели и аналитика.',
    lead:
      'Семейный финансовый трекер: общие и личные деньги, платежи, цели и аналитика в одном месте.',
    task:
      'Вести семейный бюджет, накопления и обязательные платежи без таблиц и потерянных записей.',
    audience:
      'Семья с общей «кубышкой», личными кошельками и регулярными тратами.',
    features: [
      {
        title: 'Кошельки и переводы',
        text: 'Общая «кубышка» и личные кошельки, остатки, переводы между ними и архивирование.',
      },
      {
        title: 'Платежи и напоминания',
        text: 'Предстоящие и просроченные обязательства, регулярные платежи, оплата с выбором кошелька.',
      },
      {
        title: 'План на месяц',
        text: 'Прогноз регулярных трат, шаблоны и сравнение «факт против плана» по категориям.',
      },
      {
        title: 'Цели',
        text: 'Накопления с резервированием и целевым использованием без изменения общего объёма денег.',
      },
      {
        title: 'Аналитика',
        text: 'План/факт, динамика по месяцам, предупреждения о превышении бюджета, активность семьи.',
      },
      {
        title: 'Профиль и права',
        text: 'PIN-код, роли администратора и участника, темы, скрытие сумм, коды восстановления.',
      },
    ],
    stack: ['Node.js', 'Express', 'SQLite', 'JavaScript'],
    repoUrl: 'https://github.com/DzDariya/kubyshka',
    cover: kubyshkaPreview,
    coverAlt: 'Скриншот «Кубышки»: финансовая сводка, кошельки и планы на месяц',
    gallery: [
      {
        src: kubyshkaPreview,
        alt: 'Главный экран семейного финансового трекера «Кубышка»',
        caption: 'preview.png · сводка, кошельки и планы',
      },
    ],
    status: [
      'Публичная демо-ссылка не предоставлена.',
      'В README упомянут деплой на Railway, но публичный адрес приложения не указан.',
      'Количество автотестов не публикуется: в профиле и README указаны разные значения.',
      'Версия Node.js не указывается до сверки документации.',
    ],
    note:
      'Приложение запускается локально: npm install, затем npm start. Для демонстрационных данных предусмотрены npm run seed:demo и npm run start:demo.',
  },
  {
    slug: 'pricemaster',
    title: 'ПРАЙС-МАСТЕР',
    type: 'Настольное приложение · Windows',
    category: 'desktop',
    kind: 'case',
    featured: true,
    cols: 6,
    statusLabel: 'Windows · исходники',
    summary:
      'Сравнение прайс-листов поставщиков: сопоставление товаров, лучшие цены и Excel-отчёт.',
    lead:
      'Инструмент для сравнения прайс-листов поставщиков. Помогает сопоставлять товары по артикулам и названиям, проверять спорные совпадения, сравнивать цены и формировать Excel-отчёт. Данные остаются на компьютере.',
    task:
      'Свести несколько прайс-листов поставщиков в одну таблицу, не потеряв соответствия товаров и единиц измерения, и получить готовый отчёт.',
    audience:
      'Закупщики, снабженцы, владельцы небольшого бизнеса - все, кто сравнивает предложения нескольких поставщиков.',
    features: [
      {
        title: 'Сопоставление',
        text: 'Артикул → нормализованное название → текстовое сходство с настраиваемым порогом.',
      },
      {
        title: 'Спорные позиции',
        text: 'Подтвердить, отклонить, объединить или разделить - решения сохраняются.',
      },
      {
        title: 'Сравнение цен',
        text: 'Единая таблица: цены поставщиков, минимум, максимум, разница, процент и выгодный поставщик.',
      },
      {
        title: 'Контроль единиц',
        text: '«10 шт» и «1 уп.» не сравниваются напрямую - такие позиции помечаются.',
      },
      {
        title: 'Потенциальная экономия',
        text: 'Расчёт с открытой методикой и честной оговоркой: это не гарантированная сумма.',
      },
      {
        title: 'Отчёт в Excel',
        text: '4 листа: сводка, спорные, без соответствий, исходники. Учитывает текущие фильтры.',
      },
      {
        title: 'История и бэкап',
        text: 'Прошлые сравнения, экспорт и восстановление всех данных в один JSON.',
      },
      {
        title: 'Полная локальность',
        text: 'Файлы, история и настройки остаются на компьютере; сервер, аккаунты и API не используются.',
      },
    ],
    stack: ['Electron', 'Vite', 'JavaScript', 'xlsx', 'Vitest', 'IndexedDB'],
    repoUrl: 'https://github.com/DzDariya/PriceMaster',
    installerUrl: 'https://t.me/darya_f_ivanova',
    installerLabel: 'Получить установщик',
    cover: pmOverview,
    coverAlt: 'Главная панель «Прайс-Мастера»: показатели и шаги запуска',
    gallery: [
      {
        src: pmOverview,
        alt: 'Главная панель приложения с показателями и шагами запуска',
        caption: 'overview.png · главная панель',
      },
      {
        src: pmMatching,
        alt: 'Экран сопоставления товаров с настройкой порога сходства',
        caption: 'matching.png · порог сходства и спорные позиции',
      },
      {
        src: pmPrices,
        alt: 'Единая таблица сравнения цен поставщиков',
        caption: 'prices.png · сравнение цен с выделенным минимумом',
      },
      {
        src: pmSavings,
        alt: 'Экран потенциальной экономии с методикой расчёта',
        caption: 'savings.png · экономия и методика расчёта',
      },
    ],
    badges: ['WINDOWS · DESKTOP'],
    status: [
      'Настольное приложение для Windows - не веб-сервис.',
      'Готовых бинарников в репозитории нет: можно собрать самостоятельно или запросить установщик в Telegram.',
      'Веб-превью служит только для просмотра интерфейса и не является веб-версией продукта.',
    ],
  },
  {
    slug: 'my-budget',
    title: 'МОЙ БЮДЖЕТ',
    type: 'Веб-приложение',
    category: 'systems',
    kind: 'compact',
    cols: 3,
    statusLabel: 'Демо',
    summary: 'Личный бюджет с лимитами, целью накоплений и курсами ЦБ РФ.',
    lead:
      'Веб-приложение для учёта личных доходов, расходов и накоплений - данные остаются в браузере.',
    task: 'Видеть, сколько заработано, потрачено и сколько осталось до цели.',
    audience:
      'Подросток или взрослый, который ведёт личный бюджет и копит на цель.',
    features: [
      {
        title: 'Операции',
        text: 'Доходы и расходы по категориям с историей за любой месяц.',
      },
      {
        title: 'Лимит месяца',
        text: 'Прогресс-бар расходов и статус «Перерасход!».',
      },
      {
        title: 'Цель',
        text: 'Сколько накоплено, сколько осталось и процент выполнения.',
      },
      {
        title: 'Диаграмма',
        text: 'Кольцевая диаграмма расходов по категориям за месяц.',
      },
      {
        title: 'Курсы ЦБ РФ',
        text: 'USD и EUR; операции и курсы хранятся в браузере (LocalStorage).',
      },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Chart.js'],
    repoUrl: 'https://github.com/DzDariya/-my-budget',
    demoUrl: 'https://dzdariya.github.io/-my-budget/',
    demoLabel: 'Открыть демо',
    cover: myBudgetCover,
    coverAlt: 'Скриншот веб-приложения «Мой бюджет»',
    gallery: [],
  },
  {
    slug: 'nds-calculator-2027',
    title: 'КАЛЬКУЛЯТОР НДС 2027',
    type: 'Веб-инструмент',
    category: 'systems',
    kind: 'compact',
    cols: 3,
    statusLabel: 'Демо',
    summary: 'Точный расчёт НДС: начислить или выделить, с историей и пояснениями.',
    lead:
      'Быстрый расчёт НДС с точностью до копейки - прямо в браузере, без регистрации.',
    task: 'Точно посчитать начисление или выделение НДС и не ошибиться с копейками.',
    audience:
      'Предприниматели, бухгалтеры и все, кому нужен быстрый расчёт НДС.',
    features: [
      {
        title: 'Два режима',
        text: 'Начислить НДС на сумму или выделить налог из суммы с НДС.',
      },
      {
        title: 'Ставки',
        text: '22%, 10%, 7%, 5%, 0% и своя ставка от 0 до 100%.',
      },
      {
        title: 'Точность BigInt',
        text: 'Расчёты без ошибок округления - до копейки.',
      },
      {
        title: 'История',
        text: 'Последние 20 расчётов в браузере: повтор, копирование, очистка.',
      },
      {
        title: 'Подсказки',
        text: 'Формулы, пояснения по УСН и ссылка на сайт ФНС.',
      },
      {
        title: 'Доступность',
        text: 'Адаптив от 360 px, работа с клавиатуры, поддержка prefers-reduced-motion.',
      },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'BigInt', 'GitHub Actions'],
    repoUrl: 'https://github.com/DzDariya/nds-calculator-2027',
    demoUrl: 'https://dzdariya.github.io/nds-calculator-2027/',
    demoLabel: 'Открыть демо',
    cover: ndsCover,
    coverAlt: 'Скриншот калькулятора НДС 2027',
    gallery: [],
    note:
      'Калькулятор выполняет только арифметический расчёт и не заменяет консультацию бухгалтера.',
  },
  {
    slug: 'anna-levina',
    title: 'АННА ЛЕВИНА',
    type: 'Сайт-визитка психолога',
    category: 'sites',
    kind: 'compact',
    cols: 4,
    statusLabel: 'Демо',
    summary: 'Сайт психолога с форматами работы, ценами и записью на консультацию.',
    lead:
      'Сайт-визитка психолога и психотерапевта с форматами работы и записью на консультацию.',
    task: 'Спокойно и понятно рассказать о специалисте, форматах работы и стоимости - и дать простой способ записаться.',
    audience:
      'Специалист, которому нужен сайт-визитка, и клиент, который выбирает психолога.',
    features: [
      {
        title: 'Разделы',
        text: 'Темы запросов, подход, четыре шага работы, форматы, стоимость, FAQ и контакты.',
      },
      {
        title: 'Три формата',
        text: 'Индивидуальная консультация, цикл из 5 встреч и группа «Точка опоры».',
      },
      {
        title: 'Цены и вопросы',
        text: 'Стоимость каждого формата и аккордеон частых вопросов.',
      },
      {
        title: 'Запись',
        text: 'Кнопки «Записаться» и «Задать вопрос» ведут к форме и контактам.',
      },
      {
        title: 'Адаптив',
        text: 'Спокойная светлая эстетика и мобильная вёрстка.',
      },
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    repoUrl: 'https://github.com/DzDariya/Anna_Levina',
    demoUrl: 'https://dzdariya.github.io/Anna_Levina/',
    demoLabel: 'Открыть демо',
    cover: annaCover,
    coverAlt: 'Скриншот сайта психолога Анны Левиной',
    gallery: [],
  },
  {
    slug: 'palette-studio',
    title: 'PALETTE STUDIO',
    type: 'Мини-приложение',
    category: 'interactive',
    kind: 'compact',
    cols: 4,
    statusLabel: 'Демо',
    summary: 'Подбор интерьерной палитры 60-30-10 с живым макетом комнаты.',
    lead:
      'Авторский инструмент дизайнера: собирает гармоничную палитру интерьера и сразу показывает её на макете комнаты.',
    task: 'Заменить ручной подбор цветов инструментом, который даёт сбалансированные 60/30/10 и готовые коды красок.',
    audience:
      'Дизайнеры интерьера, архитекторы и все, кто делает ремонт и не знает, с какого цвета начать.',
    features: [
      {
        title: 'Точная настройка',
        text: 'Слайдеры L / C / H для цвета стен.',
      },
      {
        title: 'Живой макет',
        text: 'Стены, мебель и акцент перекрашиваются в реальном времени.',
      },
      {
        title: 'Гармонии',
        text: 'Монохром, комплемент, триада и тетрада; расчёты в OKLCH с ограничением гаммой sRGB.',
      },
      {
        title: 'Референсы',
        text: 'Палитры из природы - лес, закат, море - плюс своё фото и пипетка.',
      },
      {
        title: 'Экспорт',
        text: 'PNG-карточка палитры и коды HEX / RAL ≈ / NCS ≈.',
      },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'OKLCH'],
    repoUrl: 'https://github.com/DzDariya/palette-studio',
    demoUrl: 'https://dzdariya.github.io/palette-studio/',
    demoLabel: 'Открыть демо',
    cover: paletteCover,
    coverAlt: 'Скриншот инструмента подбора интерьерных палитр Palette Studio',
    gallery: [],
    note:
      'Коды RAL и NCS подбираются приближённо и помечены знаком ≈.',
  },
  {
    slug: 'modula-landing',
    title: 'MODULA',
    type: 'Лендинг',
    category: 'sites',
    kind: 'compact',
    cols: 4,
    statusLabel: 'Демо',
    summary: 'Лендинг студии, которая автоматизирует бизнес ботами и Mini Apps.',
    lead:
      'Лендинг студии, которая автоматизирует бизнес: боты и мини-приложения берут на себя рутину.',
    task: 'Объяснить предпринимателю, какую боль решает автоматизация, и довести до разговора о проекте.',
    audience:
      'Владельцы бизнеса и команды, которым некому отвечать клиентам и кто теряет заявки вне рабочего времени.',
    features: [
      {
        title: 'Боли бизнеса',
        text: 'Ночные сообщения, ручная рутина и сложный путь к покупке.',
      },
      {
        title: 'Три решения',
        text: 'Чат-боты для общения и продаж, Telegram Mini Apps, комплексная автоматизация.',
      },
      {
        title: 'Интеграции',
        text: 'Telegram Bot API, CRM (AmoCRM, Bitrix24), платежи, AI и нейросети.',
      },
      {
        title: 'Процесс',
        text: 'Четыре этапа - от разбора задачи до тестирования и запуска.',
      },
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    repoUrl: 'https://github.com/DzDariya/modula-landing',
    demoUrl: 'https://dzdariya.github.io/modula-landing/',
    demoLabel: 'Открыть демо',
    cover: modulaCover,
    coverAlt: 'Скриншот лендинга MODULA - студии чат-ботов и Mini Apps',
    gallery: [],
  },
  {
    slug: 'aromatika-landing',
    title: 'АРОМАТИКА - САЙТ КОФЕЙНИ',
    type: 'Лендинг · демо-проект',
    category: 'sites',
    kind: 'compact',
    cols: 3,
    statusLabel: 'Демо',
    summary: 'Лендинг кофейни, где выбор напитка меняет цветовую гамму сайта.',
    lead:
      'Адаптивный сайт-визитка концептуальной кофейни «АРОМАТИКА»: три вкуса, которые сначала смотришь, а потом пробуешь.',
    task: 'Сделать эмоциональный лендинг кофейни, где цвет напитка задаёт настроение.',
    audience:
      'Владелец кофейни, которому нужен стильный первый экран, и гость, который выбирает напиток.',
    features: [
      {
        title: 'Три напитка',
        text: 'VELVET, BLUSH и SAGE - у каждого свой вкус и характер.',
      },
      {
        title: 'Смена гаммы',
        text: 'Клик по чашке раскрывает цвет, а фон меняет гамму напитка.',
      },
      {
        title: '3D-карточка',
        text: 'Чёрно-белая сторона «О кофейне» переворачивается в цветную.',
      },
      {
        title: 'Доступность',
        text: 'aria-pressed, aria-live, клавиатурная навигация, prefers-reduced-motion.',
      },
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    repoUrl: 'https://github.com/DzDariya/aromatika-landing',
    demoUrl: 'https://dzdariya.github.io/aromatika-landing/',
    demoLabel: 'Открыть демо',
    cover: aromatikaCover,
    coverAlt: 'Скриншот лендинга кофейни АРОМАТИКА',
    gallery: [],
    badges: ['ДЕМО-ПРОЕКТ'],
    status: [
      'Учебный демо-проект: контакты и карта на сайте демонстрационные.',
    ],
  },
  {
    slug: 'salon-liniya',
    title: 'ЛИНИЯ - САЛОН КРАСОТЫ',
    type: 'Лендинг · демо-проект',
    category: 'sites',
    kind: 'compact',
    cols: 3,
    statusLabel: 'Демо',
    summary: 'Демо-лендинг салона красоты: услуги, цены, мастера и запись.',
    lead:
      'Демо-лендинг салона красоты: услуги, цены и запись на процедуру в пару кликов.',
    task: 'Показать, как выглядит современный сайт студии красоты - от первого экрана до формы записи.',
    audience:
      'Владелец салона, которому нужен сайт-витрина, и клиент, который выбирает процедуру и мастера.',
    features: [
      {
        title: 'Услуги и цены',
        text: 'Стрижка, уход за лицом, маникюр, spa-ритуалы - карточки с ценой «от».',
      },
      {
        title: 'Мастера',
        text: 'Карточки команды с опытом работы.',
      },
      {
        title: 'Запись',
        text: 'Имя, контакт и выбранная процедура - заявка в пару кликов.',
      },
      {
        title: 'Анимации',
        text: 'Появление блоков, бегущая строка, адаптив под смартфон.',
      },
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    repoUrl: 'https://github.com/DzDariya/salon',
    demoUrl: 'https://dzdariya.github.io/salon/',
    demoLabel: 'Открыть демо',
    cover: salonCover,
    coverAlt: 'Скриншот демо-лендинга салона красоты ЛИНИЯ',
    gallery: [],
    badges: ['ДЕМО-ПРОЕКТ'],
    status: [
      'Демо-проект для портфолио: контакты и лица вымышлены, это не реальный заказчик.',
    ],
  },
  {
    slug: 'interior-landing',
    title: 'ЛЕНДИНГ ДИЗАЙНЕРА ИНТЕРЬЕРА',
    type: 'Лендинг специалиста · демо-проект',
    category: 'sites',
    kind: 'compact',
    cols: 3,
    statusLabel: 'Демо',
    summary: 'Лендинг дизайнера интерьера с кейсами, этапами и формой записи.',
    lead:
      'Лендинг дизайнера интерьера: эстетика плюс рабочие чертежи, а не красивая картинка.',
    task: 'Снять главные страхи клиента и записать его на консультацию.',
    audience:
      'Владельцы квартир и загородных домов, которые планируют ремонт и выбирают дизайнера.',
    features: [
      {
        title: 'Блоки-боли',
        text: 'Страхи клиента и то, что предлагается вместо них: планировка, электрика, чертежи, цвет.',
      },
      {
        title: 'Три кейса',
        text: 'Описание решений и галереи изображений.',
      },
      {
        title: 'Этапы',
        text: 'Консультация → планировка → концепция → рабочая документация.',
      },
      {
        title: 'Форма записи',
        text: 'Валидация полей; отправка рассчитана на Netlify Function.',
      },
      {
        title: 'Интерактив',
        text: 'Lightbox проектов, мобильное меню, параллакс и мягкие анимации.',
      },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Netlify Function'],
    repoUrl: 'https://github.com/DzDariya/daria-landing',
    demoUrl: 'https://dzdariya.github.io/daria-landing/',
    demoLabel: 'Открыть демо',
    cover: interiorCover,
    coverAlt: 'Скриншот лендинга дизайнера интерьера',
    gallery: [],
    badges: ['ДЕМО-ПРОЕКТ'],
    status: [
      'Форма заявки рассчитана на Netlify Function; на GitHub Pages она может не отправлять сообщения. Не выдаём её за действующий сервис.',
    ],
  },
  {
    slug: 'gift-helper',
    title: 'GIFT HELPER',
    type: 'Мини-приложение',
    category: 'interactive',
    kind: 'compact',
    cols: 3,
    statusLabel: 'Демо',
    summary: 'Подбор новогоднего подарка за четыре шага.',
    lead:
      'Новогодний подбор подарка: четыре вопроса - и две-три идеи, которые подойдут именно этому человеку.',
    task: 'Избавить от бесконечного листания маркетплейсов и вопроса «что подарить?».',
    audience:
      'Все, кому нужно быстро выбрать осмысленный новогодний подарок для близкого, друга или коллеги.',
    features: [
      {
        title: 'Четыре шага',
        text: 'Кому дарим → бюджет → интересы → что важнее; можно вернуться назад.',
      },
      {
        title: 'Параметры',
        text: '11 получателей, 4 диапазона бюджета, 6 интересов, 4 типа характера.',
      },
      {
        title: 'База идей',
        text: '1320 идей и 264 подборки с ориентирами по цене.',
      },
      {
        title: 'Результат',
        text: '2-3 конкретные идеи с обоснованием, а не общий список.',
      },
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    repoUrl: 'https://github.com/DzDariya/gift-helper',
    demoUrl: 'https://dzdariya.github.io/gift-helper/',
    demoLabel: 'Открыть демо',
    cover: giftCover,
    coverAlt: 'Скриншот новогоднего помощника по подбору подарков Gift Helper',
    gallery: [],
  },
  {
    slug: 'gadalka',
    title: 'ГАДАЛКА',
    type: 'Мини-игра',
    category: 'interactive',
    kind: 'compact',
    cols: 6,
    statusLabel: 'Демо',
    summary: 'Мини-игра на вечер: карта подсказывает, чем подарить себе уют.',
    lead:
      'Мини-игра на вечер: переверните карту - и она подскажет, чем подарить себе уют прямо сейчас.',
    task: 'Превратить «не знаю, чем себя порадовать» в одну короткую привычку на 15 минут.',
    audience:
      'Те, кто вечером устал, залип в телефоне и хочет спокойного способа переключиться.',
    features: [
      {
        title: 'Семь идей',
        text: 'Чай с чабрецом, свеча и плейлист, переставить цветок и другие идеи уюта.',
      },
      {
        title: 'Без повторов',
        text: 'Идеи не повторяются, пока не выпадут все семь; есть счётчик «Найдено идей: X из 7».',
      },
      {
        title: '3D-переворот',
        text: 'Карта с лицевой и обратной стороной на CSS 3D.',
      },
      {
        title: 'Сброс',
        text: 'Когда идеи закончились - «Начать заново».',
      },
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    repoUrl: 'https://github.com/DzDariya/gadalka',
    demoUrl: 'https://dzdariya.github.io/gadalka/',
    demoLabel: 'Открыть демо',
    cover: gadalkaCover,
    coverAlt: 'Скриншот мини-игры «Гадалка»',
    gallery: [],
  },
  {
    slug: 'newyear-guide',
    title: 'НОВОГОДНИЙ ГАЙД',
    type: 'Интерактивный гайд',
    category: 'interactive',
    kind: 'compact',
    cols: 6,
    statusLabel: 'Демо',
    summary: 'Интерактивный чек-лист новогоднего декора для Telegram-канала.',
    lead:
      'Интерактивный чек-лист для Telegram-канала: уют за один выходной, без суеты и лишних трат.',
    task: 'Дать читателям канала понятный план декора, который не требует похода в торговый центр.',
    audience:
      'Подписчики канала и все, кто хочет подготовить дом к праздникам спокойно и по шагам.',
    features: [
      {
        title: 'Пять шагов',
        text: 'Ревизия вместо шопинга, свет 2700 К, фактуры, две акцентные зоны, аромат и личная деталь.',
      },
      {
        title: 'Чек-лист',
        text: 'Отдельный блок «Ваш чек-лист» с отметками выполненных пунктов.',
      },
      {
        title: 'Прогресс',
        text: '«Выполнено X из 5», процент и поздравление на финише.',
      },
      {
        title: 'Сохранение',
        text: 'Отметки остаются в localStorage между визитами; есть сброс прогресса.',
      },
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    repoUrl: 'https://github.com/DzDariya/newyear-guide',
    demoUrl: 'https://dzdariya.github.io/newyear-guide/',
    demoLabel: 'Открыть демо',
    cover: newyearCover,
    coverAlt: 'Скриншот интерактивного новогоднего гайда',
    gallery: [],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const getProject = (slug: string): Project => {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
};

export const countByCategory = (id: CategoryId): number =>
  projects.filter((p) => p.category === id).length;
