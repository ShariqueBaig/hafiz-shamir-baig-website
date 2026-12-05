/**
 * Configuration & Trilingual Translations (Urdu, English, Arabic)
 * for Hafiz Shamir Baig Online Quran & Arabic Academy
 *
 * HOW TO UPDATE CONTACT DETAILS:
 * 1. Replace `whatsappNumber` with your full international number (digits only, no + or spaces).
 *    Example for Pakistan (+92 300 1234567): "923001234567"
 * 2. Replace `email` with your real email address.
 */
const SITE_CONFIG = {
  whatsappNumber: "923000000000", // TODO: Replace with Hafiz Shamir Baig's real WhatsApp number
  whatsappDisplay: "+92 300 0000000", // TODO: Replace with formatted display number
  email: "contact@hafizshamirbaig.example", // TODO: Replace with real email address
  teacherName: {
    ur: "حافظ شامیر بیگ",
    en: "Hafiz Shamir Baig",
    ar: "الحافظ شامير بيغ"
  }
};

const TRANSLATIONS = {
  ur: {
    metaTitle: "حافظ شامیر بیگ | آن لائن قرآن، ناظرہ، تجوید اور عربی زبان کی تعلیم",
    metaDescription: "حافظ شامیر بیگ کے ساتھ دنیا بھر سے بچوں اور بڑوں کے لیے آن لائن ناظرہ قرآن مع تجوید، نورانی قاعدہ، حفظِ قرآن اور عربی زبان کی انفرادی و گروپ کلاسز۔ مفت آزمائشی کلاس بک کریں۔",
    skipLink: "اصل مواد پر جائیں",
    brandName: "حافظ شامیر بیگ",
    brandTag: "آن لائن قرآن و عربی اکیڈمی",

    nav: {
      courses: "کورسز",
      about: "تعارف",
      method: "طریقۂ تدریس",
      references: "قرآن و حدیث",
      faq: "سوالات",
      enroll: "مفت آزمائشی کلاس"
    },

    hero: {
      bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      eyebrow: "آن لائن قرآن، تجوید اور عربی زبان کی تعلیم",
      title: "قرآنِ کریم تجوید اور ادب کے ساتھ گھر بیٹھے سیکھیں",
      subtitle: "حافظ شامیر بیگ کی زیرِ نگرانی بچوں اور بڑوں کے لیے ناظرہ قرآن مع تجوید، نورانی قاعدہ، حفظِ قرآن اور عربی زبان کی انفرادی (1-on-1) اور مختصر گروپ کلاسز — دنیا بھر کے اوقات کے مطابق۔",
      ctaPrimary: "مفت آزمائشی کلاس بک کریں",
      ctaWhatsapp: "واٹس ایپ پر رابطہ کریں",
      fact1Label: "تعلیمی انداز",
      fact1Value: "انفرادی اور مختصر گروپ",
      fact2Label: "طلبہ",
      fact2Value: "بچے اور بڑے — دنیا بھر سے",
      fact3Label: "آغاز",
      fact3Value: "مفت آزمائشی کلاس دستیاب",
      imageAlt: "لکڑی کے رحل پر کھلا ہوا قرآنِ کریم، صبح کی سنہری روشنی میں"
    },

    hadithBand: {
      badge: "فرمانِ نبوی ﷺ",
      arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
      translation: "«تم میں سے بہترین شخص وہ ہے جو قرآن سیکھے اور سکھائے۔»",
      citation: "صحیح البخاری: ۵۰۲۷"
    },

    courses: {
      eyebrow: "ہمارے نصاب",
      title: "ہر عمر اور سطح کے لیے منظم آن لائن کورسز",
      subtitle: "بنیادی حروفِ تہجی سے لے کر کامل تجوید، حفظِ قرآن اور عربی فہم تک — ہر طالب علم کی رفتار اور ضرورت کے مطابق تدریس۔",
      cta: "مفت آزمائشی کلاس لیں",
      duasNoteTitle: "مسنون دعائیں اور بنیادی دینیات شامل ہیں",
      duasNoteBody: "بچوں کے ہر کورس کے ساتھ روزمرہ کی مسنون دعائیں، کلمے، نماز کا عملی طریقہ اور بنیادی اسلامی آداب محبت اور شفقت کے ساتھ سکھائے جاتے ہیں۔",
      items: [
        {
          id: "nazra",
          badge: "بچے اور بڑے • بنیادی تا اعلیٰ",
          title: "ناظرہ قرآن مع تجوید",
          desc: "مخارجِ حروف، صفات اور تجوید کے اصولوں کی عملی مشق کے ساتھ روانی اور خوبصورتی سے قرآنِ کریم پڑھنا سیکھیں۔",
          points: [
            "حروف کے درست مخارج اور ادائیگی کی اصلاح",
            "مد، غنہ، اخفاء اور ادغام کے عملی قواعد",
            "ہر سبق میں استاد کی براہِ راست توجہ اور تلاوت کی تصحیح"
          ],
          refArabic: "وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا",
          refTranslation: "اور قرآن کو خوب ٹھہر ٹھہر کر صاف پڑھو۔",
          refCitation: "سورۃ المزمل ۷۳:۴"
        },
        {
          id: "qaida",
          badge: "ابتدائی طلبہ اور بچے • عمر ۴+ سال",
          title: "نورانی قاعدہ (ابتدائی طلبہ کے لیے)",
          desc: "بچوں اور نئے سیکھنے والوں کے لیے حروفِ تہجی کی پہچان، حرکات، تنوین اور الفاظ جوڑ کر پڑھنے کا مضبوط اور دلچسپ آغاز۔",
          points: [
            "حروف کی صحیح آواز اور پہچان کھیل اور مشق کے انداز میں",
            "حرکات، جزم، تشدید اور مدّات کی آسان مشق",
            "قرآنِ مجید شروع کرنے سے پہلے مضبوط بنیاد"
          ],
          refArabic: "وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ",
          refTranslation: "اور بے شک ہم نے قرآن کو سمجھنے کے لیے آسان کر دیا ہے، تو کیا کوئی نصیحت حاصل کرنے والا ہے؟",
          refCitation: "سورۃ القمر ۵۴:۱۷"
        },
        {
          id: "hifz",
          badge: "انفرادی نگرانی • منظم نظام",
          title: "حفظِ قرآنِ کریم",
          desc: "روزانہ نیا سبق، سبقی اور منزل کے منظم نظام کے ذریعے مکمل قرآن یا منتخب سورتوں کا پائیدار حفظ۔",
          points: [
            "طالب علم کی یادداشت کے مطابق روزانہ کا متوازن ہدف",
            "پرانی منزل اور سبقی کی باقاعدہ دہرائی",
            "والدین کے لیے ماہانہ کارکردگی اور پیش رفت کی رپورٹ"
          ],
          refArabic: "الْمَاهِرُ بِالْقُرْآنِ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ",
          refTranslation: "قرآن کا ماہر (حافظ و قاری) معزز اور نیک فرشتوں کے ساتھ ہوگا۔",
          refCitation: "صحیح مسلم: ۷۹۸"
        },
        {
          id: "arabic",
          badge: "طلبہ اور بالغ افراد • فہمِ قرآن",
          title: "عربی زبان اور بنیادی گرائمر",
          desc: "قرآنِ مجید اور روزمرہ گفتگو کو سمجھنے کے لیے عربی الفاظ، صرف و نحو اور جملہ سازی کی آسان اور عملی تعلیم۔",
          points: [
            "قرآنی الفاظ کے ذخیرے اور بنیادی معانی کی پہچان",
            "عربی گرائمر (صرف و نحو) کی سادہ اور مرحلہ وار تفہیم",
            "آیاتِ قرآنیہ اور احادیث کو براہِ راست سمجھنے کی مشق"
          ],
          refArabic: "إِنَّا أَنزَلْنَاهُ قُرْآنًا عَرَبِيًّا لَّعَلَّكُمْ تَعْقِلُونَ",
          refTranslation: "بے شک ہم نے اس کو عربی قرآن بنا کر نازل کیا ہے تاکہ تم سمجھ سکو۔",
          refCitation: "سورۃ یوسف ۱۲:۲"
        }
      ]
    },

    about: {
      eyebrow: "استاد کا تعارف",
      title: "حافظ شامیر بیگ — شفقت، ادب اور نظم کے ساتھ تدریس",
      bio1: "حافظ شامیر بیگ قرآنِ کریم، تجوید اور عربی زبان کی تدریس کے لیے وقف ایک سنجیدہ اور بااخلاق معلم ہیں۔ ان کا مقصد یہ ہے کہ دنیا کے کسی بھی کونے میں رہنے والے بچے اور بڑے، چاہے ان کا تعلق پاکستان سے ہو یا یورپ، برطانیہ، امریکہ یا خلیجی ممالک سے، مستند اور پرسکون ماحول میں اللہ کی کتاب سیکھ سکیں۔",
      bio2: "ہر کلاس میں طالب علم کی عمر، مزاج اور سیکھنے کی رفتار کا خاص خیال رکھا جاتا ہے۔ بچوں کے ساتھ صبر و محبت اور بڑوں کے ساتھ وقار و سہولت کے ساتھ سبق پڑھایا جاتا ہے تاکہ تلاوت میں اعتماد اور دینی شوق پیدا ہو۔",
      portraitLabel: "حافظ شامیر بیگ",
      portraitSub: "معلمِ قرآن، تجوید و عربی زبان",
      portraitNote: "تصویر جلد شامل کی جائے گی",
      highlights: [
        {
          title: "تین زبانوں میں تدریس",
          text: "اردو، انگریزی اور عربی میں واضح اور آسان وضاحت۔"
        },
        {
          title: "قابلِ اعتماد آن لائن پلیٹ فارمز",
          text: "Zoom، WhatsApp ویڈیو یا Google Meet پر باسہولت کلاسز۔"
        },
        {
          title: "عالمی اوقاتِ کار",
          text: "پاکستان، برطانیہ، یورپ، امریکہ، کینیڈا اور مشرقِ وسطیٰ کے اوقات کے مطابق شیڈول۔"
        },
        {
          title: "انفرادی اور مختصر گروپ",
          text: "مکمل توجہ کے لیے 1-on-1 کلاسز یا چند طلبہ پر مشتمل گروپ۔"
        }
      ]
    },

    method: {
      eyebrow: "طریقۂ کار",
      title: "آن لائن کلاسز کیسے شروع ہوتی ہیں؟",
      subtitle: "صرف تین سادہ مراحل میں آپ اپنے یا اپنے بچوں کے لیے باقاعدہ قرآنی تعلیم کا آغاز کر سکتے ہیں۔",
      imageAlt: "روایتی قلم، دوات اور کھلی عربی کتاب صبح کی روشنی میں",
      steps: [
        {
          num: "۰۱",
          title: "مفت آزمائشی کلاس بک کریں",
          desc: "نیچے دیا گیا مختصر فارم پُر کریں یا واٹس ایپ پر پیغام بھیجیں اور اپنی پسند کا کورس اور وقت بتائیں۔"
        },
        {
          num: "۰۲",
          title: "تعارفی ملاقات اور سطح کا جائزہ",
          desc: "پہلی مفت کلاس میں حافظ شامیر بیگ طالب علم کی موجودہ سطح دیکھ کر مناسب نصاب اور ہفتہ وار شیڈول تجویز کریں گے۔"
        },
        {
          num: "۰۳",
          title: "باقاعدہ کلاسز اور ماہانہ پیش رفت",
          desc: "مقررہ وقت پر Zoom یا WhatsApp کے ذریعے مستقل کلاسز، اور والدین کے لیے باقاعدہ تعلیمی جائزہ۔"
        }
      ]
    },

    references: {
      eyebrow: "قرآنی و نبوی رہنمائی",
      title: "علمِ قرآن کی فضیلت اور برکت",
      subtitle: "قرآنِ مجید اور احادیثِ مبارکہ ہمیں یاد دلاتی ہیں کہ کلامِ الٰہی سیکھنا دنیا و آخرت کی سب سے بڑی سعادت ہے۔",
      cards: [
        {
          arabic: "وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ",
          translation: "«اور بے شک ہم نے قرآن کو سمجھنے اور یاد کرنے کے لیے آسان کر دیا ہے، تو کیا کوئی نصیحت لینے والا ہے؟»",
          citation: "سورۃ القمر ۵۴:۱۷"
        },
        {
          arabic: "وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا",
          translation: "«اور قرآن کو خوب ٹھہر ٹھہر کر اور واضح تجوید کے ساتھ پڑھو۔»",
          citation: "سورۃ المزمل ۷۳:۴"
        },
        {
          arabic: "الْمَاهِرُ بِالْقُرْآنِ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ",
          translation: "«قرآن کو مہارت سے پڑھنے والا معزز اور نیک فرشتوں کے ساتھ ہوگا۔»",
          citation: "صحیح مسلم: ۷۹۸"
        }
      ]
    },

    faq: {
      eyebrow: "عام سوالات",
      title: "والدین اور طلبہ کے اکثر پوچھے جانے والے سوالات",
      items: [
        {
          q: "کیا داخلے سے پہلے مفت آزمائشی (Trial) کلاس دستیاب ہے؟",
          a: "جی ہاں، بالکل۔ ہر نئے طالب علم کے لیے مفت آزمائشی کلاس رکھی جاتی ہے تاکہ والدین اور طالب علم تدریس کے انداز سے مطمئن ہو سکیں۔"
        },
        {
          q: "کلاسز کن ایپس پر ہوتی ہیں اور کس عمر کے بچے شامل ہو سکتے ہیں؟",
          a: "کلاسز Zoom، WhatsApp ویڈیو یا Google Meet پر ہوتی ہیں۔ ۴ سال کے بچوں سے لے کر بالغ افراد تک ہر عمر کے طلبہ داخلہ لے سکتے ہیں۔"
        },
        {
          q: "کلاسز کس زبان میں پڑھائی جاتی ہیں؟",
          a: "طالب علم کی سہولت کے مطابق اردو، انگریزی یا عربی زبان میں تدریس کی جاتی ہے۔ بیرونِ ملک مقیم بچوں کے لیے انگریزی اور اردو دونوں کا امتزاج بہت مفید رہتا ہے۔"
        },
        {
          q: "ہفتے میں کتنی کلاسز ہوتی ہیں اور وقت کیسے طے ہوتا ہے؟",
          a: "عموماً ہفتے میں ۳ سے ۵ دن، ۳۰ یا ۴۵ منٹ کی کلاس ہوتی ہے۔ اوقات آپ کے ملک کے ٹائم زون کے مطابق باہمی مشورے سے طے کیے جاتے ہیں۔"
        },
        {
          q: "کیا بچوں کو ناظرہ یا قاعدہ کے ساتھ دعائیں اور نماز بھی سکھائی جاتی ہے؟",
          a: "جی ہاں، ہر کلاس کے آخر میں چند منٹ مسنون دعائیں، چھ کلمے اور نماز کے بنیادی مسائل سکھانے کے لیے مختص کیے جا سکتے ہیں۔"
        }
      ]
    },

    enroll: {
      eyebrow: "آغاز کریں",
      title: "آج ہی مفت آزمائشی کلاس بک کریں",
      subtitle: "اپنی یا اپنے بچوں کی تفصیلات درج کریں۔ فارم جمع کرنے کے بعد آپ ایک کلک میں تمام معلومات واٹس ایپ پر بھی بھیج سکتے ہیں۔",
      directTitle: "براہِ راست رابطہ",
      directDesc: "فوری معلومات، فیس اور اوقات طے کرنے کے لیے براہِ راست واٹس ایپ یا ای میل پر رابطہ کریں۔",
      whatsappLabel: "واٹس ایپ پر پیغام بھیجیں",
      emailLabel: "ای میل",
      platformsLabel: "آن لائن پلیٹ فارمز",
      platformsValue: "Zoom • WhatsApp • Google Meet",
      hoursLabel: "اوقاتِ کار",
      hoursValue: "پیر تا ہفتہ — عالمی ٹائم زونز کے مطابق",

      form: {
        nameLabel: "طالب علم / والدین کا نام *",
        namePlaceholder: "مثلاً: احمد علی",
        courseLabel: "کورس منتخب کریں *",
        courseOptions: {
          nazra: "ناظرہ قرآن مع تجوید",
          qaida: "نورانی قاعدہ (ابتدائی)",
          hifz: "حفظِ قرآنِ کریم",
          arabic: "عربی زبان اور گرائمر"
        },
        formatLabel: "کلاس کی نوعیت",
        formatOptions: {
          oneOnOne: "انفرادی کلاس (1-on-1)",
          group: "مختصر گروپ کلاس"
        },
        ageLabel: "عمر کا گروپ",
        ageOptions: {
          kid: "بچہ (۴ تا ۱۲ سال)",
          teen: "نوجوان (۱۳ تا ۱۷ سال)",
          adult: "بالغ (۱۸+ سال)"
        },
        countryLabel: "ملک اور ٹائم زون *",
        countryPlaceholder: "مثلاً: برطانیہ (GMT) / پاکستان (PKT)",
        contactLabel: "واٹس ایپ نمبر یا ای میل *",
        contactPlaceholder: "مثلاً: +44 7700 900077",
        notesLabel: "مزید تفصیل یا پسندیدہ وقت (اختیاری)",
        notesPlaceholder: "پسندیدہ دن، وقت یا طالب علم کی موجودہ سطح لکھیں...",
        submit: "درخواست جمع کریں",
        errorRequired: "براہِ کرم تمام لازمی خانے (*) پُر کریں۔",
        successTitle: "آپ کی درخواست تیار ہے!",
        successBody: "جزاکم اللہ خیراً! فوری جواب اور وقت طے کرنے کے لیے نیچے دیے گئے بٹن پر کلک کر کے یہ تفصیلات حافظ شامیر بیگ کو واٹس ایپ پر بھیج دیں۔",
        whatsappSendBtn: "واٹس ایپ پر تفصیلات بھیجیں",
        resetBtn: "نیا فارم پُر کریں"
      }
    },

    footer: {
      duaArabic: "رَبِّ زِدْنِي عِلْمًا",
      duaTranslation: "اے میرے رب! میرے علم میں اضافہ فرما۔ (سورۃ طٰہٰ ۲۰:۱۱۴)",
      aboutShort: "حافظ شامیر بیگ — دنیا بھر میں بچوں اور بڑوں کے لیے آن لائن ناظرہ، تجوید، نورانی قاعدہ، حفظِ قرآن اور عربی زبان کی معیاری تعلیم۔",
      quickLinks: "اہم روابط",
      languagesTitle: "زبان منتخب کریں",
      copyright: "© ۲۰۲۶ حافظ شامیر بیگ آن لائن قرآن اکیڈمی۔ جملہ حقوق محفوظ ہیں۔"
    },

    whatsappPrefill: "السلام علیکم حافظ شامیر بیگ! میں آن لائن قرآن/عربی کی مفت آزمائشی کلاس کے بارے میں معلومات لینا چاہتا/چاہتی ہوں۔"
  },

  en: {
    metaTitle: "Hafiz Shamir Baig | Online Quran, Tajweed, Noorani Qaida & Arabic Classes",
    metaDescription: "Learn Nazra Quran with Tajweed, Noorani Qaida, Hifz-ul-Quran, and Arabic Language online with Hafiz Shamir Baig. 1-on-1 and small group classes for kids and adults worldwide.",
    skipLink: "Skip to main content",
    brandName: "Hafiz Shamir Baig",
    brandTag: "Online Quran & Arabic Academy",

    nav: {
      courses: "Courses",
      about: "About",
      method: "How It Works",
      references: "Quran & Hadith",
      faq: "FAQ",
      enroll: "Book Free Trial"
    },

    hero: {
      bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      eyebrow: "Online Quran, Tajweed & Arabic Instruction",
      title: "Learn the Holy Quran with Proper Tajweed from Home",
      subtitle: "Structured 1-on-1 and small group online classes with Hafiz Shamir Baig for kids and adults worldwide — covering Nazra Quran & Tajweed, Noorani Qaida, Hifz, and Arabic.",
      ctaPrimary: "Book a Free Trial Class",
      ctaWhatsapp: "Message on WhatsApp",
      fact1Label: "Class Format",
      fact1Value: "1-on-1 & Small Groups",
      fact2Label: "Students",
      fact2Value: "Kids & Adults Worldwide",
      fact3Label: "Getting Started",
      fact3Value: "Free Trial Class Available",
      imageAlt: "Open Holy Quran on a carved wooden rehal in warm golden morning light"
    },

    hadithBand: {
      badge: "Prophetic Hadith",
      arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
      translation: "“The best among you are those who learn the Quran and teach it.”",
      citation: "Sahih al-Bukhari 5027"
    },

    courses: {
      eyebrow: "Curriculum",
      title: "Structured Online Courses for Every Age & Level",
      subtitle: "From first Arabic letters to fluent Tajweed recitation, memorization, and Quranic Arabic comprehension — paced gently around each student.",
      cta: "Book Free Trial",
      duasNoteTitle: "Masnoon Duas & Essential Islamic Manners Included",
      duasNoteBody: "Children's lessons naturally include daily Masnoon Duas, the six Kalimas, practical Salah guidance, and respectful Islamic etiquette.",
      items: [
        {
          id: "nazra",
          badge: "Kids & Adults • Beginner to Fluent",
          title: "Nazra Quran & Tajweed",
          desc: "Build confident, melodious, and accurate Quran recitation through step-by-step Makharij (articulation) and practical Tajweed rules.",
          points: [
            "Correct Makharij and pronunciation of every Arabic letter",
            "Practical mastery of Madd, Ghunnah, Ikhfa, and Idgham",
            "Live, gentle correction during every recitation session"
          ],
          refArabic: "وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا",
          refTranslation: "And recite the Quran with measured, rhythmic recitation.",
          refCitation: "Surah Al-Muzzammil 73:4"
        },
        {
          id: "qaida",
          badge: "Beginners & Children • Ages 4+",
          title: "Noorani Qaida for Beginners",
          desc: "An engaging, crystal-clear foundation for children and adult beginners to recognize letters, vowels, and join words smoothly before starting the Mushaf.",
          points: [
            "Patient letter recognition and sound drills for young learners",
            "Step-by-step Harakat, Sukoon, Tashdeed, and Tanween",
            "Strong reading foundation before transitioning to the Quran"
          ],
          refArabic: "وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ",
          refTranslation: "And We have certainly made the Quran easy for remembrance, so is there any who will remember?",
          refCitation: "Surah Al-Qamar 54:17"
        },
        {
          id: "hifz",
          badge: "Guided Mentorship • Structured Plan",
          title: "Hifz-ul-Quran (Memorization)",
          desc: "Memorize the complete Holy Quran or selected Surahs using a proven daily routine of Sabaq (new lesson), Sabqi (recent), and Manzil (revision).",
          points: [
            "Balanced daily memorization targets tailored to memory pace",
            "Consistent revision system so earlier Surahs stay strong",
            "Monthly progress updates shared directly with parents"
          ],
          refArabic: "الْمَاهِرُ بِالْقُرْآنِ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ",
          refTranslation: "The one who is proficient in the Quran will be with the noble and righteous scribe-angels.",
          refCitation: "Sahih Muslim 798"
        },
        {
          id: "arabic",
          badge: "Students & Adults • Comprehension",
          title: "Arabic Language & Grammar",
          desc: "Understand the language of the Quran and build everyday Arabic fluency through structured vocabulary, Sarf & Nahw, and guided reading.",
          points: [
            "High-frequency Quranic vocabulary and root-word patterns",
            "Clear, accessible Arabic grammar (Nahw & Sarf)",
            "Direct comprehension of verses, Salah, and short Hadith"
          ],
          refArabic: "إِنَّا أَنزَلْنَاهُ قُرْآنًا عَرَبِيًّا لَّعَلَّكُمْ تَعْقِلُونَ",
          refTranslation: "Indeed, We have sent it down as an Arabic Quran that you might understand.",
          refCitation: "Surah Yusuf 12:2"
        }
      ]
    },

    about: {
      eyebrow: "Meet Your Teacher",
      title: "Hafiz Shamir Baig — Teaching with Patience, Adab & Clarity",
      bio1: "Hafiz Shamir Baig is dedicated to teaching the Holy Quran, Tajweed, and Arabic language in a warm, disciplined, and encouraging online environment. His goal is to help families and learners across the UK, North America, Europe, the Middle East, and Pakistan connect deeply with the Book of Allah.",
      bio2: "Every lesson adapts to the student's age, comfort, and pace — combining gentle encouragement for children with structured scholarly rigor for teens and adult learners.",
      portraitLabel: "Hafiz Shamir Baig",
      portraitSub: "Quran, Tajweed & Arabic Instructor",
      portraitNote: "Portrait photo coming soon",
      highlights: [
        {
          title: "Trilingual Instruction",
          text: "Clear explanations in Urdu, English, and Arabic."
        },
        {
          title: "Reliable Online Platforms",
          text: "Seamless live classes on Zoom, WhatsApp Video, or Google Meet."
        },
        {
          title: "Global Timezone Flexibility",
          text: "Morning, after-school, and weekend slots across all timezones."
        },
        {
          title: "1-on-1 & Small Groups",
          text: "Dedicated individual attention or focused small-group cohorts."
        }
      ]
    },

    method: {
      eyebrow: "How It Works",
      title: "Three Simple Steps to Begin Learning",
      subtitle: "Start with a zero-obligation trial session so you can experience the teaching style firsthand.",
      imageAlt: "Traditional reed calligraphy pen, brass inkwell, and open Arabic notebook in morning light",
      steps: [
        {
          num: "01",
          title: "Request a Free Trial",
          desc: "Fill out the short booking form below or message on WhatsApp with your preferred course and timezone."
        },
        {
          num: "02",
          title: "Assessment & Study Plan",
          desc: "During your free trial class, Hafiz Shamir Baig assesses the student's level and recommends a tailored weekly schedule."
        },
        {
          num: "03",
          title: "Regular Classes & Progress",
          desc: "Begin consistent live lessons via Zoom or WhatsApp with ongoing Tajweed feedback and parent progress check-ins."
        }
      ]
    },

    references: {
      eyebrow: "Quran & Hadith Reflections",
      title: "The Honor of Learning & Reciting the Quran",
      subtitle: "Authentic verses and Prophetic narrations that inspire every lesson we teach.",
      cards: [
        {
          arabic: "وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ",
          translation: "“And We have certainly made the Quran easy for remembrance, so is there any who will remember?”",
          citation: "Surah Al-Qamar 54:17"
        },
        {
          arabic: "وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا",
          translation: "“And recite the Quran with measured, rhythmic recitation.”",
          citation: "Surah Al-Muzzammil 73:4"
        },
        {
          arabic: "الْمَاهِرُ بِالْقُرْآنِ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ",
          translation: "“The one who is proficient in the Quran will be with the noble and righteous scribe-angels.”",
          citation: "Sahih Muslim 798"
        }
      ]
    },

    faq: {
      eyebrow: "Common Questions",
      title: "Frequently Asked Questions",
      items: [
        {
          q: "Is there a free trial class before committing?",
          a: "Yes. Every new student receives a free trial session so parents and learners can meet Hafiz Shamir Baig and experience the teaching style first."
        },
        {
          q: "Which platforms are used, and what ages can join?",
          a: "Classes are held live over Zoom, WhatsApp Video, or Google Meet. Students from age 4 up to adults are welcome."
        },
        {
          q: "What languages can classes be taught in?",
          a: "Instruction is available in Urdu, English, and Arabic — ideal for diaspora families who want children comfortable in both English and Urdu."
        },
        {
          q: "How many classes per week are recommended?",
          a: "Most students take 3 to 5 sessions per week (30 or 45 minutes each), scheduled around your local school and work hours."
        },
        {
          q: "Are Masnoon Duas and basic Salah included for kids?",
          a: "Yes. A few minutes at the end of children's sessions can be dedicated to daily Masnoon Duas, Kalimas, and practical Salah."
        }
      ]
    },

    enroll: {
      eyebrow: "Get Started",
      title: "Book Your Free Trial Class Today",
      subtitle: "Share a few details below. Once submitted, you can send the summary directly to WhatsApp with a single click.",
      directTitle: "Direct Contact",
      directDesc: "Prefer to message directly? Reach out anytime on WhatsApp or email to discuss schedules and fee plans.",
      whatsappLabel: "Chat on WhatsApp",
      emailLabel: "Email",
      platformsLabel: "Online Platforms",
      platformsValue: "Zoom • WhatsApp • Google Meet",
      hoursLabel: "Availability",
      hoursValue: "Monday – Saturday • All Global Timezones",

      form: {
        nameLabel: "Student / Parent Name *",
        namePlaceholder: "e.g. Ahmed Ali",
        courseLabel: "Select Course *",
        courseOptions: {
          nazra: "Nazra Quran & Tajweed",
          qaida: "Noorani Qaida (Beginners)",
          hifz: "Hifz-ul-Quran (Memorization)",
          arabic: "Arabic Language & Grammar"
        },
        formatLabel: "Class Format",
        formatOptions: {
          oneOnOne: "1-on-1 Individual Class",
          group: "Small Group Class"
        },
        ageLabel: "Age Group",
        ageOptions: {
          kid: "Child (4 – 12 yrs)",
          teen: "Teen (13 – 17 yrs)",
          adult: "Adult (18+ yrs)"
        },
        countryLabel: "Country & Timezone *",
        countryPlaceholder: "e.g. UK (GMT) / USA (EST)",
        contactLabel: "WhatsApp Number or Email *",
        contactPlaceholder: "e.g. +44 7700 900077",
        notesLabel: "Preferred Days / Notes (Optional)",
        notesPlaceholder: "Share preferred time, days, or current reading level...",
        submit: "Request Free Trial",
        errorRequired: "Please fill in all required fields marked with *.",
        successTitle: "Your Trial Request is Ready!",
        successBody: "JazakAllahu Khayran! Click the button below to send your formatted details directly to Hafiz Shamir Baig on WhatsApp for quick scheduling.",
        whatsappSendBtn: "Send Details via WhatsApp",
        resetBtn: "Submit Another Request"
      }
    },

    footer: {
      duaArabic: "رَبِّ زِدْنِي عِلْمًا",
      duaTranslation: "“My Lord, increase me in knowledge.” (Surah Taha 20:114)",
      aboutShort: "Hafiz Shamir Baig — Online Nazra Quran, Tajweed, Noorani Qaida, Hifz-ul-Quran, and Arabic Language classes for students worldwide.",
      quickLinks: "Quick Links",
      languagesTitle: "Language",
      copyright: "© 2026 Hafiz Shamir Baig Online Quran Academy. All rights reserved."
    },

    whatsappPrefill: "Assalamu Alaikum Hafiz Shamir Baig! I would like to inquire about a free trial class for online Quran / Arabic learning."
  },

  ar: {
    metaTitle: "الحافظ شامير بيغ | تعليم القرآن الكريم والتجويد واللغة العربية عبر الإنترنت",
    metaDescription: "تعلّم قراءة القرآن الكريم بالتجويد، القاعدة النورانية، حفظ القرآن، واللغة العربية عبر الإنترنت مع الحافظ شامير بيغ. دروس فردية وجماعية للأطفال والكبار حول العالم.",
    skipLink: "الانتقال إلى المحتوى الرئيسي",
    brandName: "الحافظ شامير بيغ",
    brandTag: "أكاديمية القرآن واللغة العربية",

    nav: {
      courses: "الدورات",
      about: "عن المعلم",
      method: "نظام الدراسة",
      references: "القرآن والحديث",
      faq: "الأسئلة الشائعة",
      enroll: "احجز حصة تجريبية"
    },

    hero: {
      bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      eyebrow: "تعليم القرآن الكريم والتجويد واللغة العربية عبر الإنترنت",
      title: "تعلّم كتاب الله بالتجويد والإتقان من منزلك",
      subtitle: "دروس مباشرة عبر الإنترنت (فردية أو في مجموعات صغيرة) مع الحافظ شامير بيغ للأطفال والكبار حول العالم — في قراءة القرآن بالتجويد، القاعدة النورانية، الحفظ، واللغة العربية.",
      ctaPrimary: "احجز حصة تجريبية مجانية",
      ctaWhatsapp: "تواصل عبر واتساب",
      fact1Label: "نظام الدروس",
      fact1Value: "دروس فردية ومجموعات صغيرة",
      fact2Label: "الطلاب",
      fact2Value: "للأطفال والكبار حول العالم",
      fact3Label: "البداية",
      fact3Value: "حصة تجريبية مجانية متاحة",
      imageAlt: "مصحف مفتوح على حامل خشبي في ضوء الصباح الذهبي الهادئ"
    },

    hadithBand: {
      badge: "حديث نبوي شريف",
      arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
      translation: "حديث شريف رواه الإمام البخاري عن عثمان بن عفان رضي الله عنه.",
      citation: "صحيح البخاري: ٥٠٢٧"
    },

    courses: {
      eyebrow: "المناهج الدراسية",
      title: "برامج تعليمية متكاملة لجميع الأعمار والمستويات",
      subtitle: "من الحروف الهجائية والقاعدة النورانية إلى إتقان التلاوة والحفظ وفهم العربية — بخطة تراعي قدرات كل طالب.",
      cta: "احجز حصة مجانية",
      duasNoteTitle: "الأدعية المسنونة والآداب الإسلامية",
      duasNoteBody: "تشمل دروس الأطفال تعليم الأدعية اليومية المسنونة، وأركان الصلاة، والآداب الإسلامية بأسلوب تربوي محبب.",
      items: [
        {
          id: "nazra",
          badge: "أطفال وكبار • جميع المستويات",
          title: "قراءة القرآن الكريم بالتجويد",
          desc: "إتقان تلاوة القرآن الكريم بتصحيح مخارج الحروف وصفاتها، والتدريب العملي على أحكام التجويد.",
          points: [
            "تصحيح مخارج الحروف والنطق السليم لكل حرف",
            "التطبيق العملي لأحكام المد والغنة والإخفاء والإدغام",
            "متابعة مباشرة وتصحيح مستمر أثناء التلاوة"
          ],
          refArabic: "وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا",
          refTranslation: "أمر إلهي بقراءة القرآن بتأنٍّ وتدبر وتجويد.",
          refCitation: "سورة المزمل ٧٣:٤"
        },
        {
          id: "qaida",
          badge: "المبتدئون والأطفال • ٤+ سنوات",
          title: "القاعدة النورانية للمبتدئين",
          desc: "تأسيس متين وممتع للأطفال والمبتدئين لتمييز الحروف والحركات والتنوين والربط بين الكلمات قبل البدء بالمصحف.",
          points: [
            "تعلّم مخارج الحروف وأصواتها بأسلوب مبسط للأطفال",
            "إتقان الحركات والسكون والشدة والمدود تدريجياً",
            "تهيئة قوية للقراءة الصحيحة من المصحف الشريف"
          ],
          refArabic: "وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ",
          refTranslation: "بيان تيسير الله تعالى للقرآن لمن أراد تعلّمه وتدبره.",
          refCitation: "سورة القمر ٥٤:١٧"
        },
        {
          id: "hifz",
          badge: "متابعة فردية • خطة منظمة",
          title: "تحفيظ القرآن الكريم",
          desc: "برنامج منظم لحفظ القرآن الكريم كاملاً أو سوراً مختارة، مع الموازنة بين الحفظ الجديد والمراجعة الدائمة.",
          points: [
            "مقدار يومي مناسب لقدرة الطالب واستيعابه",
            "نظام مراجعة متقن لتثبيت المحفوظ القديم والجديد",
            "تقارير متابعة شهرية لأولياء الأمور"
          ],
          refArabic: "الْمَاهِرُ بِالْقُرْآنِ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ",
          refTranslation: "بشارة عظيمة لمن يتقن قراءة القرآن الكريم وحفظه.",
          refCitation: "صحيح مسلم: ٧٩٨"
        },
        {
          id: "arabic",
          badge: "طلاب وكبار • فهم القرآن",
          title: "اللغة العربية وقواعدها",
          desc: "تعلّم مفردات القرآن الكريم وقواعد النحو والصرف الأساسية ومهارات الفهم والتعبير باللغة العربية.",
          points: [
            "اكتساب المفردات القرآنية الأكثر تكراراً ومعانيها",
            "شرح ميسّر ومتدرج لقواعد النحو والصرف",
            "التدرّب على فهم الآيات القرآنية والأحاديث مباشرة"
          ],
          refArabic: "إِنَّا أَنزَلْنَاهُ قُرْآنًا عَرَبِيًّا لَّعَلَّكُمْ تَعْقِلُونَ",
          refTranslation: "تأكيد على مكانة اللغة العربية في فهم معاني القرآن.",
          refCitation: "سورة يوسف ١٢:٢"
        }
      ]
    },

    about: {
      eyebrow: "عن المعلم",
      title: "الحافظ شامير بيغ — تعليم برفقٍ وإتقانٍ ووقار",
      bio1: "يُعنى الحافظ شامير بيغ بتعليم القرآن الكريم وأحكام التجويد واللغة العربية عبر الإنترنت بأسلوب يجمع بين الوضوح والصبر والانضباط، ليتمكن الأطفال والكبار في مختلف دول العالم من تعلّم كتاب الله بيسر وإتقان.",
      bio2: "تُصمَّم كل حصة بما يلائم عمر الطالب ومستواه، مع تشجيعٍ لطيفٍ للصغار ومنهجية واضحة للكبار والمبتدئين.",
      portraitLabel: "الحافظ شامير بيغ",
      portraitSub: "معلم القرآن والتجويد واللغة العربية",
      portraitNote: "ستُضاف الصورة قريباً",
      highlights: [
        {
          title: "التدريس بثلاث لغات",
          text: "شرح واضح وميسّر بالعربية والأردية والإنجليزية."
        },
        {
          title: "منصات تعليمية موثوقة",
          text: "حصص مباشرة عبر Zoom أو WhatsApp أو Google Meet."
        },
        {
          title: "مواعيد تناسب جميع الدول",
          text: "مرونة تامة لمختلف المناطق الزمنية حول العالم."
        },
        {
          title: "فردي ومجموعات صغيرة",
          text: "عناية خاصة في الدروس الفردية أو مجموعات محدودة العدد."
        }
      ]
    },

    method: {
      eyebrow: "كيف نبدأ؟",
      title: "ثلاث خطوات بسيطة لبدء رحلتك القرآنية",
      subtitle: "ابدأ بحصة تجريبية مجانية لتتعرّف على أسلوب التعليم وتختار الموعد الأنسب لك.",
      imageAlt: "قلم خط تقليدي ومحبرة ودفتر عربي مفتوح في ضوء الصباح",
      steps: [
        {
          num: "٠١",
          title: "احجز الحصة التجريبية",
          desc: "أرسل بياناتك عبر النموذج أدناه أو تواصل عبر واتساب لاختيار الدورة والوقت المناسب."
        },
        {
          num: "٠٢",
          title: "تقييم المستوى والخطة",
          desc: "في الحصة المجانية الأولى، يقيّم المعلم مستوى الطالب ويضع خطة أسبوعية مناسبة."
        },
        {
          num: "٠٣",
          title: "الانتظام والمتابعة",
          desc: "تبدأ الدروس المنتظمة عبر Zoom أو WhatsApp مع متابعة مستمرة للأداء والتجويد."
        }
      ]
    },

    references: {
      eyebrow: "من هدي القرآن والسنة",
      title: "فضل تعلّم القرآن الكريم وتلاوته",
      subtitle: "آيات كريمة وأحاديث شريفة تذكّرنا بعظمة السعي في تعلّم كتاب الله.",
      cards: [
        {
          arabic: "وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ",
          translation: "القرآن ميسّر للحفظ والتلاوة والتدبر لمن أقبل عليه بصدق.",
          citation: "سورة القمر ٥٤:١٧"
        },
        {
          arabic: "وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا",
          translation: "الترتيل والتجويد يمنحان القارئ سكينةً وفهماً لآيات الله.",
          citation: "سورة المزمل ٧٣:٤"
        },
        {
          arabic: "الْمَاهِرُ بِالْقُرْآنِ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ",
          translation: "منزلة رفيعة لأهل القرآن المتقنين لتلاوته.",
          citation: "صحيح مسلم: ٧٩٨"
        }
      ]
    },

    faq: {
      eyebrow: "الأسئلة المتكررة",
      title: "إجابات عن أبرز استفسارات أولياء الأمور والطلاب",
      items: [
        {
          q: "هل تتوفر حصة تجريبية مجانية قبل التسجيل؟",
          a: "نعم، نقدّم حصة تجريبية مجانية لكل طالب جديد للاطمئنان على أسلوب التدريس وتحديد المستوى."
        },
        {
          q: "ما البرامج المستخدمة وما الأعمار المتاحة؟",
          a: "تُعقد الدروس عبر Zoom أو WhatsApp فيديو أو Google Meet، ونستقبل الطلاب من عمر ٤ سنوات وحتى الكبار."
        },
        {
          q: "بأي لغة يتم الشرح أثناء الدرس؟",
          a: "يمكن الشرح باللغة العربية أو الأردية أو الإنجليزية حسب رغبة الطالب ومستواه."
        },
        {
          q: "كم عدد الحصص الأسبوعية وكيف تُحدد المواعيد؟",
          a: "غالباً من ٣ إلى ٥ حصص أسبوعياً (٣٠ أو ٤٥ دقيقة)، وتُحدّد الأوقات بما يناسب توقيت بلدكم."
        },
        {
          q: "هل يتعلم الأطفال الأدعية وأحكام الصلاة؟",
          a: "نعم، نخصص دقائق في نهاية دروس الأطفال لتعليم الأدعية اليومية والوضوء والصلاة."
        }
      ]
    },

    enroll: {
      eyebrow: "التسجيل",
      title: "احجز حصتك التجريبية المجانية الآن",
      subtitle: "أدخل بياناتك أدناه، وبعد الإرسال يمكنك تحويلها مباشرة إلى رسالة واتساب بضغطة زر.",
      directTitle: "التواصل المباشر",
      directDesc: "للاستفسار السريع عن المواعيد والرسوم، يمكنك مراسلتنا مباشرة عبر واتساب أو البريد الإلكتروني.",
      whatsappLabel: "راسلنا على واتساب",
      emailLabel: "البريد الإلكتروني",
      platformsLabel: "منصات التعليم",
      platformsValue: "Zoom • WhatsApp • Google Meet",
      hoursLabel: "أوقات العمل",
      hoursValue: "الإثنين – السبت • لجميع المناطق الزمنية",

      form: {
        nameLabel: "اسم الطالب / ولي الأمر *",
        namePlaceholder: "مثال: أحمد علي",
        courseLabel: "اختر الدورة *",
        courseOptions: {
          nazra: "قراءة القرآن بالتجويد",
          qaida: "القاعدة النورانية (للمبتدئين)",
          hifz: "تحفيظ القرآن الكريم",
          arabic: "اللغة العربية وقواعدها"
        },
        formatLabel: "نظام الدراسة",
        formatOptions: {
          oneOnOne: "حصة فردية (1-on-1)",
          group: "مجموعة صغيرة"
        },
        ageLabel: "الفئة العمرية",
        ageOptions: {
          kid: "طفل (٤ – ١٢ سنة)",
          teen: "ناشئ (١٣ – ١٧ سنة)",
          adult: "بالغ (١٨+ سنة)"
        },
        countryLabel: "الدولة والمنطقة الزمنية *",
        countryPlaceholder: "مثال: السعودية (AST) / بريطانيا (GMT)",
        contactLabel: "رقم واتساب أو البريد الإلكتروني *",
        contactPlaceholder: "مثال: +966 50 000 0000",
        notesLabel: "ملاحظات أو أوقات مفضلة (اختياري)",
        notesPlaceholder: "اذكر الأيام والأوقات المناسبة أو مستوى الطالب الحالي...",
        submit: "إرسال الطلب",
        errorRequired: "يرجى تعبئة جميع الحقول المطلوبة المشار إليها بعلامة *.",
        successTitle: "تم تجهيز طلبك بنجاح!",
        successBody: "جزاكم الله خيراً! اضغط على الزر أدناه لإرسال تفاصيل الطلب مباشرة إلى الحافظ شامير بيغ عبر واتساب لتأكيد الموعد.",
        whatsappSendBtn: "إرسال التفاصيل عبر واتساب",
        resetBtn: "تقديم طلب جديد"
      }
    },

    footer: {
      duaArabic: "رَبِّ زِدْنِي عِلْمًا",
      duaTranslation: "﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾ — سورة طه ٢٠:١١٤",
      aboutShort: "الحافظ شامير بيغ — دروس مباشرة عبر الإنترنت في القرآن الكريم، التجويد، القاعدة النورانية، الحفظ، واللغة العربية.",
      quickLinks: "روابط سريعة",
      languagesTitle: "اللغة",
      copyright: "© ٢٠٢٦ أكاديمية الحافظ شامير بيغ لتعليم القرآن الكريم. جميع الحقوق محفوظة."
    },

    whatsappPrefill: "السلام عليكم أستاذ حافظ شامير بيغ، أود الاستفسار عن حصة تجريبية مجانية لتعلّم القرآن الكريم / اللغة العربية عبر الإنترنت."
  }
};
