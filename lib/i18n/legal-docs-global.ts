// File: lib/i18n/legal-docs-global.ts
import type { LegalSlugMap } from './legal-types';

const LAST_UPDATED_ISO = '2026-11-06T00:00:00.000Z';

export const RU_LEGAL_DOCS: LegalSlugMap = {
  'terms-of-service': {
    slug: 'terms-of-service',
    navKey: 'legal.nav.terms',
    title: 'Условия использования',
    metaTitle: 'Условия использования',
    metaDescription: 'Условия использования сервиса Tik Profiles Viewer на сайте TikProfilesViewer.com.',
    subtitle: 'Обязательные правила и условия доступа к сервису Tik Profiles Viewer на TikProfilesViewer.com.',
    summary:
      'Используя Tik Profiles Viewer, вы соглашаетесь с данными Условиями использования. Сервис предназначен для просмотра публичных профилей и сохранения открытых материалов только для личного некоммерческого использования.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Принятие условий и описание сервиса',
        blocks: [
          {
            type: 'p',
            text: 'Tik Profiles Viewer (TikProfilesViewer.com) представляет собой бесплатный веб-инструмент для просмотра открытых данных публичных профилей TikTok, воспроизведения видео в браузере без входа и сохранения HD MP4, фото (JPG) и аудио (MP3) для личного использования. Закрытые аккаунты недоступны.',
          },
        ],
      },
      {
        heading: '2. Разрешенное использование и ограничения',
        blocks: [
          {
            type: 'list',
            items: [
              'Разрешено исключительно личное, законное и некоммерческое использование.',
              'Запрещены автоматические скрейперы, боты, DDoS-нагрузки и попытки обхода защиты.',
              'Все права на товарные знаки и контент принадлежат их авторам и ByteDance Ltd.',
              'Сервис предоставляется «как есть» без гарантий бесперебойной работы.',
            ],
          },
        ],
      },
    ],
  },

  'privacy-policy': {
    slug: 'privacy-policy',
    navKey: 'legal.nav.privacy',
    title: 'Политика конфиденциальности',
    metaTitle: 'Политика конфиденциальности',
    metaDescription: 'Ознакомьтесь с Политикой конфиденциальности Tik Profiles Viewer на TikProfilesViewer.com.',
    subtitle: 'Как Tik Profiles Viewer защищает вашу приватность, обрабатывает временные технические журналы и объясняет рекламные cookie.',
    summary:
      'Tik Profiles Viewer не требует регистрации, входа или ввода личных данных. Обрабатываются только краткие технические журналы безопасности, а управление cookie остается за вами.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Какие данные мы не собираем',
        blocks: [
          {
            type: 'list',
            items: [
              { lead: 'Личные данные:', text: 'Мы не запрашиваем имя, адрес или номер телефона.' },
              { lead: 'Учетные записи TikTok:', text: 'Мы никогда не просим логин или пароль от TikTok.' },
              { lead: 'Персональные профили поиска:', text: 'Мы не ведем личную историю ваших поисковых запросов.' },
            ],
          },
        ],
      },
      {
        heading: '2. Временные журналы, cookie и Google AdSense',
        blocks: [
          {
            type: 'pParts',
            parts: [
              {
                type: 'text',
                value:
                  'Серверы ведут краткие технические журналы (периодически удаляемый IP, браузер, запрошенный путь) для защиты от ботов. Локальное хранилище запоминает выбранный язык, подробности указаны в ',
              },
              { type: 'link', label: 'Политике Cookie', href: '/cookie-policy' },
              { type: 'text', value: '. Если на сайте показана реклама Google AdSense, вы можете отключить персонализацию в ' },
              { type: 'link', label: 'Настройках рекламы Google', href: 'https://adssettings.google.com', external: true },
              { type: 'text', value: ' или на ' },
              { type: 'link', label: 'www.aboutads.info', href: 'https://www.aboutads.info/choices/', external: true },
              { type: 'text', value: '. Сайт не предназначен для детей младше 13 лет и не продает личные данные.' },
            ],
          },
          {
            type: 'callout',
            rows: [
              { label: 'Оператор сайта', value: 'Команда Tik Profiles Viewer' },
              { label: 'Официальный контакт', value: 'legal@tikprofilesviewer.com', href: 'mailto:legal@tikprofilesviewer.com' },
              { label: 'Дата вступления в силу', value: 'Ноябрь 2026' },
            ],
          },
        ],
      },
    ],
  },

  'cookie-policy': {
    slug: 'cookie-policy',
    navKey: 'legal.nav.cookies',
    title: 'Политика Cookie',
    metaTitle: 'Политика Cookie',
    metaDescription: 'Политика файлов Cookie и локального хранилища на TikProfilesViewer.com.',
    subtitle: 'Понятная информация о файлах cookie и локальном хранилище браузера на TikProfilesViewer.com.',
    summary:
      'Сайт использует базовое хранилище браузера для настроек и безопасности. При активной рекламе партнеры, включая Google AdSense, могут использовать cookie с учетом вашего согласия.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Категории хранения данных',
        blocks: [
          {
            type: 'table',
            headers: ['Категория', 'Назначение', 'Срок хранения'],
            rows: [
              ['Строго необходимые', 'Обеспечивают работу маршрутизации, защиты и сессий администратора.', 'Сессия'],
              ['Настройки (LocalStorage)', 'Запоминают выбранный язык и параметры отображения.', 'До очистки'],
              ['Аналитика', 'Помогает оценивать скорость страниц и устранять сбои.', 'До 12 месяцев'],
              ['Реклама (Google AdSense)', 'Показывает объявления и ограничивает повторы согласно согласию.', 'По правилам партнера'],
            ],
          },
          {
            type: 'p',
            text: 'Вы можете отключить или удалить cookie в настройках Chrome, Safari, Firefox или Edge. Вопросы направляйте на legal@tikprofilesviewer.com.',
          },
        ],
      },
    ],
  },

  disclaimer: {
    slug: 'disclaimer',
    navKey: 'legal.nav.disclaimer',
    title: 'Общий отказ от ответственности',
    metaTitle: 'Общий отказ от ответственности',
    metaDescription: 'Общий и технический отказ от ответственности на TikProfilesViewer.com.',
    subtitle: 'Важные пояснения о точности данных, оценках и ограничениях сторонних платформ.',
    summary:
      'Все данные профилей и статистика получены из открытых источников исключительно в информационных целях без гарантии точности в реальном времени.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Информационный характер',
        blocks: [
          {
            type: 'p',
            text: 'Показатели подписчиков и калькуляторы доходов и вовлеченности являются ориентировочными расчетами. Сервис не связан с TikTok или ByteDance Ltd. Использование сайта осуществляется на ваш собственный риск.',
          },
        ],
      },
    ],
  },

  'legal-notice': {
    slug: 'legal-notice',
    navKey: 'legal.nav.notice',
    title: 'Правовая информация',
    metaTitle: 'Правовая информация',
    metaDescription: 'Правовая информация и контакты оператора TikProfilesViewer.com.',
    subtitle: 'Сведения об операторе сервиса, хостинге и официальных контактах.',
    summary: 'Официальные реквизиты и контактные каналы Tik Profiles Viewer.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Сведения о поставщике сервиса',
        blocks: [
          {
            type: 'callout',
            rows: [
              { label: 'Название сервиса', value: 'Tik Profiles Viewer' },
              { label: 'Официальный домен', value: 'https://tikprofilesviewer.com', href: 'https://tikprofilesviewer.com' },
              { label: 'Поддержка', value: 'support@tikprofilesviewer.com', href: 'mailto:support@tikprofilesviewer.com' },
              { label: 'Юридические вопросы и DMCA', value: 'legal@tikprofilesviewer.com', href: 'mailto:legal@tikprofilesviewer.com' },
            ],
          },
        ],
      },
    ],
  },

  'copyright-policy': {
    slug: 'copyright-policy',
    navKey: 'legal.nav.copyright',
    title: 'Авторское право и DMCA',
    metaTitle: 'Авторское право и DMCA',
    metaDescription: 'Политика авторского права и порядок подачи жалоб DMCA на TikProfilesViewer.com.',
    subtitle: 'Уважение прав авторов и официальный порядок направления уведомлений DMCA.',
    summary:
      'Мы не храним медиафайлы на своих серверах. Правообладатели могут запросить исключение ссылок из поиска по процедуре DMCA.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Подача уведомления DMCA',
        blocks: [
          {
            type: 'p',
            text: 'Направьте письмо на legal@tikprofilesviewer.com с подписью, описанием защищенного материала, точными URL, контактами и заявлением о добросовестности. Ответ предоставляется в течение 24 до 48 рабочих часов.',
          },
        ],
      },
    ],
  },

  'tiktok-independence-disclaimer': {
    slug: 'tiktok-independence-disclaimer',
    navKey: 'legal.nav.independence',
    title: 'Заявление о независимости от TikTok',
    metaTitle: 'Заявление о независимости от TikTok',
    metaDescription: 'Подтверждение отсутствия связи между Tik Profiles Viewer и TikTok Inc. или ByteDance Ltd.',
    subtitle: 'Четкое раскрытие автономного статуса работы сайта.',
    summary:
      'Tik Profiles Viewer является независимым веб-сервисом и не принадлежит, не спонсируется и не одобряется TikTok Inc. или ByteDance Ltd.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Независимый статус',
        blocks: [
          {
            type: 'p',
            text: 'Все товарные знаки TikTok принадлежат исключительно ByteDance Ltd. Официальная поддержка доступна на tiktok.com и support.tiktok.com.',
          },
        ],
      },
    ],
  },

  'public-content-policy': {
    slug: 'public-content-policy',
    navKey: 'legal.nav.publicContent',
    title: 'Политика публичного контента',
    metaTitle: 'Политика публичного контента',
    metaDescription: 'Работа исключительно с общедоступным контентом на TikProfilesViewer.com.',
    subtitle: 'Строгое ограничение только открытыми данными без обхода настроек приватности.',
    summary:
      'Сервис работает только с публичными профилями и никогда не обходит закрытые аккаунты или авторизацию.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Границы доступа',
        blocks: [
          {
            type: 'p',
            text: 'Закрытые аккаунты и удаленные видео недоступны. Любой автор может перевести профиль в приватный режим или запросить исключение через Политику удаления контента.',
          },
        ],
      },
    ],
  },

  'content-removal-policy': {
    slug: 'content-removal-policy',
    navKey: 'legal.nav.removal',
    title: 'Политика проверки и удаления контента',
    metaTitle: 'Политика проверки и удаления контента',
    metaDescription: 'Порядок запроса на исключение профиля с сайта TikProfilesViewer.com.',
    subtitle: 'Простой способ для авторов исключить свой профиль из поиска.',
    summary:
      'Авторы и правообладатели могут запросить блокировку показа своего ника или видео на TikProfilesViewer.com.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Как подать заявку',
        blocks: [
          {
            type: 'p',
            text: 'Отправьте @никнейм, подтверждение владения и причину на legal@tikprofilesviewer.com. Проверенные заявки исполняются за 24 до 48 рабочих часов.',
          },
        ],
      },
    ],
  },

  'acceptable-use-policy': {
    slug: 'acceptable-use-policy',
    navKey: 'legal.nav.acceptableUse',
    title: 'Правила допустимого использования',
    metaTitle: 'Правила допустимого использования',
    metaDescription: 'Правила поведения и запрет скрейпинга на TikProfilesViewer.com.',
    subtitle: 'Запрещенные действия пользователей и технические нарушения.',
    summary:
      'Запрещены преследование, массовый автоматический сбор данных, DDoS-атаки и накрутка рекламы.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Запрещенные действия',
        blocks: [
          {
            type: 'p',
            text: 'Любые боты, попытки взлома или противоправный контент ведут к немедленной блокировке IP. Сообщить о нарушениях: legal@tikprofilesviewer.com.',
          },
        ],
      },
    ],
  },

  'security-policy': {
    slug: 'security-policy',
    navKey: 'legal.nav.security',
    title: 'Политика безопасности',
    metaTitle: 'Политика безопасности',
    metaDescription: 'Шифрование TLS и защита инфраструктуры на TikProfilesViewer.com.',
    subtitle: 'Технические меры защиты и правила ответственного уведомления об уязвимостях.',
    summary:
      'Мы защищаем пользователей шифрованием TLS, облачными экранами и отсутствием базы аккаунтов посетителей.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Меры защиты и контакты',
        blocks: [
          {
            type: 'p',
            text: 'Используются TLS 1.2/1.3, HSTS, заголовки CSP и ограничение частоты запросов. Отчеты об уязвимостях направляйте на legal@tikprofilesviewer.com с темой [Security Vulnerability Report].',
          },
        ],
      },
    ],
  },

  'service-availability-policy': {
    slug: 'service-availability-policy',
    navKey: 'legal.nav.availability',
    title: 'Политика доступности сервиса',
    metaTitle: 'Политика доступности сервиса',
    metaDescription: 'Доступность сервиса, обслуживание и внешние ограничения на TikProfilesViewer.com.',
    subtitle: 'Информация о времени работы, обновлениях и внешних факторах.',
    summary:
      'Мы стремимся к круглосуточной работе 24/7, но из-за зависимости от внешних сетей возможны временные задержки.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Условия доступности',
        blocks: [
          {
            type: 'p',
            text: 'Бесплатный сервис предоставляется без финансового SLA. Если поиск не сработал, проверьте публичность профиля и повторите попытку позже или напишите на support@tikprofilesviewer.com.',
          },
        ],
      },
    ],
  },
};

