export const CATEGORIES = [
  { id: 'aptitude', name: 'Aptitude', icon: 'Calculator', color: 'bg-blue-500' },
  { id: 'reasoning', name: 'Reasoning', icon: 'BrainCircuit', color: 'bg-purple-500' },
  { id: 'verbal', name: 'Verbal', icon: 'Languages', color: 'bg-green-500' },
  { id: 'gk', name: 'General Knowledge', icon: 'Globe', color: 'bg-orange-500' },
  { id: 'mock-tests', name: 'Mock Tests', icon: 'ClipboardCheck', color: 'bg-red-500' },
  { id: 'previous-papers', name: 'Previous Papers', icon: 'FileText', color: 'bg-indigo-500' }
] as const;

export const TOPICS = {
  aptitude: [
    { id: 'percentages', name: 'Percentages', difficulty: 'Easy' },
    { id: 'profit-loss', name: 'Profit and Loss', difficulty: 'Medium' },
    { id: 'simple-interest', name: 'Simple Interest', difficulty: 'Easy' },
    { id: 'time-work', name: 'Time and Work', difficulty: 'Medium' },
    { id: 'time-speed-distance', name: 'Time, Speed and Distance', difficulty: 'Hard' }
  ],
  reasoning: [
    { id: 'blood-relations', name: 'Blood Relations', difficulty: 'Medium' },
    { id: 'coding-decoding', name: 'Coding-Decoding', difficulty: 'Easy' },
    { id: 'syllogism', name: 'Syllogism', difficulty: 'Hard' },
    { id: 'number-series', name: 'Number Series', difficulty: 'Medium' }
  ],
  verbal: [
    { id: 'grammar', name: 'Grammar', difficulty: 'Medium' },
    { id: 'synonyms', name: 'Synonyms & Antonyms', difficulty: 'Easy' },
    { id: 'reading-comprehension', name: 'Reading Comprehension', difficulty: 'Hard' }
  ],
  gk: [
    { id: 'indian-history', name: 'Indian History', difficulty: 'Medium' },
    { id: 'geography', name: 'Geography', difficulty: 'Easy' },
    { id: 'current-affairs', name: 'Current Affairs', difficulty: 'Medium' }
  ]
};

export const MOTIVATIONAL_QUOTES = [
  "Success is the sum of small efforts, repeated day in and day out.",
  "Your limitation—it's only your imagination.",
  "Push yourself, because no one else is going to do it for you.",
  "Sometimes later becomes never. Do it now.",
  "Great things never come from comfort zones.",
  "Dream it. Wish it. Do it."
];
