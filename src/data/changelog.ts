export interface ChangelogEntry {
  version: string;
  tag: string;
  date: string;
  channel: "stable" | "alpha" | "beta";
  releaseUrl: string;
  en: {
    summary: string;
    highlights: string[];
  };
  uz: {
    summary: string;
    highlights: string[];
  };
}

export const CHANGELOG_ENTRIES: readonly ChangelogEntry[] = [
  {
    version: "1.2.0",
    tag: "v1.2.0",
    date: "2026-11-29",
    channel: "stable",
    releaseUrl: "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.2.0",
    en: {
      summary:
        "Full Uzbek & English localization across UI and all 320 problems, automatic standard Java imports, and official Linux desktop builds.",
      highlights: [
        "Full Bilingual Interface (English & O'zbekcha) with live switching in Settings across every screen, dialog, tooltip, and shortcut guide.",
        "All 10 topics and 320 Java problems translated into natural Latin Uzbek while keeping Java code, keywords, types, and Big-O expressions in English — plus bilingual search.",
        "Automatic standard Java imports (`java.util.*`, `java.util.stream.*`, `java.util.function.*`, `java.math.*`, `java.util.regex.*`) with accurate editor compiler line numbers.",
        "Official signed Linux x86_64 packages (.AppImage with signed auto-updates, .deb, and .rpm) alongside Windows NSIS and MSI installers.",
        "Complete user-facing release notes in both GitHub Releases and in-app updater notifications.",
      ],
    },
    uz: {
      summary:
        "To'liq O'zbekcha va Inglizcha interfeys hamda 320 ta masala tarjimasi, avtomatik Java standart importlari va rasmiy Linux paketlari.",
      highlights: [
        "To'liq ikki tilli interfeys (O'zbekcha & English) — Sozlamalar bo'limidan istalgan payt barcha sahifa va dialoglarni jonli o'zgartirish.",
        "Barcha 10 ta mavzu va 320 ta Java masalasi lotin o'zbek tilida (Java kodi, kalit so'zlar, tiplar va Big-O belgilar asl inglizcha ko'rinishida) + o'zbekcha/inglizcha qidiruv.",
        "Solution.java uchun avtomatik standart Java importlari (`java.util.*`, `java.util.stream.*`, `java.util.function.*`, `java.math.*`, `java.util.regex.*`) va aniq kompilyator satr raqamlari.",
        "Windows (NSIS va MSI) bilan bir qatorda Linux x86_64 uchun rasmiy imzolangan `.AppImage`, `.deb` va `.rpm` paketlari.",
        "GitHub Releases va ilova ichidagi yangilanish oynalarida to'liq reliz qaydlarini avtomatik ko'rsatish.",
      ],
    },
  },
  {
    version: "1.1.0",
    tag: "v1.1.0",
    date: "2026-11-28",
    channel: "stable",
    releaseUrl: "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.1.0",
    en: {
      summary:
        "Fresh 100% original 320-problem Java & algorithms curriculum verified with local JDK, rich Markdown problem rendering, and seamless SQLite v2 upgrade.",
      highlights: [
        "Built an original 10-topic curriculum spanning 320 problems and 1,960 automated test cases verified end-to-end against local JDK.",
        "Added full Markdown formatting for problem statements, example explanations, hints, and solution walkthroughs.",
        "Switched local catalog storage to `algojava_v2.db` for clean upgrades from v1.0.x while keeping user preferences intact.",
      ],
    },
    uz: {
      summary:
        "Lokal JDK bilan tasdiqlangan mutlaqo yangi 10 ta mavzu va 320 ta masalali o'quv katalogi, boy Markdown ko'rinishi va silliq v2 baza yangilanishi.",
      highlights: [
        "Lokal JDK yordamida barcha yechimlari va 1 960 ta testi tekshirilgan 10 ta mavzu, 320 ta original Java masalasi yaratildi.",
        "Masala shartlari, misollar, maslahatlar va yechim izohlarida to'liq Markdown (inline kodlar, ro'yxatlar) ko'rsatilishi yo'lga qo'yildi.",
        "`v1.0.x` versiyalaridan xatosiz yangilanish uchun `algojava_v2.db` ma'lumotlar bazasi joriy qilindi.",
      ],
    },
  },
  {
    version: "1.0.1",
    tag: "v1.0.1",
    date: "2026-11-27",
    channel: "stable",
    releaseUrl: "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.0.1",
    en: {
      summary:
        "Added a safe Markdown release notes viewer inside update dialogs and About AlgoJava.",
      highlights: [
        "Formatted Markdown release notes inside update notifications and Settings → About.",
        "Sanitized link schemes and raw HTML when displaying release notes.",
      ],
    },
    uz: {
      summary:
        "Yangilanish oynalari va Ilova haqida bo'limi uchun xavfsiz Markdown reliz qaydlari ko'ruvchisi qo'shildi.",
      highlights: [
        "Yangilanish xabarnomasi va Sozlamalar → Ilova haqida bo'limida chiroyli Markdown reliz qaydlarini chiqarish qo'shildi.",
        "Xavfli havolalar va xom HTML teglarni zararsizlantirish mexanizmi joriy qilindi.",
      ],
    },
  },
  {
    version: "1.0.0",
    tag: "v1.0.0",
    date: "2026-11-27",
    channel: "stable",
    releaseUrl: "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.0.0",
    en: {
      summary:
        "Initial stable release of AlgoJava — offline-first Java coding studio with Tauri 2, Rust JDK runner, CodeMirror 6, SQLite analytics, and Ed25519 updates.",
      highlights: [
        "Native Rust JDK auto-detection and isolated javac/java compilation & test harness runner with timeouts and `-Xmx` bounds.",
        "CodeMirror 6 Java workspace with syntax highlighting, bracket matching, auto-save drafts, and editor shortcuts.",
        "Local SQLite analytics dashboard, streak tracking, achievements, JSON backup export/import, Light/Dark themes, and Ed25519 signed auto-updates.",
      ],
    },
    uz: {
      summary:
        "AlgoJava ning birinchi barqaror relizi — Tauri 2, Rust JDK ijrochisi, CodeMirror 6, SQLite statistika va Ed25519 yangilanish tizimi bilan.",
      highlights: [
        "Kompyuterdagi JDK ni avtomatik aniqlash va `javac`/`java` orqali ajratilgan papkada vaqt va xotira chegarasi bilan testlash.",
        "CodeMirror 6 Java muharriri, sintaksis bo'yoqlari, qavs moslashtirish, avtomatik qoralama saqlash va tezkor tugmalar.",
        "Lokal SQLite progress statistikasi, seriyalar (streak), yutuqlar, JSON zaxira nusxa va Ed25519 imzolangan yangilanishlar.",
      ],
    },
  },
];
