import React, { useState, useEffect, useMemo } from 'react';
import { 
  Compass, ChevronLeft, ChevronRight, CheckCircle2, Circle, 
  Sparkles, BatteryCharging, BatteryLow, BatteryMedium, 
  Target, Award, Heart, Briefcase, Users, Laptop, Building2, 
  MapPin, Rocket, HelpCircle, RefreshCw, Bookmark, BookmarkCheck,
  Calendar, CheckSquare, Square, Share2, Printer, ArrowLeft, ArrowRight,
  TrendingUp, Lightbulb, AlertCircle, Eye, Sliders, ChevronDown,
  ArrowUp, ArrowDown, Star, Layers, ShieldCheck,
  Smile, Coffee, Zap, Feather, FileText, Check,
  Clock, CheckCircle, XCircle, RotateCcw, Send, MessageSquare, Download,
  UserCheck, ArrowUpRight, Search, BookOpen, UserPlus, SlidersHorizontal,
  Play, User
} from 'lucide-react';

// ==========================================
// 1. DATA & MODELS: THE COMPASS ENGINE
// ==========================================

const CHAPTERS = [
  { 
    id: 1, 
    title: 'איפה אני עכשיו?', 
    subtitle: 'מיפוי נקודת המוצא, רמת הוודאות והציפיות שלך מהדרך', 
    color: '#E06D53', // Coral
    accentBg: 'bg-rose-50',
    accentBorder: 'border-rose-200',
    accentText: 'text-rose-800'
  },
  { 
    id: 2, 
    title: 'להכיר את עצמי', 
    subtitle: 'אנרגיות, חוזקות טבעיות ועוגני הקריירה של אדגר שיין', 
    color: '#0D9488', // Teal
    accentBg: 'bg-teal-50',
    accentBorder: 'border-teal-200',
    accentText: 'text-teal-800'
  },
  { 
    id: 3, 
    title: 'עולם העבודה', 
    subtitle: 'סביבת עבודה רצויה, דינמיקה בינאישית ודילמות אמיתיות', 
    color: '#9E7459', // Refined Nude / Soft Mocha
    accentBg: 'bg-[#F9F6F0]',
    accentBorder: 'border-[#E3D9CD]',
    accentText: 'text-[#4A3B32]'
  },
  { 
    id: 4, 
    title: 'מחברים נקודות', 
    subtitle: 'זיהוי דפוסים מתפתחים, כיווני מקצוע ובחינת התאמה', 
    color: '#7C3AED', // Violet
    accentBg: 'bg-violet-50',
    accentBorder: 'border-violet-200',
    accentText: 'text-violet-800'
  },
  { 
    id: 5, 
    title: 'יוצאים לדרך', 
    subtitle: 'ניסויים קטנים בעולם האמיתי, נקודת מפנה ותוכנית פעולה', 
    color: '#059669', // Emerald Green
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-200',
    accentText: 'text-emerald-800'
  }
];

const AUDIENCE_MODES = {
  EXPLORER: 'explorer',
  PIVOT: 'pivot'
};

const PROFILE_OPTIONS = {
  ageGroups: ['18–21', '22–25', '26–30', '31–35', '36–45', '46+'],
  regions: ['צפון', 'חיפה והסביבה', 'מרכז', 'ירושלים והסביבה', 'דרום', 'חו"ל'],
  educationLevels: [
    'תיכון',
    'לפני לימודים אקדמיים',
    'סטודנט/ית בהווה',
    'תואר ראשון',
    'תואר שני ומעלה',
    'הכשרה מקצועית / תעודה',
    'אחר'
  ],
  employmentStatuses: [
    'לפני עבודה ראשונה',
    'עובד/ת כרגע',
    'מחפש/ת עבודה',
    'בתהליך שינוי קריירה',
    'עצמאי/ת / פרילנסר/ית'
  ],
  lifeStages: [
    'לפני לימודים',
    'אחרי שחרור / שירות',
    'במהלך לימודים',
    'אחרי לימודים',
    'כבר בעולם העבודה',
    'שוקל/ת שינוי מקצועי'
  ],
  experienceYears: [
    'ללא ניסיון תעסוקתי',
    'עד שנתיים',
    '2–5 שנים',
    'מעל 5 שנים'
  ],
  interestDomains: [
    'טכנולוגיה, פיתוח תוכנה וסייבר',
    'בינה מלאכותית (AI), אוטומציה וחדשנות',
    'כלכלה, פיננסים, השקעות ועולם המספרים',
    'אינטליגנציה נטורליסטית (טבע): אגרונומיה, אגרוטק, חקלאות, חרקים ועבודת כפיים',
    'עיצוב, יצירתיות ואסתטיקה',
    'סושיאל, יצירת תוכן ומדיה חברתית',
    'אנשים, טיפול וליווי אישי',
    'ניהול, יזמות ועסקים',
    'הדרכה, חינוך והוראה',
    'מחקר, מדע וניתוח נתונים',
    'השפעה חברתית, סביבה וקיימות',
    'עדיין לא יודע/ת'
  ]
};

const TASK_TYPES = {
  REFLECTION: {
    id: 'reflection',
    label: 'חשיבה והתבוננות פנימית',
    badge: 'התבוננות פנימית',
    icon: '💡',
    color: '#0D9488',
    bg: 'bg-teal-50',
    border: 'border-teal-200',
    text: 'text-teal-800'
  },
  RESEARCH: {
    id: 'research',
    label: 'חקירה ואיסוף מידע',
    badge: 'חקירת שוק ומידע',
    icon: '🔍',
    color: '#7C3AED',
    bg: 'bg-violet-50',
    border: 'border-violet-200',
    text: 'text-violet-800'
  },
  REAL_WORLD: {
    id: 'real_world',
    label: 'התנסות ופעולה בעולם האמיתי',
    badge: 'פעולה בשטח',
    icon: '🌱',
    color: '#059669',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-800'
  }
};

const FULL_15_TASKS = [
  // --- קטגוריה 1: חשיבה והתבוננות ---
  {
    id: 'task_reflect_curiosity_map',
    type: 'reflection',
    title: 'מפת הסקרנות שלי',
    whyImportant: 'זיהוי מה שמעורר בך עניין טבעי ללא קשר לציפיות של אחרים הוא המצפן הראשון והמדויק ביותר.',
    estimatedTime: '15 דקות',
    steps: [
      'רשום/י 5–7 נושאים, תחומים או שאלות שמושכים אותך לקרוא עליהם או לצפות בהם בזמנך הפנוי.',
      'לכל נושא, זהה/י מה בדיוק מושך אותך: האם זה פתרון בעיות, ההיבט האנושי, היופי והאסתטיקה, או הסדר וההיגיון?',
      'סמן/י האם יש חוט מקשר בין הנושאים הללו.'
    ],
    reflectionQuestions: [
      { id: 'q1', text: 'מה משותף לרוב הנושאים שסקרנו אותך?' },
      { id: 'q2', text: 'איזה מהנושאים גורם לך לשכוח מהזמן כשאת/ה עוסק/ת בו?' },
      { id: 'q3', text: 'כיצד הסקרנות הזו יכולה להשתלב בתפקיד אמיתי בעולם העבודה?' }
    ]
  },
  {
    id: 'task_reflect_best_moments',
    type: 'reflection',
    title: 'רגעים שבהם הייתי במיטבי',
    whyImportant: 'ניתוח רגעי שיא אמיתיים מהעבר מגלה את החוזקות הטבעיות שפועלות בך במיטבן ובאופן ספונטני.',
    estimatedTime: '20 דקות',
    steps: [
      'היזכר/י ב-3 אירועים שונים (מהלימודים, שירות, עבודה, התנדבות או פרויקט אישי) שבהם הרגשת תחושת הצלחה, מעורבות ומשמעות.',
      'פרק/י כל אירוע: מה בדיוק היה התפקיד שלך שם? מה עשית בפועל?',
      'אילו מיומנויות או תכונות אופי באו לידי ביטוי ברגעים אלו?'
    ],
    reflectionQuestions: [
      { id: 'q1', text: 'מה הייתה החוזקה הבולטת ביותר שחזרה על עצמה בכל שלושת הרגעים?' },
      { id: 'q2', text: 'מה היה סוג האתגר (למשל: עבודה בצוות, פתרון משבר, יצירה מאפס)?' },
      { id: 'q3', text: 'איך אפשר לוודא שהתפקיד הבא שלך יכלול יותר רגעים כאלה?' }
    ]
  },
  {
    id: 'task_reflect_energy_patterns',
    type: 'reflection',
    title: 'מה נותן לי אנרגיה ומה מרוקן אותי?',
    whyImportant: 'שחיקה מקצועית נובעת לרוב לא מעומס עבודה, אלא מביצוע ממושך של משימות שמרוקנות את המצבר הפנימי.',
    estimatedTime: '15 דקות',
    steps: [
      'התבונן/י בבנק האנרגיות שמילאת באפליקציה.',
      'זהה/י את הדפוס שמאפיין את הפעילויות המטעינות (למשל: אינטראקציה מול אנשים, עבודה עצמאית שקטה, חשיבה אסטרטגית).',
      'זהה/י את הקו האדום הראשי של הפעילויות השואבות (למשל: ירידה לפרטים טכניים, בירוקרטיה, שיחות מכירה).'
    ],
    reflectionQuestions: [
      { id: 'q1', text: 'מה הדפוס המובהק ביותר של הפעילויות שגוזלות ממך הכי הרבה כוחות?' },
      { id: 'q2', text: 'איזה סוג יום עבודה יאפשר לך לפחות 60% מהזמן להיות בפעילויות מטעינות?' },
      { id: 'q3', text: 'מה גבול המאמץ שאת/ה מוכן/ה לסבול בפעילויות שואבות?' }
    ]
  },
  {
    id: 'task_reflect_future_day',
    type: 'reflection',
    title: 'החיים שאני רוצה לבנות בעוד שלוש שנים',
    whyImportant: 'קריירה היא חלק בלתי נפרד ממרקם החיים הכולל. הגדרת אורח החיים הרצוי מונעת בחירה בתפקידים שלא מתאימים לקצב שלך.',
    estimatedTime: '20 דקות',
    steps: [
      'דמיין/י יום שלישי שגרתי בעוד שלוש שנים מהיום.',
      'תאר/י מתי את/ה קם/ה? איפה את/ה עובד/ת (בבית, במשרד, בשטח, בנסיעות)?',
      'עם מי את/ה נפגש/ת במהלך היום ואיזה אופי משימות את/ה מבצע/ת?'
    ],
    reflectionQuestions: [
      { id: 'q1', text: 'מה הדבר החשוב ביותר באורח החיים שדמיינת (גמישות, יציבות, עניין אינטלקטואלי, קהילה)?' },
      { id: 'q2', text: 'אילו מקצועות מאפשרים את סגנון החיים והסביבה הזו באופן טבעי?' },
      { id: 'q3', text: 'מה הפער העיקרי בין השגרה הנוכחית שלך ליום שדמיינת?' }
    ]
  },
  {
    id: 'task_reflect_hidden_barriers',
    type: 'reflection',
    title: 'מה עוצר אותי? חקירת מחשבות והיפוך (בהשראת ביירון קייטי)',
    whyImportant: 'לעיתים קרובות אנו פוסלים כיוונים לא בגלל חוסר יכולת, אלא בגלל מחשבות אוטומטיות שלא נבדקו. בשיטת "העבודה" של ביירון קייטי, חקירה של מחשבה אחת משחררת אנרגיה עצומה לפעולה.',
    estimatedTime: '20 דקות',
    steps: [
      'בחר/י מחשבה מגבילה אחת שעוצרת אותך (למשל: "אני לא טוב/ה במספרים ולכן לא אצליח בתואר עם סטטיסטיקה", או "מאוחר מדי להתחיל מחדש").',
      'שאל/י את עצמך בכנות: האם זו אמת מוחלטת ב-100%? מי הייתי ואיך הייתי פועל/ת ללא המחשבה הזו?',
      'מבחן החבר הטוב: דמיין/י שחבר/ה קרוב/ה היה אומר לך את המשפט הזה בדיוק. מה היית עונה לו? (ככל הנראה: "אחי/אחותי, קטן עליך, ראיתי איך התמודדת עם דברים קשים יותר!").',
      'היפוך המחשבה: נסח/י את המחשבה ההפוכה והמציאותית — למשל: במקום "לא אצליח בסטטיסטיקה", נסח/י: "אני יודע/ת ללמוד, ויש לי כלים להצליח בתואר גם אם הוא כולל קורסים שדורשים ממני יותר מאמץ".'
    ],
    reflectionQuestions: [
      { id: 'q1', text: 'מה המחשבה המגבילה שרשמת, והאם היא באמת עובדה חקוקה בסלע?' },
      { id: 'q2', text: 'מי היית ואיזה צעד היית עושה מחר בבוקר אילו המחשבה הזו לא הייתה קיימת בראשך?' },
      { id: 'q3', text: 'מבחן החבר הטוב: מה היית אומר/ת לחבר/ה שהיה משתף אותך בדיוק בחשש הזה?' },
      { id: 'q4', text: 'נסח/י כאן את "היפוך המחשבה" שלך — המשפט החדש, המדויק והמעצים שאת/ה בוחר/ת לאמץ:' }
    ]
  },

  // --- קטגוריה 2: חקירה ואיסוף מידע ---
  {
    id: 'task_research_unknown_jobs',
    type: 'research',
    title: 'מקצועות שלא ידעתי שקיימים',
    whyImportant: 'עולם העבודה מתפתח במהירות עצומה. הגבלת הבחירה לרשימת מקצועות קלאסיים חוסמת הזדמנויות מרתקות.',
    estimatedTime: '25 דקות',
    steps: [
      'חפש/י בלינקדאין, באתרי תעשייה או בכתבות על שוק העבודה 3 תפקידים שמעולם לא שמעת עליהם בעבר.',
      'לכל מקצוע, קרא/י והבן/י: מה האדם הזה עושה בפועל בין 9:00 ל-17:00?',
      'מה היכולות או הרקע הנדרשים לכניסה לתפקיד?'
    ],
    reflectionQuestions: [
      { id: 'q1', text: 'איזה תפקיד חדש שגילית עורר בך את ההפתעה או הסקרנות הגדולה ביותר?' },
      { id: 'q2', text: 'אילו מיומנויות שיש לך כבר היום עשויות להיות רלוונטיות למקצוע כזה?' },
      { id: 'q3', text: 'האם התפקיד הזה מתחבר לאחד מאשכולות המצפן ששמרת?' }
    ]
  },
  {
    id: 'task_research_coffee_chat',
    type: 'research',
    title: 'שיחה עם מישהו שחי את זה (Informational Interview)',
    whyImportant: 'אין תחליף לשיחה כנה בת 20 דקות עם אדם שעובד בתחום כדי לדעת מה באמת קורה מאחורי הקלעים.',
    estimatedTime: '30 דקות',
    steps: [
      'אתר/י איש מקצוע בתחום שמסקרן אותך (דרך חברים, משפחה או לינקדאין).',
      'פנה/י בהודעה קצרה ומנומסת: "אני בוחן/ת כיוון מקצועי וסקרן/ית לשמוע מעט על הדרך והיומיום שלך לשיחה קצרה".',
      'שאל/י אותו/ה: מה מפתיע בתפקיד? מה הכי קשה? ואיך נראה מסלול הכניסה כיום?'
    ],
    reflectionQuestions: [
      { id: 'q1', text: 'מה הייתה התובנה הכי מפתיעה שעלתה בשיחה לעומת הציפיות שלך?' },
      { id: 'q2', text: 'האם מה ששמעת הגביר או החליש את הרצון שלך לבדוק את התחום?' },
      { id: 'q3', text: 'מה הטיפ הטוב ביותר שקיבלת לגבי צעדי כניסה?' }
    ]
  },
  {
    id: 'task_research_jobs_reality_check',
    type: 'research',
    title: 'בדיקת המציאות: ניתוח 5 מודעות דרושים',
    whyImportant: 'קריאת דרישות משרה מאפשרת הבנה מדויקת של מה המעסיקים מחפשים בפועל ומה פער הידע האמיתי.',
    estimatedTime: '25 דקות',
    steps: [
      'מצא/י 5 מודעות דרושים עדכניות בכיוון שמעניין אותך.',
      'זהה/י 3 דרישות שחוזרות על עצמן כמעט בכל המודעות.',
      'הפרד/י בין דרישות סף חובה לבין דרישות "יתרון", וסמן/י מה כבר יש לך ומה חסר.'
    ],
    reflectionQuestions: [
      { id: 'q1', text: 'אילו דרישות מפתח חזרו על עצמן בכל המודעות שבדקת?' },
      { id: 'q2', text: 'איזה פער נראה קל להשלמה (קורס קצר, פרויקט) ואיזה דורש תהליך ארוך?' },
      { id: 'q3', text: 'האם התנאים והמשימות במודעות נשמעים לך מושכים ומעניינים לביצוע יומיומי?' }
    ]
  },
  {
    id: 'task_research_entry_routes',
    type: 'research',
    title: 'איך מגיעים לשם? חקירת 2 מסלולי כניסה לתחום',
    whyImportant: 'לכל מקצוע כיום יש לרוב יותר מדרך אחת להיכנס: תואר אקדמי, קורס ממוקד, למידה עצמאית או מעבר פנימי בארגון.',
    estimatedTime: '30 דקות',
    steps: [
      'חקור/י 2 מסלולים שונים לכניסה למקצוע הנבחר (למשל: תואר אקדמי מול קורס מעשי / בוטקאמפ).',
      'השווה/י את משך הזמן הנדרש, עלויות כספיות ורמת התמיכה בהשמה.',
      'בדוק/י פרופילים של אנשים בלינקדאין: איך הם עצמם הגיעו לתפקיד הראשון שלהם?'
    ],
    reflectionQuestions: [
      { id: 'q1', text: 'איזה מסלול מרגיש מציאותי ונגיש יותר עבורך בשלב החיים הנוכחי?' },
      { id: 'q2', text: 'מה היתרון והחיסרון המרכזי של כל אחד משני המסלולים?' },
      { id: 'q3', text: 'איזה מחיר (בזמן או כסף) את/ה מוכן/ה להשקיע כדי לרכוש את הידע הדרוש?' }
    ]
  },
  {
    id: 'task_research_five_years_ai',
    type: 'research',
    title: 'המקצוע הזה בעוד חמש שנים: טכנולוגיה ו-AI',
    whyImportant: 'הבנת האופן שבו בינה מלאכותית ואוטומציה משנות את התחום מבטיחה שלא תשקיע/י במיומנויות שעומדות להיעלם.',
    estimatedTime: '20 דקות',
    steps: [
      'חפש/י מאמר או סרטון עדכני על עתיד התחום: "איך AI משנה את [שם המקצוע]?".',
      'זהה/י אילו משימות שגרתיות במקצוע עוברות לאוטומציה.',
      'זהה/י אילו כישורים אנושיים ייחודיים (שיפוט, אמפתיה, מנהיגות, יצירתיות) הופכים לחשובים יותר.'
    ],
    reflectionQuestions: [
      { id: 'q1', text: 'אילו חלקים במקצוע נראים בטוחים ומוגנים יותר משינויים טכנולוגיים?' },
      { id: 'q2', text: 'כיצד שימוש חכם בכלי בינה מלאכותית יכול דווקא להעצים את היתרון שלך בתחום?' },
      { id: 'q3', text: 'האם המקצוע נראה לך יותר אטרקטיבי או פחות בעקבות השינויים הצפויים?' }
    ]
  },
  {
    id: 'task_research_bonus_podcast',
    type: 'research',
    isBonus: true,
    title: 'בונוס העשרה: האזנה לפרק פודקאסט מהתחום',
    whyImportant: 'האזנה לשיחה פתוחה בין אנשי מקצוע חושפת את התרבות, השפה, האתגרים והתשוקה של העוסקים בתחום ללא פילטרים.',
    estimatedTime: '30 דקות',
    steps: [
      'פתח/י את Spotify, Apple Podcasts או YouTube וחפש/י פודקאסט ישראלי או בינלאומי שעוסק בתחום שמעניין אותך.',
      'בחר/י פרק אחד של ראיון עם איש/אשת מקצוע או דיון על מגמות חדשות.',
      'האזן/י תוך כדי הליכה או נסיעה ושים/י לב למה תופס את האוזן שלך.'
    ],
    reflectionQuestions: [
      { id: 'q1', text: 'לאיזה פודקאסט ופרק האזנת, ומה היה הנושא המרכזי?' },
      { id: 'q2', text: 'איזו תובנה או מושג חדש מהשיחה גרמו לך לרצות לחקור עוד?' }
    ]
  },

  // --- קטגוריה 3: התנסות ---
  {
    id: 'task_try_micro_sample',
    type: 'real_world',
    title: 'טעימה קטנה מהמקצוע (Hands-on Mini Task)',
    whyImportant: 'עשייה ממשית של שעה אחת מלמדת אותך על החיבור למקצוע יותר מחודשים של קריאה תיאורטית.',
    estimatedTime: '45 דקות',
    steps: [
      'בחר/י משימה מעשית קטנה שמאפיינת את המקצוע (למשל: כתיבת פוסט שיווקי, בניית טבלה ואקסל עם גרף, אפיון מסך אפליקציה בעיפרון, או כתיבת מערך הדרכה של עמוד אחד).',
      'בצע/י את המשימה מתחילתה ועד סופה בריכוז.',
      'שים/י לב לתחושות הגוף והתודעה בזמן הביצוע.'
    ],
    reflectionQuestions: [
      { id: 'q1', text: 'איזה חלק במשימה המעשית הכי עניין וסחף אותך?' },
      { id: 'q2', text: 'באיזה שלב הרגשת שאת/ה מביא/ה את החוזקות הטבעיות שלך לידי ביטוי?' },
      { id: 'q3', text: 'מה היה קשה, מעיק או פחות נעים בביצוע?' },
      { id: 'q4', text: 'האם החוויה שינתה את התפיסה שלך לגבי מהות המקצוע בפועל?' }
    ]
  },
  {
    id: 'task_try_workplace_inside',
    type: 'real_world',
    title: 'לראות את העבודה מבפנים (Shadowing / תצפית)',
    whyImportant: 'חוויית האווירה הפיזית, שפת המסדרון והדינמיקה האנושית בארגון נותנת אינדיקציה חדה לשאלת ההשתלבות.',
    estimatedTime: '60 דקות',
    steps: [
      'תאם/י ביקור קצר של שעה-שעתיים במקום עבודה רלוונטי (חברה, משרד, עמותה, קליניקה) או הצטרף/י לאיש מקצוע ביום עבודתו.',
      'התבונן/י: איך נראים האנשים שעובדים שם? האם הם נראים נינוחים או לחוצים?',
      'הקשב/י לאופי השיחות והקצב הכללי של המקום.'
    ],
    reflectionQuestions: [
      { id: 'q1', text: 'איך הרגשת כשנכנסת לסביבת העבודה הזו (התלהבות, כיווץ, שייכות)?' },
      { id: 'q2', text: 'האם היית רואה את עצמך מגיע/ה למקום כזה מדי יום בשמחה?' },
      { id: 'q3', text: 'מה היה ההבדל הגדול ביותר בין הדימוי שהיה לך בראש לאווירה שפגשת?' }
    ]
  },
  {
    id: 'task_try_comfort_zone',
    type: 'real_world',
    title: 'לצאת מאזור הנוחות המקצועי',
    whyImportant: 'ההזדמנויות והתובנות הטובות ביותר מגיעות כשמעיזים לחצות את גבול המוכר ולפגוש אנשים חדשים.',
    estimatedTime: '45 דקות',
    steps: [
      'השתתף/י בהרצאה מקצועית, מיטאפ, וובינר אונליין, או מפגש של קהילה מקצועית בתחום.',
      'קבע/י לעצמך יעד אקטיבי: לשאול שאלה אחת בצ\'אט/בקהל, או לפתוח בשיחה קצרה עם אדם אחד שאינך מכיר/ה.',
      'תעד/י את המחשבות מיד לאחר המפגש.'
    ],
    reflectionQuestions: [
      { id: 'q1', text: 'איך הרגשת לפני שעשית את הצעד הזה ואיך הרגשת מיד אחריו?' },
      { id: 'q2', text: 'האם הרגשת שהשפה המקצועית שדוברה שם מעניינת אותך ומעוררת בך רצון להבין עוד?' },
      { id: 'q3', text: 'איזה קשר או רעיון חדש נולד מהמפגש הזה?' }
    ]
  },
  {
    id: 'task_try_mini_project',
    type: 'real_world',
    title: 'פרויקט קטן שמוכיח לי משהו',
    whyImportant: 'תוצר מוגמר ומוחשי מעניק ביטחון עצמי אדיר ומשמש כראיה ראשונה ליכולת שלך לפעול בתחום.',
    estimatedTime: '90 דקות',
    steps: [
      'הגדר/י פרויקט מינימלי שאפשר להשלים תוך כמה שעות או ימים (למשל: ניתוח קובץ דאטה של עסק קטן, כתיבת מדריך קצר בנושא שאת/ה מבין/ה בו, עיצוב לוגו ובאנר, או בניית תוכנית עבודה).',
      'בצע/י אותו עד שיש לך תוצר שניתן להראות למישהו אחר.',
      'הצג/י את התוצר לאדם שדעתו חשובה לך ובקש/י משוב כנה.'
    ],
    reflectionQuestions: [
      { id: 'q1', text: 'מה הפרויקט הזה הוכיח לך על היכולות והמסוגלות שלך?' },
      { id: 'q2', text: 'איזה פידבק קיבלת ואיך הוא גרם לך להרגיש?' },
      { id: 'q3', text: 'האם התהליך כולו עורר בך תיאבון לעשות פרויקטים גדולים ומורכבים יותר בתחום?' }
    ]
  },
  {
    id: 'task_try_evidence_journal',
    type: 'real_world',
    title: 'יומן הוכחות: איסוף ראיות מהשטח',
    whyImportant: 'כשספקות עצמיים עולים, קשה לזכור הצלחות. תיעוד מסודר של עובדות והוכחות בונה תחושת מסוגלות יציבה.',
    estimatedTime: '20 דקות',
    steps: [
      'פתח/י דף נקי או פתק בטלפון.',
      'רשום/י לפחות 5 הוכחות מוצקות מהשבועות האחרונים (משוב חיובי שקיבלת, אתגר שהתמודדת איתו בהצלחה, משימה שלמדת לעשות לבד, רגע של הנאה אמיתית מעשייה).',
      'קרא/י את הרשימה בכל פעם שאת/ה חווה/ת היסוס או פחד מכישלון.'
    ],
    reflectionQuestions: [
      { id: 'q1', text: 'איזו ראיה ברשימה הפתיעה אותך לטובה כשנזכרת בה?' },
      { id: 'q2', text: 'כיצד הראיות האלו סותרות את החששות שהיו לך בתחילת הדרך?' },
      { id: 'q3', text: 'איזה צעד אמיץ נוסף את/ה מרגיש/ה מוכן/ה לעשות עכשיו כשיש לך את ההוכחות הללו?' }
    ]
  },
  {
    id: 'task_try_bonus_youtube_howto',
    type: 'real_world',
    isBonus: true,
    title: 'בונוס התנסות: צפייה בסרטון How-To מעשי ביוטיוב',
    whyImportant: 'לראות איש מקצוע עובד על המסך ומדגים כלי אמיתי (אקסל, פיגמה, עריכת וידאו, או ניהול קמפיין) נותן תחושה מיידית של העבודה עצמה.',
    estimatedTime: '25 דקות',
    steps: [
      'חפש/י ביוטיוב סרטון הדרכה בסיסי ("How to..." או "יום בחיי..." / "מדריך למתחילים") בכלי או מיומנות מהתחום שמסקרן אותך.',
      'צפה/י ב-15–20 דקות ונסה/י לעקוב אחרי צורת החשיבה והעבודה.',
      'אם יש לך אפשרות, פתח/י תוכנה חינמית ונסה/י לחקות צעד אחד קטן מההדגמה.'
    ],
    reflectionQuestions: [
      { id: 'q1', text: 'באיזה סרטון או כלי צפית, ואיך נראתה העבודה בפועל?' },
      { id: 'q2', text: 'האם הצפייה עוררה בך תחושה של "איזה מגניב, בא לי לנסות" או תחושה של שעמום?' }
    ]
  }
];