export const ZH_LEGAL_DOCS: LegalSlugMap = {
  'terms-of-service': {
    slug: 'terms-of-service',
    navKey: 'legal.nav.terms',
    title: '服务条款',
    metaTitle: '服务条款',
    metaDescription: 'TikProfilesViewer.com 上的 Tik Profiles Viewer 服务条款与使用规范。',
    subtitle: '访问和使用 TikProfilesViewer.com 时适用的条款与条件。',
    summary:
      '使用 Tik Profiles Viewer 即表示您同意本服务条款。本工具仅支持查看公开账号资料及保存公开媒体用于个人非商业用途。',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. 服务说明与允许用途',
        blocks: [
          {
            type: 'p',
            text: 'Tik Profiles Viewer 是免费网页工具，可免登录浏览公开 TikTok 主页信息、流畅播放视频，并保存高清 MP4、轮播图片 (JPG) 及 MP3 音频供个人离线使用。我们从不访问私密账号。',
          },
        ],
      },
      {
        heading: '2. 禁止行为与免责声明',
        blocks: [
          {
            type: 'list',
            items: [
              '禁止自动化爬虫、恶意机器人、压测攻击或绕过安全限制。',
              '禁止将下载内容用于未获授权的商业传播。',
              '所有 TikTok 商标与作品版权归原作者及 ByteDance Ltd. 所有。',
              '本服务按“现状”提供，不保证永久无中断运行。',
            ],
          },
        ],
      },
    ],
  },

  'privacy-policy': {
    slug: 'privacy-policy',
    navKey: 'legal.nav.privacy',
    title: '隐私政策',
    metaTitle: '隐私政策',
    metaDescription: '查看 TikProfilesViewer.com 的隐私政策。',
    subtitle: '了解 Tik Profiles Viewer 如何保护您的隐私、处理临时安全日志以及说明广告 Cookie。',
    summary:
      'Tik Profiles Viewer 不要求注册、登录或填写个人身份信息。我们仅处理维护网站安全所需的短期技术日志，并由您掌控 Cookie 与广告选择。',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. 我们不收集的信息',
        blocks: [
          {
            type: 'p',
            text: '我们不收集姓名、住址、电话或 TikTok 账号密码，也不会记录您的个人搜索档案。边缘服务器仅短暂记录用于防护滥用的技术日志（定期清除的 IP、浏览器与访问路径）。',
          },
        ],
      },
      {
        heading: '2. Cookie 与 Google AdSense',
        blocks: [
          {
            type: 'pParts',
            parts: [
              { type: 'text', value: '浏览器本地存储仅用于记住语言偏好，详情请参阅 ' },
              { type: 'link', label: 'Cookie 政策', href: '/cookie-policy' },
              { type: 'text', value: '。若展示广告，Google 及合作方将依据您的同意设置使用 Cookie。您可随时在 ' },
              { type: 'link', label: 'Google 广告设置', href: 'https://adssettings.google.com', external: true },
              { type: 'text', value: ' 或 ' },
              { type: 'link', label: 'www.aboutads.info', href: 'https://www.aboutads.info/choices/', external: true },
              { type: 'text', value: ' 关闭个性化广告。本网站不面向 13 岁以下儿童，也从不出售个人信息。' },
            ],
          },
          {
            type: 'callout',
            rows: [
              { label: '运营方', value: 'Tik Profiles Viewer 运营团队' },
              { label: '联系邮箱', value: 'legal@tikprofilesviewer.com', href: 'mailto:legal@tikprofilesviewer.com' },
              { label: '生效日期', value: '2026年11月' },
            ],
          },
        ],
      },
    ],
  },

  'cookie-policy': {
    slug: 'cookie-policy',
    navKey: 'legal.nav.cookies',
    title: 'Cookie 政策',
    metaTitle: 'Cookie 政策',
    metaDescription: 'TikProfilesViewer.com 的 Cookie 与浏览器存储说明。',
    subtitle: '清晰说明 TikProfilesViewer.com 如何使用 Cookie 与本地存储及控制方式。',
    summary:
      '本网站使用基础浏览器存储记住偏好设置并维持安全。若开启广告，Google AdSense 等合作伙伴可能依据您的同意设置 Cookie。',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. 使用的存储类别',
        blocks: [
          {
            type: 'table',
            headers: ['类别', '用途', '保留期限'],
            rows: [
              ['严格必要', '保障页面路由、安全检查与授权管理会话正常运行。', '会话期间'],
              ['偏好设置 (LocalStorage)', '在您的设备上记住当前语言与显示设置。', '直至手动清除'],
              ['统计分析', '汇总衡量页面加载速度并排查技术错误。', '最长 12 个月'],
              ['广告 (Google AdSense)', '根据您的选择展示广告并控制展示频次。', '依合作方规则'],
            ],
          },
          {
            type: 'p',
            text: '您可在 Chrome、Safari、Firefox 或 Edge 浏览器设置中随时拦截或清除 Cookie。疑问请联系 legal@tikprofilesviewer.com。',
          },
        ],
      },
    ],
  },

  disclaimer: {
    slug: 'disclaimer',
    navKey: 'legal.nav.disclaimer',
    title: '免责声明',
    metaTitle: '免责声明',
    metaDescription: 'TikProfilesViewer.com 常规与技术免责声明。',
    subtitle: '关于数据实时性、估算结果与第三方平台限制的重要说明。',
    summary: '站内展示的所有资料与数据均来自公开接口，仅供参考，不保证实时精确。',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. 仅供参考与独立性',
        blocks: [
          {
            type: 'p',
            text: '粉丝数与互动或收益计算器仅提供估算参考。本网站与 TikTok 及 ByteDance Ltd. 无任何关联，使用本网站风险由用户自行承担。',
          },
        ],
      },
    ],
  },

  'legal-notice': {
    slug: 'legal-notice',
    navKey: 'legal.nav.notice',
    title: '法律声明',
    metaTitle: '法律声明',
    metaDescription: 'TikProfilesViewer.com 的服务提供方标识与官方联系信息。',
    subtitle: '服务运营方、技术托管及官方联络方式。',
    summary: 'Tik Profiles Viewer 的正式运营声明与官方联系渠道。',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. 官方信息',
        blocks: [
          {
            type: 'callout',
            rows: [
              { label: '服务名称', value: 'Tik Profiles Viewer' },
              { label: '官方域名', value: 'https://tikprofilesviewer.com', href: 'https://tikprofilesviewer.com' },
              { label: '技术支持', value: 'support@tikprofilesviewer.com', href: 'mailto:support@tikprofilesviewer.com' },
              { label: '法务与 DMCA', value: 'legal@tikprofilesviewer.com', href: 'mailto:legal@tikprofilesviewer.com' },
            ],
          },
        ],
      },
    ],
  },

  'copyright-policy': {
    slug: 'copyright-policy',
    navKey: 'legal.nav.copyright',
    title: '版权与 DMCA 政策',
    metaTitle: '版权与 DMCA 政策',
    metaDescription: 'TikProfilesViewer.com 的版权保护与 DMCA 通知流程。',
    subtitle: '尊重创作者产权以及提交版权下架请求的正式流程。',
    summary: '我们不在自身服务器上存储媒体文件。版权方可按 DMCA 流程申请从索引中排除链接。',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. 如何提交 DMCA 通知',
        blocks: [
          {
            type: 'p',
            text: '请将包含签名、作品说明、具体 URL、联系方式与善意声明的邮件发送至 legal@tikprofilesviewer.com。我们将在 24 至 48 个工作日小时内处理。',
          },
        ],
      },
    ],
  },

  'tiktok-independence-disclaimer': {
    slug: 'tiktok-independence-disclaimer',
    navKey: 'legal.nav.independence',
    title: 'TikTok 独立性声明',
    metaTitle: 'TikTok 独立性声明',
    metaDescription: '声明 Tik Profiles Viewer 独立运营，与 TikTok Inc. 或 ByteDance Ltd. 无关。',
    subtitle: '明确披露本站与 TikTok 及字节跳动无任何隶属或合作关系。',
    summary: 'Tik Profiles Viewer 是独立网页服务，非 TikTok Inc. 或 ByteDance Ltd. 所有、运营或赞助。',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. 独立声明',
        blocks: [
          {
            type: 'p',
            text: 'TikTok 商标归 ByteDance Ltd. 独家所有。官方支持请访问 tiktok.com 与 support.tiktok.com。',
          },
        ],
      },
    ],
  },

  'public-content-policy': {
    slug: 'public-content-policy',
    navKey: 'legal.nav.publicContent',
    title: '公开内容政策',
    metaTitle: '公开内容政策',
    metaDescription: 'Tik Profiles Viewer 仅访问并展示互联网公开数据的原则。',
    subtitle: '严格限定于公开内容，绝不绕过隐私控制。',
    summary: '本站仅读取设置为公开的创作者主页与视频，绝不访问私密账号。',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. 访问边界',
        blocks: [
          {
            type: 'p',
            text: '私密账号、已删除视频和私信均无法访问。创作者可通过将账号设为私密或联系内容移除政策来停止展示。',
          },
        ],
      },
    ],
  },

  'content-removal-policy': {
    slug: 'content-removal-policy',
    navKey: 'legal.nav.removal',
    title: '内容审核与移除政策',
    metaTitle: '内容审核与移除政策',
    metaDescription: '申请在 TikProfilesViewer.com 屏蔽特定主页或内容的流程。',
    subtitle: '创作者与权利人申请屏蔽主页或视频链接的清晰通道。',
    summary: '创作者可申请将自己的用户名或视频 ID 从 TikProfilesViewer.com 搜索结果中排除。',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. 提交屏蔽申请',
        blocks: [
          {
            type: 'p',
            text: '请将 @用户名、账号归属证明与原因发送至 legal@tikprofilesviewer.com，我们通常在 24 至 48 个工作小时内完成处理。',
          },
        ],
      },
    ],
  },

  'acceptable-use-policy': {
    slug: 'acceptable-use-policy',
    navKey: 'legal.nav.acceptableUse',
    title: '可接受使用政策',
    metaTitle: '可接受使用政策',
    metaDescription: 'TikProfilesViewer.com 的行为准则与禁止爬虫抓取规范。',
    subtitle: '禁止的个人行为与恶意技术操作规范。',
    summary: '严禁骚扰、自动化批量抓取、DDoS 攻击及广告欺诈行为。',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. 禁止行为',
        blocks: [
          {
            type: 'p',
            text: '运行爬虫机器人、未授权安全扫描或发布违法内容将导致立即封禁 IP。举报请联系 legal@tikprofilesviewer.com。',
          },
        ],
      },
    ],
  },

  'security-policy': {
    slug: 'security-policy',
    navKey: 'legal.nav.security',
    title: '安全政策',
    metaTitle: '安全政策',
    metaDescription: 'TikProfilesViewer.com 的 TLS 加密、边缘防护与漏洞报告准则。',
    subtitle: '传输加密标准与负责任的安全漏洞披露指南。',
    summary: '本站采用 TLS 加密、云端防火墙与零访客账号库设计以保障安全。',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. 安全保护与漏洞反馈',
        blocks: [
          {
            type: 'p',
            text: '全站强制 TLS 1.2/1.3 与 HSTS 及 CSP 策略。发现潜在安全问题请发送邮件至 legal@tikprofilesviewer.com（标题注明 [Security Vulnerability Report]）。',
          },
        ],
      },
    ],
  },

  'service-availability-policy': {
    slug: 'service-availability-policy',
    navKey: 'legal.nav.availability',
    title: '服务可用性政策',
    metaTitle: '服务可用性政策',
    metaDescription: 'TikProfilesViewer.com 的服务可用性、维护与外部网络限制说明。',
    subtitle: '关于正常运行时间目标、维护及第三方接口波动的说明。',
    summary: '我们力求全天候 24/7 稳定可用，但受外部公共网络限制，偶尔可能出现短暂延迟。',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. 可用性说明',
        blocks: [
          {
            type: 'p',
            text: '作为免费工具，我们不提供商业 SLA 赔付承诺。如遇加载失败，请确认账号为公开状态并稍后重试，或联系 support@tikprofilesviewer.com。',
          },
        ],
      },
    ],
  },
};

