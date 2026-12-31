export interface ChangelogEntry {
  version: string;
  tag: string;
  date: string;
  channel: "stable" | "alpha" | "beta" | "rc";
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
    version: "1.5.0",
    tag: "v1.5.0",
    date: "2027-01-01",
    channel: "stable",
    releaseUrl: "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.5.0",
    en: {
      summary:
        "Major studio release expanding the offline curriculum to 400 original Java problems across 14 tracks (2,440 tests), adding 4 Curated Study Plans, extending the local Java runner to 10 types (int[][], ListNode, TreeNode) with cycle guards, unveiling a redesigned orbital splash screen and glowing 14-day telemetry chart, and hardening Windows/Microsoft Store JDK reliability.",
      highlights: [
        "400 Original Java Problems Across 14 Tracks (2,440 Test Cases): Added +80 brand-new challenges across Linked Lists, Binary Trees & BST, Graphs & Shortest Paths, and Heaps & Priority Queues with 100% English and Latin Uzbek catalog parity.",
        "10-Type Local Java Runner with Cycle & Size Guards: Extended local execution from 7 to 10 Java types by adding int[][] matrices/edges, ListNode linked lists, and TreeNode level-order binary trees, with 10,000-node cycle checks that fail only the affected test case cleanly.",
        "4 Curated Study Plans: Follow Java Fundamentals Bootcamp (30), Core Data Structures (40), Interview Top 75 (75), and Graphs & DP Mastery (35) with live completion counts derived directly from your private local progress.",
        "Redesigned Orbital Splash Screen, Telemetry Chart & Studio UI Polish: Frameless borderless-overlay orbital splash screen, glowing 14-day telemetry area chart, Easy/Medium/Hard mastery breakdown, instant problem sorting & inline bookmarking, sliding solver tabs, collapsible sidebar with live mastery progress, and upgraded Reset & License dialogs.",
        "Windows & Microsoft Store JDK Reliability: Strips raw Windows verbatim path prefixes, extends cold-start JDK detection to 15s for antivirus-scanned environments, adds retry-hardened rollback-safe 1-Click Temurin 21 installation for deep Store folders, and surfaces persistent runtime diagnostics with one-click Copy Diagnostics.",
        "Cross-Platform Verification & Distribution Automation: Added automated end-to-end Java execution smoke checks across all 10 types, Scratchpad stdin, and safety screening, alongside Windows winget manifest automation and updated Linux Snap & Microsoft Store metadata.",
      ],
    },
    uz: {
      summary:
        "Oflayn o'quv dasturini 14 mavzudagi 400 ta original Java masalaga (2,440 ta test) kengaytiruvchi, 4 ta tayyor o'quv rejasini, 10 ta Java tipini (int[][], ListNode, TreeNode) sikl himoyasi bilan, yangi orbital splash ekran va 14 kunlik telemetry grafigini hamda Windows/Microsoft Store JDK ishonchliligini taqdim etuvchi yirik reliz.",
      highlights: [
        "14 mavzudagi 400 ta original Java masala (2,440 ta test): Bog'langan ro'yxatlar, Binar daraxtlar va BST, Graflar va eng qisqa yo'llar hamda Uyumlar va ustuvorlik navbatlari bo'yicha +80 ta yangi masala — to'liq Ingliz va lotin O'zbek tillarida.",
        "10 tipli lokal Java ijrochisi va sikl himoyasi: int[][], ListNode va TreeNode tiplari qo'shildi; 10,000 tugunli sikl va hajm nazorati butun testlar to'plamini to'xtatmasdan faqat muammoli testni aniq xato bilan ajratadi.",
        "4 ta tayyor o'quv rejasi: Java asoslari butkempi (30), Asosiy ma'lumotlar tuzilmalari (40), Intervyu Top 75 (75) va Graflar va DP mahorati (35) — bajarilish foizi shaxsiy lokal tarixingizdan jonli hisoblanadi.",
        "Yangi orbital splash ekran, telemetry grafik va studiya dizayni: Chegarasiz editorial splash ekran, 14 kunlik yorqin chiziqli faollik grafigi, Oson/O'rta/Qiyin kesimidagi tahlil, tezkor saralash va saqlash, silliq solver tablari, jonli progressli sidebar hamda yangilangan Reset va Litsenziya oynalari.",
        "Windows va Microsoft Store JDK barqarorligi: Xom Windows yo'l prefikslarini tozalash, antivirusli tizimlar uchun 15 soniyali aniqlash, uzoq Store papkalari uchun xavfsiz qayta urinish va rollback mexanizmli 1-Click Temurin 21 o'rnatuvchi hamda bir klikda nusxalanadigan diagnostika paneli.",
        "Kross-platforma tekshiruvi va tarqatish avtomatizatsiyasi: Barcha 10 ta Java tipi, Scratchpad stdin va xavfsizlik filtrini tekshiruvchi avtomatik testlar, Windows winget manifest generatori hamda yangilangan Snap va Microsoft Store metama'lumotlari.",
      ],
    },
  },
  {
    version: "1.4.5",
    tag: "v1.4.5",
    date: "2026-12-18",
    channel: "stable",
    releaseUrl: "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.4.5",
    en: {
      summary:
        "Major desktop release delivering IDE-grade type-aware Java autocomplete & postfix templates, an offline Java Scratchpad playground, Submission History & Code Compare, Smart Progress Backup & Restore, real-time inline compiler diagnostics, and multi-layer Rust execution protection.",
      highlights: [
        "IDE-Grade Type-Aware Java Autocomplete & Postfix Templates: Context-aware dot completions tailored to exact variable and expression types (arrays, String, StringBuilder, List, Map, TreeMap, Set, TreeSet, PriorityQueue, ArrayDeque, Scanner, Stream/IntStream, Optional, BigInteger, Pattern/Matcher, System.out), chained & var inference, element access resolution, local helper methods (this.), record accessors, new constructors, postfix expansions (nums.fori, s.sout, obj.nn, obj.null, res.return), and DSA templates with Tab acceptance.",
        "Java Scratchpad (Main.java Playground): Dedicated offline workspace for standalone Java programs with starter templates (Arrays & Print, Scanner stdin, Frequency Map), automatic standard utility imports, optional standard input, live inline diagnostics, formatting, and output copying.",
        "Submission History & Line-by-Line Code Compare: Inspect past submissions with a unified line diff against your current editor code, another submission, or a revealed reference solution, alongside error logs and one-click code restore.",
        "Smart Progress Backup & Restore: Preview backup contents (export date, solved count, personal notes, and submissions) before importing, switch between non-destructive Smart Merge (never downgrading solves or fastest runtimes) and Replace All, and cancel Save dialogs cleanly.",
        "Real-Time Inline Compiler Diagnostics: Pinpoint syntax errors, type mismatches, and symbol details directly inside the workspace editor with exact line/column underlines, gutter indicators, and clear hover tooltips.",
        "Multi-Layer Rust Execution Protection & Hardened Security Core: Clean isolated per-run environments, token- and Unicode-escape-aware pre-compile safety screening, tighter resource bounds (defense-in-depth local guardrails, not a full OS sandbox), cross-platform process cleanup, hardened JDK archive verification, and updated native Rust security components.",
      ],
    },
    uz: {
      summary:
        "IDE darajasidagi turga asoslangan Java avtoto'ldirish va postfix shablonlari, oflayn Java Scratchpad maydoni, Yuborishlarni qator-ba-qator solishtirish, Aqlli Zaxira tiklash, real vaqtli ichki kompilyator diagnostikasi va ko'p qatlamli Rust ijro himoyasini taqdim etuvchi yirik barqaror reliz.",
      highlights: [
        "IDE darajasidagi turga asoslangan Java Avtoto'ldirish va Postfix shablonlar: O'zgaruvchi va zanjirli ifoda turini aniqlab (massivlar, String, StringBuilder, List, Map, TreeMap, Set, TreeSet, PriorityQueue, ArrayDeque, Scanner, Stream/IntStream, Optional, BigInteger, Pattern/Matcher, System.out) aniq metodlar chiqaradi; var tahlili, indeks/generik element turi, lokal metodlar (this.), record aksessorlari, new konstruktorlari hamda nums.fori / s.sout / obj.nn kabi postfix shablonlari bilan jihozlangan.",
        "Java Scratchpad (Main.java maydoni): Alohida masalaga bog'lanmagan mustaqil Java tajribalari uchun tayyor shablonlar, avtomatik standart importlar, ixtiyoriy stdin (Scanner(System.in)) kiritish, jonli xato chizish va natijani nusxalash imkoniyati.",
        "Yuborishlar tarixi va Kodni solishtirish: Oldingi yuborilgan yechimlarni muharrirdagi joriy kod, boshqa urinish yoki ochilgan namunaviy yechim bilan qator-ba-qator diff rejimida solishtirish va bir klikda muharrirga qaytarish.",
        "Aqlli Progress Zaxirasi (Smart Backup & Restore): Importdan oldin zaxira tarkibini (eksport sanasi, yechilgan masalalar, qaydlar va urinishlar soni) ko'rish, yechilgan holatni pasaytirmaydigan Aqlli birlashtirish (Smart Merge) yoki To'liq almashtirish rejimini tanlash.",
        "Real vaqtli ichki kompilyator diagnostikasi: Sintaksis va tip xatolarini aniq satr, ustun va symbol tafsilotlari bilan kod muharririning o'zida to'g'ridan-to'g'ri ko'rsatish.",
        "Ko'p qatlamli Rust ijro himoyasi va xavfsizlik yadrosi: Har bir ishga tushirish uchun ajratilgan muhit, kompilyatsiyadan oldingi xavfsizlik tekshiruvi, kuchaytirilgan resurs cheklovlari, barcha tizimlarda jarayonlar daraxtini toza to'xtatish, mustahkamlangan JDK arxiv tekshiruvi va yangilangan nativ Rust xavfsizlik komponentlari.",
      ],
    },
  },
  {
    version: "1.4.5-rc.1",
    tag: "v1.4.5-rc.1",
    date: "2026-12-06",
    channel: "rc",
    releaseUrl: "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.4.5-rc.1",
    en: {
      summary:
        "Release Candidate introducing multi-layer Rust execution protection, isolated runtime environments, pre-compile code safety screening, and hardened core security components.",
      highlights: [
        "Multi-Layer Local Execution Protection: Isolated runtime environments now shield your computer's personal variables and directories during every Java run.",
        "Pre-Compile Code Safety Screening: Automatically detects and blocks unsafe system, filesystem, network, and background process calls before compilation — with instant inline editor diagnostics.",
        "Enhanced Runtime Resource Guardrails: Tighter memory, CPU, and workspace boundaries alongside cross-platform process-tree termination keep practice sessions fast, clean, and reliable.",
        "Hardened Rust Security Core: Upgraded core Rust security and local database components to resolve upstream advisories ahead of the next verified stable release.",
      ],
    },
    uz: {
      summary:
        "Ko'p qatlamli Rust ijro himoyasi, ajratilgan ishchi muhit, kompilyatsiyadan oldingi xavfsizlik tekshiruvi va mustahkamlangan asosiy xavfsizlik komponentlarini taqdim etuvchi Reliz Nomzodi.",
      highlights: [
        "Ko'p qatlamli lokal ijro himoyasi: Har bir Java dasturi ishga tushirilganda ajratilgan muhit kompyuteringizning shaxsiy o'zgaruvchilari va papkalarini himoya qiladi.",
        "Kompilyatsiyadan oldingi xavfsizlik tekshiruvi: Xavfli tizim, fayl tizimi, tarmoq va fon jarayoni chaqiruvlarini kompilyatsiyadan avval aniqlab bloklaydi hamda kod muharririda aniq ko'rsatadi.",
        "Kuchaytirilgan resurs cheklovlari: Xotira, protsessor va vaqtinchalik ishchi muhit chegaralari hamda barcha operatsion tizimlarda jarayonlar daraxtini to'liq to'xtatish mexanizmi barqarorlikni oshiradi.",
        "Mustahkamlangan Rust xavfsizlik yadrosi: Barqaror reliz oldidan asosiy Rust xavfsizlik va lokal baza komponentlari eng so'nggi himoya darajasiga yangilandi.",
      ],
    },
  },
  {
    version: "1.4.2-beta",
    tag: "v1.4.2-beta",
    date: "2026-12-06",
    channel: "beta",
    releaseUrl: "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.4.2-beta",
    en: {
      summary:
        "Real-time inline Java compiler linting with precision diagnostics and a strengthened Rust security architecture.",
      highlights: [
        "Real-Time Inline Compiler Linting: Instantly spot syntax and type errors directly inside the code editor with precision error underlines, gutter markers, and clear hover diagnostics — before you even inspect the console.",
        "Exact Column & Symbol Pinpointing: Enhanced local compiler analysis now identifies exact error columns and missing symbol details for faster debugging.",
        "Hardened Rust Security Architecture: Reinforced our native Rust runtime core with stricter archive integrity enforcement, safer local setup validation, and security-hardened core engine components.",
        "Preview Release Policy: This beta entry previews upcoming capabilities ahead of the next verified stable release; public desktop installers remain reserved for stable builds.",
      ],
    },
    uz: {
      summary:
        "Kod muharriri ichida real vaqtli Java kompilyator lintlash tizimi, aniq diagnostika hamda kuchaytirilgan Rust xavfsizlik arxitekturasi.",
      highlights: [
        "Real vaqtli ichki lintlash va xato belgilash: Sintaksis hamda tip xatolarini konsolga qaramasdan to'g'ridan-to'g'ri kod satrining o'zida qizil tagchiziq, satr indikatori va tushunarli izohlar bilan bir zumda ko'ring.",
        "Aniq ustun va belgi (symbol) diagnostikasi: Kuchaytirilgan lokal kompilyator tahlili endi xatoning aniq ustun o'rnini va yetishmayotgan identifikator tafsilotlarini ko'rsatadi.",
        "Kuchaytirilgan Rust xavfsizlik arxitekturasi: Nativ Rust yadrosi yanada qat'iy arxiv yaxlitligi tekshiruvlari, xavfsizroq lokal sozlash himoyasi va yangilangan xavfsizlik mexanizmlari bilan mustahkamlandi.",
        "Sinov (Beta) siyosati: Ushbu beta yozuvi yaqinlashayotgan imkoniyatlar haqida ma'lumot beradi — yuklab olish faqat to'liq tasdiqlangan barqaror relizlar uchun ochiq.",
      ],
    },
  },
  {
    version: "1.4.0",
    tag: "v1.4.0",
    date: "2026-12-06",
    channel: "stable",
    releaseUrl: "https://github.com/cto-mindset/algojava-releases/releases/tag/v1.4.0",
    en: {
      summary:
        "Expected vs. Actual color-coded output diff, per-test Debug Console (stdout), Custom Test Case runner, full post-Submit hidden test debugging, and intelligent Java autocomplete & DSA snippets.",
      highlights: [
        "Expected vs. Actual Color-Coded Diff: Element-by-element array diffs with First difference at index N callouts, character-level string diffs with whitespace fallback, and explicit \"\" display for empty strings.",
        "Per-Test Debug Console (stdout): System.out.println(...) logs are captured individually per test case with UTF-8 safe truncation (4 KB per case, 64 KB total) alongside the Console & Compiler tab.",
        "Custom Test Case Runner (Custom Input tab): Test edge cases across int, long, double, boolean, String, int[], and String[] with sample prefill, inline validation, and optional Expected Output without affecting submission history.",
        "Full Post-Submit Debugging for Hidden Tests: Clicking Submit reveals failing hidden test inputs, expected outputs, diffs, and per-test stdout while retaining the Hidden badge (Run stays sample-only).",
        "Intelligent Java Autocomplete & DSA Snippets: DSA templates (fori, forr, foreach, sout, soutf, hashmap, hashset, arraylist, arraydeque, pq, pqmax, sb, asort, freqmap, swap, bsearch), static/instance helpers (Arrays., Collections., Math., Character., Integer., Long., String., Objects., System.), comment/string-safe local identifiers, and smart indentation matching your editor preferences — plus per-test Solution isolation and Uzbek Submit preservation.",
      ],
    },
    uz: {
      summary:
        "Expected vs. Actual rangli diff, har bir test uchun alohida Debug Console (stdout), Maxsus test (Custom Input), Submit’dan keyin yashirin testlarni to'liq ko'rish va aqlli Java avtoto'ldirish va DSA snippetlari.",
      highlights: [
        "Expected vs. Actual rangli diff: Massivlarda elementma-element farq va Birinchi farq N-indeksda ko'rsatkichi, satrlarda belgima-belgi diff hamda bo'sh satrlar uchun aniq \"\" belgisi.",
        "Har bir test uchun alohida Debug Console (stdout): System.out.println(...) chiqishlari har bir test case ichida UTF-8 xavfsiz kesish (test uchun 4 KB, jami 64 KB) bilan alohida ko'rsatiladi.",
        "Maxsus test (Custom Input): int, long, double, boolean, String, int[] va String[] parametrli o'z chekka holatlaringizni namuna to'ldirish va ixtiyoriy kutilgan natija bilan urinishlar tarixiga ta'sir qilmasdan sinab ko'rish.",
        "Yuborish (Submit) dan keyin yashirin testlarni to'liq debug qilish: Hidden nishoni saqlangan holda yashirin testlarning kirish qiymati, kutilgan natijasi, diffi va stdout logi ochib ko'rsatiladi (Ishga tushirish faqat namuna testlarda qoladi).",
        "Aqlli Java avtoto'ldirish va DSA snippetlari: Tezkor shablonlar (fori, forr, foreach, sout, hashmap, pq, sb, bsearch va boshqalar), Arrays./Math./System. metodlari, izoh va satrlardan tozalangan lokal identifikatorlar, muharrir sozlamalariga mos aqlli chekinish — hamda har bir test uchun alohida Solution izolyatsiyasi va O'zbekcha Submit tilini saqlab qolish tuzatishlari.",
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
        "Daily Challenge, Spaced Repetition Review Queue & Interview Countdown Timer (15m/30m/45m) powered directly by your local attempt history.",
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
        "Fresh 100% original 320-problem Java & algorithms curriculum verified with local JDK, rich Markdown problem rendering, and seamless local storage v2 upgrade.",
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
        "Initial stable release of AlgoJava — high-performance, offline-first Java engineering studio powered by a native Rust core, precision code editor, local progress analytics, and cryptographically signed updates.",
      highlights: [
        "Native Rust JDK auto-detection and isolated javac/java compilation & test harness runner with timeouts and `-Xmx` bounds.",
        "Dedicated Java coding workspace with syntax highlighting, bracket matching, auto-save drafts, and editor shortcuts.",
        "Local progress analytics dashboard, streak tracking, achievements, JSON backup export/import, Light/Dark themes, and Ed25519 signed auto-updates.",
      ],
    },
    uz: {
      summary:
        "AlgoJava ning birinchi barqaror relizi — nativ Rust yadrosi, tezkor Java kod muharriri, lokal tahlil paneli va kriptografik imzolangan yangilanishlarga ega oflayn Java muhandislik studiyasi.",
      highlights: [
        "Kompyuterdagi JDK ni nativ Rust yordamida avtomatik aniqlash va `javac`/`java` orqali ajratilgan papkada vaqt va xotira chegarasi bilan testlash.",
        "Professional Java kod muharriri, sintaksis bo'yoqlari, qavs moslashtirish, avtomatik qoralama saqlash va tezkor tugmalar.",
        "Lokal progress statistikasi, seriyalar (streak), yutuqlar, JSON zaxira nusxa va Ed25519 imzolangan yangilanishlar.",
      ],
    },
  },
];