const BIBLIOGRAPHY_AND_MEDIA = {
  books: [
    {
      title: 'לאהוב את מה שיש (Loving What Is)',
      author: 'ביירון קייטי (Byron Katie)',
      tag: 'חקירת מחשבות ושחרור חסמים',
      desc: 'השיטה שעומדת בבסיס תרגיל היפוך המחשבות באפליקציה: איך לזהות אמונות מגבילות על עצמנו ועל העתיד, ולבחון מי אנחנו בלעדיהן.'
    },
    {
      title: 'להיות ראוי (Worthy)',
      author: 'ג׳יימי קרן לימה (Jamie Kern Lima)',
      tag: 'ביטחון עצמי ותחושת מסוגלות',
      desc: 'ספר מעורר השראה על ההבדל בין ביטחון עצמי חיצוני לתחושת ערך פנימית, ואיך להפסיק לחכות לאישור מאחרים כדי להתחיל לזוז.'
    },
    {
      title: 'המקום הנכון (The Element)',
      author: 'סר קן רובינסון (Sir Ken Robinson)',
      tag: 'חיבור בין כישרון לתשוקה',
      desc: 'חקירה מרתקת של הנקודה שבה מה שאנחנו טובים בו באופן טבעי פוגש את מה שאנחנו אוהבים לעשות — המקום שבו האנרגיה מתמלאת.'
    },
    {
      title: 'לצאת מהקווים (Out of Our Minds)',
      author: 'סר קן רובינסון (Sir Ken Robinson)',
      tag: 'יצירתיות ויציאה מתבניות',
      desc: 'על איך מערכות החינוך והעבודה לימדו אותנו לחשוב בתבניות צרות, ואיך להחזיר את היצירתיות והסקרנות למרכז הבחירות שלנו.'
    },
    {
      title: '7 ההרגלים של אנשים אפקטיביים במיוחד',
      author: 'סטיבן קובי (Stephen R. Covey)',
      tag: 'פרואקטיביות, ערכים והובלה עצמית',
      desc: 'ספר יסוד על מעבר מתגובתיות לפרואקטיביות ("התחל כשסוף המעשה במחשבה תחילה") וניהול החיים מתוך עוגנים ערכיים ברורים.'
    }
  ],
  podcasts: [
    {
      title: 'חושבים טוב',
      host: 'יהודית כץ',
      desc: 'פודקאסט מבוסס מחקר ופסיכולוגיה חיובית על קבלת החלטות, מוטיבציה, התמודדות עם חסמים ובניית חיים בעלי משמעות.'
    },
    {
      title: 'עושים עסקים / עושים תוכנה / עושים שיווק',
      host: 'רשת עושים היסטוריה',
      desc: 'הצצה אותנטית אל מאחורי הקלעים של תעשיות שונות בישראל, ראיונות עם יזמים, מנהלים ואנשי מקצוע בשטח.'
    },
    {
      title: 'איך הצלחת?',
      host: 'שיחות על מסלולי קריירה',
      desc: 'שיחות כנות על הדרך הלא-ליניארית שאנשים עברו בדרך לתפקידים מעניינים, כולל הטעויות, ההסבות והשינויים בדרך.'
    },
    {
      title: 'WorkLife with Adam Grant',
      host: 'אדם גרנט (אנגלית)',
      desc: 'פודקאסט מרתק של הפסיכולוג הארגוני אדם גרנט על עולם העבודה החדש, תרבות ארגונית, יצירתיות ומציאת עניין בעבודה.'
    }
  ]
};

const INITIAL_TRIGGERS_BY_MODE = {
  explorer: [
    { id: 'discharged', label: 'השתחררתי לא מזמן ואני בודק/ת לאן כדאי להמשיך', icon: '🪖' },
    { id: 'studies', label: 'מתלבט/ת איזה תואר או מקצוע מעשי הכי נכון לי ללמוד', icon: '🎓' },
    { id: 'first_job', label: 'רוצה להיכנס לתפקיד הראשון שלי אבל חושש/ת מבחירה שגויה', icon: '💼' },
    { id: 'worked_3_5_unfulfilled', label: 'אני עובד/ת כבר 3–5 שנים ומבין/ה שלא מעניין לי או שלא טוב לי במקום הנוכחי', icon: '⏳' },
    { id: 'underpaid_potential', label: 'אני במקצוע לא מתגמל ורוצה לבדוק כיוון אחר שבו אוכל להיות טוב/ה ולהרוויח יותר', icon: '💸' },
    { id: 'confused', label: 'מרגיש/ה שיש יותר מדי אפשרויות והכול מרגיש מציף ומעורפל', icon: '🌀' },
    { id: 'directionless', label: 'מרגיש/ה שכולם סביבי כבר יודעים מה הם רוצים ורק אני עדיין מחפש/ת', icon: '🧭' }
  ],
  pivot: [
    { id: 'worked_3_5_unfulfilled_p', label: 'אני עובד/ת כבר 3–5 שנים ומבין/ה שלא מעניין לי או שלא טוב לי בשגרה הזו', icon: '⏳' },
    { id: 'underpaid_potential_p', label: 'אני במקצוע לא מתגמל ורוצה להבין איזה כיוון אחר יאפשר לי לממש יכולות ולהרוויח יותר', icon: '💸' },
    { id: 'burnout_routine', label: 'עובד/ת כבר כמה שנים בשגרה שמרגישה אוטומטית ושוחקת', icon: '🔋' },
    { id: 'lack_of_meaning', label: 'השכר והיציבות בסדר, אבל חסרה לי תחושת משמעות והשפעה אמיתית', icon: '🧭' },
    { id: 'atrophy_skills', label: 'מרגיש/ה מנוון/ת — החוזקות הטבעיות והיצירתיות שבי לא באות לידי ביטוי', icon: '🥀' },
    { id: 'golden_cage', label: 'תחושת "כלוב של זהב": פחד מאיבוד יציבות כלכלית מול כמיהה עזה לשינוי', icon: '🗝️' },
    { id: 'recalculate_path', label: 'רוצה לחשב מסלול מחדש ולמנף את הניסיון שכבר צברתי לכיוון מדויק יותר', icon: '🔄' }
  ]
};