export const HI_LEGAL_DOCS: LegalSlugMap = {
  'terms-of-service': {
    slug: 'terms-of-service',
    navKey: 'legal.nav.terms',
    title: 'सेवा की शर्तें',
    metaTitle: 'सेवा की शर्तें',
    metaDescription: 'TikProfilesViewer.com पर Tik Profiles Viewer के उपयोग की शर्तें।',
    subtitle: 'TikProfilesViewer.com पर जाने और सेवाओं का उपयोग करने के नियम और शर्तें।',
    summary:
      'Tik Profiles Viewer का उपयोग करके आप इन शर्तों से सहमत होते हैं। यह टूल केवल व्यक्तिगत और गैर-व्यावसायिक उपयोग के लिए पब्लिक प्रोफाइल देखने और पब्लिक मीडिया सेव करने के लिए है।',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. सेवा विवरण और अनुमति',
        blocks: [
          {
            type: 'p',
            text: 'Tik Profiles Viewer बिना लॉगिन पब्लिक TikTok प्रोफाइल देखने और व्यक्तिगत उपयोग के लिए HD MP4, JPG व MP3 सेव करने का मुफ्त वेब टूल है। प्राइवेट अकाउंट कभी एक्सेस नहीं किए जाते।',
          },
        ],
      },
      {
        heading: '2. निषिद्ध गतिविधियां और अस्वीकरण',
        blocks: [
          {
            type: 'list',
            items: [
              'ऑटोमेटेड बॉट्स, स्क्रैपिंग, सुरक्षा सीमाओं को बायपास करना और व्यावसायिक पुनर्विक्रय सख्त वर्जित है।',
              'TikTok के सभी ट्रेडमार्क और वीडियो अधिकार उनके मूल स्वामियों और ByteDance Ltd. के पास रहते हैं।',
              'सेवा बिना किसी वारंटी के जैसी है वैसी प्रदान की जाती है।',
            ],
          },
        ],
      },
    ],
  },

  'privacy-policy': {
    slug: 'privacy-policy',
    navKey: 'legal.nav.privacy',
    title: 'गोपनीयता नीति',
    metaTitle: 'गोपनीयता नीति',
    metaDescription: 'TikProfilesViewer.com पर Tik Profiles Viewer की गोपनीयता नीति पढ़ें।',
    subtitle: 'हम आपकी गोपनीयता कैसे सुरक्षित रखते हैं, अस्थायी तकनीकी लॉग कैसे संभालते हैं और विज्ञापन कुकीज़ कैसे काम करती हैं।',
    summary:
      'Tik Profiles Viewer साइन-अप, लॉगिन या व्यक्तिगत जानकारी नहीं मांगता। हम साइट को सुरक्षित रखने के लिए केवल अस्थायी तकनीकी लॉग संसाधित करते हैं।',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. हम क्या एकत्र नहीं करते',
        blocks: [
          {
            type: 'p',
            text: 'हम आपका नाम, पता, फोन नंबर या TikTok पासवर्ड कभी नहीं मांगते। अस्थायी सर्वर लॉग (नियमित रूप से हटाया जाने वाला IP, ब्राउज़र, पृष्ठ) केवल सुरक्षा के लिए रखे जाते हैं।',
          },
        ],
      },
      {
        heading: '2. कुकीज़ और Google AdSense',
        blocks: [
          {
            type: 'pParts',
            parts: [
              { type: 'text', value: 'ब्राउज़र का लोकल स्टोरेज आपकी भाषा याद रखता है। विवरण के लिए ' },
              { type: 'link', label: 'कुकी नीति', href: '/cookie-policy' },
              { type: 'text', value: ' देखें। विज्ञापन सक्रिय होने पर Google AdSense आपकी सहमति के अनुसार कुकीज़ का उपयोग कर सकता है। आप ' },
              { type: 'link', label: 'Google विज्ञापन सेटिंग्स', href: 'https://adssettings.google.com', external: true },
              { type: 'text', value: ' या ' },
              { type: 'link', label: 'www.aboutads.info', href: 'https://www.aboutads.info/choices/', external: true },
              { type: 'text', value: ' से व्यक्तिगत विज्ञापन बंद कर सकते हैं। यह साइट 13 वर्ष से कम बच्चों के लिए नहीं है और हम डेटा नहीं बेचते।' },
            ],
          },
          {
            type: 'callout',
            rows: [
              { label: 'साइट संचालक', value: 'Tik Profiles Viewer Operations Team' },
              { label: 'आधिकारिक ईमेल', value: 'legal@tikprofilesviewer.com', href: 'mailto:legal@tikprofilesviewer.com' },
              { label: 'प्रभावी तिथि', value: 'नवंबर 2026' },
            ],
          },
        ],
      },
    ],
  },

  'cookie-policy': {
    slug: 'cookie-policy',
    navKey: 'legal.nav.cookies',
    title: 'कुकी नीति',
    metaTitle: 'कुकी नीति',
    metaDescription: 'TikProfilesViewer.com के लिए कुकी नीति।',
    subtitle: 'TikProfilesViewer.com पर कुकीज़ और ब्राउज़र स्टोरेज के उपयोग की स्पष्ट जानकारी।',
    summary: 'हम प्राथमिकताएं याद रखने और साइट सुरक्षा के लिए बेसिक ब्राउज़र स्टोरेज का उपयोग करते हैं।',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. कुकी श्रेणियां',
        blocks: [
          {
            type: 'table',
            headers: ['श्रेणी', 'उद्देश्य', 'अवधि'],
            rows: [
              ['अत्यंत आवश्यक', 'पेज रूटिंग, सुरक्षा जांच और एडमिन सत्र बनाए रखती है।', 'सत्र'],
              ['प्राथमिकताएं (LocalStorage)', 'आपकी चुनी हुई भाषा और डिस्प्ले सेटिंग याद रखती है।', 'हटाने तक'],
              ['एनालिटिक्स', 'पेज स्पीड मापने और तकनीकी त्रुटियां सुधारने में मदद करती है।', '12 माह तक'],
              ['विज्ञापन (Google AdSense)', 'आपकी सहमति के अनुसार विज्ञापन दिखाती है।', 'पार्टनर नियमों अनुसार'],
            ],
          },
          {
            type: 'p',
            text: 'आप Chrome, Safari, Firefox या Edge सेटिंग्स से कुकीज़ कभी भी हटा सकते हैं। संपर्क: legal@tikprofilesviewer.com।',
          },
        ],
      },
    ],
  },

  disclaimer: {
    slug: 'disclaimer',
    navKey: 'legal.nav.disclaimer',
    title: 'सामान्य अस्वीकरण',
    metaTitle: 'सामान्य अस्वीकरण',
    metaDescription: 'TikProfilesViewer.com के लिए सामान्य और तकनीकी अस्वीकरण।',
    subtitle: 'डेटा सटीकता, अनुमानों और तृतीय-पक्ष सीमाओं के बारे में जानकारी।',
    summary: 'दिखाए गए प्रोफाइल आंकड़े केवल सामान्य जानकारी के लिए पब्लिक स्रोतों से लिए जाते हैं।',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. सूचनात्मक उपयोग और स्वतंत्रता',
        blocks: [
          {
            type: 'p',
            text: 'कमाई और एंगेजमेंट कैलकुलेटर केवल गणितीय अनुमान देते हैं। यह वेबसाइट TikTok या ByteDance Ltd. से संबद्ध नहीं है और उपयोग आपके अपने जोखिम पर है।',
          },
        ],
      },
    ],
  },

  'legal-notice': {
    slug: 'legal-notice',
    navKey: 'legal.nav.notice',
    title: 'कानूनी सूचना',
    metaTitle: 'कानूनी सूचना',
    metaDescription: 'TikProfilesViewer.com के लिए कानूनी सूचना और ऑपरेटर विवरण।',
    subtitle: 'सेवा प्रदाता पहचान, होस्टिंग और आधिकारिक संपर्क विवरण।',
    summary: 'Tik Profiles Viewer की आधिकारिक पहचान और संपर्क माध्यम।',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. प्रदाता पहचान',
        blocks: [
          {
            type: 'callout',
            rows: [
              { label: 'सेवा का नाम', value: 'Tik Profiles Viewer' },
              { label: 'आधिकारिक डोमेन', value: 'https://tikprofilesviewer.com', href: 'https://tikprofilesviewer.com' },
              { label: 'सहायता ईमेल', value: 'support@tikprofilesviewer.com', href: 'mailto:support@tikprofilesviewer.com' },
              { label: 'कानूनी व DMCA', value: 'legal@tikprofilesviewer.com', href: 'mailto:legal@tikprofilesviewer.com' },
            ],
          },
        ],
      },
    ],
  },

  'copyright-policy': {
    slug: 'copyright-policy',
    navKey: 'legal.nav.copyright',
    title: 'कॉपीराइट और DMCA नीति',
    metaTitle: 'कॉपीराइट और DMCA नीति',
    metaDescription: 'TikProfilesViewer.com पर कॉपीराइट और DMCA हटाने की प्रक्रिया।',
    subtitle: 'क्रिएटर अधिकारों का सम्मान और DMCA नोटिस भेजने की प्रक्रिया।',
    summary: 'हम अपने सर्वर पर मीडिया फ़ाइलें होस्ट नहीं करते। अधिकार स्वामी DMCA प्रक्रिया से URL हटवा सकते हैं।',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. DMCA नोटिस कैसे भेजें',
        blocks: [
          {
            type: 'p',
            text: 'हस्ताक्षर, कॉपीराइट कार्य विवरण, सटीक URL, संपर्क विवरण और सद्भावना घोषणा के साथ legal@tikprofilesviewer.com पर ईमेल करें। हम 24 से 48 कार्य घंटों में कार्रवाई करते हैं।',
          },
        ],
      },
    ],
  },

  'tiktok-independence-disclaimer': {
    slug: 'tiktok-independence-disclaimer',
    navKey: 'legal.nav.independence',
    title: 'TikTok स्वतंत्रता अस्वीकरण',
    metaTitle: 'TikTok स्वतंत्रता अस्वीकरण',
    metaDescription: 'TikTok Inc. और ByteDance Ltd. से कोई संबंध न होने की आधिकारिक घोषणा।',
    subtitle: 'TikTok और ByteDance से हमारी स्वतंत्र स्थिति का स्पष्ट विवरण।',
    summary: 'Tik Profiles Viewer एक स्वतंत्र वेब सेवा है और TikTok Inc. या ByteDance Ltd. द्वारा संचालित या समर्थित नहीं है।',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. स्वतंत्रता कथन',
        blocks: [
          {
            type: 'p',
            text: 'सभी TikTok ट्रेडमार्क ByteDance Ltd. के स्वामित्व में हैं। आधिकारिक सहायता tiktok.com और support.tiktok.com पर उपलब्ध है।',
          },
        ],
      },
    ],
  },

  'public-content-policy': {
    slug: 'public-content-policy',
    navKey: 'legal.nav.publicContent',
    title: 'पब्लिक कंटेंट नीति',
    metaTitle: 'पब्लिक कंटेंट नीति',
    metaDescription: 'Tik Profiles Viewer केवल सार्वजनिक डेटा कैसे दिखाता है।',
    subtitle: 'प्राइवेसी नियंत्रण को बायपास किए बिना केवल पब्लिक सामग्री तक पहुंच।',
    summary: 'हम केवल सार्वजनिक सामग्री के साथ काम करते हैं और कभी प्राइवेट अकाउंट एक्सेस नहीं करते।',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. पहुंच सीमाएं',
        blocks: [
          {
            type: 'p',
            text: 'प्राइवेट अकाउंट, हटाए गए वीडियो और निजी संदेश कभी एक्सेस नहीं किए जाते। क्रिएटर अकाउंट को प्राइवेट कर सकते हैं या सामग्री हटाने का अनुरोध भेज सकते हैं।',
          },
        ],
      },
    ],
  },

  'content-removal-policy': {
    slug: 'content-removal-policy',
    navKey: 'legal.nav.removal',
    title: 'सामग्री समीक्षा और हटाने की नीति',
    metaTitle: 'सामग्री समीक्षा और हटाने की नीति',
    metaDescription: 'TikProfilesViewer.com से प्रोफाइल हटाने का अनुरोध करने के निर्देश।',
    subtitle: 'खोज परिणामों से प्रोफाइल या वीडियो हटाने की स्पष्ट प्रक्रिया।',
    summary: 'क्रिएटर और अधिकार स्वामी TikProfilesViewer.com से अपना हैंडल या वीडियो हटाने का अनुरोध कर सकते हैं।',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. अनुरोध कैसे भेजें',
        blocks: [
          {
            type: 'p',
            text: 'अपना @यूज़रनेम, स्वामित्व प्रमाण और कारण legal@tikprofilesviewer.com पर भेजें। सत्यापित अनुरोध 24 से 48 कार्य घंटों में पूरे किए जाते हैं।',
          },
        ],
      },
    ],
  },

  'acceptable-use-policy': {
    slug: 'acceptable-use-policy',
    navKey: 'legal.nav.acceptableUse',
    title: 'स्वीकार्य उपयोग नीति',
    metaTitle: 'स्वीकार्य उपयोग नीति',
    metaDescription: 'TikProfilesViewer.com पर निषिद्ध आचरण और स्क्रैपिंग प्रतिबंध।',
    subtitle: 'सभी आगंतुकों के लिए आचरण और तकनीकी सुरक्षा नियम।',
    summary: 'उत्पीड़न, ऑटोमेटेड स्क्रैपिंग, DDoS हमले और विज्ञापन धोखाधड़ी सख्त वर्जित हैं।',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. निषिद्ध गतिविधियां',
        blocks: [
          {
            type: 'p',
            text: 'बॉट्स, बिना अनुमति सुरक्षा स्कैनिंग या अवैध सामग्री पर तुरंत IP ब्लॉक किया जाता है। दुरुपयोग की रिपोर्ट legal@tikprofilesviewer.com पर करें।',
          },
        ],
      },
    ],
  },

  'security-policy': {
    slug: 'security-policy',
    navKey: 'legal.nav.security',
    title: 'सुरक्षा नीति',
    metaTitle: 'सुरक्षा नीति',
    metaDescription: 'TikProfilesViewer.com पर TLS एन्क्रिप्शन और सुरक्षा मानक।',
    subtitle: 'तकनीकी सुरक्षा मानक और जिम्मेदार बग रिपोर्टिंग दिशानिर्देश।',
    summary: 'हम TLS एन्क्रिप्शन, क्लाउड फ़ायरवॉल और शून्य व्यक्तिगत खाता डेटाबेस से उपयोगकर्ताओं की सुरक्षा करते हैं।',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. सुरक्षा और रिपोर्टिंग',
        blocks: [
          {
            type: 'p',
            text: 'साइट TLS 1.2/1.3, HSTS, CSP और रेट-लिमिटिंग का उपयोग करती है। सुरक्षा बग रिपोर्ट legal@tikprofilesviewer.com पर [Security Vulnerability Report] विषय के साथ भेजें।',
          },
        ],
      },
    ],
  },

  'service-availability-policy': {
    slug: 'service-availability-policy',
    navKey: 'legal.nav.availability',
    title: 'सेवा उपलब्धता नीति',
    metaTitle: 'सेवा उपलब्धता नीति',
    metaDescription: 'TikProfilesViewer.com पर अपटाइम और बाहरी नेटवर्क सीमाएं।',
    subtitle: 'अपटाइम लक्ष्य, रखरखाव और बाहरी नेटवर्क सीमाओं की जानकारी।',
    summary: 'हम 24/7 उपलब्धता का प्रयास करते हैं, लेकिन बाहरी नेटवर्क सीमाओं के कारण अस्थायी देरी हो सकती है।',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. उपलब्धता विवरण',
        blocks: [
          {
            type: 'p',
            text: 'मुफ्त सेवा के रूप में कोई वित्तीय SLA नहीं है। समस्या आने पर जांचें कि अकाउंट पब्लिक है या थोड़ा रुककर फिर प्रयास करें, अथवा support@tikprofilesviewer.com पर लिखें।',
          },
        ],
      },
    ],
  },
};