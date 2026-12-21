import type { Game } from '../types/game';

export const GAMES_PART_2: Game[] = [
  {
    id: 'the-witcher-3',
    titleAr: 'ذا ويتشر 3: وايلد هانت',
    titleEn: 'The Witcher 3: Wild Hunt',
    developer: 'CD Projekt Red',
    releaseYear: '2015 (Next-Gen 2022)',
    categories: ['تقمص الأدوار', 'العالم المفتوح', 'المغامرات'],
    platforms: ['PC', 'PS5', 'PS4', 'Xbox Series X/S', 'Xbox One', 'Nintendo Switch'],
    difficulty: 'متوسط',
    estimatedHours: '50–70 ساعة (أكثر من 120 مع التوسعتين)',
    isFeatured: true,
    popularityRank: 6,
    coverMotif: 'witcher',
    accentFrom: '#10182b',
    accentTo: '#3b4a7a',
    tagline: 'رحلة جيرالت للبحث عن سيري ومواجهة الصيد البري مع دليل التوسعتين.',
    overview:
      'ملحمة تقمص أدوار تعتمد على الاختيارات الأخلاقية العميقة، تتتبع فيها صائد الوحوش Geralt of Rivia في عالم خيالي قاسٍ تملؤه الحروب والمؤامرات والوحوش الأسطورية.',
    story:
      'بينما تجتاح حرب الإمبراطورية Nilfgaard الممالك الشمالية، يبحث جيرالت عن ابنته بالتبني Ciri الهاربة من جيش الصيد البري الأسطوري (The Wild Hunt)، وتتشابك قراراته مع مصائر الملوك والسحرة.',
    gameplay:
      'يعتمد القتال على السيف الفولاذي للبشر، والسيف الفضي للوحوش، بالإضافة إلى الإشارات السحرية الخمس (Igni, Quen, Aard, Yrden, Axii) والجرعات والزيوت المناسبة لكل وحش وفق موسوعة Bestiary.',
    beginnerTips: [
      'افحص Places of Power في منطقة White Orchard الأولى للحصول على 6 نقاط مهارة مجانية قبل مغادرة المنطقة.',
      'استخدم درع Quen السحري بشكل دائم في الصعوبات المرتفعة فهو يمتص أول ضربة قاتلة.',
      'اربح الأموال في البداية عبر بيع الدروع والأسلحة المجمّعة، ولا تفوّت لعب بطاقات Gwent لتجميع مجموعتك.',
    ],
    proTips: [
      'في إعدادات التحديث الجديد، فعّل Quick Sign Casting لاستخدام الإشارات السحرية دون إيقاف القتال بفتح العجلة.',
      'ادعم سيري وعاملها باستقلالية وثقة في قرارات الفصل الثالث؛ فهناك 5 مواقف حاسمة تحدد إن كانت النهاية سعيدة أم مأساوية.',
    ],
    editions: [
      {
        id: 'complete',
        name: 'Complete Edition (Next-Gen 4.0+)',
        platforms: 'PC · PS5 · Xbox Series X/S · PS4 · Xbox One',
        releaseInfo: 'محدثة برسوميات وتعديلات جودة حياة',
        summary: 'تشمل القصة الأساسية وتوسعتي Hearts of Stone وBlood and Wine مع كاميرا قريبة وإلقاء سريع للإشارات.',
        keyDifferences: [
          'مهمة إضافية في Velen تكشف درع Forgotten Wolven.',
          'تتبع الأشعة ودعم 60 إطاراً على الجيل الجديد.',
        ],
      },
      {
        id: 'classic',
        name: 'الإصدار الكلاسيكي (1.32)',
        platforms: 'PC · الجيل السابق',
        releaseInfo: '2015–2016',
        summary: 'الإصدار الأصلي قبل تحديث الجيل الجديد؛ مناسب للأجهزة الضعيفة أو بعض التعديلات القديمة.',
        keyDifferences: ['لا يضم Quick Sign Casting أو الكاميرا القريبة.'],
      },
    ],
    controls: [
      { action: 'التحرك / الجري', pc: 'WASD / Shift', controller: 'Left Stick' },
      { action: 'المراوغة السريعة / التدحرج', pc: 'Alt / Space', controller: 'B / Circle / A' },
      { action: 'ضربة خفيفة / قوية', pc: 'Left Click / Shift+Left', controller: 'X / Y (Square / Triangle)' },
      { action: 'حواس الويتشر (Witcher Senses)', pc: 'Right Click', controller: 'Hold LT / L2' },
      { action: 'إطلاق الإشارة السحرية', pc: 'Q', controller: 'RT / R2' },
    ],
    pcRequirements: {
      available: true,
      minimum: {
        os: 'Windows 10 (64-bit)',
        cpu: 'Intel Core i5-2500K / AMD FX-8350',
        ram: '8 GB RAM',
        gpu: 'NVIDIA GTX 660 / AMD HD 7870',
        storage: '50 GB',
      },
      recommended: {
        os: 'Windows 10/11 (64-bit)',
        cpu: 'Intel Core i5-7400 / AMD Ryzen 5 1600',
        ram: '16 GB RAM',
        gpu: 'NVIDIA GTX 1070 / AMD RX 480',
        storage: '50 GB SSD',
      },
    },
    walkthrough: [
      {
        id: 'w3-1',
        number: 1,
        title: 'وايت أورشارد (White Orchard)',
        estimatedTime: '3–4 ساعات',
        overview: 'المنطقة التعليمية الرائعة التي تعرفك بقتال الوحوش والجرعات وصناعة المعدات.',
        steps: [
          'استكشف جميع علامات الاستفهام واجمع 6 Places of Power.',
          'اصنع سيفي Viper Silver & Steel مبكراً، ثم اقتل الوحش Griffin في العقد الرئيسي للانتقال إلى Velen.',
        ],
        tips: ['استخدم إشارة Aard أو القوس لإسقاط Griffin أثناء تحليقه.'],
        mistakesToAvoid: ['ترك White Orchard بدون جمع نقاط المهارة أو ترقية الجرعات الأساسية.'],
      },
      {
        id: 'w3-2',
        number: 2,
        title: 'فيلين وقصة البارون الدموي (Velen)',
        estimatedTime: '12–15 ساعة',
        overview: 'أولى المناطق الثلاث الكبرى وتضم واحدة من أشهر قصص الألعاب: The Bloody Baron وCrones of Crookback Bog.',
        steps: [
          'قابل العميل Hendrik في النزل، ثم تتبع خيط زوجة وابنة البارون بمساعدة Keira Metz.',
          'أنهِ مهمة Ladies of the Wood واكتشف أول أثر حقيقي لتحركات سيري.',
        ],
        tips: ['احرص على إنقاذ Keira وإرسالها إلى Kaer Morhen في نهاية سلسلتها الجانبية.'],
        mistakesToAvoid: ['دخول معركة Botchling دون استخدام إشارة Axii لتهدئته إن أردت الطريق المسالم.'],
      },
      {
        id: 'w3-3',
        number: 3,
        title: 'نوفيغراد (Novigrad)',
        estimatedTime: '10–14 ساعة',
        overview: 'المدينة الكبرى حيث تتقاطع طرق السحرة والعصابات بمساعدة Triss Merigold.',
        steps: [
          'التقِ بـ Triss وحل لغز خزينة Dijkstra ثم أنقذ Dandelion في سلسلتك الرئيسية.',
          'قرر مصير السحرة في مهمة Now or Never قبل الإبحار نحو جزر Skellige.',
        ],
        tips: ['افعل التنقل السريع بين موانئ Novigrad لتسهيل العودة للمتاجر والصنّاع.'],
        mistakesToAvoid: ['الاعتراف بالحب لكل من Triss وYennefer معاً؛ ذلك يؤدي لنهاية عاطفية طريفة لكنه يفصلك عن الاثنتين!'],
      },
      {
        id: 'w3-4',
        number: 4,
        title: 'جزر سكيلغي والبحث في جزيرة الضباب (Skellige & Isle of Mists)',
        estimatedTime: '10–12 ساعة',
        overview: 'رحلة بحرية إلى جزر الفايكنغ برفقة Yennefer لاكتشاف موقع سيري.',
        steps: [
          'أكمل مهمات أرخبيل Skellige واكتشف ما حصل لـ Uma، ثم ارجع إلى Kaer Morhen.',
          'اجمع الحلفاء (Brotherhood of Allies) قبل الإبحار نحو Isle of Mists؛ لاحظ أن هذه المهمة تُعد نقطة إغلاق لعدة مهام جانبية!',
        ],
        tips: ['احفظ اللعبة قبل دخول Isle of Mists وتأكد من إكمال جميع مهام الشخصيات الرئيسية الجانبية.'],
        mistakesToAvoid: ['استخدام Quen بإهمال خلال معركة حصار Kaer Morhen ضد فرسان الصيد البري.'],
      },
      {
        id: 'w3-5',
        number: 5,
        title: 'المواجهة النهائية والتوسعتان (Wild Hunt & DLCs)',
        estimatedTime: '8–12 ساعة (+35 للتوسعتين)',
        overview: 'ذروة الملحمة ضد Imlerith وCaranthir وEredin، وبعدها أضخم توسعتين في تاريخ الألعاب.',
        steps: [
          'قاتل Imlerith في Bald Mountain وتجهز لعودة Novigrad الأخيرة.',
          'في المعركة النهائية ضد Eredin، راوغ هجماته الدائرية واهزمه بسيفك الفضي مع زيت Elementa Oil.',
          'بعد التختيم، ابدأ بتوسعة Hearts of Stone أولاً، ثم اختم رحلتك بتوسعة Blood and Wine في دوقية Toussaint.',
        ],
        tips: ['امنح سيري الثقة دائماً في المواقف الخمسة (مثل اللعب بالثلج وتركها تقابل المحفل بمفردها) للحصول على النهاية المفضلة.'],
        mistakesToAvoid: ['إرسال جيرالت لحل جميع مشكلات سيري بدلاً من دعمها؛ فقد يحقق ذلك النهاية المأساوية.'],
      },
    ],
    secrets: [
      {
        title: 'دروع المدارس الأسطورية (Witcher Gear)',
        location: 'خرائط التجار في Velen وNovigrad وSkellige',
        description:
          'مدارس القط (Cat)، والغريفين (Griffin)، والدب (Ursine)، والذئب (Wolf) توفر أقوى الدروع المتكاملة والقابلة للترقية حتى Grandmaster في Toussaint.',
      },
    ],
    bestGear: [
      {
        name: 'سيف Aerondight الفضي',
        category: 'سيف فضي (Blood and Wine)',
        howToGet: 'مهمة There Can Be Only One في Toussaint.',
        whyBest: 'يُعدّ أقوى سيف فضي في اللعبة لأنه يزداد ضرراً بشكل دائم كلما قتلت وحوشاً دون تلقي ضرر.',
      },
      {
        name: 'طقم Grandmaster Ursine / Feline',
        category: 'دروع',
        howToGet: 'مهام Treasure Hunt في Toussaint.',
        whyBest: 'أفضل دفاع لمحبي القتال الثقيل (Ursine) أو أعلى ضرر نقدي للقتال السريع (Feline).',
      },
    ],
    faqs: [
      {
        question: 'بأي ترتيب يُفضل لعب توسعات The Witcher 3؟',
        answer: 'أنهِ القصة الأساسية أولاً، ثم توسعة Hearts of Stone، واختم بـ Blood and Wine لأنها تمثل الخاتمة المثالية لقصة جيرالت.',
      },
      {
        question: 'هل يجب قراءة الكتب أو لعب الأجزاء السابقة؟',
        answer: 'لا، اللعبة مصممة لتفهمها بسلاسة تامة بفضل الموسوعة الداخلية وسرد القصة الواضح.',
      },
    ],
  },
  {
    id: 'fortnite',
    titleAr: 'فورتنايت',
    titleEn: 'Fortnite',
    developer: 'Epic Games',
    releaseYear: '2017',
    categories: ['أكشن وتنافس', 'البقاء'],
    platforms: ['PC', 'PS5', 'PS4', 'Xbox Series X/S', 'Xbox One', 'Nintendo Switch', 'Android / Cloud'],
    difficulty: 'متوسط',
    estimatedHours: 'تنافسية مستمرة (20 دقيقة للمباراة)',
    isFeatured: false,
    popularityRank: 7,
    coverMotif: 'fortnite',
    accentFrom: '#101a38',
    accentTo: '#5b21b6',
    tagline: 'دليل الفوز في Battle Royale وZero Build: من الهبوط الذكي حتى إدارة الدائرة النهائية.',
    overview:
      'منصة وأشهر لعبة باتل رويال في العالم تجمع 100 لاعب في جزيرة تتقلص تدريجياً حتى يبقى لاعب أو فريق واحد فقط. تنقسم التجربة التنافسية الرئيسية بين طور البناء الكلاسيكي وطور Zero Build الخالي من البناء.',
    story:
      'تروي فورتنايت قصتها عبر الفصول والمواسم المتغيرة والفعاليات الحية (Live Events)، حيث تتجدد الخريطة والأسلحة والآليات كل عدة أشهر في إطار صراع بين قوى الجزيرة والتحالفات الجديدة.',
    gameplay:
      'المفتاح ليس في القنص وحده، بل في اختيار مكان الهبوط (Drop)، وتوقيت الانتقال (Rotation) داخل العاصفة، وحمل مزيج متوازن من الأسلحة والشفاء ووسائل الحركة السريعة.',
    beginnerTips: [
      'إذا كنت جديداً على اللعبة، ابدأ بطور Zero Build لتركز على التمركز والتصويب وحركة الجزيرة دون ضغط البناء السريع.',
      'اجعل توزيع حقيبتك ثابتاً دائماً: بندقية هجومية، شوتغان، وسيلة حركة، وعلاجين أو درع.',
      'فعّل خيار Visualize Sound Effects من إعدادات الصوت لتظهر لك اتجاهات الخطوات وإطلاق النار بصرياً على الشاشة.',
    ],
    proTips: [
      'في طور البناء (Build Mode)، خصص أزرار الجدار والدرج والأرضية لمفاتيح يسهل الوصول إليها بالماوس أو الإبهام لتسرّع رد فعلك الدفاعي.',
      'في الدوائر الأخيرة لا تبدأ قتالاً مكشوفاً في وسط الخريطة؛ انتظر أن يشتبك الخصمان ثم تدخّل (Third-Party) في اللحظة المناسبة.',
    ],
    editions: [
      {
        id: 'battle-royale',
        name: 'Battle Royale (البناء الكلاسيكي)',
        platforms: 'جميع المنصات',
        releaseInfo: 'مواسم وفصول متجددة',
        summary: 'الطور الأصلي الذي يدمج إطلاق النار ببناء الجدران والمنحدرات للسيطرة على المرتفع وحماية نفسك.',
        keyDifferences: ['يحتاج تعلّم ميكانيكيات Box Fight وPiece Control للتفوق في المراتب العليا.'],
      },
      {
        id: 'zero-build',
        name: 'Zero Build & Reload',
        platforms: 'جميع المنصات',
        releaseInfo: 'دائم ورسمي',
        summary: 'يتيح درعاً إضافياً متجدداً (Overshield: 50) ويلغي البناء تماماً؛ التركيز كلياً على التمركز والسواتر الطبيعية.',
        keyDifferences: ['طور Reload يقدم وتيرة سريعة جداً على خريطة أصغر مع إعادة ظهور تلقائية طالما أحد زملائك حي.'],
      },
    ],
    controls: [
      { action: 'التحرك / الجري', pc: 'WASD / Shift', controller: 'Left Stick' },
      { action: 'إطلاق النار / التصويب', pc: 'Left / Right Click', controller: 'RT / LT (R2 / L2)' },
      { action: 'القفز والتسلق', pc: 'Space', controller: 'A / Cross' },
      { action: 'وضع البناء السريع (Build Mode)', pc: 'Q / مفاتيح مخصصة', controller: 'B / Circle (Builder Pro)' },
      { action: 'تعديل البناء (Edit)', pc: 'G / E / F', controller: 'Hold B / زر مخصص' },
    ],
    pcRequirements: {
      available: true,
      minimum: {
        os: 'Windows 10 (64-bit)',
        cpu: 'Intel Core i3-3225 3.3 GHz',
        ram: '8 GB RAM',
        gpu: 'Intel HD 4000 / AMD Radeon Vega 8',
        storage: '45–60 GB',
      },
      recommended: {
        os: 'Windows 10/11 (64-bit)',
        cpu: 'Intel Core i5-7300U / Ryzen 5 3600',
        ram: '16 GB RAM',
        gpu: 'NVIDIA GTX 960 / RTX 3060 (لأداء تنافسي عالٍ)',
        storage: '60 GB SSD',
      },
    },
    walkthrough: [
      {
        id: 'fn-1',
        number: 1,
        title: 'مرحلة الهبوط وجمع اللوت (Early Game)',
        estimatedTime: 'أول 3 دقائق من المباراة',
        overview: 'الانطلاقة الصحيحة تحدد مستواك في المباراة؛ تجنب النزول المتأخر في أكثر النقاط ازدحاماً أثناء التعلم.',
        steps: [
          'اقفز من الحافلة بزاوية مائلة نحو أدنى نقطة أرضية أو نهر في مسارك لتفتح المظلة على ارتفاع منخفض وتصل أولاً.',
          'أعطِ الأولوية فوراً لسلاح قريب (Shotgun) ومشروبات الدرع (Mini Shields) قبل فتح بقية الصناديق.',
          'في طور البناء اجمع ما لا يقل عن 300 وحدة خشب أو طوب قبل مغادرة نقطة البداية.',
        ],
        tips: ['اشرب Mini Shields أولاً حتى 50 درعاً ثم Big Shield للوصول إلى 100 درع بأكبر كفاءة.'],
        mistakesToAvoid: ['الهبوط فوق السقف والبقاء بلا سلاح بينما يدخل خصمك من الباب السفلي.'],
      },
      {
        id: 'fn-2',
        number: 2,
        title: 'إدارة الخريطة والانتقال (Mid Game & Rotations)',
        estimatedTime: 'الدقيقة 4 إلى 14',
        overview: 'اللاعب المحترف يراقب العاصفة ويتحرك نحو الجانب الهادئ من الدائرة قبل بدء إغلاقها.',
        steps: [
          'تجنّب الدخول في القتال أثناء تقلّص العاصفة من خلفك؛ فحتى لو انتصرت قد تخسر حياتك بالعاصفة.',
          'استغل المرتفعات الطبيعية أو وسائل التنقل الموسمية لعبور المناطق المكشوفة بأمان.',
          'ترقّب الإمدادات والمهام الموسمية أو الزعماء للحصول على أسلحة Mythic عند استقرار الوضع.',
        ],
        tips: ['لا تفتح كل معركة تسمعها؛ اختر الاشتباك الذي يمنحك موقعاً أو لوتاً أفضل فعلاً.'],
        mistakesToAvoid: ['الركض في خط مستقيم عبر حقل مفتوح دون تفقد التلال المحيطة.'],
      },
      {
        id: 'fn-3',
        number: 3,
        title: 'الدائرة الأخيرة والـ Victory Royale (Endgame)',
        estimatedTime: 'آخر 5 دقائق',
        overview: 'في الدوائر الأخيرة يصبح التمركز والهدوء أهم من عدد التصفيات.',
        steps: [
          'اسعَ للسيطرة على المرتفع أو حافة الدائرة (Dead Side) لتبقى بعيداً عن تجمّع الخصوم.',
          'في Zero Build احتفظ دائماً بقنابل الحماية أو البونكر أو وسيلة حركة للهروب إلى الدائرة التالية.',
          'دع آخر خصمين يُضعفان بعضهما ثم اضغط في اللحظة المثالية لتحسم الفوز.',
        ],
        tips: ['تنفّس بهدوء واستخدم الشفاء حتى لو تبقى خصم واحد في حال توفر ساتر آمن.'],
        mistakesToAvoid: ['مطاردة خصم يبتعد عنك بينما الدائرة القادمة أصبحت في الجهة المعاكسة.'],
      },
    ],
    secrets: [
      {
        title: 'خرائط التدريب (Creative Practice Maps)',
        location: 'قائمة Discovery -> Creative',
        description:
          'يتوفر آلاف الخرائط للتدريب اليومي على التصويب (Aim Trainers) والبناء (Edit Courses) والمواجهات الواقعية (Zone Wars & 1v1).',
      },
    ],
    bestGear: [
      {
        name: 'مجموعة التوازن القياسية (AR + Shotgun + Mobility + Heal)',
        category: 'تجهيز الحقيبة',
        howToGet: 'صناديق اللوت وتصفيات الخصوم في كل موسم.',
        whyBest: 'تغطي المسافات البعيدة والقريبة والهروب السريع واستعادة الصحة دون أي فجوة تكتيكية.',
      },
    ],
    faqs: [
      {
        question: 'كيف أحسّن مستواي بأسرع وقت في فورتنايت؟',
        answer: 'خصص 15 دقيقة يومياً في خرائط Aim/Build، وفعّل Visualize Sound Effects، وركز على مراقبة أخطائك بعد كل خروج.',
      },
      {
        question: 'هل طور Zero Build مناسب للاعبين الجدد؟',
        answer: 'نعم جداً، فهو أسرع في الفهم ويعتمد على التغطية الطبيعية ودقة التصويب تماماً كألعاب التصويب الأخرى.',
      },
    ],
  },
  {
    id: 'rocket-league',
    titleAr: 'روكيت ليغ',
    titleEn: 'Rocket League',
    developer: 'Psyonix',
    releaseYear: '2015 (مجانية منذ 2020)',
    categories: ['أكشن وتنافس', 'السباقات'],
    platforms: ['PC', 'PS5', 'PS4', 'Xbox Series X/S', 'Xbox One', 'Nintendo Switch'],
    difficulty: 'صعب',
    estimatedHours: 'مباراة 5 دقائق (إتقان طويل الأمد)',
    isFeatured: false,
    popularityRank: 8,
    coverMotif: 'rocket',
    accentFrom: '#0f172a',
    accentTo: '#2563eb',
    tagline: 'كرة القدم بالسيارات الصاروخية: الإعدادات الاحترافية والتمركز والضربات الهوائية.',
    overview:
      'من أكثر ألعاب الرياضات الإلكترونية نقاءً وعدالة: لا توجد مهارات غير متكافئة أو أسلحة مدفوعة، كل لاعب يبدأ بنفس القدرات، والفارق الوحيد هو دقة التحكم بالسيارة والتوقيت وقراءة الملعب.',
    story:
      'لعبة رياضية تنافسية بحتة بدون قصة، تدور حول صعودك في سلم التصنيف من البرونزي (Bronze) والفضي والذهبي والبلاتيني والألماسي والبطل حتى Grand Champion وSupersonic Legend.',
    gameplay:
      'يمكن لعبها 1v1 أو 2v2 أو 3v3؛ الهدف هو تسجيل الكرة في مرمى الخصم عبر إدارة الدفع (Boost) والتناوب بين الهجوم والدفاع (Rotation) والقفز المزدوج والارتقاء الهوائي (Aerials).',
    beginnerTips: [
      'أول خطوة قبل أي تدريب: أطفئ خيار Camera Shake وارفع مجال الرؤية (FOV) إلى 110 ومسافة الكاميرا (Distance) إلى 270.',
      'تعلّم التبديل بين Ball Cam (لمراقبة الكرة طوال الوقت) وCar Cam (للتقاط Boost أو الهجوم الخلفي).',
      'لا تلاحق الكرة خلف زميلك في نفس الوقت (Double Commit)؛ هذا أكبر خطأ يسبب الأهداف السهلة في المراتب الأولى.',
    ],
    proTips: [
      'درّب نفسك يومياً في Free Play على ضرب الكرة بقوة في اللحظة التي ترتد فيها من الأرض (Power Shots).',
      'حافظ على مسارك عبر حبيبات البوست الصغيرة (Small Pads = 12) بدلاً من مغادرة الدفاع دائماً بحثاً عن الكرة الكبيرة (100 Boost).',
    ],
    editions: [
      {
        id: 'free-to-play',
        name: 'الإصدار المجاني الموحد',
        platforms: 'جميع المنصات مع Cross-Play',
        releaseInfo: 'مواسم تنافسية مستمرة',
        summary: 'كامل الأطوار التنافسية (1v1, 2v2, 3v3, Tournaments, Extra Modes) متاحة مجاناً للجميع.',
        keyDifferences: ['العناصر المدفوعة تجميلية فقط ولا تعطي أي أفضلية تنافسية.'],
      },
    ],
    controls: [
      { action: 'التسارع / الرجوع', pc: 'W / S', controller: 'RT / LT (R2 / L2)' },
      { action: 'القفز / الارتداد (Flip)', pc: 'Right Click', controller: 'A / Cross' },
      { action: 'الـ Boost', pc: 'Left Click', controller: 'B / Circle (أو RB/R1 حسب الإعداد)' },
      { action: 'الانجراف (Powerslide) وتعديل الجو', pc: 'Shift', controller: 'LB / L1' },
      { action: 'كاميرا الكرة (Ball Cam)', pc: 'Space', controller: 'Y / Triangle' },
    ],
    pcRequirements: {
      available: true,
      note: 'يُنصح بشدة باستخدام يد تحكم (Controller) لتحكم أدق بالانحناءات الهوائية.',
      minimum: {
        os: 'Windows 10 (64-bit)',
        cpu: '2.5 GHz Dual core',
        ram: '4 GB RAM',
        gpu: 'NVIDIA GTX 760 / AMD R9 270X',
        storage: '20 GB',
      },
      recommended: {
        os: 'Windows 10/11 (64-bit)',
        cpu: '3.0+ GHz Quad core',
        ram: '8 GB RAM',
        gpu: 'NVIDIA GTX 1060 / AMD RX 470',
        storage: '20 GB SSD',
      },
    },
    walkthrough: [
      {
        id: 'rl-1',
        number: 1,
        title: 'ضبط الكاميرا والأزرار (قبل الصعود)',
        estimatedTime: '10 دقائق',
        overview: '99% من المحترفين يغيّرون إعدادات الكاميرا والأزرار الافتراضية منذ اليوم الأول.',
        steps: [
          'أطفئ Camera Shake، واجعل FOV = 110، Distance = 270، Height = 100، Angle = -3 إلى -5.',
          'انقل زر Powerslide وAir Roll إلى LB / L1 لتتمكن من القفز والـ Boost وتعديل الاتجاه في نفس اللحظة.',
        ],
        tips: ['جرّب سيارتي Octane أو Fennec فهما الأكثر توازناً بصرياً مع صندوق التصادم (Hitbox).'],
        mistakesToAvoid: ['البقاء على إعدادات الكاميرا الافتراضية المقرّبة جداً.'],
      },
      {
        id: 'rl-2',
        number: 2,
        title: 'الأساسيات والتناوب (من Bronze إلى Platinum)',
        estimatedTime: 'تدرّب مستمر',
        overview: 'لا تحتاج لحركات بهلوانية لتصل إلى البلاتيني؛ يكفي الدفاع الذكي والتسديد النظيف.',
        steps: [
          'تعوّد دائماً على العودة عبر الجهة البعيدة عن الكرة (Back Post Rotation) لحماية المرمى بأفضل زاوية.',
          'انتظر خطأ الخصم واضرب الكرة بقوة نحو مرماهم المفتوح بدلاً من الاندفاع نحو كل كرة.',
        ],
        tips: ['المس الكرة بمقدمة سيارتك أثناء القفزة الأمامية (Flip) لتحقيق أقوى تسديدة.'],
        mistakesToAvoid: ['الوقوف في منتصف المرمى بشكل عمودي أو مطاردة الكرة مع زميلك.'],
      },
      {
        id: 'rl-3',
        number: 3,
        title: 'التحكم الهوائي واللعب السريع (Diamond إلى Champion)',
        estimatedTime: 'متقدم',
        overview: 'تبدأ اللعبة في هذه المراتب بالارتقاء للهواء والتمرير السريع وحماية البوست.',
        steps: [
          'أتقن Fast Aerial (القفز + رفع الأنف + Boost ثم القفز الثاني فوراً دون flip) للوصول للكرة العالية قبل الخصم.',
          'استمر في اللعب الجماعي وتوقع أين ستسقط الكرة بعد 3 ثوانٍ بدلاً من النظر لموقعها الحالي فقط.',
        ],
        tips: ['حركة Shadow Defense (الرجوع للخلف بجانب مسار المهاجم) هي أفضل دفاع في مواقف 1v1 و2v2.'],
        mistakesToAvoid: ['إهدار كامل الـ Boost في محاولة هدف غير مضمونة وترك مرماك فارغاً.'],
      },
    ],
    secrets: [
      {
        title: 'كود الخدعة الشهير في الشاشة الرئيسية',
        location: 'شاشة البداية قبل الضغط على أي زر',
        description: 'إدخال تسلسل Konami الكلاسيكي على يد التحكم يبدل موسيقى الخلفية وشعار اللعبة كإشارة مخفية للمخضرمين.',
      },
    ],
    bestGear: [
      {
        name: 'Octane Hitbox (Octane / Fennec)',
        category: 'سيارة',
        howToGet: 'متاحة مجاناً (Octane) أو عبر المتجر/المكافآت (Fennec).',
        whyBest: 'أعلى توازن بين الارتفاع والمرونة والمفضلة لدى أغلب لاعبي البطولات العالمية.',
      },
    ],
    faqs: [
      {
        question: 'هل الأفضل استخدام الماوس ولوحة المفاتيح أم يد التحكم؟',
        answer: 'الغالبية العظمى من المحترفين يستخدمون يد التحكم (PlayStation أو Xbox Controller) لأن العصا التناظرية تمنح دقة أكبر في الانعطافات والزوايا الهوائية، لكن يوجد محترفون باللوحة والماوس أيضاً.',
      },
    ],
  },
  {
    id: 'forza-horizon',
    titleAr: 'فورزا هورايزن 5 و 6',
    titleEn: 'Forza Horizon 5 & 6',
    developer: 'Playground Games',
    releaseYear: 'FH5: 2021 · FH6: معلن عنه',
    categories: ['السباقات', 'العالم المفتوح'],
    platforms: ['PC', 'Xbox Series X/S', 'Xbox One (FH5 متاحة أيضاً على PS5)'],
    difficulty: 'سهل',
    estimatedHours: '20–40 ساعة للختام الأساسي في FH5',
    isFeatured: false,
    popularityRank: 9,
    coverMotif: 'forza',
    accentFrom: '#101828',
    accentTo: '#4f46e5',
    tagline: 'دليل مهرجان المكسيك في Forza Horizon 5 ومعلومات الفصل القادم Forza Horizon 6.',
    overview:
      'أقوى سلسلة سباقات عالم مفتوح تجمع بين واقعية القيادة ومتعة الأركيد ومئات السيارات المرخصة. نفصل في هذا الدليل بوضوح بين تجربة Forza Horizon 5 الكاملة وبين المعلومات الرسمية المعلنة عن Forza Horizon 6.',
    story:
      'في Forza Horizon 5 تقود مهرجان Horizon Mexico عبر 11 بيئة مختلفة من الصحاري والغابات والمدن والسواحل، وتفتح 6 فروع للمهرجان لخوض السباقات الاستعراضية الضخمة (Showcases) والوصول إلى Hall of Fame.',
    gameplay:
      'كل نشاط تشارك فيه يمنحك Accolade Points تفتح لك مغامرات جديدة (Horizon Adventure). يمكنك ضبط التروس والإطارات والمساعدات (ABS, Traction Control) بمرونة تامة لتناسب مستواك من المبتدئ إلى السائق المحترف.',
    beginnerTips: [
      'أطفئ Braking Assist الكامل وفعّل خط الكبح (Braking Line) فقط لتتعلم نقاط الفرملة قبل المنعطفات وتصبح أسرع.',
      'افتح نقاط السفر السريع عبر كسر لوحات Fast Travel المنتشرة في المكسيك حتى يصبح التنقل مجانياً تماماً.',
      'يمكنك تحميل تعديلات Tuning جاهزة من مجتمع اللاعبين لأي سيارة لتحويلها إلى وحش سباق أو درفت.',
    ],
    proTips: [
      'إيقاف نظام التحكم بالتماسك (Traction Control) وStability Control يرفع سرعتك في الخروج من المنعطفات ويمنحك مكافأة نقاط إضافية.',
      'السباقات الأسبوعية في Festival Playlist هي أسرع طريقة لجمع أندر السيارات وملايين الكريدتس في FH5.',
    ],
    editions: [
      {
        id: 'fh5',
        name: 'Forza Horizon 5 (المكسيك — مكتملة ومحدّثة)',
        platforms: 'PC · Xbox Series X/S · Xbox One · PS5',
        releaseInfo: '2021 (تحديثات وتوسعتان مكتملتان)',
        summary: 'اللعبة الأساسية الكاملة مع توسعتي Hot Wheels وRally Adventure وأكثر من 800 سيارة.',
        keyDifferences: [
          'دليل التختيم التفصيلي أدناه مخصص بالكامل لنسخة Forza Horizon 5 المتوفرة حالياً.',
        ],
      },
      {
        id: 'fh6',
        name: 'Forza Horizon 6 (قيد التطوير / الإعلان الرسمي)',
        platforms: 'Xbox Series X/S · PC (يُعلن عن التفاصيل عند الإطلاق)',
        releaseInfo: 'لم يُطلق بعد — لا نخترع مهاماً غير رسمية',
        summary:
          'الجزء السادس من سلسلة Forza Horizon تحت التطوير لدى Playground Games. حرصاً على دقة المعلومات، لن ندرج مهاماً أو فصولاً تخمينية قبل الإصدار الرسمي، وسيتم تحديث هذا القسم فور توفر اللعبة الكاملة.',
        keyDifferences: [
          'جميع المعلومات الرسمية الخاصة بالموقع والسيارات والمهام ستُضاف هنا بعد الإطلاق الفعلي فقط.',
          'لتجربة السلسلة حالياً يمكنك اتباع كامل دليل Forza Horizon 5.',
        ],
      },
    ],
    controls: [
      { action: 'التسارع / الفرامل', pc: 'W / S (أو الأسهم)', controller: 'RT / LT' },
      { action: 'التوجيه', pc: 'A / D', controller: 'Left Stick' },
      { action: 'المكابح اليدوية (Drift)', pc: 'Space', controller: 'A / Cross' },
      { action: 'إرجاع الزمن (Rewind)', pc: 'R', controller: 'Y / Triangle' },
      { action: 'الخريطة', pc: 'M', controller: 'View / Touchpad' },
    ],
    pcRequirements: {
      available: true,
      note: 'المتطلبات التالية تخص Forza Horizon 5 الرسمية.',
      minimum: {
        os: 'Windows 10 (1909+)',
        cpu: 'Intel i5-4460 / AMD Ryzen 3 1200',
        ram: '8 GB RAM',
        gpu: 'NVIDIA GTX 970 / AMD RX 470',
        storage: '110 GB',
      },
      recommended: {
        os: 'Windows 10/11',
        cpu: 'Intel i5-8400 / AMD Ryzen 5 1500X',
        ram: '16 GB RAM',
        gpu: 'NVIDIA GTX 1070 / AMD RX 590',
        storage: '110 GB SSD',
      },
    },
    walkthrough: [
      {
        id: 'fh5-1',
        number: 1,
        title: 'بداية مهرجان المكسيك والوصول إلى Horizon Festival',
        estimatedTime: '45–60 دقيقة',
        overview: 'في FH5، تبدأ بإنزال جوي سينمائي بأربع سيارات عبر بيئات المكسيك المتنوعة.',
        steps: [
          'أنهِ سباق البداية الاستعراضي وصولاً إلى مقر Horizon Mexico الرئيسي.',
          'اختر أول سيارة مجانية (Corvette Stingray أو Toyota Supra GR أو Ford Bronco).',
          'شارك في أول سباق Showcase (On a Wing and a Prayer) لفتح نقاط Accolades الأولى.',
        ],
        tips: ['المسح الضوئي بالكاميرا (Horizon Promo) يمنحك مكافآت مع تقدمك.'],
        mistakesToAvoid: ['إنفاق كامل أموالك الأولى على تعديل سيارة عادية بينما ستصلك سيارات أفضل مجاناً.'],
      },
      {
        id: 'fh5-2',
        number: 2,
        title: 'فتح فروع المهرجان الستة (Horizon Adventure)',
        estimatedTime: '12–18 ساعة',
        overview: 'تحتاج لفتح جميع الفروع: Apex وWilds وBaja وRush وStreet Scene لتفعيل السباقات الختامية الكبرى.',
        steps: [
          'احصل على نقاط Accolade عبر السباقات وPR Stunts (كاميرات السرعة والقفزات).',
          'افتح الفصول الستة بالترتيب الذي تفضله؛ يُنصح بفتح Rush مبكراً لتوفر التحديات السريعة.',
          'أتمّ مهام Horizon Stories (مثل Vocho وEl Camino) لجمع سيارات نادرة وأموال ضخمة.',
        ],
        tips: ['اشترِ منزل Buenas Vistas بقيمة 2 مليون ليسمح لك بالتنقل السريع إلى أي نقطة على الخريطة.'],
        mistakesToAvoid: ['تجاهل لوحات Fast Travel المنتشرة لتوفير وقت القيادة الطويل.'],
      },
      {
        id: 'fh5-3',
        number: 3,
        title: 'السباقات الكبرى والوصول إلى Hall of Fame',
        estimatedTime: '4–6 ساعات',
        overview: 'التحديات النهائية في كل فرع هي سباقات أطول وتمنحك أكبر قدر من الجوائز.',
        steps: [
          'افتح وأنهِ السباقات النهائية: The Goliath (طرقات)، The Colossus، The Gauntlet (رالي)، وThe Titan.',
          'بعد جمع ما يكفي من Accolades ستنضم رسمياً إلى Hall of Fame وتُفتح لك تحديات The Trial الأسبوعية.',
        ],
        tips: ['اختر سيارة بفئة S1 أو S2 متوازنة الدفع الرباعي (AWD) لسهولة إنهاء سباق Goliath الطويل.'],
        mistakesToAvoid: ['اللعب بدون إعدادات مناسبة للإطارات عند خوض سباقات الطرق الوعرة (Rally/Cross Country).'],
      },
    ],
    secrets: [
      {
        title: 'مقتنيات الحظائر المهجورة (Barn Finds)',
        location: '14 موقعاً مخفياً في خريطة FH5',
        description: 'خرائط دائرية بنفسجية تفتح تدريجياً وتضم سيارات كلاسيكية أسطورية مجانية مثل Ferrari F40 وDodge Viper.',
      },
    ],
    bestGear: [
      {
        name: 'Koenigsegg Jesko',
        category: 'سرعة قصوى (PR Stunts)',
        howToGet: 'إكمال قصة V10 بالكامل بـ 3 نجوم أو من المزاد.',
        whyBest: 'أعلى سرعة قصوى في اللعبة للسيطرة على كاميرات السرعة والقفزات الطويلة.',
      },
      {
        name: 'Lamborghini Sesto Elemento Forza Edition',
        category: 'حلبات ومنعطفات (X-Class)',
        howToGet: 'عجلة الحظ (Wheelspins) أو دار المزاد.',
        whyBest: 'ثبات استثنائي في المنعطفات ومثالية لتجميع نقاط المهارة وسباق Goliath.',
      },
    ],
    faqs: [
      {
        question: 'هل تتوفر معلومات وتختيم رسمي لـ Forza Horizon 6 حالياً؟',
        answer:
          'لا، Forza Horizon 6 لم تصدر بعد بنسختها النهائية، لذا يحافظ هذا الدليل على المصداقية ويفصل بوضوح بين تختيم FH5 الكامل وبين حالة FH6 حتى موعد إطلاقها الرسمي.',
      },
    ],
  },
  {
    id: 'halo',
    titleAr: 'هيلو',
    titleEn: 'Halo (MCC & Infinite)',
    developer: 'Bungie / 343 Industries (Halo Studios)',
    releaseYear: '2001 – 2021',
    categories: ['أكشن وتنافس', 'المغامرات'],
    platforms: ['PC', 'Xbox Series X/S', 'Xbox One'],
    difficulty: 'متوسط',
    estimatedHours: '8–12 ساعة لكل حملة رئيسية',
    isFeatured: false,
    popularityRank: 10,
    coverMotif: 'halo',
    accentFrom: '#0b1426',
    accentTo: '#1d4ed8',
    tagline: 'دليل الماستر شيف عبر الثلاثية الكلاسيكية وعالم Halo Infinite المفتوح.',
    overview:
      'واحدة من أركان ألعاب التصويب من منظور الشخص الأول في التاريخ. تمزج بين خرائط واسعة، دروع طاقة متجددة، ومركبات تكتيكية في مواجهة تحالف الـ Covenant.',
    story:
      'يتتبع الصراع رحلة الجندي الخارق Master Chief برفقة الذكاء الاصطناعي Cortana (وWeapon في Infinite) للدفاع عن البشرية واكتشاف أسرار حلقات Halo الكونية العملاقة.',
    gameplay:
      'القاعدة الذهبية في جميع أجزاء Halo (المعروفة بـ Noob Combo / Shield-Headshot): استخدم أسلحة البلازما لإسقاط دروع الأعداء بسرعة، ثم بدّل لسلاح دقيق (Battle Rifle / Pistol / Sidekick) لتسديد طلقة رأس واحدة قاضية.',
    beginnerTips: [
      'أهم مهارة في Halo: إذا هبط درعك ابحث عن ساتر فوراً لمدة 4 ثوانٍ حتى يعود الدرع للامتلاء.',
      'الأعداء الصغار (Grunts) ينفجرون بضربة رأس واحدة (Headshot)، مما يجعلهم أسهل عند هزيمة قادتهم (Elites).',
      'في Halo Infinite استخدم الخطّاف (Grappleshot) في كل معركة للالتفاف خلف الأعداء وسحب البراميل المتفجرة أو الأسلحة من الأرض.',
    ],
    proTips: [
      'في صعوبة Legendary، اجمع بين Plasma Pistol (شحنة كاملة) وBattle Rifle؛ هذا المزيج يحطم أصعب الـ Elites في ثانيتين.',
      'دمر أبراج الاتصالات واستولِ على القواعد الأمامية (FOBs) في Halo Infinite لاستدعاء مركبات وأسلحة نادرة مجاناً.',
    ],
    editions: [
      {
        id: 'mcc',
        name: 'Halo: The Master Chief Collection (MCC)',
        platforms: 'PC · Xbox',
        releaseInfo: 'تشمل CE, Halo 2, 3, ODST, Reach, Halo 4',
        summary: 'الباقة المثالية لتجربة القصة الكلاسيكية الخطية بالترتيب الزمني مع إمكانية التبديل الفوري للرسوميات المحدثة.',
        keyDifferences: ['مهام خطية سريعة ومليئة بالإثارة دون عالم مفتوح.'],
      },
      {
        id: 'infinite',
        name: 'Halo Infinite (Zeta Halo)',
        platforms: 'PC · Xbox Series X/S · Xbox One',
        releaseInfo: '2021 (طور الأونلاين مجاني)',
        summary: 'تجمع بين المراحل الخطية ومنطقة عالم مفتوح واسعة مع ترقيات للبدلة مثل Grappleshot.',
        keyDifferences: ['تسمح باختيار ترتيب القواعد وتحرير الجنود ومواجهة أهداف High-Value Targets.'],
      },
    ],
    controls: [
      { action: 'التحرك / القفز', pc: 'WASD / Space', controller: 'Left Stick / A' },
      { action: 'التبديل بين السلاحين', pc: '1 / 2 أو Wheel', controller: 'Y' },
      { action: 'رمي القنبلة', pc: 'G / Q', controller: 'LT / L2' },
      { action: 'ضربة قريبة (Melee)', pc: 'F', controller: 'RB / B' },
      { action: 'الخطّاف (Grappleshot - Infinite)', pc: 'Q', controller: 'RB' },
    ],
    pcRequirements: {
      available: true,
      note: 'المتطلبات التالية لـ Halo Infinite (بينما MCC أخف بكثير).',
      minimum: {
        os: 'Windows 10 RS5 x64',
        cpu: 'AMD Ryzen 5 1600 / Intel i5-4440',
        ram: '8 GB RAM',
        gpu: 'AMD RX 570 / NVIDIA GTX 1050 Ti',
        storage: '50 GB',
      },
      recommended: {
        os: 'Windows 10/11',
        cpu: 'AMD Ryzen 7 3700X / Intel i7-9700K',
        ram: '16 GB RAM',
        gpu: 'Radeon RX 5700 XT / NVIDIA RTX 2070',
        storage: '50 GB SSD',
      },
    },
    walkthrough: [
      {
        id: 'halo-1',
        number: 1,
        title: 'الانطلاقة الكلاسيكية (Combat Evolved حتى Halo 3)',
        estimatedTime: '18–24 ساعة للمجموعة',
        overview: 'ابدأ عبر MCC لتعيش القصة الأساسية: Reach (تمهيد) ثم CE فـ Halo 2 وHalo 3.',
        steps: [
          'استمتع بالتجربة الخطية وراقب دوماً مزيج السلاحين (بلازما للدرع + سلاح دقيق للرأس).',
          'في مستويات الـ Flood داخل Halo CE و3، اعتمد على الشوتغان والسيوف الطاقية لحسم المعارك القريبة.',
        ],
        tips: ['في MCC اضغط زر View/Tab لتبديل الرسوميات الكلاسيكية بالمحدثة في أي لحظة.'],
        mistakesToAvoid: ['الاقتراب من الـ Hunters ومهاجمتهم من الأمام؛ التفّ حولهم واضرب المنطقة البرتقالية المكشوفة في ظهورهم.'],
      },
      {
        id: 'halo-2',
        number: 2,
        title: 'الهبوط على Zeta Halo (Halo Infinite — الفصل الأول)',
        estimatedTime: '4–5 ساعات',
        overview: 'المرحلة الافتتاحية ثم الانفتاح نحو خريطة Zeta Halo واستعادة أول قاعدة أمامية.',
        steps: [
          'اهزم Tremonius في الخندق الافتتاحي باستخدام الخطّاف والاحتماء خلف الأعمدة.',
          'بمجرد الخروج للسطح، حرّر أول قاعدة (FOB) وارفع مستوى شحن Grappleshot عبر Spartan Cores.',
        ],
        tips: ['جمع Spartan Cores يقلص وقت انتظار الخطّاف ويضيف ضربة صاعقة كهربائية قوية.'],
        mistakesToAvoid: ['إهمال تحسين سعة الدرع Shield Core قبل مواجهة زعماء منتصف القصة.'],
      },
      {
        id: 'halo-3',
        number: 3,
        title: 'إسقاط الأبراج وزعماء النهاية (Halo Infinite)',
        estimatedTime: '6–8 ساعات',
        overview: 'حسم الصراع داخل المرافق الأرضية ضد قيادات Banished.',
        steps: [
          'اقضِ على الأهداف عالية القيمة لفتح أسلحة محسّنة مثل Arcane Sentinel Beam.',
          'استعد لمعركة Escharum بالحفاظ على حركة دائرية مستمرة باستخدام الخطّاف ورفع الأغطية.',
          'في معركة Harbinger الأخيرة، اعزل نفسها بالهروب السريع أثناء موجات الجنود واستخدم أسلحة الدقة.',
        ],
        tips: ['احمل سلاح Arcane Sentinel Beam معك في المهام الأخيرة؛ فهو يذيب دروع الزعماء في ثوانٍ.'],
        mistakesToAvoid: ['البقاء ثابتاً في زاوية واحدة خلال معارك Chieftains ذوي المطارق الثقيلة.'],
      },
    ],
    secrets: [
      {
        title: 'جماجم التحدي (Skulls)',
        location: 'مخبأة عبر المراحل الكلاسيكية وزيتا هيلو',
        description:
          'تضيف تأثيرات ممتعة أو تزيد الصعوبة مثل احتفال Grunts بالبالونات عند إصابتهم بطلقة رأس (Grunt Birthday Party).',
      },
    ],
    bestGear: [
      {
        name: 'BR75 Battle Rifle / Arc Sentinel Beam',
        category: 'سلاح رئيسي',
        howToGet: 'مخازن FOB بعد تحرير المناطق (في Infinite).',
        whyBest: 'أعلى دقة وتوازن ضد جميع أنواع الأعداء والدروع.',
      },
    ],
    faqs: [
      {
        question: 'بأي جزء أبدأ إذا كنت جديداً على Halo؟',
        answer: 'ابدأ بلعب Halo: Combat Evolved أو Halo: Reach ضمن حزمة Master Chief Collection، فكلاهما يقدم مدخلاً ممتازاً قبل Halo Infinite.',
      },
    ],
  },
];