const ENERGY_ACTIVITIES = [
  { id: 'act_1', label: 'שיחות עומק אישיות, ייעוץ והקשבה לאנשים ברגעי התלבטות', category: 'interpersonal' },
  { id: 'act_2', label: 'עבודה אנליטית מעמיקה: ניתוח נתונים, גרפים, דשבורדים ומספרים', category: 'analytical' },
  { id: 'act_3', label: 'פתרון תקלות בזמן אמת, אלתור מהיר ו"כיבוי שריפות" מורכבות', category: 'dynamic' },
  { id: 'act_4', label: 'סיעור מוחות פתוח, פיתוח רעיונות חדשים והתחלת יוזמות מאפס', category: 'creative' },
  { id: 'act_5', label: 'כתיבת נהלים, מסמכים מנוסחים היטב, תוכניות וסיכומי עומק', category: 'operational' },
  { id: 'act_6', label: 'הדרכה, חניכה של אנשים חדשים והעברת ידע מקצועי', category: 'interpersonal' },
  { id: 'act_7', label: 'שכנוע, הצגת טיעון מנומק, והעברת מסר שרותם אחרים', category: 'persuasive' },
  { id: 'act_8', label: 'עבודה שקטה וממושכת בריכוז עמוק ללא הפרעות חיצוניות', category: 'focused' },
  { id: 'act_9', label: 'ישיבות צוות, שיחות מסדרון ואינטראקציה חברתית רציפה', category: 'interpersonal' },
  { id: 'act_10', label: 'טיפול בפניות שוטפות, מענה למיילים וניהול משימות אדמיניסטרטיביות', category: 'operational' },
  { id: 'act_11', label: 'ארגון סדר מתוך בלגן: בניית שיטות עבודה, לוחות זמנים ותהליכים', category: 'operational' },
  { id: 'act_12', label: 'פרזנטציה והצגת נושאים בצורה סוחפת מול קהל או בכירים', category: 'persuasive' },
  { id: 'act_13', label: 'התמודדות עם אי-ודאות, קצב מהיר ושינויים פתאומיים בשטח', category: 'dynamic' },
  { id: 'act_14', label: 'בניית קשרים, נטוורקינג, יצירת שותפויות וחיבור בין אנשים', category: 'interpersonal' },
  { id: 'act_15', label: 'למידה עצמאית וחקירה של תוכנות, כלי AI וטכנולוגיות חדשות', category: 'analytical' },
  { id: 'act_16', label: 'יצירה ויזואלית: עיצוב, עריכת סרטונים, מיתוג ואסתטיקה', category: 'creative' },
  { id: 'act_17', label: 'פיצוח חישובים וניתוח בעיות לוגיות ומורכבות שלב-אחר-שלב', category: 'analytical' },
  { id: 'act_18', label: 'עולמות המדיה החברתית: בניית תוכן לרשתות, סטוריטלינג וקהילות', category: 'creative' }
];

const STRENGTHS_BANK = [
  { id: 'str_systemic', label: 'ראייה מערכתית וחיבור נקודות', desc: 'יכולת לראות את התמונה הרחבה, לחבר בין תחומים מנותקים ולזהות מגמות' },
  { id: 'str_listening', label: 'הקשבה אמפתית ואינטליגנציה רגשית', desc: 'קריאה אינטואיטיבית של אנשים, מתן מרחב בטוח והבנת מניעים נסתרים' },
  { id: 'str_precision', label: 'דיוק, ירידה לפרטים ויסודיות', desc: 'סבלנות גבוהה לאיכות, איתור טעויות בלתי מורגשות והקפדה על סטנדרט גבוה' },
  { id: 'str_motivating', label: 'רתימה, הנעת אנשים ומנהיגות', desc: 'הדבקת אחרים בהתלהבות, גיבוש סביב חזון ומתן תחושת שייכות ומשמעות' },
  { id: 'str_adaptability', label: 'גמישות מחשבתית והסתגלות לשינויים', desc: 'התאקלמות זריזה למצבים משתנים, ללא נוקשות וללא שבירה כשהתוכניות משתנות' },
  { id: 'str_critical', label: 'חשיבה ביקורתית ואנליטית', desc: 'פירוק בעיות מורכבות לרכיבים הגיוניים, הטלת ספק בריאה והסקת מסקנות מבוססות' },
  { id: 'str_proactive', label: 'יוזמה, פרואקטיביות והוצאה לפועל', desc: 'אי המתנה להוראות: זיהוי צורך וזינוק מעשי מיידי לקראת פתרון' },
  { id: 'str_calm_pressure', label: 'קור רוח וחוסן תחת לחץ', desc: 'בהירות מחשבתית וקבלת החלטות שקולה גם ברגעי משבר ואי-ודאות' },
  { id: 'str_bridge', label: 'חיבור בין אנשים וגישור על פערים', desc: 'בניית אמון בין צדדים שונים, פישור קונפליקטים ותרגום שפות מקצועיות שונות' },
  { id: 'str_creative', label: 'יצירתיות, אלתור ומציאת פתרונות עוקפים', desc: 'חשיבה בלתי שגרתית, המצאת דרכים מקוריות ויציאה מתבניות מוכרות' },
  { id: 'str_expression', label: 'כושר ביטוי, ניסוח וכתיבה בהירה', desc: 'יכולת לזקק רעיונות סבוכים למילים פשוטות, משכנעות ונוגעות' },
  { id: 'str_self_learning', label: 'למידה עצמאית מהירה והשתלטות על נושאים', desc: 'סקרנות בריאה וקליטה זריזה של תחומי דעת חדשים ללא צורך בהדרכה צמודה' },
  { id: 'str_order', label: 'סדר, ארגון מעשי ובניית נהלים יעילים', desc: 'הפיכת בלגן למבנה בהיר, יעיל ובר-שכפול שחוסך זמן ואנרגיה לכולם' },
  { id: 'str_translation', label: 'תרגום רעיונות תיאורטיים למעשים בשטח', desc: 'הפיכת חזון מופשט לפעולות יומיומיות, תוכניות עבודה ומציאות מוחשית' },
  { id: 'str_aesthetic', label: 'חוש אסתטי, תפיסה ויזואלית והרמוניה', desc: 'עין חדה לפרופורציות, סגנון, שפה גרפית ורגישות לחוויית משתמש נעימה' }
];

const EDGAR_SCHEIN_ANCHORS = [
  {
    id: 'schein_tech',
    title: 'מומחיות מקצועית ותפקודית',
    english: 'Technical / Functional Competence',
    icon: '🔬',
    desc: 'הרצון להיות אוטוריטה מקצועית מעמיקה בתחומך. מיקוד בידע מומחה, חקירה והתמקצעות, ללא רצון לעבור לניהול כללי שמרחיק אותך מהעשייה הממשית.'
  },
  {
    id: 'schein_mgmt',
    title: 'ניהול כללי ומנהיגות',
    english: 'General Managerial Competence',
    icon: '👔',
    desc: 'משיכה לראיית-על, חיבור בין מחלקות, הובלת אנשים, פתרון בעיות מערכתיות ואחריות כוללת על תוצאות הארגון והיעדים האסטרטגיים.'
  },
  {
    id: 'schein_autonomy',
    title: 'אוטונומיה ועצמאות',
    english: 'Autonomy & Independence',
    icon: '🕊️',
    desc: 'צורך עמוק בחופש פעולה: לקבוע בעצמך את הקצב, שיטות העבודה וסדר היום, ללא נהלים מגבילים, פיקוח צמוד או מיקרו-ניהול.'
  },
  {
    id: 'schein_security',
    title: 'ביטחון ויציבות תעסוקתית',
    english: 'Security & Stability',
    icon: '⚓',
    desc: 'העדפת עוגן כלכלי מוצק, ודאות, מקום עבודה אמין ושקט נפשי שמאפשר תכנון ארוך טווח ללא חרדה מחרטות או סיכונים מיותרים.'
  },
  {
    id: 'schein_entrepreneurial',
    title: 'יצירתיות יזמית ובריאה מאפס',
    english: 'Entrepreneurial Creativity',
    icon: '🌱',
    desc: 'דחף פנימי להקים מוצר, שירות, מיזם או עסק משלך. הרצון להוכיח יכולת לברוא משהו חדש לחלוטין ולקחת סיכון מחושב כדי להטביע חותם.'
  },
  {
    id: 'schein_service',
    title: 'שירות, תרומה ומסירות למטרה',
    english: 'Service & Dedication to a Cause',
    icon: '🤝',
    desc: 'הכרח פנימי בעשייה בעלת משמעות ערכית עמוקה: עזרה לאנשים, קידום הוגנות חברתית, חינוך, בריאות, קיימות או תיקון עולם.'
  },
  {
    id: 'schein_challenge',
    title: 'אתגר טהור ופיצוח מורכבות',
    english: 'Pure Challenge',
    icon: '🧗',
    desc: 'רעב מתמיד להתמודד עם אתגרים שנראים "בלתי אפשריים", להתחרות, לנצח מכשולים אינטלקטואליים קשים ולחוות התפתחות דרך קושי.'
  },
  {
    id: 'schein_lifestyle',
    title: 'אינטגרציית סגנון חיים ואיזון',
    english: 'Lifestyle Integration',
    icon: '🌿',
    desc: 'התאמת הקריירה למרקם החיים האישי והמשפחתי: איזון בריא בין עבודה לפנאי, בריאות נפשית ופיזית, וגבולות ברורים בין שעות העבודה לחיים.'
  }
];

const WORK_DILEMMAS = [
  {
    id: 'dilemma_1',
    title: 'קבלת משימה חדשה בתחילת השבוע',
    options: [
      { id: 'opt_a', text: 'לקבל בריף ברור ומסודר עם יעדים מוגדרים ולהוציא לפועל באיכות גבוהה וביסודיות', label: 'סדר ומבנה מוגדר' },
      { id: 'opt_b', text: 'לקבל אתגר פתוח ("בואו נפתור את זה"), לחקור לבד ולהמציא את הדרך תוך כדי תנועה', label: 'חקירה ויצירתיות פתוחה' }
    ]
  },
  {
    id: 'dilemma_2',
    title: 'אופי שגרת העבודה המועדף עליך',
    options: [
      { id: 'opt_a', text: 'שיח שוטף עם עמיתים, עבודת צוות קרובה, התייעצויות והפריה הדדית תכופה', label: 'סביבה צוותית ואינטראקטיבית' },
      { id: 'opt_b', text: 'זמן שקט ממושך שמאפשר ריכוז עמוק, סגירת דלת והשלמת משימות ללא הפרעה', label: 'אוטונומיה וריכוז שקט' }
    ]
  },
  {
    id: 'dilemma_3',
    title: 'סוג האתגר שמעורר בך הכי הרבה מוטיבציה',
    options: [
      { id: 'opt_a', text: 'אתגר אנושי: חניכה וקידום אנשים, פתרון קונפליקטים וחיבור בין אינטרסים', label: 'השפעה בין-אישית' },
      { id: 'opt_b', text: 'אתגר מערכתי או טכנולוגי: פיצוח מודל עבודה, ניתוח נתונים או ייעול תהליך עסקי', label: 'פתרון מערכתי/לוגי' }
    ]
  },
  {
    id: 'dilemma_pivot_speed',
    forMode: 'pivot',
    title: 'קצב השינוי הרצוי עבורך כרגע',
    options: [
      { id: 'opt_a', text: 'מעבר הדרגתי: שמירה על יציבות מקצועית/כלכלית קיימת ובניית המסלול החדש במקביל בצעדים קטנים', label: 'צעדים מדודים ובטוחים' },
      { id: 'opt_b', text: 'מיקוד מלא: לקיחת תקופת מעבר ייעודית מוגדרת בזמן להשקעת כל האנרגיה בפריצה בכיוון החדש', label: 'חיתוך ממוקד ומחייב' }
    ]
  }
];

const CAREER_CLUSTERS = [
  {
    id: 'tech_product',
    title: 'עולמות המוצר, הטכנולוגיה והחדשנות',
    tagline: 'פיצוח צורכי משתמשים, אפיון חוויה ופתרון בעיות דיגיטליות',
    roles: ['ניהול מוצר (Product Management)', 'אפיון ועיצוב חוויית משתמש (UI/UX)', 'ניתוח נתונים עסקיים (Data Analysis)', 'פיתוח תוכנה ואלגוריתמיקה'],
    matchesWith: ['str_systemic', 'str_creative', 'str_self_learning', 'schein_challenge', 'schein_tech'],
    fitNote: 'שילוב מעולה בין פתרון בעיות אינטלקטואליות לבין השפעה מוחשית על התנהגות אנשים בסביבה דיגיטלית.',
    sampleCourses: [
      { title: 'מבוא לניתוח נתונים (Data Analysis) - קמפוס IL', url: 'https://campus.gov.il/' },
      { title: 'יסודות עיצוב חוויית משתמש (Google UX Design) - Coursera', url: 'https://www.coursera.org/professional-certificates/google-ux-design' }
    ],
    handsOnTask: 'לבחור אפליקציה שאתם משתמשים בה ביום-יום, לאתר 2 נקודות חיכוך בחוויה, ולשרטט על דף איך הייתם משפרים את המסך.'
  },
  {
    id: 'people_hr',
    title: 'פיתוח אנשים, הדרכה וליווי תהליכים',
    tagline: 'קידום צמיחה אישית וצוותית, הנחיה וייעוץ ארגוני',
    roles: ['פיתוח למידה והדרכה בארגונים', 'ליווי קריירה וייעוץ תעסוקתי', 'גיוס עובדים וטאלנט (Tech Recruiter)', 'פיתוח ארגוני ורווחת עובדים'],
    matchesWith: ['str_listening', 'str_motivating', 'str_bridge', 'schein_service'],
    fitNote: 'טבעי למי שמקבל אנרגיה גבוהה ממפגש אנושי, שיחות כנות ורצון לראות אנשים אחרים מתפתחים ומצליחים.',
    sampleCourses: [
      { title: 'מיומנויות הנחיה ופיתוח למידה - קמפוס IL', url: 'https://campus.gov.il/' },
      { title: 'יסודות ניהול משאבי אנוש וגיוס - Coursera', url: 'https://www.coursera.org/browse/business/human-resources' }
    ],
    handsOnTask: 'לבנות מערך סדנה או הדרכה קצרה של 15 דקות בנושא שקרוב לליבכם, ולהעביר אותו לחבר/ה או בן משפחה לקבלת פידבק.'
  },
  {
    id: 'ops_management',
    title: 'ניהול פרויקטים, אופרציה ויוזמות שטח',
    tagline: 'הפיכת רעיונות מורכבים למציאות מתוקתקת ועובדת',
    roles: ['ניהול פרויקטים חוצי-ארגון (PM)', 'ניהול תפעול ואופרציה (Operations)', 'ניהול קשרי לקוחות אסטרטגיים (Account Management)', 'ניהול אירועים והפקות מורכבות'],
    matchesWith: ['str_order', 'str_precision', 'str_proactive', 'str_calm_pressure', 'schein_mgmt'],
    fitNote: 'מחבר בין פרקטיקה, ארגון כאוס לידי שיטה ברורה, וקבלת סיפוק מיידי מדברים שקורים בפועל בשטח.',
    sampleCourses: [
      { title: 'ניהול פרויקטים (Google Project Management) - Coursera', url: 'https://www.coursera.org/professional-certificates/google-project-management' },
      { title: 'ניהול זמן ותהליכי עבודה יעילים - קמפוס IL', url: 'https://campus.gov.il/' }
    ],
    handsOnTask: 'לקחת אירוע משפחתי, טיול או פרויקט קרוב, ולבנות עבורו גאנט משימות מסודר הכולל לוחות זמנים, תקציב וחלוקת אחריות.'
  },
  {
    id: 'creative_media',
    title: 'תוכן, תקשורת, קריאייטיב ודיגיטל',
    tagline: 'תרגום רעיונות לסיפור ויזואלי ומילולי מרתק שמניע אנשים',
    roles: ['אסטרטגיית תוכן וכתיבה שיווקית (Copywriting)', 'עיצוב גרפי ומיתוג חזותי', 'ניהול קהילות דיגיטליות וסושיאל', 'עריכת תוכן ומדיה דיגיטלית'],
    matchesWith: ['str_expression', 'str_aesthetic', 'str_creative', 'schein_autonomy'],
    fitNote: 'התאמה גבוהה לצורך בביטוי אישי מוחשי, גמישות מחשבתית ועבודה מגוונת שאינה חוזרת על עצמה.',
    sampleCourses: [
      { title: 'שיווק דיגיטלי ויצירת תוכן - Google Digital Garage', url: 'https://skillshop.exceedlms.com/student/catalog' },
      { title: 'יסודות העיצוב הגרפי והתקשורת החזותית - Coursera', url: 'https://www.coursera.org/specializations/graphic-design' }
    ],
    handsOnTask: 'לבחור עסק קטן או יוזמה חברתית שאתם אוהבים, ולכתוב עבורם 2 פוסטים שונים או לעצב מודעה ב-Canva שמעבירה מסר חד.'
  },
  {
    id: 'social_sustainability',
    title: 'השפעה חברתית, חינוך, סביבה וקיימות',
    tagline: 'עשייה שמקדמת קהילה, טבע, הוגנות ותיקון עולם',
    roles: ['ניהול תוכניות בעמותות ומגזר שלישי', 'יזמות חינוכית וקהילתית', 'רכז/ת קיימות, סביבה ואגרוטק', 'עבודה סוציאלית יזמית וארגונית'],
    matchesWith: ['str_listening', 'str_bridge', 'schein_service', 'schein_lifestyle'],
    fitNote: 'המקום המושלם למי שעבורו משמעות ערכית, חיבור לטבע ולאדם וערכי ליבה הם התנאי הראשי להשקעת אנרגיה בעבודה.',
    sampleCourses: [
      { title: 'קיימות, סביבה ושינויי אקלים - קמפוס IL', url: 'https://campus.gov.il/' },
      { title: 'יזמות חברתית וניהול ארגונים ללא מטרות רווח - Coursera', url: 'https://www.coursera.org/browse/social-sciences' }
    ],
    handsOnTask: 'לאתר עמותה, חווה חקלאית או מיזם חברתי באזור המגורים שלכם, ולהצטרף לבוקר התנדבות או סיור היכרות קצר.'
  }
];

