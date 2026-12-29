(() => {
  'use strict';

  const STAGE_SCREENS = [
    {
      id: 'home',
      src: 'screenshots/01-hero-home-sanctuary.webp',
      srcset: 'screenshots/01-hero-home-sanctuary-800w.webp 800w, screenshots/01-hero-home-sanctuary.webp 1600w',
      lightSrc: 'screenshots/02-home-english-light.webp',
      lightSrcset: 'screenshots/02-home-english-light-800w.webp 800w, screenshots/02-home-english-light.webp 1600w',
      tag: 'HOME SANCTUARY',
      titleEn: 'RAFF / Maktaba — Home Reading Sanctuary',
      titleAr: 'رَفّ / مكتبة — الشاشة الرئيسية للقراءة الهادئة',
      captionEn: 'Forgiving fuzzy search, Continue Reading focus card, and Favorite Books shelf in Fluent 2 Dark Mode.',
      captionAr: 'بحث تقريبي ذكي يتجاوز الأخطاء الإملائية، بطاقة متابعة القراءة، ورف الكتب المفضلة بنظام Fluent 2 الداكن.',
      altEn: 'RAFF / Maktaba Home Reading Sanctuary in Fluent 2 Dark Mode showing Continue Reading and Favorite Books',
      altAr: 'الشاشة الرئيسية لتطبيق رَفّ / مكتبة بالوضع الداكن تعرض متابعة القراءة والكتب المفضلة',
    },
    {
      id: 'reader',
      src: 'screenshots/04-reader-parallel-translation.webp',
      tag: '50/50 PARALLEL READER',
      titleEn: 'Integrated Reader — 50/50 Line-by-Line Translation',
      titleAr: 'القارئ المدمج — الترجمة المتوازية 50/50 سطر بسطر',
      captionEn: 'Side-by-side Original ↔ Arabic rows powered by offline Hy-MT3 with inline dotted vocabulary highlights.',
      captionAr: 'عرض متوازٍ سطر بسطر بين النص الأصلي والترجمة عبر Hy-MT3 أوفلاين مع تسطير تلقائي لمفردات القاموس.',
      altEn: 'Integrated book reader with 50/50 parallel translation pane and underlined vocabulary terms',
      altAr: 'قارئ الكتب المدمج مع لوحة الترجمة المتوازية وتسطير الكلمات المحفوظة في القاموس',
    },
    {
      id: 'graph',
      src: 'screenshots/03-knowledge-graph-obsidian.webp',
      tag: '60 FPS CANVAS GRAPH',
      titleEn: 'Interactive Obsidian-Style Knowledge Graph',
      titleAr: 'خريطة المعرفة التفاعلية 60 FPS بأسلوب Obsidian',
      captionEn: 'Spatial-hash force physics, directional prerequisite arrows, Local Graph (1–3 hops), and live Display & Forces controls.',
      captionAr: 'محرك فيزياء 60 FPS، أسهم المتطلبات المسبقة، جراف محلي بعمق 1–3 درجات، ولوحة تحكم فورية للعرض والفيزياء.',
      altEn: 'Obsidian-style 60 FPS interactive knowledge graph connecting library books by domain, series, and prerequisites',
      altAr: 'خريطة المعرفة التفاعلية تربط الكتب حسب المجال والسلسلة والمتطلبات المسبقة',
    },
    {
      id: 'roadmap',
      src: 'screenshots/05-roadmap-learning-paths.webp',
      tag: 'ROADMAP.SH TREES',
      titleEn: 'Career Learning Paths — Interactive Roadmap Tree',
      titleAr: 'مسارات التعلم التخصصية — شجرة roadmap.sh التفاعلية',
      captionEn: 'Branching Foundations → Practice → Mastery trees synthesized directly from books on your hard drive.',
      captionAr: 'شجرة تدرّج تفاعلية من التأسيس إلى الإتقان مبنية مباشرة من كتب مكتبتك الفعلية مع تتبع الإنجاز.',
      altEn: 'Interactive roadmap.sh style learning path tree organized into Foundations, Practice, and Mastery milestones',
      altAr: 'شجرة مسارات التعلم التخصصية مقسمة إلى مراحل التأسيس والتطبيق والإتقان',
    },
    {
      id: 'local-ai',
      src: 'screenshots/07-offline-translation-models.webp',
      tag: 'ON-DEMAND LLAMA-SERVER',
      titleEn: 'Offline Translation Models Explorer (GGUF)',
      titleAr: 'مستكشف نماذج الترجمة الأوفلاين (llama-server)',
      captionEn: 'Zero-bloat external llama-server runtime (Vulkan/CPU) with curated Hy-MT3, TranslateGemma, and Qwen GGUF models.',
      captionAr: 'محرك llama-server خارجي يعمل عند الطلب (Vulkan/CPU) مع نماذج Hy-MT3 وTranslateGemma وQwen بدون تضخيم حجم التطبيق.',
      altEn: 'Offline Translation Models Explorer showing external llama-server status and curated GGUF models',
      altAr: 'مستكشف نماذج الترجمة الأوفلاين يعرض حالة llama-server ونماذج GGUF',
    },
    {
      id: 'opds',
      src: 'screenshots/08-open-catalog-opds.webp',
      tag: 'OPEN BOOKS & OPDS 1.2',
      titleEn: 'Legal Open Books & Custom OPDS 1.2 Explorer',
      titleAr: 'المكتبة المفتوحة وفهارس OPDS 1.2 القانونية',
      captionEn: 'Browse DOAB/OAPEN academic PDFs, Project Gutenberg, Standard Ebooks, or your own Calibre-Web / Kavita OPDS server.',
      captionAr: 'تصفح واستيراد كتب DOAB/OAPEN الأكاديمية وGutenberg وStandard Ebooks أو ربط خادم Calibre-Web / Kavita الشخصي.',
      altEn: 'Open Books and OPDS 1.2 Explorer displaying DOAB open-access computer science books with 1-click download',
      altAr: 'مستكشف الكتب المفتوحة وفهارس OPDS 1.2 يعرض مراجع أكاديمية قابلة للاستيراد المباشر',
    },
  ];

  const EXTRA_LIGHTBOX_ITEMS = [
    {
      id: 'series',
      src: 'screenshots/06-book-details-series-tracker.webp',
      titleEn: 'Book Details — Hardcover Series Tracker & Citations',
      titleAr: 'تفاصيل الكتاب — متتبع سلاسل Hardcover والتوثيق المرجعي',
      captionEn: 'Ordered series completion (#1..#5) highlighting owned vs. missing books with 1-click Open Access search and APA/MLA/IEEE/BibTeX copy.',
      captionAr: 'تتبع أجزاء السلسلة (#1..#5) مع تمييز الكتب المملوكة والناقصة وزر بحث مجاني ونسخ التوثيق المرجعي.',
    },
    {
      id: 'light',
      src: 'screenshots/02-home-english-light.webp',
      titleEn: 'Native English LTR — Readwise Warm Paper Light Mode',
      titleAr: 'الواجهة الإنجليزية LTR — نظام Readwise Warm Paper النهاري',
      captionEn: 'Full bidirectional mirroring across 4 Design Systems (Fluent 2, Readwise, IBM Carbon, GitHub Primer) plus WCAG AAA High Contrast.',
      captionAr: 'انعكاس كامل بين العربية RTL والإنجليزية LTR عبر 4 أنظمة تصميم ووضع التباين العالي WCAG AAA.',
    },
  ];

  const ALL_GALLERY = [...STAGE_SCREENS, ...EXTRA_LIGHTBOX_ITEMS];

  const I18N = {
    en: {
      brandName: 'RAFF / Maktaba',
      brandMark: 'R',
      navTour: 'Tour',
      navReader: 'Reader & AI',
      navKnowledge: 'Knowledge',
      navArch: 'Architecture',
      navInstall: 'Install',
      langToggle: 'عربي',
      themeDarkLabel: 'Dark',
      themeLightLabel: 'Light',
      contrastLabel: 'AAA',
      heroTitle: 'Your offline reading sanctuary for 1,000+ books.',
      heroLead:
        'A compact 13.2 MiB native desktop library organizer, PDF/EPUB reader with 50/50 parallel AI translation, 60 FPS Obsidian-style knowledge graph, and FSRS v5 vocabulary studio — built with Tauri v2, Rust, React 19, and SQLite FTS5.',
      ctaDownload: 'Download for Windows',
      ctaSource: 'Explore Feature Tour',
      specEngineVal: 'Tauri v2 · Rust 2021',
      specEngineKey: 'Native core & HTTP Range streaming',
      specSearchVal: 'SQLite WAL + FTS5',
      specSearchKey: 'Arabic & English full-text concordance',
      specTestsVal: '282 Passing Tests',
      specTestsKey: '88 Rust · 174 Vitest · 20 E2E',
      specSizeVal: '13.2 MiB Installer',
      specSizeKey: '0 bundled AI weights · external llama-server',
      zoomBtn: 'Inspect',
      tabHome: 'Home Sanctuary',
      tabReader: '50/50 Reader',
      tabGraph: 'Knowledge Graph',
      tabRoadmap: 'Learning Trees',
      tabLocalAi: 'Offline AI',
      tabOpds: 'Open Books / OPDS',
      bandReaderTitle: 'Distraction-free reading paired with hybrid offline & cloud AI',
      bandReaderDesc:
        'Open 50+ MB PDFs instantaneously via Tauri scoped asset:// HTTP Range streaming, study side-by-side with line-aligned translations cached in SQLite, and run open-weight GGUF models completely offline without bloating the app.',
      readerHeading: '50/50 Parallel Line-by-Line Translation & Vocabulary Vault',
      readerBody:
        'Built for deep technical reading in English and Arabic. Broken PDF line wraps are reflowed cleanly, technical terms stay shielded, and active Learning words from your FSRS v5 dictionary are subtly underlined inline as you read.',
      readerPt1Title: 'Persistent SQLite Cache',
      readerPt1Val: 'page_translations + SHA hash check',
      readerPt2Title: 'Multi-Provider Gateway',
      readerPt2Val: 'llama-server · Gemini 4 · OpenRouter · Ollama',
      readerPt3Title: 'One-Click Study Export',
      readerPt3Val: 'Obsidian .md · PDF Burn-In · Anki .tsv',
      readerPt4Title: '4 Paper Surfaces',
      readerPt4Val: 'Parchment · Crisp · Sepia · Night',
      offlineHeading: 'On-Demand External llama-server (Zero Installer Bloat)',
      offlineBody:
        'The desktop installer stays lean at 13.2 MiB. When you want 100% private offline translation, RAFF downloads llama-server (Vulkan GPU or CPU) and your chosen GGUF models into %LOCALAPPDATA%, launching on demand and auto-stopping after idle timeout to free RAM.',
      offlinePt1Title: 'Curated MT Models',
      offlinePt1Val: 'Hy-MT3 1.8B/7B · TranslateGemma 4B · Qwen 3.5',
      offlinePt2Title: 'Open Discovery',
      offlinePt2Val: 'Live Hugging Face GGUF search + local import',
      offlinePt3Title: 'Idle RAM Protection',
      offlinePt3Val: 'Auto-stops server after configurable idle window',
      offlinePt4Title: 'Secret Isolation',
      offlinePt4Val: 'Cloud API keys encrypted in OS Credential Manager',
      bandKnowledgeTitle: 'Turn a passive folder of PDFs into a living knowledge network',
      bandKnowledgeDesc:
        'RAFF extracts series, authors, prerequisites, and OpenAlex scientific concepts to connect every book visually — then guides you from Foundations to Mastery.',
      wbTabGraph: '60 FPS Knowledge Graph',
      wbTabRoadmap: 'roadmap.sh Learning Trees',
      wbTabSeries: 'Hardcover Series Tracker',
      wbGraphHeading: 'Obsidian-Style 60 FPS Canvas Constellation',
      wbGraphBody:
        'A custom HTML5 Canvas physics engine accelerated by spatial hashing renders dense book clusters smoothly with live node dragging, progressive zoom-based label culling, and directional prerequisite arrows.',
      wbGraphPt1: 'Global Graph + Local Graph (1–3 hop neighborhood) on double-click',
      wbGraphPt2: 'Collapsible Display, Forces, and Domain Color Groups controls',
      wbGraphPt3: 'Enriched automatically with OpenAlex academic concepts & Hardcover tags',
      wbRoadmapHeading: 'Interactive roadmap.sh Career Learning Trees',
      wbRoadmapBody:
        'Auto-curate or hand-craft structured study paths from your existing files. Books are arranged across Foundations, Practice, and Mastery branches with live reading progress synced from the reader.',
      wbRoadmapPt1: 'Visual milestone spine with live completion percentages',
      wbRoadmapPt2: 'Side inspector to jump straight to the book’s last read page',
      wbRoadmapPt3: 'Zero external subscriptions — built purely from books you own',
      wbSeriesHeading: 'Hardcover Series Tracker & Academic Citations',
      wbSeriesBody:
        'Automatically maps ordered series (#1, #2, #3...) against your local shelf, showing owned volumes ready to open and missing volumes with 1-click legal Open Access search.',
      wbSeriesPt1: 'Hardcover GraphQL API integration with local-library series fallback',
      wbSeriesPt2: '1-click APA, MLA, IEEE, and BibTeX citation generator',
      wbSeriesPt3: 'Metadata completeness score, custom tags, shelves, and personal Markdown reviews',
      bandBilingualTitle: 'Native Arabic RTL / English LTR craft & legal Open Books',
      bandBilingualDesc:
        'Every margin, icon, sidebar, and typography pairing mirrors structurally via CSS logical properties — and you can test the exact app design systems live on this page right now.',
      bilingualHeading: 'Four Design Systems + WCAG AAA High Contrast',
      bilingualBody:
        'Switch instantaneously between Fluent 2 Dark, Readwise Warm Paper Light, IBM Carbon v11, and GitHub Primer. Arabic typography strictly avoids letter-spacing distortion and preserves Western ASCII numerals (0-9) for crisp technical scanning.',
      tryReadwiseBtn: 'Preview Readwise Paper Light',
      tryFluentBtn: 'Preview Fluent 2 Dark',
      tryRtlBtn: 'Switch Page to Arabic (RTL)',
      opdsHeading: 'Legal Open Books & Custom OPDS 1.2 Explorer',
      opdsBody:
        'Search peer-reviewed DOAB / OAPEN computer-science PDFs, Project Gutenberg, and Standard Ebooks — or connect your self-hosted Calibre-Web or Kavita OPDS 1.2 server. Every download enforces SSRF validation, PDF/EPUB magic-byte checks, and SHA-256 deduplication.',
      bandArchTitle: 'Engineered for speed, safety, and zero lock-in',
      bandArchDesc:
        'Every layer—from Rust’s parallel scanner and scoped Tauri asset streaming to TypeScript Anti-Corruption mappers and 282 CI-verified tests—is designed to protect your files and keep large libraries effortless.',
      ledgerPerfTitle: 'Performance & Native Rust Core',
      ledgerSecTitle: 'Security, Safety & CI Verification',
      pRow1K: 'Parallel Scanning',
      pRow1V: 'rayon SHA-256 hashing + lopdf/zip extraction across 1,000+ files',
      pRow2K: 'Large PDF Streaming',
      pRow2V: 'Scoped Tauri asset:// HTTP Range transport (zero whole-file copy)',
      pRow3K: 'Deep Search (FTS5)',
      pRow3V: 'SQLite WAL + FTS5 with Arabic tashkeel & letter normalization',
      pRow4K: '60 FPS Virtualization',
      pRow4V: '@tanstack/react-virtual catalog grid + spatial-hash graph canvas',
      pRow5K: 'Guarded Maintenance',
      pRow5V: 'Live DB health, safe VACUUM pre-checks & orphan cover pruning',
      sRow1K: 'Encrypted Secrets',
      sRow1V: 'OS Credential Manager (keyring crate) — zero plaintext keys in SQLite',
      sRow2K: 'Non-Destructive Disk Ops',
      sRow2V: 'Read-only Dry-Run preview, Windows Recycle Bin, atomic undo journal',
      sRow3K: 'Privacy Shield',
      sRow3V: 'Automatic scan exclusion of personal folders & short non-book PDFs',
      sRow4K: 'XSS & SSRF Hardening',
      sRow4V: 'EPUB HTML sanitizer + HTTPS/localhost OPDS & magic-byte download guards',
      sRow5K: 'Automated CI (3/3 Green)',
      sRow5V: '88 Rust tests (clippy -D warnings) · 174 Vitest · 20 Chromium E2E',
      installTitle: 'Download RAFF / Maktaba for Windows',
      installBody:
        'Install the compact 13.2 MiB Windows x64 setup directly from GitHub Releases. Offline-first, zero subscriptions, and zero pre-bundled AI model bloat.',
      installReleaseBtn: 'Download v1.0.0 Installer (13.2 MiB)',
      installRepoBtn: 'All Releases & Notes',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      docRelease: 'Release Notes (v1.0.0)',
      docArch: 'Architecture Overview',
      docReader: 'Reader & Offline AI',
      docKnowledge: 'Graph & Roadmaps',
      footerBuilt: 'RAFF / Maktaba · Offline-First Bilingual Library Sanctuary · Built by Mohamed Reda',
      lbPrev: 'Previous',
      lbNext: 'Next',
      lbClose: 'Close',
      lbHint: 'Use ← / → keys or click outside to close',
      shotClickInspect: 'Click to inspect full resolution',
    },
    ar: {
      brandName: 'رَفّ · مكتبة',
      brandMark: 'ر',
      navTour: 'جولة التطبيق',
      navReader: 'القارئ والذكاء',
      navKnowledge: 'المعرفة',
      navArch: 'المعمارية',
      navInstall: 'التحميل',
      langToggle: 'EN',
      themeDarkLabel: 'داكن',
      themeLightLabel: 'فاتح',
      contrastLabel: 'تباين AAA',
      heroTitle: 'مكتبتك الذكية أوفلاين لأكثر من 1,000 كتاب.',
      heroLead:
        'تطبيق سطح مكتب أصلي بحجم 13.2 MiB فقط يجمع بين تنظيم الكتب دون مخاطرة، قارئ PDF/EPUB بترجمة متوازية 50/50، خريطة معرفة 60 FPS بأسلوب Obsidian، وقاموس تكرار متباعد FSRS v5 — مبني بـ Tauri v2 وRust وReact 19 وSQLite FTS5.',
      ctaDownload: 'تحميل مثبّت ويندوز',
      ctaSource: 'استكشاف مزايا التطبيق',
      specEngineVal: 'Tauri v2 · Rust 2021',
      specEngineKey: 'محرك أصلي وبث Range لملفات PDF الضخمة',
      specSearchVal: 'SQLite WAL + FTS5',
      specSearchKey: 'بحث نصي عميق للعربية والإنجليزية',
      specTestsVal: '282 اختباراً ناجحاً',
      specTestsKey: '88 Rust · 174 Vitest · 20 E2E',
      specSizeVal: 'مثبّت 13.2 MiB',
      specSizeKey: '0 أوزان AI مدمجة · llama-server خارجي',
      zoomBtn: 'تكبير',
      tabHome: 'الشاشة الرئيسية',
      tabReader: 'القارئ المتوازي',
      tabGraph: 'خريطة المعرفة',
      tabRoadmap: 'مسارات التعلم',
      tabLocalAi: 'نماذج أوفلاين',
      tabOpds: 'الكتب المفتوحة / OPDS',
      bandReaderTitle: 'قراءة هادئة بدون تشتيت مع ذكاء اصطناعي أوفلاين وسحابي',
      bandReaderDesc:
        'افتح ملفات PDF بحجم 50+ MB فوراً عبر بث HTTP Range الآمن، وادرس بترجمة متوازية سطر بسطر محفوظة في SQLite، وشغّل نماذج GGUF محلياً بالكامل بدون تضخيم حجم التطبيق.',
      readerHeading: 'الترجمة المتوازية 50/50 سطر بسطر وقاموسك الشخصي',
      readerBody:
        'مصمم للدراسة التقنية العميقة بالعربية والإنجليزية: يعالج التفاف أسطر PDF المكسورة، ويحمي المصطلحات التقنية، ويسطّر تلقائياً الكلمات التي تتعلمها من قاموس FSRS v5 داخل صفحة الكتاب أثناء القراءة.',
      readerPt1Title: 'حفظ دائم في SQLite',
      readerPt1Val: 'جدول page_translations مع تحقق Hash للنص',
      readerPt2Title: 'بوابة AI متعددة المزودين',
      readerPt2Val: 'llama-server · Gemini 4 · OpenRouter · Ollama',
      readerPt3Title: 'تصدير دراسي بضغطة واحدة',
      readerPt3Val: 'Obsidian .md · حرق التعليقات PDF · Anki .tsv',
      readerPt4Title: '4 أوضاع ورقية للقراءة',
      readerPt4Val: 'كريمي · أبيض نقي · سيبيا · ليلي',
      offlineHeading: 'محرك llama-server خارجي عند الطلب (حجم تطبيق خفيف)',
      offlineBody:
        'يبقى حجم المثبّت 13.2 MiB فقط. وعند الحاجة لترجمة أوفلاين خاصة 100%، يحمّل «رَفّ» محرك llama-server (Vulkan أو CPU) ونماذج GGUF التي تختارها داخل مجلد خارجي، ويشغّله وقت الطلب ثم يوقفه تلقائياً لتفريغ الرام.',
      offlinePt1Title: 'نماذج ترجمة مختارة',
      offlinePt1Val: 'Hy-MT3 1.8B/7B · TranslateGemma 4B · Qwen 3.5',
      offlinePt2Title: 'استكشاف مفتوح',
      offlinePt2Val: 'بحث مباشر في Hugging Face + ربط ملفات محلية',
      offlinePt3Title: 'حماية الذاكرة تلقائياً',
      offlinePt3Val: 'إيقاف تلقائي للخادم بعد مهلة خمول قابلة للتخصيص',
      offlinePt4Title: 'تشفير المفاتيح',
      offlinePt4Val: 'تخزين مفاتيح السحابة في Windows Credential Manager',
      bandKnowledgeTitle: 'حوّل مجلد كتب ساكن إلى شبكة معرفية حيّة',
      bandKnowledgeDesc:
        'يستخرج «رَفّ» السلاسل والمؤلفين والمتطلبات المسبقة ومفاهيم OpenAlex العلمية لربط كتبك بصرياً، ثم يوجّهك في مسارات تدرّج واضحة من التأسيس إلى الإتقان.',
      wbTabGraph: 'خريطة المعرفة 60 FPS',
      wbTabRoadmap: 'شجرة مسارات roadmap.sh',
      wbTabSeries: 'متتبع سلاسل Hardcover',
      wbGraphHeading: 'خريطة معرفة تفاعلية 60 FPS بأسلوب Obsidian',
      wbGraphBody:
        'محرك فيزياء Canvas مخصص مع Spatial Hashing يعرض مئات الكتب بسلاسة فائقة مع سحب حي للعقد، إظهار تدريجي للعناوين حسب التكبير، وأسهم المتطلبات المسبقة.',
      wbGraphPt1: 'جراف شامل + جراف محلي (عمق 1–3 درجات) بنقرتين على أي كتاب',
      wbGraphPt2: 'لوحة قابلة للطي للتحكم في العرض والفيزياء والمجموعات اللونية',
      wbGraphPt3: 'إثراء تلقائي بالمفاهيم العلمية عبر OpenAlex وتصنيفات Hardcover',
      wbRoadmapHeading: 'خرائط مسارات التعلم التخصصية بأسلوب roadmap.sh',
      wbRoadmapBody:
        'ولّد مساراً متدرجاً تلقائياً أو صمّم مسارك الخاص من كتبك الموجودة على القرص عبر مراحل التأسيس والتطبيق والإتقان مع مزامنة فورية لتقدم القراءة.',
      wbRoadmapPt1: 'محور مراحل بصري بنسب إنجاز حية لكل مرحلة',
      wbRoadmapPt2: 'معاين جانبي للانتقال المباشر إلى آخر صفحة وصلت إليها',
      wbRoadmapPt3: 'بدون اشتراكات سحابية — مبني بالكامل من مكتبتك المحلية',
      wbSeriesHeading: 'متتبع سلاسل Hardcover والتوثيق المرجعي',
      wbSeriesBody:
        'يطابق ترتيب السلسلة الرسمي (#1، #2، #3...) مع مكتبتك المحلية ليوضح الأجزاء المملوكة والناقصة مع زر بحث قانوني فوري في المكتبة المفتوحة.',
      wbSeriesPt1: 'تكامل Hardcover GraphQL مع بديل ذكي يعمل من مكتبتك المحلية',
      wbSeriesPt2: 'نسخ فوري للتوثيق الأكاديمي بصيغ APA وMLA وIEEE وBibTeX',
      wbSeriesPt3: 'مقياس اكتمال البيانات، الوسوم، الرفوف المخصصة، والمراجعات بـ Markdown',
      bandBilingualTitle: 'دعم أصلي للعربية RTL والإنجليزية LTR مع مكتبة كتب مفتوحة',
      bandBilingualDesc:
        'كل هامش وأيقونة وشريط جانبي وخط ينعكس هيكلياً عبر خصائص CSS المنطقية — ويمكنك تجربة أنظمة التصميم الحقيقية والانقلاب اللغوي مباشرة الآن على هذه الصفحة.',
      bilingualHeading: '4 أنظمة تصميم احترافية + تباين عالٍ WCAG AAA',
      bilingualBody:
        'بدّل لحظياً بين Fluent 2 الداكن وReadwise الورقي الفاتح وIBM Carbon v11 وGitHub Primer. خطوط عربية مصممة للقراءة الطويلة بدون تشويه تباعد الحروف مع أرقام إنجليزية واضحة (0-9).',
      tryReadwiseBtn: 'جرّب نظام Readwise الورقي الفاتح',
      tryFluentBtn: 'العودة إلى Fluent 2 الداكن',
      tryRtlBtn: 'Switch Page to English (LTR)',
      opdsHeading: 'مستكشف الكتب المفتوحة وفهارس OPDS 1.2 القانونية',
      opdsBody:
        'ابحث وحمّل مراجع أكاديمية مفتوحة الوصول من DOAB / OAPEN وProject Gutenberg وStandard Ebooks أو اربط خادم Calibre-Web وKavita الشخصي. كل تحميل محمي بفحص SSRF والبايتات السحرية ومنع التكرار SHA-256.',
      bandArchTitle: 'مصمم للأداء العالي والأمان الكامل بدون قفل سحابي',
      bandArchDesc:
        'كل طبقة — من الفحص المتوازي بـ Rust وبث الملفات المحمي في Tauri إلى التحقق الصارم في TypeScript و282 اختباراً مؤتمتاً — صُممت لحماية ملفاتك وتسهيل إدارة المكتبات الضخمة.',
      ledgerPerfTitle: 'الأداء ومحرك Rust الأصلي',
      ledgerSecTitle: 'الأمان والاعتمادية واختبارات CI',
      pRow1K: 'فحص متوازي سريع',
      pRow1V: 'حساب SHA-256 عبر rayon واستخراج بيانات lopdf/zip لأكثر من 1,000 كتاب',
      pRow2K: 'بث PDF ضخم',
      pRow2V: 'بروتوكول asset:// بنطاق محدد مع HTTP Range بدون تحميل الملف كاملاً في الرام',
      pRow3K: 'بحث نصي عميق (FTS5)',
      pRow3V: 'SQLite WAL + FTS5 مع تطبيع التشكيل والهمزات العربية',
      pRow4K: 'أداء واجهة 60 FPS',
      pRow4V: 'تظهير افتراضي عبر @tanstack/react-virtual وخريطة Canvas بـ Spatial Hash',
      pRow5K: 'صيانة ذكية آمنة',
      pRow5V: 'فحص صحة قاعدة البيانات، فحوصات ما قبل VACUUM، وتنظيف الأغلفة اليتيمة',
      sRow1K: 'مفاتيح مشفّرة',
      sRow1V: 'Windows Credential Manager (keyring) — صفر مفاتيح نصية في SQLite',
      sRow2K: 'تنظيم غير هدّام',
      sRow2V: 'معاينة Dry-Run بالكامل، سلة المحذوفات، وسجل تراجع ذري بضغطة واحدة',
      sRow3K: 'درع الخصوصية',
      sRow3V: 'استبعاد تلقائي لمجلدات الملفات الشخصية والوثائق القصيرة غير الكتب',
      sRow4K: 'حماية XSS وSSRF',
      sRow4V: 'تعقيم HTML في EPUB + تحقق HTTPS/localhost وMagic Bytes عند تحميل OPDS',
      sRow5K: 'اختبارات CI (3/3 ناجحة)',
      sRow5V: '88 اختبار Rust (clippy -D warnings) · 174 Vitest · 20 Chromium E2E',
      installTitle: 'حمّل تطبيق رَفّ / مكتبة لويندوز',
      installBody:
        'ثبّت النسخة الكاملة لنظام ويندوز 64-بت بحجم 13.2 MiB مباشرة من صفحة الإصدارات — يعمل أوفلاين بالكامل، بدون اشتراكات وبدون نماذج AI مدمجة.',
      installReleaseBtn: 'تحميل مثبّت v1.0.0 (13.2 MiB)',
      installRepoBtn: 'كل الإصدارات وسجل التحديثات',
      copyBtn: 'نسخ',
      copiedBtn: 'تم النسخ',
      docRelease: 'ملاحظات الإصدار (v1.0.0)',
      docArch: 'نظرة على المعمارية',
      docReader: 'القارئ والذكاء أوفلاين',
      docKnowledge: 'خريطة المعرفة والمسارات',
      footerBuilt: 'رَفّ / مكتبة · مكتبة ذكية ثنائية اللغة تعمل أوفلاين أولاً · تطوير محمد رضا',
      lbPrev: 'السابق',
      lbNext: 'التالي',
      lbClose: 'إغلاق',
      lbHint: 'استخدم أسهم لوحة المفاتيح ← / → أو اضغط خارج الصورة للإغلاق',
      shotClickInspect: 'اضغط للتكبير بالدقة الكاملة',
    },
  };

  const state = {
    lang: document.documentElement.lang === 'ar' ? 'ar' : 'en',
    theme: document.documentElement.getAttribute('data-theme') || 'sanctuary_night',
    system: document.documentElement.getAttribute('data-design-system') || 'fluent',
    contrast: document.documentElement.getAttribute('data-contrast') || 'high',
    stageIndex: 0,
    lightboxIndex: 0,
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  let stageSwapTimer = null;
  const loadedFontPacks = new Set();
  const prefetchedUrls = new Set();

  function ensureOptionalFontPack(packKey, href) {
    if (loadedFontPacks.has(packKey)) return;
    loadedFontPacks.add(packKey);
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  }

  function ensureFontsForState() {
    if (state.lang === 'ar') {
      ensureOptionalFontPack(
        'ar-plex',
        'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap',
      );
    }
    if (state.system === 'readwise') {
      ensureOptionalFontPack(
        'readwise',
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Vazirmatn:wght@400;600;700&display=swap',
      );
    } else if (state.system === 'primer') {
      ensureOptionalFontPack(
        'primer',
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Noto+Sans+Arabic:wght@400;600;700&display=swap',
      );
    }
  }

  function prefetchImage(url) {
    if (!url || prefetchedUrls.has(url)) return;
    prefetchedUrls.add(url);
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
  }

  function persist(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore restricted storage contexts
    }
  }

  function syncColorSchemeMeta() {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (!meta) return;
    meta.setAttribute('content', state.theme === 'sanctuary_light' ? 'light' : 'dark');
  }

  function applyDesignState() {
    const root = document.documentElement;
    root.setAttribute('data-theme', state.theme);
    root.setAttribute('data-design-system', state.system);
    root.setAttribute('data-contrast', state.contrast);
    root.lang = state.lang;
    root.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    syncColorSchemeMeta();
    ensureFontsForState();

    const sysSelect = $('#design-system-select');
    if (sysSelect) sysSelect.value = state.system;

    const themeBtn = $('#theme-toggle-btn');
    if (themeBtn) {
      const isDark = state.theme === 'sanctuary_night';
      themeBtn.setAttribute('aria-pressed', String(!isDark));
      const labelEl = themeBtn.querySelector('[data-theme-label]');
      if (labelEl) {
        labelEl.textContent = isDark ? I18N[state.lang].themeDarkLabel : I18N[state.lang].themeLightLabel;
      }
      const sunIcon = themeBtn.querySelector('[data-icon-sun]');
      const moonIcon = themeBtn.querySelector('[data-icon-moon]');
      if (sunIcon && moonIcon) {
        sunIcon.style.display = isDark ? 'none' : 'inline-block';
        moonIcon.style.display = isDark ? 'inline-block' : 'none';
      }
    }

    const contrastBtn = $('#contrast-toggle-btn');
    if (contrastBtn) {
      contrastBtn.setAttribute('aria-pressed', String(state.contrast === 'high'));
    }
  }

  function applyCopy() {
    const dict = I18N[state.lang];
    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });
    renderStage(state.stageIndex, false);
    if ($('#lightbox-dialog')?.open) {
      renderLightbox(state.lightboxIndex);
    }
  }

  function renderStage(index, animate = true) {
    state.stageIndex = (index + STAGE_SCREENS.length) % STAGE_SCREENS.length;
    const item = STAGE_SCREENS[state.stageIndex];
    const viewport = $('#hero-stage-viewport');
    const img = $('#hero-stage-img');
    const titleEl = $('#hero-window-title');
    const capEl = $('#hero-stage-caption');
    const tagEl = $('#hero-stage-tag');

    if (stageSwapTimer !== null) {
      window.clearTimeout(stageSwapTimer);
      stageSwapTimer = null;
    }
    const effectiveSrc =
      item.lightSrc && state.theme === 'sanctuary_light' ? item.lightSrc : item.src;
    const effectiveSrcset =
      item.lightSrcset && state.theme === 'sanctuary_light'
        ? item.lightSrcset
        : item.srcset || '';

    const applyImgSource = () => {
      if (effectiveSrcset) {
        img.srcset = effectiveSrcset;
      } else {
        img.removeAttribute('srcset');
      }
      img.src = effectiveSrc;
      img.alt = state.lang === 'ar' ? item.altAr : item.altEn;
    };

    if (img) {
      if (animate && viewport) {
        viewport.classList.add('is-swapping');
        stageSwapTimer = window.setTimeout(() => {
          stageSwapTimer = null;
          applyImgSource();
          viewport.classList.remove('is-swapping');
        }, 70);
      } else {
        viewport?.classList.remove('is-swapping');
        applyImgSource();
      }
      img.setAttribute('data-gallery-id', item.id);
    }

    if (titleEl) titleEl.textContent = state.lang === 'ar' ? item.titleAr : item.titleEn;
    if (capEl) capEl.textContent = state.lang === 'ar' ? item.captionAr : item.captionEn;
    if (tagEl) tagEl.textContent = item.tag;

    $$('.stage-tab').forEach((tab, idx) => {
      tab.setAttribute('aria-selected', String(idx === state.stageIndex));
    });
  }

  function renderLightbox(index) {
    state.lightboxIndex = (index + ALL_GALLERY.length) % ALL_GALLERY.length;
    const item = ALL_GALLERY[state.lightboxIndex];
    const img = $('#lightbox-img');
    const title = $('#lightbox-title');
    const caption = $('#lightbox-caption');
    const counter = $('#lightbox-counter');
    if (img) {
      img.src = item.src;
      img.alt = state.lang === 'ar' ? item.titleAr : item.titleEn;
    }
    if (title) title.textContent = state.lang === 'ar' ? item.titleAr : item.titleEn;
    if (caption) caption.textContent = state.lang === 'ar' ? item.captionAr : item.captionEn;
    if (counter) counter.textContent = `${state.lightboxIndex + 1} / ${ALL_GALLERY.length}`;
  }

  function openLightboxById(id) {
    const idx = ALL_GALLERY.findIndex((item) => item.id === id);
    renderLightbox(idx >= 0 ? idx : 0);
    const dialog = $('#lightbox-dialog');
    if (dialog && typeof dialog.showModal === 'function') {
      dialog.showModal();
    }
  }

  function bindEvents() {
    $('#lang-toggle-btn')?.addEventListener('click', () => {
      state.lang = state.lang === 'en' ? 'ar' : 'en';
      persist('raff_site_lang_v1', state.lang);
      applyDesignState();
      applyCopy();
    });

    $('#design-system-select')?.addEventListener('change', (ev) => {
      const next = ev.target.value;
      state.system = next;
      if (next === 'readwise' && state.theme === 'sanctuary_night') {
        state.theme = 'sanctuary_light';
        persist('raff_site_theme_v1', state.theme);
      }
      persist('raff_site_system_v1', state.system);
      applyDesignState();
      renderStage(state.stageIndex, false);
    });

    $('#theme-toggle-btn')?.addEventListener('click', () => {
      state.theme = state.theme === 'sanctuary_night' ? 'sanctuary_light' : 'sanctuary_night';
      persist('raff_site_theme_v1', state.theme);
      applyDesignState();
      renderStage(state.stageIndex, false);
    });

    $('#contrast-toggle-btn')?.addEventListener('click', () => {
      state.contrast = state.contrast === 'high' ? 'normal' : 'high';
      persist('raff_site_contrast_v2', state.contrast);
      applyDesignState();
    });

    $$('.stage-tab').forEach((tab, idx) => {
      tab.addEventListener('click', () => renderStage(idx, true));
      const warm = () => prefetchImage(STAGE_SCREENS[idx]?.src);
      tab.addEventListener('pointerenter', warm, { once: true });
      tab.addEventListener('focus', warm, { once: true });
    });

    $('#hero-stage-viewport')?.addEventListener('click', () => {
      openLightboxById(STAGE_SCREENS[state.stageIndex].id);
    });

    $('#hero-zoom-btn')?.addEventListener('click', () => {
      openLightboxById(STAGE_SCREENS[state.stageIndex].id);
    });

    // Workbench tabs
    $$('.workbench-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const targetId = tab.getAttribute('aria-controls');
        $$('.workbench-tab').forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
        $$('.workbench-panel').forEach((panel) => {
          panel.hidden = panel.id !== targetId;
        });
      });
    });

    // Live interactive brand demo buttons inside Bilingual section
    $('#try-readwise-btn')?.addEventListener('click', () => {
      state.system = 'readwise';
      state.theme = 'sanctuary_light';
      persist('raff_site_system_v1', state.system);
      persist('raff_site_theme_v1', state.theme);
      applyDesignState();
      renderStage(0, false);
    });

    $('#try-fluent-btn')?.addEventListener('click', () => {
      state.system = 'fluent';
      state.theme = 'sanctuary_night';
      persist('raff_site_system_v1', state.system);
      persist('raff_site_theme_v1', state.theme);
      applyDesignState();
      renderStage(0, false);
    });

    $('#try-rtl-btn')?.addEventListener('click', () => {
      state.lang = state.lang === 'en' ? 'ar' : 'en';
      persist('raff_site_lang_v1', state.lang);
      applyDesignState();
      applyCopy();
    });

    // Lightbox triggers across all page screenshots
    $$('[data-open-lightbox]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-open-lightbox');
        if (id) openLightboxById(id);
      });
    });

    const dialog = $('#lightbox-dialog');
    $('#lightbox-prev')?.addEventListener('click', () => renderLightbox(state.lightboxIndex - 1));
    $('#lightbox-next')?.addEventListener('click', () => renderLightbox(state.lightboxIndex + 1));
    $('#lightbox-close')?.addEventListener('click', () => dialog?.close());

    // Keyboard Prev/Next inside open lightbox
    dialog?.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        renderLightbox(state.lang === 'ar' ? state.lightboxIndex - 1 : state.lightboxIndex + 1);
      } else if (ev.key === 'ArrowLeft') {
        ev.preventDefault();
        renderLightbox(state.lang === 'ar' ? state.lightboxIndex + 1 : state.lightboxIndex - 1);
      }
    });

    // Mandatory fallback for browsers without native <dialog closedby="any"> support (Safari)
    if (dialog && !('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) dialog.close();
      });
    }

    // Copy quick-start build commands
    $('#copy-cmd-btn')?.addEventListener('click', async () => {
      const codeEl = $('#quickstart-code');
      const btn = $('#copy-cmd-btn');
      if (!codeEl || !btn) return;
      try {
        await navigator.clipboard.writeText(codeEl.textContent || '');
        btn.textContent = I18N[state.lang].copiedBtn;
        window.setTimeout(() => {
          btn.textContent = I18N[state.lang].copyBtn;
        }, 1800);
      } catch {
        // Fallback silently if clipboard blocked
      }
    });
  }

  // Initialize from stored preferences if present
  try {
    const savedLang = localStorage.getItem('raff_site_lang_v1');
    if (savedLang === 'ar' || savedLang === 'en') state.lang = savedLang;
    const savedTheme = localStorage.getItem('raff_site_theme_v1');
    if (savedTheme === 'sanctuary_light' || savedTheme === 'sanctuary_night') state.theme = savedTheme;
    const savedSys = localStorage.getItem('raff_site_system_v1');
    if (['fluent', 'readwise', 'carbon', 'primer'].includes(savedSys || '')) state.system = savedSys;
    const savedContrast = localStorage.getItem('raff_site_contrast_v2');
    if (savedContrast === 'high' || savedContrast === 'normal') {
      state.contrast = savedContrast;
    } else {
      state.contrast = 'high';
    }
  } catch {
    // Ignore storage access errors
  }

  applyDesignState();
  applyCopy();
  bindEvents();
})();
