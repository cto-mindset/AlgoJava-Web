export type TopicIconName =
  | "rocket"
  | "letter-t"
  | "cube"
  | "layers"
  | "hash"
  | "binary-tree"
  | "arrows-sort"
  | "search"
  | "refresh"
  | "chart-bar"
  | "link"
  | "network"
  | "pyramid";

export interface TopicOverview {
  id: string;
  order: number;
  icon: TopicIconName;
  accentColor: string;
  totalProblems: number;
  easyCount: number;
  mediumCount: number;
  hardCount: number;
  isNew?: boolean;
  typeChip?: string;
  en: {
    name: string;
    description: string;
  };
  uz: {
    name: string;
    description: string;
  };
}

export const CURRICULUM_TOPICS: readonly TopicOverview[] = [
  {
    id: "fundamentals",
    order: 1,
    icon: "rocket",
    accentColor: "#10b981",
    totalProblems: 35,
    easyCount: 14,
    mediumCount: 13,
    hardCount: 8,
    en: {
      name: "Java Fundamentals",
      description: "Arithmetic, conditionals, loops, and numeric reasoning",
    },
    uz: {
      name: "Java asoslari",
      description: "Arifmetika, shart operatorlari, sikllar va sonli mantiq",
    },
  },
  {
    id: "strings",
    order: 2,
    icon: "letter-t",
    accentColor: "#38bdf8",
    totalProblems: 35,
    easyCount: 12,
    mediumCount: 14,
    hardCount: 9,
    en: {
      name: "Strings & Text",
      description: "Character analysis, parsing, formatting, and text algorithms",
    },
    uz: {
      name: "Satrlar va matn",
      description: "Belgilarni tahlil qilish, parsing, formatlash va matn algoritmlari",
    },
  },
  {
    id: "arrays",
    order: 3,
    icon: "cube",
    accentColor: "#8b5cf6",
    totalProblems: 35,
    easyCount: 12,
    mediumCount: 14,
    hardCount: 9,
    en: {
      name: "Arrays & Prefix Sums",
      description: "Array traversal, prefix sums, subarrays, and in-place transforms",
    },
    uz: {
      name: "Massivlar va prefiks yig'indilar",
      description: "Massiv bo'ylab yurish, prefiks yig'indilar, qism-massivlar va joyida o'zgartirishlar",
    },
  },
  {
    id: "two-pointers",
    order: 4,
    icon: "layers",
    accentColor: "#f59e0b",
    totalProblems: 30,
    easyCount: 10,
    mediumCount: 12,
    hardCount: 8,
    en: {
      name: "Two Pointers & Window",
      description: "Sliding windows, opposite pointers, and linear-time scans",
    },
    uz: {
      name: "Ikki ko'rsatkich va Oyna",
      description: "Sirpanuvchi oynalar, qarama-qarshi ko'rsatkichlar va chiziqli vaqtda ko'zdan kechirish",
    },
  },
  {
    id: "hashing",
    order: 5,
    icon: "hash",
    accentColor: "#ec4899",
    totalProblems: 35,
    easyCount: 12,
    mediumCount: 14,
    hardCount: 9,
    en: {
      name: "Hashing & Counting",
      description: "Frequency maps, sets, grouping, and O(1) lookup patterns",
    },
    uz: {
      name: "Xeshlash va sanash",
      description: "Chastota xaritalari, to'plamlar, guruhlash va O(1) qidiruv usullari",
    },
  },
  {
    id: "stacks-queues",
    order: 6,
    icon: "binary-tree",
    accentColor: "#14b8a6",
    totalProblems: 30,
    easyCount: 10,
    mediumCount: 12,
    hardCount: 8,
    en: {
      name: "Stacks & Queues",
      description: "Balanced tokens, expression evaluation, monotonic stacks, and queues",
    },
    uz: {
      name: "Steklar va navbatlar",
      description: "Muvozanatlangan tokenlar, ifodalarni tahlil qilish, monoton steklar va navbatlar",
    },
  },
  {
    id: "sorting-greedy",
    order: 7,
    icon: "arrows-sort",
    accentColor: "#f97316",
    totalProblems: 30,
    easyCount: 10,
    mediumCount: 12,
    hardCount: 8,
    en: {
      name: "Sorting & Greedy",
      description: "Custom ordering, interval scheduling, and greedy optimization",
    },
    uz: {
      name: "Saralash va ochko'z algoritmlar",
      description: "Maxsus tartiblash, intervallarni rejalashtirish va ochko'z optimallashtirish",
    },
  },
  {
    id: "binary-search",
    order: 8,
    icon: "search",
    accentColor: "#6366f1",
    totalProblems: 30,
    easyCount: 10,
    mediumCount: 12,
    hardCount: 8,
    en: {
      name: "Binary Search",
      description: "Logarithmic search on sorted arrays and monotonic answer spaces",
    },
    uz: {
      name: "Ikkilik qidiruv",
      description: "Saralangan massivlar va monoton javob fazolarida logarifmik qidiruv",
    },
  },
  {
    id: "recursion",
    order: 9,
    icon: "refresh",
    accentColor: "#a855f7",
    totalProblems: 30,
    easyCount: 10,
    mediumCount: 12,
    hardCount: 8,
    en: {
      name: "Recursion & Backtracking",
      description: "Recursive decomposition, divide-and-conquer, and combinatorial search",
    },
    uz: {
      name: "Rekursiya va Backtracking",
      description: "Rekursiv dekompozitsiya, bo'lib tashla va hukmronlik qil va kombinatorik qidiruv",
    },
  },
  {
    id: "dynamic-programming",
    order: 10,
    icon: "chart-bar",
    accentColor: "#ef4444",
    totalProblems: 30,
    easyCount: 10,
    mediumCount: 12,
    hardCount: 8,
    en: {
      name: "Dynamic Programming",
      description: "State transitions, optimization, knapsack, and sequence DP",
    },
    uz: {
      name: "Dinamik dasturlash",
      description: "Holat o'tishlari, optimallashtirish, ryukzak masalasi va ketma-ketlik DP",
    },
  },
  {
    id: "linked-lists",
    order: 11,
    icon: "link",
    accentColor: "#ec4899",
    totalProblems: 20,
    easyCount: 7,
    mediumCount: 9,
    hardCount: 4,
    isNew: true,
    typeChip: "ListNode",
    en: {
      name: "Linked Lists",
      description: "Pointer manipulation, reversal, fast-slow pointers, and list merging",
    },
    uz: {
      name: "Bog'langan ro'yxatlar",
      description: "Ko'rsatkichlar bilan ishlash, teskarisiga o'girish, tez-sekin ko'rsatkichlar va ro'yxatlarni birlashtirish",
    },
  },
  {
    id: "trees",
    order: 12,
    icon: "binary-tree",
    accentColor: "#22c55e",
    totalProblems: 20,
    easyCount: 7,
    mediumCount: 9,
    hardCount: 4,
    isNew: true,
    typeChip: "TreeNode",
    en: {
      name: "Binary Trees & BST",
      description: "Tree traversals, recursion, BST invariants, paths, and structural transforms",
    },
    uz: {
      name: "Binar daraxtlar va BST",
      description: "Daraxtni aylanib o'tish, rekursiya, BST invariantlari, yo'llar va strukturaviy o'zgartirishlar",
    },
  },
  {
    id: "graphs",
    order: 13,
    icon: "network",
    accentColor: "#6366f1",
    totalProblems: 20,
    easyCount: 7,
    mediumCount: 9,
    hardCount: 4,
    isNew: true,
    typeChip: "int[][]",
    en: {
      name: "Graphs & Shortest Paths",
      description: "BFS, DFS, grids, topological sort, union-find, and Dijkstra shortest paths",
    },
    uz: {
      name: "Graflar va eng qisqa yo'llar",
      description: "BFS, DFS, to'rlar (grid), topologik saralash, Union-Find va Dijkstra eng qisqa yo'l algoritmlari",
    },
  },
  {
    id: "heaps",
    order: 14,
    icon: "pyramid",
    accentColor: "#f43f5e",
    totalProblems: 20,
    easyCount: 7,
    mediumCount: 9,
    hardCount: 4,
    isNew: true,
    typeChip: "PriorityQueue",
    en: {
      name: "Heaps & Priority Queues",
      description: "Top-K selection, greedy scheduling, k-way merge, and two-heap streaming",
    },
    uz: {
      name: "Uyumlar va ustuvorlik navbatlari",
      description: "Top-K tanlash, ochko'z rejalashtirish, k-tomonlama birlashtirish va ikki uyumli oqimli qayta ishlash",
    },
  },
];
