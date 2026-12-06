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
    version: "1.4.0",
    tag: "v1.4.0",
    date: "2026-12-06",
    channel: "stable",
    releaseUrl: "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.4.0",
    en: {
      summary:
        "Expected vs. Actual color-coded output diff, per-test Debug Console (stdout), Custom Test Case runner, full post-Submit hidden test debugging, and CodeMirror 6 Java autocomplete & snippets.",
      highlights: [
        "Expected vs. Actual Color-Coded Diff: Element-by-element array diffs with First difference at index N callouts, character-level string diffs with whitespace fallback, and explicit \"\" display for empty strings.",
        "Per-Test Debug Console (stdout): System.out.println(...) logs are captured individually per test case with UTF-8 safe truncation (4 KB per case, 64 KB total) alongside the Console & Compiler tab.",
        "Custom Test Case Runner (Custom Input tab): Test edge cases across int, long, double, boolean, String, int[], and String[] with sample prefill, inline validation, and optional Expected Output without affecting submission history.",
        "Full Post-Submit Debugging for Hidden Tests: Clicking Submit reveals failing hidden test inputs, expected outputs, diffs, and per-test stdout while retaining the Hidden badge (Run stays sample-only).",
        "CodeMirror 6 Java Autocomplete & Snippets: DSA templates (fori, forr, foreach, sout, soutf, hashmap, hashset, arraylist, arraydeque, pq, pqmax, sb, asort, freqmap, swap, bsearch), static/instance helpers (Arrays., Collections., Math., Character., Integer., Long., String., Objects., System.), comment/string-safe local identifiers, and tabSize-aware indentation — plus per-test Solution isolation and Uzbek Submit preservation.",
      ],
    },
    uz: {
      summary:
        "Expected vs. Actual rangli diff, har bir test uchun alohida Debug Console (stdout), Maxsus test (Custom Input), Submit’dan keyin yashirin testlarni to'liq ko'rish va CodeMirror 6 Java avtoto'ldirish snippetlari.",
      highlights: [
        "Expected vs. Actual rangli diff: Massivlarda elementma-element farq va Birinchi farq N-indeksda ko'rsatkichi, satrlarda belgima-belgi diff hamda bo'sh satrlar uchun aniq \"\" belgisi.",
        "Har bir test uchun alohida Debug Console (stdout): System.out.println(...) chiqishlari har bir test case ichida UTF-8 xavfsiz kesish (test uchun 4 KB, jami 64 KB) bilan alohida ko'rsatiladi.",
        "Maxsus test (Custom Input): int, long, double, boolean, String, int[] va String[] parametrli o'z chekka holatlaringizni namuna to'ldirish va ixtiyoriy kutilgan natija bilan urinishlar tarixiga ta'sir qilmasdan sinab ko'rish.",
        "Yuborish (Submit) dan keyin yashirin testlarni to'liq debug qilish: Hidden nishoni saqlangan holda yashirin testlarning kirish qiymati, kutilgan natijasi, diffi va stdout logi ochib ko'rsatiladi (Ishga tushirish faqat namuna testlarda qoladi).",
        "CodeMirror 6 Java avtoto'ldirish va snippetlar: Tezkor shablonlar (fori, forr, foreach, sout, hashmap, pq, sb, bsearch va boshqalar), Arrays./Math./System. metodlari, izoh va satrlardan tozalangan lokal identifikatorlar, tabSize ga mos chekinish — hamda har bir test uchun alohida Solution izolyatsiyasi va O'zbekcha Submit tilini saqlab qolish tuzatishlari.",
      ],
    },
  },
  {
    version: "1.3.0",
    tag: "v1.3.0",
    date: "2026-12-02",
    channel: "stable",
    releaseUrl: "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.3.0",
    en: {
      summary:
        "1-Click Eclipse Temurin 21 LTS setup, safe Java Auto-Formatter, Daily Challenge & Spaced Repetition, Interview Timer, Carbon-Obsidian UI refresh, and Universal macOS builds.",
      highlights: [
        "1-Click Local JDK Setup: Download, SHA-256 verify, extract, and configure Eclipse Temurin 21 LTS directly inside Settings → Java Runtime (with live progress, Cancel, Remove, and safe archive cleanup).",
        "Token-Aware Java Auto-Formatter: Format on Run/Submit (toggleable in Settings) or anytime via Ctrl+Shift+F while preserving strings, text blocks, and comments verbatim.",
        "Daily Challenge, Spaced Repetition Review Queue & Interview Countdown Timer (15m/30m/45m) powered directly by your local SQLite attempt history.",
        "Carbon-Obsidian Dark Mode (#090a0f), redesigned Sidebar with Studio Dock (Ctrl+B / Alt+1), creative startup splash screen, disabled Ctrl+P print dialog, and 4 new bundled fonts (Urbanist, Space Mono, Inconsolata, Source Code Pro).",
        "Universal macOS Desktop Builds (Apple Silicon M1–M4 & Intel .dmg, ad-hoc signed with Terminal xattr -cr first-launch support) and standalone Proprietary Freeware LICENSE.",
      ],
    },
    uz: {
      summary:
        "1 bosishda Eclipse Temurin 21 LTS o'rnatish, xavfsiz Java Auto-Formatter, Kunlik masala va Spaced Repetition, Intervyu taymeri, Carbon-Obsidian dizayn va Universal macOS versiyasi.",
      highlights: [
        "1 bosishda Lokal JDK o'rnatish: Sozlamalar → Java Runtime bo'limidan Eclipse Temurin 21 LTS ni SHA-256 tekshiruvi bilan avtomatik yuklab olish va sozlash (jonli progress, Bekor qilish va O'chirish bilan).",
        "Xavfsiz Java Auto-Formatter: Run/Submit vaqtida (Sozlamalarda o'chirib-yoqiladi) yoki Ctrl+Shift+F orqali matn va izohlarga tegmasdan kodni tartibga keltirish.",
        "Kunlik masala (Daily Challenge), Takrorlash navbati (Spaced Repetition) va Masala yechish sahifasida 15/30/45 daqiqalik Intervyu taymeri.",
        "Carbon-Obsidian qorong'i mavzu (#090a0f), Studio Dock li yangi Sidebar (Ctrl+B / Alt+1), kreativ Splash Screen, Ctrl+P chop etish oynasini o'chirish va 4 ta yangi shrift (Urbanist, Space Mono, Inconsolata, Source Code Pro).",
        "Universal macOS buildlari (Apple Silicon M1–M4 va Intel uchun ad-hoc imzolangan .dmg + birinchi ishga tushirish uchun xattr -cr qo'llanmasi) hamda mustaqil LICENSE hujjati.",
      ],
    },
  },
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
