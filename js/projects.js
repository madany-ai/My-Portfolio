/**
 * Projects Showcase
 * - Single source of truth for flagship & curated case studies (bilingual AR/EN)
 * - Focuses on Business ROI, time saved, and operational control (zero tech jargon)
 * - Supports local MP4/WebM demos (e.g., Watanya ERP) and YouTube demos in-page
 * - Deep links: index.html#p=<project-id> opens the project directly
 */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '201001027923';

  var CATEGORIES = {
    all:    { ar: 'كل الأنظمة',                en: 'All Systems' },
    agents: { ar: 'وكلاء المبيعات والعملاء',   en: 'AI Sales & Support' },
    sales:  { ar: 'أتمتة المبيعات والحجوزات', en: 'Sales & Automation' }
  };

  /* Flagship systems opened via showcase CTA (not repeated in the 4-card grid) */
  var FLAGSHIP_PROJECTS = [
    {
      id: 'watanya-erp',
      category: 'all',
      videos: ['_WIoqCwEjGw'],
      industry: { ar: 'التجارة والتوريدات • نظام ERP متكامل', en: 'Trade & Supplies • Custom ERP' },
      title: {
        ar: 'نظام الإدارة المالية والمخازن المتكامل — الوطنية إيجيبت للتجارة والتوريدات',
        en: 'End-to-End Financial & Inventory ERP — Watanya Egypt for Trade & Supplies'
      },
      tagline: {
        ar: 'من عشرات شيتات الإكسيل المتفرقة لنظام واحد يوري المدير العام مكسبه وخسارته ومخازنه في ثواني.',
        en: 'From dozens of scattered Excel sheets to one central system showing real-time profit, loss, and inventory in seconds.'
      },
      result: { ar: 'صفر تشتت إكسيل + قوائم مالية ومخازن متزنة 100%', en: 'Zero Excel chaos + 100% synced financials & inventory' },
      problem: {
        ar: 'الشركة كانت بتعتمد على ملفات إكسيل متفرقة للحسابات والمخازن والعملاء والموردين — ده كان بيسبب تضارب أرقام، تأخر في معرفة صافي الربح والخسارة، وصعوبة متابعة التحصيلات والمخزون وقت اتخاذ القرار.',
        en: 'The company relied on scattered Excel files for accounting, inventory, clients, and suppliers — causing mismatched numbers, delayed profit/loss visibility, and slow collections tracking.'
      },
      solution: {
        ar: 'بنينا نظام ERP مخصص 100% على مقاس شغل الوطنية إيجيبت: نقلنا بيانات الإكسيل بضغطة زر، وربطنا القيود اليومية، العملاء والموردين، المخازن، جرد آخر السنة، والقوائم المالية الخمسة في شاشة تنفيذية واحدة للمدير العام.',
        en: 'We built a 100% custom ERP tailored to Watanya Egypt: one-click Excel migration, unified daily operations, customer/supplier sub-ledgers, warehouse tracking, year-end closing, and 5 real-time financial statements.'
      },
      features: [
        { ar: 'لوحة مدير عام للمكسب والخسارة وتنبيهات الخطر الفورية', en: 'Executive dashboard with profit/loss & early risk alerts' },
        { ar: 'استيراد وتوحيد شيتات الإكسيل السابقة بدون أخطاء', en: 'One-click import & unification of legacy Excel sheets' },
        { ar: 'حسابات العملاء والموردين وكشوف حساب جاهزة للطباعة', en: 'Customer & supplier balances with printable statements' },
        { ar: 'رقابة المخازن (وارد / منصرف / رصيد) وجرد 31/12', en: 'Warehouse stock tracking & year-end inventory valuation' },
        { ar: 'تصدير فوري للقوائم المالية والتقارير (Excel & PDF)', en: 'Instant Excel & PDF export for all financial reports' }
      ],
      value: [
        { ar: 'توفير ساعات طويلة من المراجعة والتجميع اليدوي أسبوعياً', en: 'Saves hours of manual reconciliation every week' },
        { ar: 'المدير العام شايف بوضوح الشركة بتكسب ولا بتخسر وفين التسريب', en: 'Clear, instant visibility into profit, loss, and cash leaks' },
        { ar: 'نظام مصمم على طريقة شغل الشركة وقابل للتوسع مع نموها', en: 'Tailored to company operations and ready to scale' }
      ],
      outcomes: [
        { ar: 'صفر تشتت إكسيل', en: 'Zero Excel Chaos' },
        { ar: 'متابعة لحظية للأرباح', en: 'Real-Time Profit' },
        { ar: 'رقابة مخازن وعملاء', en: 'Stock & Client Control' },
        { ar: 'تصدير PDF & Excel', en: '1-Click Reports' }
      ]
    }
  ];

  /* Curated Top 4 AI Sales & Automation Case Studies */
  var PROJECTS = [
    {
      id: 'home-services-funnel',
      category: 'sales',
      image: 'images/projects/thumb-booking-funnel.webp',
      videos: ['EDAJnDC4m5g'],
      industry: { ar: 'شركات الخدمات', en: 'Service Businesses' },
      title: {
        ar: 'نظام جلب وحجز العملاء تلقائياً 24/7',
        en: '24/7 Automated Lead Capture & Booking System'
      },
      tagline: {
        ar: 'العميل اللي بيكلمك بالليل مش هيروح للمنافس — النظام بيرد عليه ويحجزله وانت نايم.',
        en: 'Stop losing after-hours leads to competitors — the system qualifies and books them while you sleep.'
      },
      result: { ar: 'حجوزات مؤكدة 24/7 بدون موظف مبيعات إضافي', en: '24/7 confirmed bookings without extra sales staff' },
      problem: {
        ar: 'كل مكالمة أو رسالة واتساب مش بيترد عليها بعد مواعيد العمل معناها عميل راح للمنافس. العميل محتاج رد في دقايق مش تاني يوم الصبح.',
        en: 'Every unanswered call or WhatsApp message after hours is revenue handed to a competitor. Customers expect answers in minutes, not next morning.'
      },
      solution: {
        ar: 'نظام مبيعات متكامل يستقبل العميل من الإعلان، يأهّله فوراً على واتساب بأسئلة ذكية، ويحجز له الموعد مباشرة في جدول الشركة مع متابعة تلقائية.',
        en: 'An end-to-end sales funnel that captures ad leads, qualifies them instantly on WhatsApp, and books confirmed appointments directly onto your team calendar.'
      },
      features: [
        { ar: 'استقبال وتأهيل كل عميل جديد في ثواني', en: 'Instant lead qualification in seconds' },
        { ar: 'رد تلقائي ذكي على واتساب باللهجة المناسبة', en: 'Natural WhatsApp conversation & follow-up' },
        { ar: 'حجز المواعيد مباشرة في جدول الفريق', en: 'Direct appointment booking into your calendar' },
        { ar: 'تسجيل كل عميل ومتابعته حتى إتمام البيع', en: 'Full lead tracking until close' }
      ],
      value: [
        { ar: 'مفيش عميل بيضيع بسبب التأخير في الرد', en: 'Zero revenue lost to slow response times' },
        { ar: 'جدول مليان مواعيد بيع مؤكدة بدون مجهود يدوي', en: 'A full calendar of qualified appointments' },
        { ar: 'زيادة المبيعات بدون زيادة عدد الموظفين', en: 'Scale client intake without scaling headcount' }
      ],
      outcomes: [
        { ar: 'رد في ثواني 24/7', en: '24/7 Instant Reply' },
        { ar: 'حجوزات مؤكدة', en: 'Confirmed Bookings' },
        { ar: 'صفر عملاء ضائعين', en: 'Zero Lost Leads' }
      ]
    },
    {
      id: 'whatsapp-agent',
      category: 'agents',
      image: 'images/projects/thumb-whatsapp-agent.webp',
      videos: ['U_SzGpGQdeI'],
      industry: { ar: 'عيادات • مراكز • خدمات', en: 'Clinics • Centers • Services' },
      title: {
        ar: 'وكيل واتساب الذكي لحجز المواعيد وخدمة العملاء',
        en: 'WhatsApp AI Agent for Appointments & Client Support'
      },
      tagline: {
        ar: 'بيزنس شغال طول اليوم على واتساب — يحجز، يجاوب، ويذكّر العملاء بالموعد تلقائياً.',
        en: 'Always-on service on WhatsApp — booking appointments, answering questions, and cutting no-shows.'
      },
      result: { ar: 'حجوزات تلقائية + تقليل الغياب بالتذكيرات', en: 'Auto-bookings + fewer no-shows via reminders' },
      problem: {
        ar: 'العيادات ومقدمي الخدمات بتجيلهم طلبات حجز وأسئلة طول اليوم. الرسالة الفايتة معناها فلوس ضايعة، والجدولة اليدوية بطيئة ومليانة أخطاء.',
        en: 'Clinics and service businesses receive booking requests around the clock. Missed messages mean lost revenue, and manual scheduling is slow and error-prone.'
      },
      solution: {
        ar: 'وكيل ذكي على واتساب بيتكلم مع العميل بشكل طبيعي، يجمع بيانات الحجز، يأكد الموعد، ويبعت تذكير قبل الموعد — مع تحويل سلس لموظف بشري وقت الحاجة.',
        en: 'An intelligent WhatsApp rep that chats naturally, collects booking details, confirms slots automatically, and sends reminders — with smooth human handoff when needed.'
      },
      features: [
        { ar: 'محادثة طبيعية بالعربي على واتساب', en: 'Natural Arabic & English WhatsApp support' },
        { ar: 'حجز وتأكيد وتعديل المواعيد تلقائياً', en: 'Automated booking, confirmation & rescheduling' },
        { ar: 'الرد الفوري على الأسئلة والأسعار', en: 'Instant answers on services and pricing' },
        { ar: 'تذكير تلقائي قبل الموعد لتقليل الغياب', en: 'Automated reminders to reduce no-shows' }
      ],
      value: [
        { ar: 'حجوزات 24/7 بدون ضغط على موظفي الاستقبال', en: '24/7 bookings with zero front-desk overload' },
        { ar: 'تقليل نسبة الغياب عن المواعيد', en: 'Fewer missed appointments and empty slots' },
        { ar: 'خدمة عملاء سريعة ترفع ثقة العميل', en: 'Fast response that builds immediate trust' }
      ],
      outcomes: [
        { ar: 'توفير وقت الاستقبال', en: 'Saves Staff Time' },
        { ar: 'تقليل الغياب', en: 'Fewer No-Shows' },
        { ar: 'متاح 24/7', en: 'Always Available' }
      ]
    },
    {
      id: 'enterprise-rag',
      category: 'agents',
      image: 'images/projects/thumb-knowledge-ai.webp',
      videos: ['zxAgNdlQ4jg'],
      industry: { ar: 'شركات الخدمات والمبيعات', en: 'Service & Sales Companies' },
      title: {
        ar: 'مساعد مبيعات وخدمة عملاء مربوط ببيانات الشركة — TechnoHome',
        en: 'Company-Knowledge AI Support & Sales Agent — TechnoHome'
      },
      tagline: {
        ar: 'كل كتالوجات وأسعار وإجراءات شركتك في إجابات فورية دقيقة بدون انتظار موظف.',
        en: 'Your entire catalog, pricing, and policies delivered in instant, accurate customer answers.'
      },
      result: { ar: 'إجابات دقيقة فورية من مستندات الشركة بدون تخمين', en: 'Instant, accurate answers grounded in company docs' },
      problem: {
        ar: 'شركات الخدمات عندها كتالوجات وأسعار وإجراءات كتير، والموظف الجديد أو العميل بياخد وقت طويل عشان يوصل للمعلومة الصح.',
        en: 'Service companies have extensive catalogs, pricing, and procedures — making it slow for staff and customers to get accurate answers during live chats.'
      },
      solution: {
        ar: 'نظام معرفة مركزي مربوط بملفات الشركة الحقيقية: يقرأ الكتالوجات والأسعار ويرد على العميل أو الموظف بإجابة دقيقة وموثقة في ثواني.',
        en: 'A central knowledge system connected directly to your company documents — answering pricing, service, and policy questions accurately in seconds.'
      },
      features: [
        { ar: 'استرجاع المعلومة الصح من ملفات الشركة فقط', en: 'Answers strictly from your verified company docs' },
        { ar: 'ردود دقيقة عن الأسعار والمواصفات والإجراءات', en: 'Accurate pricing, specs & policy responses' },
        { ar: 'تأهيل العميل وتحويله للحجز أو المبيعات', en: 'Lead qualification and booking handoff' }
      ],
      value: [
        { ar: 'تحويل ملفات الشركة الثابتة لموظف مبيعات ذكي', en: 'Turns static PDFs into a 24/7 sales assistant' },
        { ar: 'تقليل الأخطاء في الأسعار والمعلومات', en: 'Eliminates inconsistent or wrong pricing quotes' },
        { ar: 'توفير وقت تدريب الموظفين الجدد', en: 'Cuts onboarding and repetitive inquiry time' }
      ],
      outcomes: [
        { ar: 'إجابات موثقة 100%', en: '100% Grounded' },
        { ar: 'صفر تخمين', en: 'No Guesswork' },
        { ar: 'دعم المبيعات', en: 'Sales Enablement' }
      ]
    },
    {
      id: 'ai-sdr',
      category: 'sales',
      image: 'images/projects/thumb-b2b-sales.webp',
      videos: ['7WQ91SdPmzk', 'ccnMCRKQ7_c'],
      industry: { ar: 'مبيعات الشركات B2B', en: 'B2B Sales Teams' },
      title: {
        ar: 'نظام أتمتة المبيعات والمتابعة المستمرة B2B',
        en: 'B2B Sales Outreach & Follow-Up Automation'
      },
      tagline: {
        ar: 'مفيش عميل محتمل بيتنسي — بحث، رسالة مخصصة لكل شركة، ومتابعة أوتوماتيك.',
        en: 'Zero leads falling through the cracks — automated prospect research, outreach, and follow-ups.'
      },
      result: { ar: 'صفر عملاء بيتنسوا من غير متابعة', en: 'Zero leads forgotten without follow-up' },
      problem: {
        ar: 'فرق المبيعات بتضيّع ساعات يومياً في البحث عن العملاء وكتابة رسائل يدوي، ومعظم المتابعات بتتنسي فالعملاء بيبردوا.',
        en: 'Sales teams lose hours daily researching prospects and writing manual emails, while follow-ups get forgotten and warm leads go cold.'
      },
      solution: {
        ar: 'نظام مبيعات أوتوماتيك يجهز بيانات كل عميل، يبعت رسالة مخصصة لاحتياج شركته، ويسجل كل حاجة في الـ CRM مع متابعة مجدولة تلقائياً.',
        en: 'An automated sales pipeline that enriches prospect profiles, sends tailored outreach, syncs to your CRM, and runs timed follow-up sequences.'
      },
      features: [
        { ar: 'تجهيز وتأهيل قوائم العملاء تلقائياً', en: 'Automated prospect research & qualification' },
        { ar: 'رسائل مخصصة لكل عميل حسب مجال شركته', en: 'Personalized messaging per target company' },
        { ar: 'متابعات مجدولة وتحديث فوري للـ CRM', en: 'Scheduled follow-ups & automatic CRM sync' }
      ],
      value: [
        { ar: 'توفير ساعات من شغل المبيعات اليدوي المتكرر', en: 'Eliminates hours of repetitive manual outreach' },
        { ar: 'نسبة ردود أعلى بفضل الرسائل المخصصة', en: 'Higher reply rates from tailored messaging' },
        { ar: 'توسيع المبيعات من غير توظيف فريق أكبر', en: 'Scale outbound pipeline without hiring more reps' }
      ],
      outcomes: [
        { ar: 'متابعة أوتوماتيك', en: 'Auto Follow-Up' },
        { ar: 'توفير ساعات يومياً', en: 'Hours Saved Daily' },
        { ar: 'مبيعات قابلة للتوسع', en: 'Scalable Pipeline' }
      ]
    }
  ];

  var ALL_PROJECTS = FLAGSHIP_PROJECTS.concat(PROJECTS);

  /* ---------------- Helpers ---------------- */
  function lang() {
    return document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'ar';
  }
  function t(obj) { return obj ? (obj[lang()] || obj.ar) : ''; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function i18nAttrs(obj) {
    return 'data-ar="' + esc(obj.ar) + '" data-en="' + esc(obj.en) + '"';
  }
  function ytEmbed(id) {
    return 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
  }

  var ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z"/></svg>';
  var ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
  var ICON_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>';

  /* ---------------- Render: filters + cards ---------------- */
  function renderFilters(container) {
    var html = Object.keys(CATEGORIES).map(function (key, i) {
      var count = key === 'all' ? PROJECTS.length : PROJECTS.filter(function (p) { return p.category === key; }).length;
      return '<button type="button" class="pf-btn' + (i === 0 ? ' active' : '') + '" data-filter="' + key + '" aria-pressed="' + (i === 0) + '">' +
        '<span ' + i18nAttrs(CATEGORIES[key]) + '>' + esc(CATEGORIES[key].ar) + '</span>' +
        '<span class="pf-count">' + count + '</span></button>';
    }).join('');
    container.innerHTML = html;

    container.addEventListener('click', function (e) {
      var btn = e.target.closest('.pf-btn');
      if (!btn) return;
      var filter = btn.getAttribute('data-filter');
      container.querySelectorAll('.pf-btn').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on);
      });
      document.querySelectorAll('.case-card').forEach(function (card) {
        var show = filter === 'all' || card.getAttribute('data-category') === filter;
        card.hidden = !show;
      });
    });
  }

  function renderCards(grid) {
    grid.innerHTML = PROJECTS.map(function (p, i) {
      var isVideo = !!(p.videos && p.videos.length);
      var badge = isVideo
        ? { ar: 'شاهد النظام شغال', en: 'Watch it in action' }
        : { ar: 'شاهد العرض', en: 'View the demo' };
      var outcomeChips = (p.outcomes || []).slice(0, 3).map(function (x) {
        return '<span ' + i18nAttrs(x) + '>' + esc(x.ar) + '</span>';
      }).join('');
      return '' +
        '<article class="case-card" data-category="' + p.category + '" data-id="' + p.id + '" tabindex="0" role="button" aria-haspopup="dialog">' +
          '<div class="case-media">' +
            '<img src="' + p.image + '" alt="' + esc(p.title.en) + '" loading="lazy" decoding="async" width="600" height="600">' +
            '<span class="case-num">' + String(i + 1).padStart(2, '0') + '</span>' +
            '<span class="case-play" aria-hidden="true">' + ICON_PLAY + '</span>' +
            (p.videos && p.videos.length > 1 ? '<span class="case-multi" ' + i18nAttrs({ ar: p.videos.length + ' فيديو', en: p.videos.length + ' videos' }) + '>' + p.videos.length + ' فيديو</span>' : '') +
          '</div>' +
          '<div class="case-body">' +
            '<div class="case-meta">' +
              '<span class="case-cat cat-' + p.category + '" ' + i18nAttrs(CATEGORIES[p.category]) + '>' + esc(CATEGORIES[p.category].ar) + '</span>' +
              '<span class="case-industry" ' + i18nAttrs(p.industry) + '>' + esc(p.industry.ar) + '</span>' +
            '</div>' +
            '<h3 class="case-title" ' + i18nAttrs(p.title) + '>' + esc(p.title.ar) + '</h3>' +
            '<p class="case-tagline" ' + i18nAttrs(p.tagline) + '>' + esc(p.tagline.ar) + '</p>' +
            '<div class="case-result">' + ICON_CHECK + '<span ' + i18nAttrs(p.result) + '>' + esc(p.result.ar) + '</span></div>' +
            '<div class="case-tech">' + outcomeChips + '</div>' +
            '<span class="case-cta"><span ' + i18nAttrs(badge) + '>' + esc(badge.ar) + '</span>' + ICON_ARROW + '</span>' +
          '</div>' +
        '</article>';
    }).join('');

    grid.addEventListener('click', function (e) {
      var card = e.target.closest('.case-card');
      if (card) openProject(card.getAttribute('data-id'));
    });
    grid.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var card = e.target.closest('.case-card');
      if (!card) return;
      e.preventDefault();
      openProject(card.getAttribute('data-id'));
    });
  }

  /* ---------------- Modal ---------------- */
  var modal, mediaEl, bodyEl, currentId = null, currentVideo = 0, lastFocus = null;

  function waLink(p) {
    var msg = lang() === 'en'
      ? 'Hi Mohamed, I saw "' + p.title.en + '" on your portfolio and I want a similar system for my business.'
      : 'السلام عليكم يا محمد، شفت "' + p.title.ar + '" على موقعك ومحتاج نظام مشابه لشركتي.';
    return 'https://api.whatsapp.com/send?phone=' + WHATSAPP_NUMBER + '&text=' + encodeURIComponent(msg);
  }

  function renderMedia(p) {
    if (p.localVideo) {
      mediaEl.className = 'pm-media';
      mediaEl.innerHTML =
        '<video controls autoplay playsinline preload="metadata" poster="' + esc(p.poster || '') + '" style="width:100%;height:100%;object-fit:contain;background:#000;">' +
          '<source src="' + esc(p.localVideo) + '" type="video/webm">' +
        '</video>';
      return;
    }
    if (p.embed) {
      mediaEl.className = 'pm-media is-post';
      mediaEl.innerHTML = '<iframe src="' + p.embed + '" title="' + esc(p.title.en) + '" allowfullscreen loading="lazy"></iframe>';
      return;
    }
    mediaEl.className = 'pm-media';
    mediaEl.innerHTML = '<iframe src="' + ytEmbed(p.videos[currentVideo]) + '" title="' + esc(p.title.en) +
      '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
  }

  function renderBody(p) {
    var L = lang();
    var labels = {
      problem:  { ar: 'المشكلة في البيزنس', en: 'The Business Problem' },
      solution: { ar: 'الحل والنظام', en: 'The Custom Solution' },
      features: { ar: 'النظام بيعمل إيه لشركتك', en: 'What the System Does' },
      value:    { ar: 'العائد على الاستثمار (ROI)', en: 'Business Value & ROI' },
      outcomes: { ar: 'أبرز النتائج', en: 'Key Outcomes' },
      cta:      { ar: 'عايز نظام زي ده لشركتك؟ احجز استشارة على واتساب', en: 'Want a system like this? Chat on WhatsApp' },
      prev:     { ar: 'السابق', en: 'Previous' },
      next:     { ar: 'التالي', en: 'Next' },
      video:    { ar: 'فيديو', en: 'Video' },
      copy:     { ar: 'نسخ رابط المشروع', en: 'Copy project link' }
    };
    function lb(k) { return labels[k][L]; }

    var tabs = '';
    if (p.videos && p.videos.length > 1) {
      tabs = '<div class="pm-tabs" role="tablist">' + p.videos.map(function (_, i) {
        return '<button type="button" role="tab" class="pm-tab' + (i === currentVideo ? ' active' : '') + '" data-video="' + i + '" aria-selected="' + (i === currentVideo) + '">' + lb('video') + ' ' + (i + 1) + '</button>';
      }).join('') + '</div>';
    }

    var list = function (items) {
      return '<ul class="pm-list">' + items.map(function (it) { return '<li>' + ICON_CHECK + '<span>' + esc(t(it)) + '</span></li>'; }).join('') + '</ul>';
    };

    var idx = ALL_PROJECTS.findIndex(function (x) { return x.id === p.id; });
    var prev = ALL_PROJECTS[(idx - 1 + ALL_PROJECTS.length) % ALL_PROJECTS.length];
    var next = ALL_PROJECTS[(idx + 1) % ALL_PROJECTS.length];

    var catLabel = CATEGORIES[p.category] ? t(CATEGORIES[p.category]) : (L === 'en' ? 'Custom ERP' : 'نظام مخصص');

    bodyEl.innerHTML = '' +
      tabs +
      '<div class="pm-head">' +
        '<div class="case-meta">' +
          '<span class="case-cat cat-' + (p.category === 'all' ? 'sales' : p.category) + '">' + esc(catLabel) + '</span>' +
          '<span class="case-industry">' + esc(t(p.industry)) + '</span>' +
        '</div>' +
        '<h3 id="pm-title" class="pm-title">' + esc(t(p.title)) + '</h3>' +
        '<p class="pm-tagline">' + esc(t(p.tagline)) + '</p>' +
      '</div>' +
      '<div class="pm-ps">' +
        '<div class="pm-box pm-problem"><h4>' + lb('problem') + '</h4><p>' + esc(t(p.problem)) + '</p></div>' +
        '<div class="pm-box pm-solution"><h4>' + lb('solution') + '</h4><p>' + esc(t(p.solution)) + '</p></div>' +
      '</div>' +
      '<div class="pm-cols">' +
        '<div><h4 class="pm-h">' + lb('features') + '</h4>' + list(p.features) + '</div>' +
        '<div><h4 class="pm-h">' + lb('value') + '</h4>' + list(p.value) +
          (p.outcomes ? '<h4 class="pm-h" style="margin-top:1.25rem">' + lb('outcomes') + '</h4><div class="case-tech">' + p.outcomes.map(function (x) { return '<span>' + esc(t(x)) + '</span>'; }).join('') + '</div>' : '') +
        '</div>' +
      '</div>' +
      '<a class="btn btn-primary pm-cta" target="_blank" rel="noopener" href="' + waLink(p) + '">' + lb('cta') + ICON_ARROW + '</a>' +
      '<div class="pm-nav">' +
        '<button type="button" class="pm-navbtn" data-go="' + prev.id + '"><span class="pm-arrow pm-arrow-prev">' + ICON_ARROW + '</span><span><small>' + lb('prev') + '</small>' + esc(t(prev.title)) + '</span></button>' +
        '<button type="button" class="pm-copy" data-copy="' + p.id + '">' + lb('copy') + '</button>' +
        '<button type="button" class="pm-navbtn pm-navbtn-next" data-go="' + next.id + '"><span><small>' + lb('next') + '</small>' + esc(t(next.title)) + '</span><span class="pm-arrow">' + ICON_ARROW + '</span></button>' +
      '</div>';
  }

  function openProject(id, opts) {
    var p = ALL_PROJECTS.find(function (x) { return x.id === id; });
    if (!p) return;
    if (!modal.classList.contains('active')) lastFocus = document.activeElement;
    currentId = id;
    currentVideo = 0;
    renderMedia(p);
    renderBody(p);
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.pm-dialog').scrollTop = 0;
    modal.querySelector('.pm-close').focus({ preventScroll: true });
    if (!(opts && opts.fromHash)) {
      history.replaceState(null, '', '#p=' + id);
    }
  }

  function closeProject() {
    if (!modal.classList.contains('active')) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    mediaEl.innerHTML = ''; // stops video immediately
    currentId = null;
    if (location.hash.indexOf('#p=') === 0) {
      history.replaceState(null, '', location.pathname + location.search + '#projects');
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function initModal() {
    modal = document.getElementById('projectModal');
    if (!modal) return;
    mediaEl = modal.querySelector('.pm-media');
    bodyEl = modal.querySelector('.pm-body');

    modal.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) return closeProject();
      var go = e.target.closest('[data-go]');
      if (go) return openProject(go.getAttribute('data-go'));
      var tab = e.target.closest('.pm-tab');
      if (tab) {
        currentVideo = parseInt(tab.getAttribute('data-video'), 10) || 0;
        var p = ALL_PROJECTS.find(function (x) { return x.id === currentId; });
        renderMedia(p);
        modal.querySelectorAll('.pm-tab').forEach(function (b, i) {
          b.classList.toggle('active', i === currentVideo);
          b.setAttribute('aria-selected', i === currentVideo);
        });
        return;
      }
      var copy = e.target.closest('[data-copy]');
      if (copy) {
        var url = location.origin + location.pathname + '#p=' + copy.getAttribute('data-copy');
        var done = function () {
          var old = copy.textContent;
          copy.textContent = lang() === 'en' ? 'Link copied ✓' : 'تم نسخ الرابط ✓';
          setTimeout(function () { copy.textContent = old; }, 1800);
        };
        if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, done); else done();
      }
    });

    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-open-project]');
      if (trigger) {
        e.preventDefault();
        openProject(trigger.getAttribute('data-open-project'));
      }
    });

    document.addEventListener('keydown', function (e) {
      var trigger = e.target.closest && e.target.closest('[data-open-project]');
      if (trigger && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        openProject(trigger.getAttribute('data-open-project'));
        return;
      }
      if (!modal.classList.contains('active')) return;
      if (e.key === 'Escape') closeProject();
      if (e.key === 'Tab') {
        var f = modal.querySelectorAll('button, a[href], iframe, video, [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    new MutationObserver(function () {
      if (currentId) {
        var p = ALL_PROJECTS.find(function (x) { return x.id === currentId; });
        renderBody(p);
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });
  }

  function handleHash() {
    var m = location.hash.match(/^#p=([\w-]+)/);
    if (m) openProject(m[1], { fromHash: true });
  }

  /* ---------------- Platform galleries (Watanya ERP & LMS) ---------------- */
  function initPlatformGalleries() {
    document.querySelectorAll('.platform-showcase').forEach(function (root) {
      var main = root.querySelector('.pg-main img');
      var url = root.querySelector('.pg-url');
      var link = root.querySelector('a.pg-main');
      if (!main || !url) return;
      root.querySelectorAll('.pg-thumb').forEach(function (th) {
        th.addEventListener('click', function () {
          root.querySelectorAll('.pg-thumb').forEach(function (x) { x.classList.remove('active'); });
          th.classList.add('active');
          main.style.opacity = '0';
          setTimeout(function () {
            main.src = th.getAttribute('data-src');
            main.alt = th.getAttribute('data-alt') || '';
            url.textContent = th.getAttribute('data-url');
            if (link) {
              link.href = 'https://' + th.getAttribute('data-url').split('/')[0] + '/';
            }
            main.style.opacity = '1';
          }, 150);
        });
      });
    });
  }

  /* ---------------- Boot ---------------- */
  var filters = document.getElementById('projectFilters');
  var grid = document.getElementById('projectsGrid');
  if (filters) renderFilters(filters);
  if (grid) renderCards(grid);
  initModal();
  initPlatformGalleries();
  window.addEventListener('hashchange', handleHash);
  document.addEventListener('DOMContentLoaded', handleHash);
})();