const DEFAULT_EXPERIMENTS = [
  { id: 'exp_1', title: 'שיחת קפה ממוקדת של 20 דקות', desc: 'לפנות לאדם שעובד באחד התחומים שסקרנו אותך (בלינקדאין/פייסבוק) ולשאול 3 שאלות על שגרת יומו האמיתית.', category: 'conversation', completed: false },
  { id: 'exp_2', title: 'טעימת קורס מקצועי בסיסי', desc: 'להקדיש ערב אחד (שעתיים-שלוש) לצפייה במבוא חינמי ב-YouTube/Coursera כדי להרגיש את חומר הלימוד בידיים.', category: 'learning', completed: false },
  { id: 'exp_3', title: 'משימת התנסות עצמאית קטנה', desc: 'לבצע משימה אמיתית ממוזערת (כמו אפיון דף אינטרנט פשוט, כתיבת פוסט מקצועי או ניתוח קובץ נתונים).', category: 'action', completed: false },
  { id: 'exp_4', title: 'התייעצות מראה עם 3 חברים קרובים', desc: 'לשאול 3 אנשים שמכירים אותך טוב: "במה אתם רואים אותי הכי חזק/ה באופן טבעי שבא לי בקלות?"', category: 'reflection', completed: false }
];

export default function App() {
  const [activeView, setActiveView] = useState('welcome');
  const [activeChapter, setActiveChapter] = useState(1);
  
  const [currentPilotId, setCurrentPilotId] = useState('pilot_01');
  const [showPilotModal, setShowPilotModal] = useState(false);
  const [pilotFeedbackRating, setPilotFeedbackRating] = useState(5);
  const [pilotFeedbackText, setPilotFeedbackText] = useState('');
  const [feedbackSentMessage, setFeedbackSentMessage] = useState(false);

  const [audienceMode, setAudienceMode] = useState(AUDIENCE_MODES.EXPLORER);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showLibraryModal, setShowLibraryModal] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const [userProfile, setUserProfile] = useState({
    nickname: '',
    ageGroup: '',
    region: '',
    education: '',
    employmentStatus: '',
    lifeStage: '',
    experience: '',
    interests: [],
    consentAnalytics: false,
    completedOnboarding: false
  });

  // Chapter 1
  const [certaintyLevel, setCertaintyLevel] = useState(30);
  const [curiosityLevel, setCuriosityLevel] = useState(75);
  const [selectedTriggers, setSelectedTriggers] = useState([]);
  const [ch1Reflection, setCh1Reflection] = useState('');

  // Chapter 2
  const [energyMap, setEnergyMap] = useState({
    energizes: ['act_1', 'act_4', 'act_6'],
    neutral: ['act_8', 'act_11', 'act_15'],
    drains: ['act_2', 'act_10']
  });
  const [ratedStrengths, setRatedStrengths] = useState({
    str_listening: 10,
    str_systemic: 9,
    str_expression: 8,
    str_creative: 8,
    str_bridge: 7
  });
  const [othersStrengthsFeedback, setOthersStrengthsFeedback] = useState('');
  const [selectedScheinAnchors, setSelectedScheinAnchors] = useState(['schein_autonomy', 'schein_service', 'schein_lifestyle']);

  // Chapter 3
  const [workStyles, setWorkStyles] = useState({
    teamVsSolo: 50,
    fieldVsDesk: 35,
    freelanceVsJob: 45,
    routineVsDynamic: 65
  });
  const [dilemmaAnswers, setDilemmaAnswers] = useState({
    dilemma_1: 'opt_b',
    dilemma_2: 'opt_b',
    dilemma_3: 'opt_a'
  });

  // Chapter 4
  const [bookmarkedClusters, setBookmarkedClusters] = useState(['people_hr', 'tech_product']);
  const [clusterNotes, setClusterNotes] = useState({
    people_hr: 'חיבור חזק בין היכולת שלי להקשיב ולהנחות אנשים, בלי להישחק מתפעול אדמיניסטרטיבי.'
  });

  // Chapter 5
  const [experiments, setExperiments] = useState(DEFAULT_EXPERIMENTS);
  const [newExpTitle, setNewExpTitle] = useState('');
  const [turningPointReflection, setTurningPointReflection] = useState('');
  const [shiftFeelingTag, setShiftFeelingTag] = useState('clarity_relief');
  const [myCommitment, setMyCommitment] = useState('');

  // Progress & Tasks
  const [taskFilterCategory, setTaskFilterCategory] = useState('all');
  const [tasksState, setTasksState] = useState(() => {
    return FULL_15_TASKS.map(t => ({
      ...t,
      status: 'not_started',
      userNotes: '',
      reflectionAnswers: {},
      interestShift: 'increased',
      startedAt: null,
      completedAt: null
    }));
  });

  const [currentFocusTaskId, setCurrentFocusTaskId] = useState('task_reflect_curiosity_map');
  const [activeTaskModal, setActiveTaskModal] = useState(null);
  const [taskReflectionDraft, setTaskReflectionDraft] = useState({
    notes: '',
    answers: {},
    interestShift: 'increased'
  });

  const [actionPlan, setActionPlan] = useState({
    focusDirections: ['people_hr', 'tech_product'],
    plan30: [
      { id: 'p30_1', text: 'ביצוע שיחת קפה בת 20 דקות עם איש מקצוע בתחום הנבחר', done: false },
      { id: 'p30_2', text: 'קריאת 3 מודעות דרושים ורישום 3 דרישות חוזרות', done: false }
    ],
    plan60: [
      { id: 'p60_1', text: 'הכרעה בין 2 הכיוונים ובחירת כיוון מוביל לחקירה מעמיקה', done: false },
      { id: 'p60_2', text: 'בדיקת סילבוס ותנאי סף לקורס או הכשרה קונקרטית', done: false }
    ],
    plan90: [
      { id: 'p90_1', text: 'התאמת קורות החיים / לינקדאין לכיוון הנבחר', done: false },
      { id: 'p90_2', text: 'פרויקט התנסות קטן או הרשמה להכשרה', done: false }
    ]
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChapterNavigation = (chapterNumber) => {
    setActiveView('chapters');
    setActiveChapter(chapterNumber);
    scrollToTop();
  };

  const handleViewChange = (viewName) => {
    setActiveView(viewName);
    scrollToTop();
  };

  const storageKey = `the_compass_app_state_${currentPilotId}`;

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const p = JSON.parse(saved);
        if (p.audienceMode) setAudienceMode(p.audienceMode);
        if (p.activeChapter) setActiveChapter(p.activeChapter);
        if (p.activeView) {
          setActiveView(p.activeView);
        } else if (p.userProfile?.completedOnboarding) {
          setActiveView('chapters');
        }
        if (p.userProfile) setUserProfile(p.userProfile);
        if (p.certaintyLevel !== undefined) setCertaintyLevel(p.certaintyLevel);
        if (p.curiosityLevel !== undefined) setCuriosityLevel(p.curiosityLevel);
        if (p.selectedTriggers) setSelectedTriggers(p.selectedTriggers);
        if (p.ch1Reflection !== undefined) setCh1Reflection(p.ch1Reflection);
        if (p.energyMap) setEnergyMap(p.energyMap);
        if (p.ratedStrengths) setRatedStrengths(p.ratedStrengths);
        if (p.othersStrengthsFeedback !== undefined) setOthersStrengthsFeedback(p.othersStrengthsFeedback);
        if (p.selectedScheinAnchors) setSelectedScheinAnchors(p.selectedScheinAnchors);
        if (p.workStyles) setWorkStyles(p.workStyles);
        if (p.dilemmaAnswers) setDilemmaAnswers(p.dilemmaAnswers);
        if (p.bookmarkedClusters) setBookmarkedClusters(p.bookmarkedClusters);
        if (p.clusterNotes) setClusterNotes(p.clusterNotes);
        if (p.experiments) setExperiments(p.experiments);
        if (p.turningPointReflection !== undefined) setTurningPointReflection(p.turningPointReflection);
        if (p.shiftFeelingTag) setShiftFeelingTag(p.shiftFeelingTag);
        if (p.myCommitment !== undefined) setMyCommitment(p.myCommitment);

        const existingTasksMap = new Map((p.tasksState || []).map(t => [t.id, t]));
        const merged15 = FULL_15_TASKS.map(coreTask => {
          if (existingTasksMap.has(coreTask.id)) {
            const savedItem = existingTasksMap.get(coreTask.id);
            return {
              ...coreTask,
              status: savedItem.status || (savedItem.completedAt ? 'completed' : 'not_started'),
              userNotes: savedItem.userNotes || '',
              reflectionAnswers: savedItem.reflectionAnswers || {},
              interestShift: savedItem.interestShift || 'increased',
              startedAt: savedItem.startedAt || null,
              completedAt: savedItem.completedAt || null
            };
          }
          return {
            ...coreTask,
            status: 'not_started',
            userNotes: '',
            reflectionAnswers: {},
            interestShift: 'increased',
            startedAt: null,
            completedAt: null
          };
        });
        setTasksState(merged15);

        if (p.currentFocusTaskId) setCurrentFocusTaskId(p.currentFocusTaskId);
        if (p.actionPlan) setActionPlan(p.actionPlan);
      }
    } catch (err) {
      console.warn('LocalStorage load error', err);
    }
  }, [currentPilotId]);

  const saveToLocalStorage = () => {
    try {
      const data = {
        audienceMode,
        activeView,
        activeChapter,
        userProfile,
        certaintyLevel,
        curiosityLevel,
        selectedTriggers,
        ch1Reflection,
        energyMap,
        ratedStrengths,
        othersStrengthsFeedback,
        selectedScheinAnchors,
        workStyles,
        dilemmaAnswers,
        bookmarkedClusters,
        clusterNotes,
        experiments,
        turningPointReflection,
        shiftFeelingTag,
        myCommitment,
        tasksState,
        currentFocusTaskId,
        actionPlan,
        savedAt: new Date().toISOString()
      };
      localStorage.setItem(storageKey, JSON.stringify(data));
    } catch (err) {
      console.warn('LocalStorage save error', err);
    }
  };

  useEffect(() => {
    saveToLocalStorage();
  }, [
    currentPilotId, audienceMode, activeView, activeChapter, userProfile, certaintyLevel, curiosityLevel, selectedTriggers, ch1Reflection,
    energyMap, ratedStrengths, othersStrengthsFeedback, selectedScheinAnchors, workStyles, dilemmaAnswers,
    bookmarkedClusters, clusterNotes, experiments, turningPointReflection, shiftFeelingTag, myCommitment,
    tasksState, currentFocusTaskId, actionPlan
  ]);

  const progressPercent = useMemo(() => {
    let p = 0;
    if (userProfile.completedOnboarding) p += 10;
    if (selectedTriggers.length > 0) p += 10;
    if (ch1Reflection.trim().length > 3) p += 10;
    if (energyMap.energizes.length + energyMap.drains.length >= 3) p += 15;
    if (Object.keys(ratedStrengths).length >= 2) p += 15;
    if (selectedScheinAnchors.length >= 1) p += 10;
    if (bookmarkedClusters.length > 0) p += 10;
    if (turningPointReflection.trim().length > 3) p += 10;
    
    const completedTasksCount = tasksState.filter(t => t.status === 'completed').length;
    p += Math.min(20, completedTasksCount * 2);

    return Math.min(100, p);
  }, [userProfile, selectedTriggers, ch1Reflection, energyMap, ratedStrengths, selectedScheinAnchors, bookmarkedClusters, turningPointReflection, tasksState]);

  const categoryStats = useMemo(() => {
    const calc = (typeId) => {
      const items = tasksState.filter(t => t.type === typeId);
      const done = items.filter(t => t.status === 'completed').length;
      const inProgress = items.filter(t => t.status === 'in_progress').length;
      return { total: items.length, done, inProgress, percent: items.length ? Math.round((done / items.length) * 100) : 0 };
    };
    return {
      reflection: calc('reflection'),
      research: calc('research'),
      real_world: calc('real_world')
    };
  }, [tasksState]);

  const currentFocusTask = useMemo(() => {
    return tasksState.find(t => t.id === currentFocusTaskId && t.status !== 'completed') ||
           tasksState.find(t => t.status === 'in_progress') ||
           tasksState.find(t => t.status === 'not_started') || null;
  }, [tasksState, currentFocusTaskId]);

  const handleOpenTask = (task) => {
    setActiveTaskModal(task);
    setTaskReflectionDraft({
      notes: task.userNotes || '',
      answers: task.reflectionAnswers || {},
      interestShift: task.interestShift || 'increased'
    });

    if (task.status === 'not_started') {
      setTasksState(prev => prev.map(t => 
        t.id === task.id ? { ...t, status: 'in_progress', startedAt: new Date().toLocaleDateString('he-IL') } : t
      ));
    }
  };

  const handleSaveTaskProgressOnly = () => {
    if (!activeTaskModal) return;
    setTasksState(prev => prev.map(t => {
      if (t.id === activeTaskModal.id) {
        return {
          ...t,
          status: 'in_progress',
          userNotes: taskReflectionDraft.notes,
          reflectionAnswers: taskReflectionDraft.answers,
          interestShift: taskReflectionDraft.interestShift,
          startedAt: t.startedAt || new Date().toLocaleDateString('he-IL')
        };
      }
      return t;
    }));
    setActiveTaskModal(null);
  };

  const handleCompleteTask = () => {
    if (!activeTaskModal) return;
    setTasksState(prev => prev.map(t => {
      if (t.id === activeTaskModal.id) {
        return {
          ...t,
          status: 'completed',
          userNotes: taskReflectionDraft.notes,
          reflectionAnswers: taskReflectionDraft.answers,
          interestShift: taskReflectionDraft.interestShift,
          completedAt: new Date().toLocaleDateString('he-IL')
        };
      }
      return t;
    }));

    const remaining = tasksState.filter(t => t.id !== activeTaskModal.id && t.status !== 'completed');
    if (remaining.length > 0) {
      setCurrentFocusTaskId(remaining[0].id);
    }

    setActiveTaskModal(null);
  };

  const moveEnergyItem = (id, targetBucket) => {
    setEnergyMap(prev => {
      const next = {
        energizes: prev.energizes.filter(i => i !== id),
        neutral: prev.neutral.filter(i => i !== id),
        drains: prev.drains.filter(i => i !== id)
      };
      if (targetBucket) next[targetBucket].push(id);
      return next;
    });
  };

  const assignedEnergyIds = useMemo(() => {
    return new Set([...energyMap.energizes, ...energyMap.neutral, ...energyMap.drains]);
  }, [energyMap]);

  const unassignedEnergyActivities = useMemo(() => {
    return ENERGY_ACTIVITIES.filter(act => !assignedEnergyIds.has(act.id));
  }, [assignedEnergyIds]);

  const setStrengthScore = (id, score) => {
    setRatedStrengths(prev => {
      const updated = { ...prev };
      if (score === 0) delete updated[id];
      else updated[id] = score;
      return updated;
    });
  };

  const sortedSelectedStrengths = useMemo(() => {
    return Object.entries(ratedStrengths)
      .map(([id, score]) => ({
        ...STRENGTHS_BANK.find(s => s.id === id),
        score
      }))
      .filter(item => item && item.id)
      .sort((a, b) => b.score - a.score);
  }, [ratedStrengths]);

  const toggleScheinAnchor = (id) => {
    setSelectedScheinAnchors(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleCluster = (id) => {
    setBookmarkedClusters(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const toggleExp = (id) => {
    setExperiments(prev => prev.map(e => e.id === id ? { ...e, completed: !e.completed } : e));
  };

  const addCustomExp = (e) => {
    e.preventDefault();
    if (!newExpTitle.trim()) return;
    setExperiments(prev => [
      { id: 'custom_' + Date.now(), title: newExpTitle.trim(), desc: 'ניסוי אישי שהגדרתי לעצמי', category: 'action', completed: false },
      ...prev
    ]);
    setNewExpTitle('');
  };

  const exportPilotDataJson = () => {
    const fullData = {
      pilotId: currentPilotId,
      audienceMode,
      activeChapter,
      userProfile,
      certaintyLevel,
      curiosityLevel,
      selectedTriggers,
      ch1Reflection,
      energyMap,
      ratedStrengths,
      othersStrengthsFeedback,
      selectedScheinAnchors,
      workStyles,
      dilemmaAnswers,
      bookmarkedClusters,
      clusterNotes,
      experiments,
      turningPointReflection,
      shiftFeelingTag,
      myCommitment,
      tasksState,
      actionPlan,
      pilotFeedback: {
        rating: pilotFeedbackRating,
        text: pilotFeedbackText
      },
      exportedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(fullData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `compass_pilot_export_${currentPilotId}_${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const submitPilotFeedback = (e) => {
    e.preventDefault();
    setFeedbackSentMessage(true);
    setTimeout(() => {
      setFeedbackSentMessage(false);
      setShowPilotModal(false);
    }, 1500);
  };

  const currentTriggers = INITIAL_TRIGGERS_BY_MODE[audienceMode] || INITIAL_TRIGGERS_BY_MODE.explorer;

  return (
    <div dir="rtl" className="min-h-screen w-full bg-[#FBF9F5] text-[#292524] font-sans antialiased selection:bg-rose-100 selection:text-rose-900 flex flex-col items-center">
      
      {/* TOP NAVBAR */}
      {activeView !== 'welcome' && (
        <header className="sticky top-0 z-40 w-full bg-[#FBF9F5]/90 backdrop-blur-md border-b border-[#E8E2D8] shadow-xs transition-all">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
            
            <div className="flex items-center gap-3">
              <button 
                type="button"
                onClick={() => handleChapterNavigation(1)}
                className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#E06D53] to-[#0D9488] p-0.5 shadow-2xs flex items-center justify-center hover:opacity-90 transition"
              >
                <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                  <Compass className="w-5 h-5 text-[#E06D53]" />
                </div>
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl tracking-tight text-[#1C1917]">המצפן</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 border border-stone-200">
                    THE COMPASS
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowPilotModal(true)}
                    className="hidden md:inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition"
                    title="הגדרות פיילוט ופרופיל משתמש"
                  >
                    <UserCheck className="w-3 h-3 text-emerald-600" />
                    <span>פיילוט: {currentPilotId}</span>
                  </button>
                </div>
                <p className="text-xs text-stone-500 hidden sm:block">
                  {userProfile.nickname ? `שלום, ${userProfile.nickname} • ` : ''}
                  {audienceMode === AUDIENCE_MODES.PIVOT 
                    ? 'מסלול חישוב מסלול מחדש, התחדשות מקצועית ויציאה מתקיעות' 
                    : 'מסע גילוי קריירה אינטראקטיבי לצעירים ומתלבטים'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => handleViewChange('profile_setup')}
                className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition ${
                  activeView === 'profile_setup'
                    ? 'bg-stone-900 text-white border-stone-900'
                    : 'bg-white border-stone-300 text-stone-700 hover:bg-stone-50'
                }`}
                title="עריכת רקע אישי"
              >
                <User className="w-4 h-4 text-stone-500" />
                <span className="hidden md:inline">רקע אישי</span>
              </button>

              <div className="bg-stone-200/70 p-1 rounded-xl flex items-center border border-stone-300/80 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => {
                    setAudienceMode(AUDIENCE_MODES.EXPLORER);
                    setSelectedTriggers([]);
                  }}
                  className={`px-2.5 py-1 rounded-lg transition ${
                    audienceMode === AUDIENCE_MODES.EXPLORER 
                      ? 'bg-white text-stone-800 shadow-2xs font-bold' 
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  תחילת הדרך
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAudienceMode(AUDIENCE_MODES.PIVOT);
                    setSelectedTriggers([]);
                  }}
                  className={`px-2.5 py-1 rounded-lg transition ${
                    audienceMode === AUDIENCE_MODES.PIVOT 
                      ? 'bg-white text-stone-800 shadow-2xs font-bold' 
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  שינוי וחישוב מסלול
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleViewChange(activeView === 'progress_map' ? 'chapters' : 'progress_map')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-2xs ${
                  activeView === 'progress_map'
                    ? 'bg-emerald-700 text-white ring-2 ring-emerald-400'
                    : 'bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-50'
                }`}
              >
                <Target className="w-4 h-4 text-emerald-600" />
                <span>מפת ההתקדמות</span>
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold flex items-center justify-center">
                  {tasksState.filter(t => t.status === 'completed').length}/{tasksState.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShowLibraryModal(true)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-amber-300 bg-amber-50/70 hover:bg-amber-100 text-amber-900 font-bold text-xs transition shadow-2xs"
                title="ארון הספרים, ביבליוגרפיה ופודקאסטים מומלצים"
              >
                <BookOpen className="w-4 h-4 text-amber-700" />
                <span className="hidden lg:inline">השראה וקריאה</span>
              </button>

              <button
                type="button"
                onClick={() => setShowProfileModal(true)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-stone-900 text-white font-medium text-xs sm:text-sm hover:bg-stone-800 active:scale-95 transition-all shadow-2xs group"
              >
                <Compass className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform" />
                <span className="hidden sm:inline">המצפן שלי</span>
              </button>

              <button 
                type="button"
                title="איפוס ונתוני דוגמה"
                onClick={() => setShowResetConfirm(true)}
                className="p-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-stone-600 transition"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {activeView === 'chapters' && (
            <div className="bg-white/80 border-t border-stone-200/60 overflow-x-auto scrollbar-none py-2 px-4">
              <div className="max-w-5xl mx-auto flex items-center justify-between min-w-[640px] gap-2">
                {CHAPTERS.map((ch, idx) => {
                  const isActive = activeChapter === ch.id;
                  const isPast = activeChapter > ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => handleChapterNavigation(ch.id)}
                      className={`flex-1 flex items-center gap-2.5 p-2 rounded-xl transition-all text-right relative ${
                        isActive 
                          ? 'bg-stone-100 shadow-2xs ring-1 ring-stone-300' 
                          : 'hover:bg-stone-50/80 text-stone-500'
                      }`}
                    >
                      <div 
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${
                          isActive 
                            ? 'text-white' 
                            : isPast 
                              ? 'bg-stone-200 text-stone-700' 
                              : 'bg-stone-100 text-stone-400'
                        }`}
                        style={{ backgroundColor: isActive ? ch.color : undefined }}
                      >
                        {isPast ? <Check className="w-4 h-4 text-emerald-600" /> : ch.id}
                      </div>
                      <div className="overflow-hidden">
                        <div className={`text-xs font-bold truncate ${isActive ? 'text-stone-900' : 'text-stone-600'}`}>
                          {ch.title}
                        </div>
                        <div className="text-[10px] text-stone-400 truncate">שלב {idx + 1}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </header>
      )}

      {/* MAIN CONTAINER */}
      <main className="w-full max-w-4xl mx-auto px-4 py-8 pb-32">

        {/* ======================================================== */}
        {/* VIEW 0: WELCOME SCREEN */}
        {/* ======================================================== */}
        {activeView === 'welcome' && (
          <div className="min-h-[82vh] flex items-center justify-center animate-fadeIn py-6">
            <div className="bg-white rounded-3xl border border-stone-200 shadow-lg p-6 sm:p-11 max-w-2xl w-full mx-auto text-right space-y-7 relative overflow-hidden">
              
              <div className="absolute -top-12 -left-12 w-48 h-48 bg-gradient-to-br from-rose-100/40 via-teal-100/30 to-transparent rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                  <Compass className="w-4 h-4 text-[#E06D53]" />
                  <span>המצפן • The Compass</span>
                </div>

                <blockquote className="p-4 sm:p-5 rounded-2xl bg-[#FAF7F2] border-r-4 border-[#E06D53] space-y-1.5">
                  <p className="text-lg sm:text-xl font-extrabold text-stone-900 leading-snug">
                    "אי אפשר להשתמש ביצירתיות סתם כך. ככל שמשתמשים בה יותר, כך יש ממנה יותר. אי אפשר לדעת לאן תגיעו עד שתתחילו לזוז."
                  </p>
                  <footer className="text-xs font-bold text-stone-500">
                    — מיי אנג'לו (Maya Angelou)
                  </footer>
                </blockquote>
              </div>

              <div className="text-stone-600 text-sm sm:text-base leading-relaxed space-y-3.5">
                <p>
                  לפעמים אנחנו בהמתנה לרגע שבו נדע בדיוק מה אנחנו רוצים לעשות. אבל בהירות לא מגיעה רק ממחשבה לבדה — היא נבנית מתוך עצירה, התבוננות, וניסויים קטנים בעולם האמיתי.
                </p>
                <p>
                  המרחב הזה נועד לתת לך מקום בטוח לחשוב, לתהות, ולקבל החלטות מושכלות ומציאותיות יותר לגבי המשך הדרך בהשכלה ובתעסוקה. בלי לחץ, בלי הבטחות שווא למצוא "ייעוד" ביום אחד — אלא צעד אחר צעד, בקצב שלך.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-stone-200 space-y-2.5 text-xs sm:text-sm text-stone-700">
                <span className="font-bold text-stone-900 block">איך עובדים עם המצפן?</span>
                <ul className="space-y-2 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600 font-bold mt-0.5">•</span>
                    <span><strong>הכול בקצב שלך:</strong> מומלץ להקדיש 10–15 דקות בכל פעם. אפשר לעצור ולחזור בכל רגע בדיוק לנקודה שבה הפסקת.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600 font-bold mt-0.5">•</span>
                    <span><strong>אין תשובות נכונות או שגויות:</strong> המטרה היא להכיר את הדפוסים שלך ולדייק כיוונים ששווה לבדוק במציאות.</span>
                  </li>
                  <li className="flex items-start gap-2 text-emerald-800 font-medium">
                    <span className="text-emerald-600 font-bold mt-0.5">🧭</span>
                    <span><strong>התוצר שלך:</strong> מפה אישית של חוזקות, עוגנים ותוכנית פעולה ריאלית להמשך.</span>
                  </li>
                </ul>
              </div>

              <div className="pt-1 flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    if (userProfile.completedOnboarding) {
                      handleChapterNavigation(1);
                    } else {
                      handleViewChange('profile_setup');
                    }
                  }}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-[#E06D53] to-[#0D9488] hover:opacity-95 text-white font-extrabold text-base shadow-md transition active:scale-95 flex items-center justify-center gap-3 group"
                >
                  <span>אני יוצא/ת לדרך</span>
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                </button>

                {userProfile.completedOnboarding && (
                  <button
                    type="button"
                    onClick={() => handleChapterNavigation(1)}
                    className="text-xs text-stone-500 hover:text-stone-800 font-semibold"
                  >
                    כבר מילאתי פרופיל • המשך מפרק {activeChapter}
                  </button>
                )}
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* VIEW 1: PERSONAL PROFILE SETUP */}
        {/* ======================================================== */}
        {activeView === 'profile_setup' && (
          <div className="space-y-6 animate-fadeIn">
            
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200 shadow-2xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-stone-100 text-stone-700 border border-stone-200 mb-2">
                <User className="w-3.5 h-3.5 text-stone-600" />
                התאמת המסע
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                קצת עליך לפני שמתחילים
              </h1>
              <p className="text-stone-500 text-xs sm:text-sm mt-1 leading-relaxed max-w-2xl">
                הפרטים הבאים עוזרים לנו לדייק את המשימות והשפה שתפגוש/י. אין כאן שאלות מבחן, וניתן לדלג או לערוך הכול בכל עת.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-2xs space-y-6">
              
              <div className="space-y-1.5">
                <label className="block text-xs sm:text-sm font-bold text-stone-800">
                  איך לקרוא לך?
                </label>
                <input
                  type="text"
                  value={userProfile.nickname}
                  onChange={(e) => setUserProfile({ ...userProfile, nickname: e.target.value })}
                  placeholder="שם פרטי או כינוי..."
                  className="w-full p-3.5 text-sm rounded-xl border border-stone-300 bg-stone-50 focus:bg-white focus:outline-none focus:border-teal-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-bold text-stone-800">
                    קבוצת גיל
                  </label>
                  <select
                    value={userProfile.ageGroup}
                    onChange={(e) => setUserProfile({ ...userProfile, ageGroup: e.target.value })}
                    className="w-full p-3 text-xs sm:text-sm rounded-xl border border-stone-300 bg-stone-50 focus:bg-white font-medium"
                  >
                    <option value="">בחרו קבוצת גיל...</option>
                    {PROFILE_OPTIONS.ageGroups.map(ag => (
                      <option key={ag} value={ag}>{ag}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-bold text-stone-800">
                    אזור מגורים
                  </label>
                  <select
                    value={userProfile.region}
                    onChange={(e) => setUserProfile({ ...userProfile, region: e.target.value })}
                    className="w-full p-3 text-xs sm:text-sm rounded-xl border border-stone-300 bg-stone-50 focus:bg-white font-medium"
                  >
                    <option value="">בחרו אזור מגורים...</option>
                    {PROFILE_OPTIONS.regions.map(r => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-bold text-stone-800">
                    השכלה
                  </label>
                  <select
                    value={userProfile.education}
                    onChange={(e) => setUserProfile({ ...userProfile, education: e.target.value })}
                    className="w-full p-3 text-xs sm:text-sm rounded-xl border border-stone-300 bg-stone-50 focus:bg-white font-medium"
                  >
                    <option value="">בחרו רמת השכלה...</option>
                    {PROFILE_OPTIONS.educationLevels.map(lvl => (
                      <option key={lvl} value={lvl}>{lvl}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-bold text-stone-800">
                    סטטוס תעסוקתי
                  </label>
                  <select
                    value={userProfile.employmentStatus}
                    onChange={(e) => setUserProfile({ ...userProfile, employmentStatus: e.target.value })}
                    className="w-full p-3 text-xs sm:text-sm rounded-xl border border-stone-300 bg-stone-50 focus:bg-white font-medium"
                  >
                    <option value="">בחרו סטטוס נוכחי...</option>
                    {PROFILE_OPTIONS.employmentStatuses.map(st => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-bold text-stone-800">
                    שלב בחיים
                  </label>
                  <select
                    value={userProfile.lifeStage}
                    onChange={(e) => setUserProfile({ ...userProfile, lifeStage: e.target.value })}
                    className="w-full p-3 text-xs sm:text-sm rounded-xl border border-stone-300 bg-stone-50 focus:bg-white font-medium"
                  >
                    <option value="">בחרו שלב...</option>
                    {PROFILE_OPTIONS.lifeStages.map(ls => (
                      <option key={ls} value={ls}>{ls}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-bold text-stone-800">
                    ניסיון תעסוקתי מצטבר
                  </label>
                  <select
                    value={userProfile.experience}
                    onChange={(e) => setUserProfile({ ...userProfile, experience: e.target.value })}
                    className="w-full p-3 text-xs sm:text-sm rounded-xl border border-stone-300 bg-stone-50 focus:bg-white font-medium"
                  >
                    <option value="">בחרו שנות ניסיון...</option>
                    {PROFILE_OPTIONS.experienceYears.map(exp => (
                      <option key={exp} value={exp}>{exp}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <label className="block text-xs sm:text-sm font-bold text-stone-800">
                  תחומי עניין ראשוניים שמושכים אותך (ניתן לסמן כמה):
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {PROFILE_OPTIONS.interestDomains.map(item => {
                    const isSelected = userProfile.interests.includes(item);
                    return (
                      <div
                        key={item}
                        onClick={() => {
                          setUserProfile(prev => {
                            if (item === 'עדיין לא יודע/ת') {
                              return { ...prev, interests: ['עדיין לא יודע/ת'] };
                            }
                            const clean = prev.interests.filter(i => i !== 'עדיין לא יודע/ת');
                            const next = clean.includes(item)
                              ? clean.filter(i => i !== item)
                              : [...clean, item];
                            return { ...prev, interests: next };
                          });
                        }}
                        className={`p-3 rounded-xl border text-xs font-semibold cursor-pointer transition flex items-center justify-between ${
                          isSelected
                            ? 'bg-teal-50 border-teal-400 text-teal-950 shadow-2xs'
                            : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        <span>{item}</span>
                        <span className={`w-4 h-4 rounded-md flex items-center justify-center text-[10px] ${
                          isSelected ? 'bg-teal-600 text-white' : 'border border-stone-300 bg-white'
                        }`}>
                          {isSelected ? '✓' : ''}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-2 text-xs text-stone-600">
                <div className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    id="consentCheck"
                    checked={userProfile.consentAnalytics}
                    onChange={(e) => setUserProfile({ ...userProfile, consentAnalytics: e.target.checked })}
                    className="mt-1 accent-teal-600 cursor-pointer"
                  />
                  <label htmlFor="consentCheck" className="cursor-pointer leading-relaxed">
                    <strong>הסכמה אופציונלית לשיפור המוצר:</strong> אני מסכים/ה לאיסוף אנונימי וסטטיסטי של דפוסי השימוש ללא פרטים מזהים, אך ורק לצורך שיפור חוויית הלמידה של "המצפן". (אי-סימון אינו מגביל את השימוש באפליקציה).
                  </label>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setUserProfile(prev => ({ ...prev, completedOnboarding: true }));
                    handleChapterNavigation(1);
                  }}
                  className="text-xs text-stone-500 hover:text-stone-800 font-semibold"
                >
                  דלג כעת והמשך ישר לפרק 1
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setUserProfile(prev => ({ ...prev, completedOnboarding: true }));
                    handleChapterNavigation(1);
                  }}
                  className="px-6 py-3 rounded-2xl bg-[#0D9488] hover:bg-[#0b7a70] text-white font-bold text-sm shadow-2xs transition active:scale-95 flex items-center gap-2"
                >
                  <span>שמור והתחל במסע</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* VIEW 2: PROGRESS MAP & 15 DEFINED TASKS */}
        {/* ======================================================== */}
        {activeView === 'progress_map' && (
          <div className="space-y-8 animate-fadeIn">
            
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-emerald-200 shadow-2xs relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 mb-2">
                    <Rocket className="w-3.5 h-3.5 text-emerald-600" />
                    מרחב עשייה והתקדמות בשטח
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                    מפת המשימות וההתקדמות (15 צעדים)
                  </h1>
                  <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-2xl mt-1">
                    שלוש קטגוריות, חמש משימות בכל אחת. ניתן לבצע בכל סדר שמתאים לך, לשמור באמצע ולחזור בכל רגע.
                  </p>
                </div>
                
                <button
                  type="button"
                  onClick={() => handleChapterNavigation(activeChapter)}
                  className="px-4 py-2 rounded-xl border border-stone-300 text-stone-700 bg-stone-50 hover:bg-stone-100 text-xs font-bold self-start sm:self-center transition"
                >
                  חזרה למסע השאלות (פרק {activeChapter})
                </button>
              </div>

              <div className="mt-6 pt-5 border-t border-emerald-100 grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 bg-stone-50 rounded-2xl border border-stone-200">
                  <span className="text-stone-500 font-semibold block">התקדמות כוללת</span>
                  <span className="text-lg font-black text-stone-900">
                    {tasksState.filter(t => t.status === 'completed').length} / {tasksState.length}
                  </span>
                  <div className="w-full h-1.5 bg-stone-200 rounded-full mt-1.5 overflow-hidden">
                    <div 
                      className="h-full bg-emerald-600 transition-all duration-500" 
                      style={{ width: `${Math.round((tasksState.filter(t => t.status === 'completed').length / tasksState.length) * 100)}%` }} 
                    />
                  </div>
                </div>

                <div className="p-3 bg-teal-50/60 rounded-2xl border border-teal-200">
                  <span className="text-teal-800 font-semibold block">חשיבה והתבוננות</span>
                  <span className="text-lg font-black text-teal-950">
                    {categoryStats.reflection.done} / {categoryStats.reflection.total}
                  </span>
                  <div className="w-full h-1.5 bg-teal-200 rounded-full mt-1.5 overflow-hidden">
                    <div className="h-full bg-teal-600 transition-all" style={{ width: `${categoryStats.reflection.percent}%` }} />
                  </div>
                </div>

                <div className="p-3 bg-violet-50/60 rounded-2xl border border-violet-200">
                  <span className="text-violet-800 font-semibold block">חקירה ומידע</span>
                  <span className="text-lg font-black text-violet-950">
                    {categoryStats.research.done} / {categoryStats.research.total}
                  </span>
                  <div className="w-full h-1.5 bg-violet-200 rounded-full mt-1.5 overflow-hidden">
                    <div className="h-full bg-violet-600 transition-all" style={{ width: `${categoryStats.research.percent}%` }} />
                  </div>
                </div>

                <div className="p-3 bg-emerald-50/60 rounded-2xl border border-emerald-200">
                  <span className="text-emerald-800 font-semibold block">התנסות מעשית</span>
                  <span className="text-lg font-black text-emerald-950">
                    {categoryStats.real_world.done} / {categoryStats.real_world.total}
                  </span>
                  <div className="w-full h-1.5 bg-emerald-200 rounded-full mt-1.5 overflow-hidden">
                    <div className="h-full bg-emerald-600 transition-all" style={{ width: `${categoryStats.real_world.percent}%` }} />
                  </div>
                </div>
              </div>
            </div>

            {currentFocusTask && (
              <div className="bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 rounded-3xl p-6 sm:p-8 border-2 border-emerald-300 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-600 text-white shadow-2xs">
                    <Sparkles className="w-3.5 h-3.5" />
                    הצעד הבא המומלץ עבורך כעת
                  </span>
                  <span className="text-xs text-stone-500 font-medium">זמן משוער: {currentFocusTask.estimatedTime}</span>
                </div>

                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 mb-1">
                    {currentFocusTask.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {currentFocusTask.whyImportant}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => handleOpenTask(currentFocusTask)}
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-2xs transition active:scale-95 flex items-center gap-2"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>פתח משימה זו לביצוע</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const otherAvailable = tasksState.filter(t => t.id !== currentFocusTask.id && t.status !== 'completed');
                      if (otherAvailable.length > 0) setCurrentFocusTaskId(otherAvailable[0].id);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-white border border-stone-300 text-stone-700 hover:bg-stone-50 font-semibold text-xs transition"
                  >
                    החלף משימה מומלצת
                  </button>
                </div>
              </div>
            )}

            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-2xs space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-200">
                <div>
                  <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                    <Layers className="w-5 h-5 text-teal-600" />
                    כל המשימות (כולל משימות בונוס והעשרה)
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    בחרו כל משימה לפי הסקרנות שלכם. אין מסלול ליניארי כפוי.
                  </p>
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                  <button
                    type="button"
                    onClick={() => setTaskFilterCategory('all')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                      taskFilterCategory === 'all'
                        ? 'bg-stone-900 text-white'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    הכול ({tasksState.length})
                  </button>
                  {Object.values(TASK_TYPES).map(type => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setTaskFilterCategory(type.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
                        taskFilterCategory === type.id
                          ? 'bg-stone-800 text-white shadow-2xs'
                          : `${type.bg} ${type.text} border ${type.border} hover:opacity-90`
                      }`}
                    >
                      <span>{type.icon}</span>
                      <span>{type.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {tasksState
                  .filter(t => taskFilterCategory === 'all' || t.type === taskFilterCategory)
                  .map(task => {
                    const typeConfig = TASK_TYPES[task.type.toUpperCase()] || TASK_TYPES.REFLECTION;
                    const isCompleted = task.status === 'completed';
                    const isInProgress = task.status === 'in_progress';

                    return (
                      <div
                        key={task.id}
                        onClick={() => handleOpenTask(task)}
                        className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                          isCompleted
                            ? 'bg-emerald-50/40 border-emerald-300'
                            : isInProgress
                              ? 'bg-amber-50/40 border-amber-300 shadow-2xs'
                              : 'bg-white border-stone-200 hover:border-stone-400 shadow-2xs'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${typeConfig.bg} ${typeConfig.text} border ${typeConfig.border}`}>
                                {typeConfig.icon} {typeConfig.label}
                              </span>
                              {task.isBonus && (
                                <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                                  ✨ בונוס / העשרה
                                </span>
                              )}
                              <span className="text-[11px] text-stone-400">משוער: {task.estimatedTime}</span>

                              {isCompleted && (
                                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-600 text-white flex items-center gap-1">
                                  <Check className="w-3 h-3" /> הושלמה ({task.completedAt})
                                </span>
                              )}
                              {isInProgress && (
                                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-500 text-white flex items-center gap-1">
                                  <Clock className="w-3 h-3" /> בתהליך ביצוע
                                </span>
                              )}
                              {!isCompleted && !isInProgress && (
                                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-stone-100 text-stone-500">
                                  טרם התחילה
                                </span>
                              )}
                            </div>

                            <h4 className={`text-base font-bold ${isCompleted ? 'line-through text-stone-500' : 'text-stone-900'}`}>
                              {task.title}
                            </h4>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
                            <button
                              type="button"
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
                                isCompleted
                                  ? 'bg-white border border-stone-300 text-stone-700 hover:bg-stone-50'
                                  : 'bg-stone-900 text-white hover:bg-stone-800'
                              }`}
                            >
                              <span>{isCompleted ? 'צפייה / עריכה' : isInProgress ? 'המשך ביצוע' : 'התחל משימה'}</span>
                              <ChevronLeft className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <p className="text-xs text-stone-600 leading-relaxed">
                          <strong>למה זה חשוב:</strong> {task.whyImportant}
                        </p>

                        {isCompleted && task.userNotes && (
                          <div className="p-3 bg-white/80 rounded-xl border border-emerald-200 text-xs text-emerald-950 space-y-1">
                            <span className="font-bold text-emerald-800">התובנה שנשמרה:</span>
                            <p className="italic">"{task.userNotes}"</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>

            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-2xs space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-200">
                <div>
                  <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-teal-600" />
                    תוכנית פעולה אישית (30-60-90 יום)
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    מרכז יעדים קונקרטיים להכרעה ובדיקה בשטח.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded-xl border border-stone-300 text-stone-700 bg-white hover:bg-stone-50 text-xs font-semibold flex items-center gap-1.5 transition self-start sm:self-auto"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>הדפסת תוכנית עבודה</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                <div className="p-4 rounded-2xl bg-teal-50/50 border border-teal-200 space-y-3">
                  <div className="flex items-center justify-between pb-1 border-b border-teal-200">
                    <span className="font-extrabold text-xs text-teal-900">30 ימים ראשונים</span>
                    <span className="text-[10px] text-teal-700 bg-white px-2 py-0.5 rounded-full font-bold">בירור מיידי</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    {actionPlan.plan30.map(item => (
                      <div 
                        key={item.id}
                        onClick={() => {
                          setActionPlan(prev => ({
                            ...prev,
                            plan30: prev.plan30.map(i => i.id === item.id ? { ...i, done: !i.done } : i)
                          }));
                        }}
                        className={`p-2.5 rounded-xl border cursor-pointer transition flex items-start gap-2 ${
                          item.done ? 'bg-white/80 line-through text-stone-400 border-teal-200' : 'bg-white text-stone-800 border-stone-200'
                        }`}
                      >
                        <span className="mt-0.5 text-teal-600 font-bold">{item.done ? '✓' : '○'}</span>
                        <span className="leading-snug">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E3D9CD] space-y-3">
                  <div className="flex items-center justify-between pb-1 border-b border-[#E3D9CD]">
                    <span className="font-extrabold text-xs text-[#5C4A3E]">60 ימים</span>
                    <span className="text-[10px] text-[#5C4A3E] bg-white px-2 py-0.5 rounded-full font-bold">הכרעה ובחירה</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    {actionPlan.plan60.map(item => (
                      <div 
                        key={item.id}
                        onClick={() => {
                          setActionPlan(prev => ({
                            ...prev,
                            plan60: prev.plan60.map(i => i.id === item.id ? { ...i, done: !i.done } : i)
                          }));
                        }}
                        className={`p-2.5 rounded-xl border cursor-pointer transition flex items-start gap-2 ${
                          item.done ? 'bg-white/80 line-through text-stone-400 border-[#E3D9CD]' : 'bg-white text-stone-800 border-stone-200'
                        }`}
                      >
                        <span className="mt-0.5 text-[#9E7459] font-bold">{item.done ? '✓' : '○'}</span>
                        <span className="leading-snug">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-3">
                  <div className="flex items-center justify-between pb-1 border-b border-emerald-200">
                    <span className="font-extrabold text-xs text-emerald-900">90 ימים</span>
                    <span className="text-[10px] text-emerald-700 bg-white px-2 py-0.5 rounded-full font-bold">צעדי כניסה</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    {actionPlan.plan90.map(item => (
                      <div 
                        key={item.id}
                        onClick={() => {
                          setActionPlan(prev => ({
                            ...prev,
                            plan90: prev.plan90.map(i => i.id === item.id ? { ...i, done: !i.done } : i)
                          }));
                        }}
                        className={`p-2.5 rounded-xl border cursor-pointer transition flex items-start gap-2 ${
                          item.done ? 'bg-white/80 line-through text-stone-400 border-emerald-200' : 'bg-white text-stone-800 border-stone-200'
                        }`}
                      >
                        <span className="mt-0.5 text-emerald-600 font-bold">{item.done ? '✓' : '○'}</span>
                        <span className="leading-snug">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* VIEW 3: 5 CHAPTERS */}
        {/* ======================================================== */}
        {activeView === 'chapters' && (
          <div>
            <div className={`mb-8 p-6 sm:p-8 rounded-3xl border ${CHAPTERS[activeChapter - 1].accentBg} ${CHAPTERS[activeChapter - 1].accentBorder} shadow-2xs relative overflow-hidden`}>
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span 
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-white shadow-2xs"
                    style={{ backgroundColor: CHAPTERS[activeChapter - 1].color }}
                  >
                    פרק {activeChapter} מתוך 5
                  </span>
                  <span className="text-xs font-bold text-stone-600 bg-white/80 px-3 py-1 rounded-full border border-stone-200">
                    התקדמות כללית: {progressPercent}%
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mb-2">
                  {CHAPTERS[activeChapter - 1].title}
                </h1>
                <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-2xl">
                  {CHAPTERS[activeChapter - 1].subtitle}
                </p>
              </div>
            </div>

            {/* CHAPTER 1 */}
            {activeChapter === 1 && (
              <div className="space-y-8 animate-fadeIn">
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-2xs space-y-6">
                  <div>
                    <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                      <Sliders className="w-5 h-5 text-[#E06D53]" />
                      איפה המד שלך עומד היום?
                    </h2>
                    <p className="text-sm text-stone-500 mt-1">
                      הזיזו את הסליידרים כדי לבדוק את רמת הבהירות הנוכחית מול הסקרנות לשינוי.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-stone-700">כמה ברור לי מה הכיוון הבא שלי?</span>
                        <span className="text-sm font-extrabold text-[#E06D53]">{certaintyLevel}%</span>
                      </div>
                      <input 
                        type="range" min="0" max="100" value={certaintyLevel} 
                        onChange={(e) => setCertaintyLevel(Number(e.target.value))}
                        className="w-full accent-[#E06D53] cursor-pointer"
                      />
                      <div className="flex justify-between text-[11px] text-stone-400">
                        <span>הכול מעורפל לגמרי</span>
                        <span>כיוון מדויק וסגור</span>
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-stone-700">כמה סקרנות ורצון לזוז יש בי כרגע?</span>
                        <span className="text-sm font-extrabold text-[#0D9488]">{curiosityLevel}%</span>
                      </div>
                      <input 
                        type="range" min="0" max="100" value={curiosityLevel} 
                        onChange={(e) => setCuriosityLevel(Number(e.target.value))}
                        className="w-full accent-[#0D9488] cursor-pointer"
                      />
                      <div className="flex justify-between text-[11px] text-stone-400">
                        <span>עייפות וחוסר חשק</span>
                        <span>מוטיבציה גבוהה לחקור</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-2xs space-y-5">
                  <div>
                    <h2 className="text-lg font-bold text-stone-900">מה הביא אותך לכאן דווקא עכשיו?</h2>
                    <p className="text-sm text-stone-500 mt-1">אפשר לסמן יותר מאפשרות אחת שמרגישה מדויקת:</p>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5">
                    {currentTriggers.map(trig => {
                      const active = selectedTriggers.includes(trig.id);
                      return (
                        <button
                          key={trig.id}
                          type="button"
                          onClick={() => {
                            setSelectedTriggers(prev => 
                              prev.includes(trig.id) ? prev.filter(i => i !== trig.id) : [...prev, trig.id]
                            );
                          }}
                          className={`p-4 rounded-2xl border text-right transition flex items-center justify-between gap-3 ${
                            active 
                              ? 'bg-rose-50/70 border-[#E06D53] text-stone-900 shadow-2xs' 
                              : 'bg-stone-50/60 border-stone-200 text-stone-700 hover:bg-stone-100'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xl">{trig.icon}</span>
                            <span className="text-xs sm:text-sm font-semibold leading-snug">{trig.label}</span>
                          </div>
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs shrink-0 ${
                            active ? 'bg-[#E06D53] text-white' : 'border border-stone-300 bg-white'
                          }`}>
                            {active ? '✓' : ''}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-2xs space-y-3">
                  <label className="block text-base font-bold text-stone-900">
                    במשפט או שניים: מה היית רוצה שיקרה בעקבות התהליך הזה?
                  </label>
                  <textarea
                    rows="3"
                    value={ch1Reflection}
                    onChange={(e) => setCh1Reflection(e.target.value)}
                    placeholder="למשל: לצמצם את הבלבול ל-2 כיוונים ריאליים, להבין מה באמת מתאים לאופי שלי, או לקבל אומץ לעשות שינוי..."
                    className="w-full p-4 text-sm rounded-2xl border border-stone-300 bg-stone-50 focus:bg-white focus:outline-none focus:border-[#E06D53]"
                  />
                </div>
              </div>
            )}

            {/* CHAPTER 2 */}
            {activeChapter === 2 && (
              <div className="space-y-8 animate-fadeIn">
                
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-2xs space-y-6">
                  <div>
                    <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                      <BatteryCharging className="w-5 h-5 text-[#0D9488]" />
                      בנק האנרגיות: מה מטעין אותך ומה מרוקן?
                    </h2>
                    <p className="text-sm text-stone-500 mt-1">
                      מיינו את הפעילויות היומיומיות הבאות לפי ההשפעה שלהן על המצבר הפנימי שלכם:
                    </p>
                  </div>

                  {unassignedEnergyActivities.length > 0 && (
                    <div className="p-4 sm:p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-stone-700">
                          מאגר פעילויות זמינות לשיוך ({unassignedEnergyActivities.length} נותרו):
                        </span>
                      </div>

                      <div className="space-y-2">
                        {unassignedEnergyActivities.map(act => (
                          <div 
                            key={act.id}
                            className="p-3.5 rounded-xl bg-white border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs"
                          >
                            <span className="text-xs sm:text-sm font-medium text-stone-800 text-right flex-1 leading-snug">
                              {act.label}
                            </span>

                            <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                              <button
                                type="button"
                                onClick={() => moveEnergyItem(act.id, 'energizes')}
                                className="w-20 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold transition text-center"
                              >
                                + מטעין
                              </button>
                              <button
                                type="button"
                                onClick={() => moveEnergyItem(act.id, 'neutral')}
                                className="w-20 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200 text-xs font-bold transition text-center"
                              >
                                נייטרלי
                              </button>
                              <button
                                type="button"
                                onClick={() => moveEnergyItem(act.id, 'drains')}
                                className="w-20 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 text-xs font-bold transition text-center"
                              >
                                - שואב
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-2.5">
                      <div className="flex items-center justify-between pb-1.5 border-b border-emerald-200">
                        <span className="text-xs font-extrabold text-emerald-900 flex items-center gap-1.5">
                          <BatteryCharging className="w-4 h-4 text-emerald-600" />
                          מטעין וממלא ({energyMap.energizes.length})
                        </span>
                      </div>
                      <div className="space-y-2 min-h-[80px]">
                        {energyMap.energizes.map(id => {
                          const item = ENERGY_ACTIVITIES.find(a => a.id === id);
                          if (!item) return null;
                          return (
                            <div key={id} className="p-2.5 rounded-xl bg-white border border-emerald-200 text-xs text-stone-800 flex items-start justify-between gap-2 shadow-2xs">
                              <span className="leading-snug">{item.label}</span>
                              <button type="button" onClick={() => moveEnergyItem(id, null)} className="text-stone-400 hover:text-rose-600 font-bold">✕</button>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-stone-100/70 border border-stone-200 space-y-2.5">
                      <div className="flex items-center justify-between pb-1.5 border-b border-stone-200">
                        <span className="text-xs font-extrabold text-stone-700 flex items-center gap-1.5">
                          <BatteryMedium className="w-4 h-4 text-stone-500" />
                          נייטרלי / תלוי הקשר ({energyMap.neutral.length})
                        </span>
                      </div>
                      <div className="space-y-2 min-h-[80px]">
                        {energyMap.neutral.map(id => {
                          const item = ENERGY_ACTIVITIES.find(a => a.id === id);
                          if (!item) return null;
                          return (
                            <div key={id} className="p-2.5 rounded-xl bg-white border border-stone-200 text-xs text-stone-700 flex items-start justify-between gap-2 shadow-2xs">
                              <span className="leading-snug">{item.label}</span>
                              <button type="button" onClick={() => moveEnergyItem(id, null)} className="text-stone-400 hover:text-rose-600 font-bold">✕</button>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-2.5">
                      <div className="flex items-center justify-between pb-1.5 border-b border-rose-200">
                        <span className="text-xs font-extrabold text-rose-900 flex items-center gap-1.5">
                          <BatteryLow className="w-4 h-4 text-rose-600" />
                          שואב ומרוקן ({energyMap.drains.length})
                        </span>
                      </div>
                      <div className="space-y-2 min-h-[80px]">
                        {energyMap.drains.map(id => {
                          const item = ENERGY_ACTIVITIES.find(a => a.id === id);
                          if (!item) return null;
                          return (
                            <div key={id} className="p-2.5 rounded-xl bg-white border border-rose-200 text-xs text-stone-800 flex items-start justify-between gap-2 shadow-2xs">
                              <span className="leading-snug">{item.label}</span>
                              <button type="button" onClick={() => moveEnergyItem(id, null)} className="text-stone-400 hover:text-rose-600 font-bold">✕</button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Natural Strengths */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-2xs space-y-5">
                  <div>
                    <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                      <Star className="w-5 h-5 text-amber-500" />
                      חוזקות טבעיות: מה בא לך בקלות?
                    </h2>
                    <p className="text-sm text-stone-600 mt-1 leading-relaxed">
                      <strong>הנחיה:</strong> עברו על הרשימה ודרגו את עצמכם מ-<strong>1 עד 10</strong> בכל חוזקה שאתם מרגישים שמאפיינת אתכם (ללא הגבלת כמות). לחיצה על המספר תוסיף את החוזקה לדירוג האישי שלכם.
                    </p>
                  </div>

                  {sortedSelectedStrengths.length > 0 && (
                    <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200 space-y-2">
                      <span className="text-xs font-extrabold text-teal-900 block">החוזקות המובילות שדירגת (מסודרות מהגבוה לנמוך):</span>
                      <div className="flex flex-wrap gap-2">
                        {sortedSelectedStrengths.map((s, idx) => (
                          <span key={s.id} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-teal-300 text-xs font-bold text-teal-950 shadow-2xs">
                            <span className="w-4 h-4 rounded-full bg-teal-600 text-white text-[10px] flex items-center justify-center">{idx + 1}</span>
                            <span>{s.label}</span>
                            <span className="text-teal-700">({s.score}/10)</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-2.5 max-h-[420px] overflow-y-auto pl-1">
                    {STRENGTHS_BANK.map(str => {
                      const currentScore = ratedStrengths[str.id] || 0;
                      return (
                        <div key={str.id} className={`p-3.5 rounded-2xl border transition ${currentScore > 0 ? 'bg-teal-50/40 border-teal-300' : 'bg-stone-50/60 border-stone-200'}`}>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div>
                              <div className="font-bold text-xs sm:text-sm text-stone-900">{str.label}</div>
                              <div className="text-[11px] text-stone-500">{str.desc}</div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                                <button
                                  key={num}
                                  type="button"
                                  onClick={() => setStrengthScore(str.id, currentScore === num ? 0 : num)}
                                  className={`w-6 h-6 rounded-md text-[11px] font-bold transition ${
                                    currentScore === num
                                      ? 'bg-[#0D9488] text-white shadow-2xs'
                                      : currentScore > num
                                        ? 'bg-teal-100 text-teal-800'
                                        : 'bg-white border border-stone-200 text-stone-500 hover:bg-stone-100'
                                  }`}
                                >
                                  {num}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-3 border-t border-stone-200 space-y-2">
                    <label className="block text-sm font-bold text-stone-900">
                      מבט מבחוץ: מה אנשים שמכירים אותך (קולגות, חברים, משפחה) היו אומרים שהחוזקות הטבעיות שלך?
                    </label>
                    <textarea
                      rows="2"
                      value={othersStrengthsFeedback}
                      onChange={(e) => setOthersStrengthsFeedback(e.target.value)}
                      placeholder="למשל: שתמיד פונים אליי כשצריך לעשות סדר, שאני יודע/ת להרגיע סיטואציות מתוחות, או שיש לי רעיונות יצירתיים..."
                      className="w-full p-3.5 text-xs sm:text-sm rounded-2xl border border-stone-300 bg-stone-50 focus:bg-white focus:outline-none focus:border-[#0D9488]"
                    />
                  </div>
                </div>

                {/* Edgar Schein's Career Anchors */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-2xs space-y-5">
                  <div>
                    <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                      <Award className="w-5 h-5 text-[#0D9488]" />
                      עוגני הקריירה של אדגר שיין (Career Anchors)
                    </h2>
                    <div className="mt-2 p-3.5 rounded-2xl bg-teal-50/70 border border-teal-200 text-xs sm:text-sm text-teal-950 leading-relaxed">
                      <strong>מה עליך לעשות כאן?</strong> "עוגן קריירה" הוא הערך המרכזי שלא תהיה מוכן/ה לוותר עליו גם ברגעי הכרעה קשים. קראו את 8 העוגנים שלמטה ולחצו לבחירת <strong>2 עד 3 העוגנים</strong> שהכי משקפים את מה שחשוב לכם באמת.
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {EDGAR_SCHEIN_ANCHORS.map(anchor => {
                      const isSelected = selectedScheinAnchors.includes(anchor.id);
                      return (
                        <div
                          key={anchor.id}
                          onClick={() => toggleScheinAnchor(anchor.id)}
                          className={`p-4 rounded-2xl border cursor-pointer transition space-y-1.5 ${
                            isSelected
                              ? 'bg-teal-50/80 border-[#0D9488] shadow-2xs ring-1 ring-[#0D9488]'
                              : 'bg-stone-50/60 border-stone-200 hover:bg-stone-100'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-extrabold text-stone-900 flex items-center gap-2">
                              <span className="text-lg">{anchor.icon}</span>
                              <span>{anchor.title}</span>
                            </span>
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                              isSelected ? 'bg-[#0D9488] text-white' : 'border border-stone-300 bg-white'
                            }`}>
                              {isSelected ? '✓' : ''}
                            </span>
                          </div>
                          <div className="text-[10px] font-bold text-stone-400">{anchor.english}</div>
                          <p className="text-xs text-stone-600 leading-relaxed">{anchor.desc}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* CHAPTER 3 */}
            {activeChapter === 3 && (
              <div className="space-y-8 animate-fadeIn">
                <div className="bg-[#FAF7F2] rounded-3xl p-6 sm:p-8 border border-[#E3D9CD] shadow-2xs space-y-6">
                  <div>
                    <h2 className="text-lg font-bold text-[#362A24] flex items-center gap-2">
                      <SlidersHorizontal className="w-5 h-5 text-[#9E7459]" />
                      מפת ההעדפות שלך בסביבת העבודה
                    </h2>
                    <p className="text-sm text-[#5E4D43] mt-1">
                      מקמו את הסמן בין שני הקטבים לפי התנאים שבהם אתם פורחים:
                    </p>
                  </div>

                  <div className="space-y-5">
                    <div className="p-5 rounded-2xl bg-white border border-[#E3D9CD] space-y-3">
                      <div className="flex justify-between text-xs font-bold text-[#4A3B32]">
                        <span>אוטונומיה, מיקוד אישי וסביבה שקטה</span>
                        <span>שותפות צוותית ואינטראקציה מתמדת</span>
                      </div>
                      <input
                        type="range" min="0" max="100" value={workStyles.teamVsSolo}
                        onChange={(e) => setWorkStyles({ ...workStyles, teamVsSolo: Number(e.target.value) })}
                        className="w-full accent-[#9E7459] cursor-pointer"
                      />
                    </div>

                    <div className="p-5 rounded-2xl bg-white border border-[#E3D9CD] space-y-3">
                      <div className="flex justify-between text-xs font-bold text-[#4A3B32]">
                        <span>עבודה קבועה מהמשרד או מהבית (מול מחשב)</span>
                        <span>עבודה דינמית בשטח, פגישות ותנועה</span>
                      </div>
                      <input
                        type="range" min="0" max="100" value={workStyles.fieldVsDesk}
                        onChange={(e) => setWorkStyles({ ...workStyles, fieldVsDesk: Number(e.target.value) })}
                        className="w-full accent-[#9E7459] cursor-pointer"
                      />
                    </div>

                    <div className="p-5 rounded-2xl bg-white border border-[#E3D9CD] space-y-3">
                      <div className="flex justify-between text-xs font-bold text-[#4A3B32]">
                        <span>שגרה ברורה, יציבות ותהליכים צפויים</span>
                        <span>גיוון מתמיד, אלתור ושינויים תכופים</span>
                      </div>
                      <input
                        type="range" min="0" max="100" value={workStyles.routineVsDynamic}
                        onChange={(e) => setWorkStyles({ ...workStyles, routineVsDynamic: Number(e.target.value) })}
                        className="w-full accent-[#9E7459] cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-[#FAF7F2] rounded-3xl p-6 sm:p-8 border border-[#E3D9CD] shadow-2xs space-y-5">
                  <div>
                    <h2 className="text-lg font-bold text-[#362A24]">דילמות מהשטח: מה מרגיש לך נכון יותר?</h2>
                    <p className="text-sm text-[#5E4D43] mt-1">בחרו את האפשרות שקרובה יותר לנטייה הטבעית שלכם:</p>
                  </div>

                  <div className="space-y-4">
                    {WORK_DILEMMAS.filter(d => !d.forMode || d.forMode === audienceMode).map(dil => (
                      <div key={dil.id} className="p-5 rounded-2xl bg-white border border-[#E3D9CD] space-y-3">
                        <h3 className="font-bold text-sm text-[#362A24]">{dil.title}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {dil.options.map(opt => {
                            const chosen = dilemmaAnswers[dil.id] === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setDilemmaAnswers({ ...dilemmaAnswers, [dil.id]: opt.id })}
                                className={`p-4 rounded-xl border text-right transition space-y-1 ${
                                  chosen
                                    ? 'bg-[#EFE8DD] border-[#9E7459] text-[#362A24] shadow-2xs'
                                    : 'bg-[#FAF9F6] border-stone-200 text-stone-600 hover:bg-stone-100'
                                }`}
                              >
                                <div className="text-xs font-extrabold text-[#9E7459]">{opt.label}</div>
                                <div className="text-xs leading-relaxed">{opt.text}</div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* CHAPTER 4 */}
            {activeChapter === 4 && (
              <div className="space-y-8 animate-fadeIn">
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-violet-200 shadow-2xs space-y-4">
                  <div className="flex items-center gap-2 text-violet-800 font-extrabold text-sm">
                    <Sparkles className="w-5 h-5 text-violet-600" />
                    <span>תמונת המראה שלך עד כאן</span>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    מתוך החוזקות שדירגת ({sortedSelectedStrengths.slice(0, 3).map(s => s.label).join(', ') || 'עדיין לא דורגו חוזקות'}) והעוגנים שבחרת, ריכזנו עבורך 5 אשכולות מקצועיים. סמנו <strong>2 עד 3 כיוונים</strong> שמסקרנים אתכם להמשך בדיקה:
                  </p>
                </div>

                <div className="space-y-4">
                  {CAREER_CLUSTERS.map(cluster => {
                    const isBookmarked = bookmarkedClusters.includes(cluster.id);
                    const matchingStrengthsCount = cluster.matchesWith.filter(id => ratedStrengths[id] || selectedScheinAnchors.includes(id)).length;

                    return (
                      <div key={cluster.id} className={`p-6 rounded-3xl border transition space-y-4 ${isBookmarked ? 'bg-violet-50/40 border-violet-400 shadow-sm' : 'bg-white border-stone-200'}`}>
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-lg font-extrabold text-stone-900">{cluster.title}</h3>
                              {matchingStrengthsCount > 0 && (
                                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800">
                                  ✨ {matchingStrengthsCount} נקודות חיבור לחוזקות ולעוגנים שלך
                                </span>
                              )}
                            </div>
                            <p className="text-xs sm:text-sm text-stone-500">{cluster.tagline}</p>
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleCluster(cluster.id)}
                            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition shrink-0 self-start ${
                              isBookmarked
                                ? 'bg-violet-700 text-white shadow-2xs'
                                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                            }`}
                          >
                            {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                            <span>{isBookmarked ? 'נשמר לבדיקה' : 'שמור כיוון לבדיקה'}</span>
                          </button>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {cluster.roles.map(r => (
                            <span key={r} className="text-xs px-3 py-1 rounded-lg bg-stone-100 text-stone-700 font-medium">
                              {r}
                            </span>
                          ))}
                        </div>

                        <p className="text-xs text-stone-600 bg-stone-50 p-3 rounded-xl border border-stone-200/80">
                          <strong>למה זה עשוי להתאים:</strong> {cluster.fitNote}
                        </p>

                        {isBookmarked && (
                          <div className="pt-2">
                            <input
                              type="text"
                              value={clusterNotes[cluster.id] || ''}
                              onChange={(e) => setClusterNotes({ ...clusterNotes, [cluster.id]: e.target.value })}
                              placeholder="הערה אישית: מה מושך אותך בכיוון הזה או מה תרצה/י לבדוק לגביו?"
                              className="w-full p-3 text-xs rounded-xl border border-violet-300 bg-white focus:outline-none"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* CHAPTER 5 */}
            {activeChapter === 5 && (
              <div className="space-y-8 animate-fadeIn">
                
                {/* Personalized Micro-Experiments */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-200 shadow-2xs space-y-6">
                  <div>
                    <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                      <Rocket className="w-5 h-5 text-emerald-600" />
                      ניסויים קטנים מותאמים לאשכולות שבחרת
                    </h2>
                    <p className="text-sm text-stone-600 mt-1">
                      במקום להחליט החלטות גורליות בתיאוריה, הנה קורסי טעימה ומשימות התנסות אמיתיות מתוך הכיוונים שסימנת בפרק 4:
                    </p>
                  </div>

                  {bookmarkedClusters.length > 0 ? (
                    <div className="space-y-4">
                      {CAREER_CLUSTERS.filter(c => bookmarkedClusters.includes(c.id)).map(cluster => (
                        <div key={cluster.id} className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-3">
                          <h3 className="font-extrabold text-sm text-emerald-950">{cluster.title}</h3>
                          
                          <div className="space-y-1.5">
                            <span className="text-xs font-bold text-stone-700 block">🎓 קישורים לטעימת קורס מקצועי:</span>
                            <div className="flex flex-wrap gap-2">
                              {cluster.sampleCourses.map((course, idx) => (
                                <a
                                  key={idx}
                                  href={course.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-100 text-xs font-bold transition"
                                >
                                  <span>{course.title}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </a>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 rounded-xl bg-white border border-emerald-200 text-xs text-stone-700">
                            <strong className="text-emerald-800">🛠️ משימת התנסות עצמאית מומלצת:</strong> {cluster.handsOnTask}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                      עדיין לא שמרת אשכולות מקצועיים בפרק 4. חזרו לפרק 4 וסמנו לפחות כיוון אחד כדי לקבל הצעות מותאמות אישית!
                    </div>
                  )}

                  {/* Checklist of Experiments */}
                  <div className="space-y-2.5 pt-2">
                    <span className="text-xs font-bold text-stone-700 block">צ'ק-ליסט ניסויים לשבועיים הקרובים:</span>
                    {experiments.map(exp => (
                      <div
                        key={exp.id}
                        onClick={() => toggleExp(exp.id)}
                        className={`p-4 rounded-2xl border cursor-pointer transition flex items-start gap-3 ${
                          exp.completed ? 'bg-emerald-50/70 border-emerald-300' : 'bg-stone-50 border-stone-200 hover:bg-stone-100'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-md flex items-center justify-center mt-0.5 shrink-0 ${exp.completed ? 'bg-emerald-600 text-white' : 'border border-stone-400 bg-white'}`}>
                          {exp.completed && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <div>
                          <div className={`text-xs sm:text-sm font-bold ${exp.completed ? 'line-through text-stone-500' : 'text-stone-900'}`}>{exp.title}</div>
                          <div className="text-xs text-stone-500 mt-0.5">{exp.desc}</div>
                        </div>
                      </div>
                    ))}

                    <form onSubmit={addCustomExp} className="flex gap-2 pt-2">
                      <input
                        type="text"
                        value={newExpTitle}
                        onChange={(e) => setNewExpTitle(e.target.value)}
                        placeholder="הוסיפו ניסוי קטן משלכם..."
                        className="flex-1 p-3 text-xs rounded-xl border border-stone-300 bg-white"
                      />
                      <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800">
                        הוסף
                      </button>
                    </form>
                  </div>
                </div>

                {/* Turning Point & Self-Insight Summary */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-2xs space-y-5">
                  <div>
                    <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                      <Lightbulb className="w-5 h-5 text-amber-500" />
                      סיכום התובנות: מה הבנתי על עצמי מתוך המילוי עד כאן?
                    </h2>
                    <p className="text-xs sm:text-sm text-stone-500 mt-1">
                      במבט לאחור על השאלות, בנק האנרגיה והעוגנים שמילאת — איפה הרגשת שמשהו זז בך או שהתבהר לך משהו חשוב?
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'clarity_relief', label: '✨ בהירות והקלה מתקיעות' },
                      { id: 'new_direction', label: '🧭 זיהוי כיוון חדש שלא חשבתי עליו' },
                      { id: 'confidence_boost', label: '💪 חיזוק הביטחון בחוזקות שלי' },
                      { id: 'focus_boundaries', label: '🛑 הבנה ברורה של מה לא מתאים לי' }
                    ].map(tag => (
                      <button
                        key={tag.id}
                        type="button"
                        onClick={() => setShiftFeelingTag(tag.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                          shiftFeelingTag === tag.id
                            ? 'bg-emerald-700 text-white border-emerald-700 shadow-2xs'
                            : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                        }`}
                      >
                        {tag.label}
                      </button>
                    ))}
                  </div>

                  <textarea
                    rows="3"
                    value={turningPointReflection}
                    onChange={(e) => setTurningPointReflection(e.target.value)}
                    placeholder="רשמו כאן את התובנה המרכזית שלקחתם מהמילוי עד עכשיו..."
                    className="w-full p-4 text-sm rounded-2xl border border-stone-300 bg-stone-50 focus:bg-white focus:outline-none focus:border-emerald-600"
                  />

                  <div className="pt-2 space-y-2">
                    <label className="block text-sm font-bold text-stone-900">
                      הצעד הראשון והקטן שלי לשבוע הקרוב:
                    </label>
                    <input
                      type="text"
                      value={myCommitment}
                      onChange={(e) => setMyCommitment(e.target.value)}
                      placeholder="למשל: לשלוח הודעה אחת לאיש מקצוע בלינקדאין עד יום חמישי..."
                      className="w-full p-3.5 text-sm rounded-2xl border border-emerald-300 bg-emerald-50/40 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="pt-3 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => handleViewChange('progress_map')}
                      className="px-6 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-2xs transition flex items-center gap-2"
                    >
                      <Target className="w-4 h-4" />
                      <span>מעבר למפת 15 המשימות ותוכנית 30-60-90 יום</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowProfileModal(true)}
                      className="px-6 py-3 rounded-2xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-sm shadow-2xs transition flex items-center gap-2"
                    >
                      <Compass className="w-4 h-4 text-amber-400" />
                      <span>פתיחת תעודת המצפן שלי</span>
                    </button>
                  </div>
                </div>

              </div>
            )}

            {/* BOTTOM CHAPTER NAVIGATION */}
            <div className="mt-10 flex items-center justify-between pt-6 border-t border-stone-200">
              <button
                type="button"
                disabled={activeChapter === 1}
                onClick={() => handleChapterNavigation(activeChapter - 1)}
                className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition ${
                  activeChapter === 1
                    ? 'opacity-40 cursor-not-allowed bg-stone-100 text-stone-400'
                    : 'bg-white border border-stone-300 text-stone-700 hover:bg-stone-50'
                }`}
              >
                <ChevronRight className="w-4 h-4" />
                <span>לפרק הקודם</span>
              </button>

              {activeChapter < 5 ? (
                <button
                  type="button"
                  onClick={() => handleChapterNavigation(activeChapter + 1)}
                  className="px-6 py-3 rounded-xl text-white font-bold text-xs sm:text-sm shadow-2xs transition flex items-center gap-2 hover:opacity-95"
                  style={{ backgroundColor: CHAPTERS[activeChapter - 1].color }}
                >
                  <span>המשך לפרק {activeChapter + 1}: {CHAPTERS[activeChapter].title}</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleViewChange('progress_map')}
                  className="px-6 py-3 rounded-xl bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-2xs transition flex items-center gap-2 hover:bg-emerald-800"
                >
                  <span>למפת המשימות ותוכנית הפעולה</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}

      </main>

      {/* ======================================================== */}
      {/* TASK DETAIL & REFLECTION MODAL */}
      {/* ======================================================== */}
      {activeTaskModal && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl border border-stone-300 shadow-2xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden text-right animate-scaleUp">
            
            <div className="p-5 sm:p-6 border-b border-stone-200 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    זמן משוער: {activeTaskModal.estimatedTime}
                  </span>
                  {activeTaskModal.isBonus && (
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900">
                      ✨ בונוס העשרה
                    </span>
                  )}
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-stone-900">{activeTaskModal.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveTaskModal(null)}
                className="w-9 h-9 rounded-xl border border-stone-200 flex items-center justify-center text-stone-500 hover:bg-stone-100 shrink-0"
              >
                ✕
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
              
              <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 text-xs sm:text-sm text-stone-700 leading-relaxed">
                <strong className="text-stone-900">למה המשימה הזו חשובה? </strong>
                {activeTaskModal.whyImportant}
              </div>

              <div className="space-y-2.5">
                <h3 className="text-sm font-extrabold text-stone-900">שלבי הביצוע:</h3>
                <ol className="space-y-2">
                  {activeTaskModal.steps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700 leading-relaxed">
                      <span className="w-5 h-5 rounded-full bg-teal-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="space-y-4 pt-3 border-t border-stone-200">
                <h3 className="text-sm font-extrabold text-stone-900">שאלות רפלקציה ועיבוד התובנות:</h3>
                {activeTaskModal.reflectionQuestions.map(q => (
                  <div key={q.id} className="space-y-1.5">
                    <label className="block text-xs font-bold text-stone-800">{q.text}</label>
                    <textarea
                      rows="2"
                      value={taskReflectionDraft.answers[q.id] || ''}
                      onChange={(e) => setTaskReflectionDraft(prev => ({
                        ...prev,
                        answers: { ...prev.answers, [q.id]: e.target.value }
                      }))}
                      placeholder="התשובה או המחשבה שלך..."
                      className="w-full p-3 text-xs rounded-xl border border-stone-300 bg-stone-50 focus:bg-white focus:outline-none focus:border-teal-600"
                    />
                  </div>
                ))}

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-800">
                    שורת סיכום לתוכנית הפעולה האישית שלך:
                  </label>
                  <input
                    type="text"
                    value={taskReflectionDraft.notes}
                    onChange={(e) => setTaskReflectionDraft(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="משפט אחד שמסכם את התובנה שלקחת מהמשימה..."
                    className="w-full p-3 text-xs rounded-xl border border-emerald-300 bg-emerald-50/30 focus:bg-white"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-stone-800">
                    איך המשימה השפיעה על מידת העניין שלך בכיוון שבדקת?
                  </label>
                  <div className="grid grid-cols-3 gap-2 text-xs font-bold">
                    {[
                      { id: 'increased', label: '🟢 התחזק מאוד' },
                      { id: 'neutral', label: '🟡 ללא שינוי מהותי' },
                      { id: 'decreased', label: '🔴 פחת / פחות מתאים' }
                    ].map(opt => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setTaskReflectionDraft(prev => ({ ...prev, interestShift: opt.id }))}
                        className={`p-2.5 rounded-xl border text-center transition ${
                          taskReflectionDraft.interestShift === opt.id
                            ? 'bg-stone-900 text-white border-stone-900'
                            : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            <div className="p-4 sm:p-5 bg-stone-50 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleSaveTaskProgressOnly}
                className="px-4 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-700 hover:bg-stone-100 text-xs font-bold transition"
              >
                שמור טיוטה והמשך אחר כך
              </button>

              <button
                type="button"
                onClick={handleCompleteTask}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-2xs transition flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>סיימתי את המשימה!</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MY COMPASS PROFILE DASHBOARD MODAL */}
      {/* ======================================================== */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-[#FAF9F6] rounded-3xl border border-stone-300 shadow-2xl max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden text-right animate-scaleUp">
            
            <div className="p-5 sm:p-6 bg-stone-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Compass className="w-6 h-6 text-amber-400" />
                <div>
                  <h2 className="text-lg sm:text-xl font-extrabold">
                    המצפן שלי {userProfile.nickname ? `— ${userProfile.nickname}` : ''}
                  </h2>
                  <p className="text-xs text-stone-300">תמונת המצב האישית המתעדכנת לאורך המסע</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowProfileModal(false)}
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
              >
                ✕
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-2">
                  <h3 className="font-extrabold text-teal-800">⚡ מה שמטעין אותי באנרגיה</h3>
                  {energyMap.energizes.length > 0 ? (
                    <ul className="space-y-1 text-xs text-stone-700">
                      {energyMap.energizes.map(id => {
                        const act = ENERGY_ACTIVITIES.find(a => a.id === id);
                        return act ? <li key={id}>• {act.label}</li> : null;
                      })}
                    </ul>
                  ) : <p className="text-xs text-stone-400">טרם סומנו פעילויות מטעינות בפרק 2</p>}
                </div>

                <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-2">
                  <h3 className="font-extrabold text-amber-700">⭐ החוזקות המובילות שלי</h3>
                  {sortedSelectedStrengths.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {sortedSelectedStrengths.slice(0, 6).map(s => (
                        <span key={s.id} className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-xs font-bold text-amber-950">
                          {s.label} ({s.score}/10)
                        </span>
                      ))}
                    </div>
                  ) : <p className="text-xs text-stone-400">טרם דורגו חוזקות בפרק 2</p>}
                  {othersStrengthsFeedback && (
                    <p className="text-xs text-stone-600 pt-1 border-t border-stone-100">
                      <strong>מבט מבחוץ:</strong> "{othersStrengthsFeedback}"
                    </p>
                  )}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-2">
                <h3 className="font-extrabold text-stone-900">⚓ עוגני הקריירה שלי (מודל שיין)</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedScheinAnchors.map(id => {
                    const anc = EDGAR_SCHEIN_ANCHORS.find(a => a.id === id);
                    return anc ? (
                      <span key={id} className="px-3 py-1.5 rounded-xl bg-teal-50 border border-teal-200 text-xs font-bold text-teal-900">
                        {anc.icon} {anc.title}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-2">
                <h3 className="font-extrabold text-violet-800">🧭 כיוונים מקצועיים שנשמרו לבדיקה</h3>
                {bookmarkedClusters.length > 0 ? (
                  <div className="space-y-2">
                    {CAREER_CLUSTERS.filter(c => bookmarkedClusters.includes(c.id)).map(c => (
                      <div key={c.id} className="p-3 rounded-xl bg-violet-50/50 border border-violet-200">
                        <div className="font-bold text-xs text-violet-950">{c.title}</div>
                        {clusterNotes[c.id] && <div className="text-xs text-stone-600 mt-0.5">הערה: {clusterNotes[c.id]}</div>}
                      </div>
                    ))}
                  </div>
                ) : <p className="text-xs text-stone-400">עדיין לא נבחרו כיוונים בפרק 4</p>}
              </div>

              {(turningPointReflection || myCommitment) && (
                <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                  <h3 className="font-extrabold text-emerald-900">🌱 תובנת המפתח והצעד הבא</h3>
                  {turningPointReflection && <p className="text-xs text-stone-800"><strong>התובנה שלי:</strong> {turningPointReflection}</p>}
                  {myCommitment && <p className="text-xs text-emerald-900 font-bold"><strong>ההתחייבות לשבוע הקרוב:</strong> {myCommitment}</p>}
                </div>
              )}

            </div>

            <div className="p-4 bg-white border-t border-stone-200 flex items-center justify-between">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-50 text-xs font-bold flex items-center gap-1.5"
              >
                <Printer className="w-4 h-4" />
                <span>הדפסה / שמירה כ-PDF</span>
              </button>
              <button
                type="button"
                onClick={() => setShowProfileModal(false)}
                className="px-5 py-2 rounded-xl bg-stone-900 text-white text-xs font-bold hover:bg-stone-800"
              >
                סגור
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* PILOT MANAGEMENT & FEEDBACK MODAL */}
      {/* ======================================================== */}
      {showPilotModal && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-stone-300 shadow-2xl max-w-md w-full p-6 space-y-5 text-right animate-scaleUp">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="font-extrabold text-base text-stone-900 flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-emerald-600" />
                <span>ניהול משתתף פיילוט ומשוב</span>
              </h3>
              <button type="button" onClick={() => setShowPilotModal(false)} className="text-stone-400 hover:text-stone-700">✕</button>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-stone-700">בחירת מזהה משתתף (לשמירה נפרדת במכשיר):</label>
              <select
                value={currentPilotId}
                onChange={(e) => setCurrentPilotId(e.target.value)}
                className="w-full p-2.5 text-xs rounded-xl border border-stone-300 bg-stone-50 font-bold"
              >
                {Array.from({ length: 20 }, (_, i) => `pilot_${String(i + 1).padStart(2, '0')}`).map(pid => (
                  <option key={pid} value={pid}>{pid}</option>
                ))}
              </select>
            </div>

            <form onSubmit={submitPilotFeedback} className="space-y-3 pt-2 border-t border-stone-200">
              <label className="block text-xs font-bold text-stone-800">איך החוויה שלך עם המצפן עד עכשיו? (1–5)</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(num => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setPilotFeedbackRating(num)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                      pilotFeedbackRating === num ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-stone-50 border-stone-200 text-stone-700'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
              <textarea
                rows="3"
                value={pilotFeedbackText}
                onChange={(e) => setPilotFeedbackText(e.target.value)}
                placeholder="הערות, הצעות לשיפור או תובנות מהשימוש..."
                className="w-full p-3 text-xs rounded-xl border border-stone-300 bg-stone-50"
              />
              {feedbackSentMessage && (
                <div className="text-xs font-bold text-emerald-700">✓ תודה! המשוב נשמר בהצלחה.</div>
              )}
              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={exportPilotDataJson}
                  className="px-3 py-2 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-50 text-xs font-bold flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>ייצוא נתונים (JSON)</span>
                </button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-stone-900 text-white text-xs font-bold hover:bg-stone-800">
                  שמור משוב
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* INSPIRATION LIBRARY & BIBLIOGRAPHY MODAL */}
      {/* ======================================================== */}
      {showLibraryModal && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-[#FAF9F6] rounded-3xl border border-stone-300 shadow-2xl max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden text-right animate-scaleUp">
            
            <div className="p-5 sm:p-6 bg-white border-b border-stone-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-stone-900">
                    ארון הספרים, הפודקאסטים וההשראה
                  </h2>
                  <p className="text-xs text-stone-500">
                    הספרים, השיטות והתכנים שבנו את התפיסה מאחורי "המצפן" — להעמקה נוספת בקצב שלך
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowLibraryModal(false)}
                className="w-9 h-9 rounded-xl border border-stone-200 flex items-center justify-center text-stone-500 hover:bg-stone-100 transition"
              >
                ✕
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
              <div className="space-y-3">
                <h3 className="text-sm font-extrabold text-stone-900 flex items-center gap-2">
                  <span>📚</span>
                  <span>ביבליוגרפיה והמלצות קריאה:</span>
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {BIBLIOGRAPHY_AND_MEDIA.books.map((book, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="font-bold text-sm text-stone-900">{book.title}</h4>
                          <span className="text-xs font-semibold text-stone-500">מאת: {book.author}</span>
                        </div>
                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
                          {book.tag}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed pt-1">
                        {book.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-stone-200">
                <h3 className="text-sm font-extrabold text-stone-900 flex items-center gap-2">
                  <span>🎧</span>
                  <span>פודקאסטים מומלצים להאזנה בדרך:</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BIBLIOGRAPHY_AND_MEDIA.podcasts.map((pod, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-1">
                      <h4 className="font-bold text-xs sm:text-sm text-stone-900">{pod.title}</h4>
                      <span className="text-[11px] font-semibold text-teal-700 block">{pod.host}</span>
                      <p className="text-xs text-stone-600 leading-relaxed pt-1">{pod.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 bg-white border-t border-stone-200 flex items-center justify-between">
              <span className="text-xs text-stone-400">המלצות אלו הן בגדר העשרה ובונוס בלבד</span>
              <button
                type="button"
                onClick={() => setShowLibraryModal(false)}
                className="px-5 py-2 rounded-xl bg-stone-900 text-white text-xs font-bold hover:bg-stone-800 transition"
              >
                סגור
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* RESET & DEMO CONFIRMATION MODAL */}
      {/* ======================================================== */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-stone-300 shadow-xl max-w-sm w-full p-6 space-y-4 text-right">
            <h3 className="font-bold text-base text-stone-900">אפשרויות איפוס ובדיקה</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              ניתן לאפס את כל השדות לנקודת ההתחלה, לחזור למסך הפתיחה, או לערוך את הרקע האישי.
            </p>

            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowResetConfirm(false);
                  handleViewChange('welcome');
                }}
                className="w-full py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold transition flex items-center justify-center gap-1.5 border border-stone-300"
              >
                <span>חזרה למסך הפתיחה (Welcome)</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  localStorage.removeItem(storageKey);
                  window.location.reload();
                }}
                className="w-full py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition border border-rose-200"
              >
                איפוס מלא של כל הנתונים
              </button>
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="w-full py-2 rounded-xl border border-stone-200 text-stone-600 text-xs font-medium hover:bg-stone-50 transition"
              >
                ביטול
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}