export type SkillGroup = 'All' | 'Languages' | 'Frameworks' | 'Tools' | 'Core CS';

export interface SkillKey {
  id: string;
  label: string;
  short: string;
  group: Exclude<SkillGroup, 'All'>;
  context: string;
  usedIn: string;
}

export const SKILL_GROUPS: SkillGroup[] = ['All', 'Languages', 'Frameworks', 'Tools', 'Core CS'];

export const SKILL_KEYS: SkillKey[] = [
  {
    id: 'python',
    label: 'Python',
    short: 'Py',
    group: 'Languages',
    context: 'Scripting, data handling, and IIT Madras Python Programming Workshop certification.',
    usedIn: 'Data workflows & prototyping',
  },
  {
    id: 'java',
    label: 'Java',
    short: 'Jv',
    group: 'Languages',
    context: 'Object-oriented back-end logic powering timetable conflict checks and attendance tracking.',
    usedIn: 'Automated Management Systems',
  },
  {
    id: 'cpp',
    label: 'C++',
    short: 'C+',
    group: 'Languages',
    context: 'Competitive programming and algorithmic problem solving (TCS CodeVita Season 13).',
    usedIn: 'DSA & Coding Challenges',
  },
  {
    id: 'c',
    label: 'C',
    short: 'C',
    group: 'Languages',
    context: 'Custom Doubly Linked Lists and Stack memory models for instant pointer-based Undo/Redo.',
    usedIn: 'Image History Viewer Engine',
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    short: 'JS',
    group: 'Languages',
    context: 'Interactive UI logic, client-side state, and responsive web applications.',
    usedIn: 'Web & React Projects',
  },
  {
    id: 'html5',
    label: 'HTML5',
    short: 'HT',
    group: 'Languages',
    context: 'Semantic, accessible markup structure for modern browser applications.',
    usedIn: 'Web Interfaces',
  },
  {
    id: 'css3',
    label: 'CSS3',
    short: 'CS',
    group: 'Languages',
    context: 'Responsive grid layouts, clean typography scales, and hardware-accelerated motion.',
    usedIn: 'Web Interfaces',
  },
  {
    id: 'sql',
    label: 'SQL',
    short: 'SQ',
    group: 'Languages',
    context: 'Normalized relational schema queries and constraint-safe institutional records.',
    usedIn: 'Automated Management Systems',
  },
  {
    id: 'react',
    label: 'React.js',
    short: 'Re',
    group: 'Frameworks',
    context: 'Component-driven interactive frontends, custom hooks, and fluid UI transitions.',
    usedIn: 'Interactive Web Apps',
  },
  {
    id: 'numpy',
    label: 'NumPy',
    short: 'Np',
    group: 'Frameworks',
    context: 'Fast numerical arrays and foundational Python scientific computation.',
    usedIn: 'Python Data Practice',
  },
  {
    id: 'pandas',
    label: 'Pandas',
    short: 'Pd',
    group: 'Frameworks',
    context: 'Structured tabular data exploration, cleaning, and analysis.',
    usedIn: 'Python Data Practice',
  },
  {
    id: 'mysql',
    label: 'MySQL',
    short: 'DB',
    group: 'Tools',
    context: 'Relational database design eliminating timetable collision bottlenecks.',
    usedIn: 'Automated Management Systems',
  },
  {
    id: 'git',
    label: 'Git',
    short: 'Gt',
    group: 'Tools',
    context: 'Version control, branching, and team collaboration across hackathons.',
    usedIn: 'All Software Projects',
  },
  {
    id: 'github',
    label: 'GitHub',
    short: 'GH',
    group: 'Tools',
    context: 'Repository hosting, pull requests, and GitHub Copilot Fundamentals certified.',
    usedIn: 'github.com/Thirukumaran-007',
  },
  {
    id: 'vscode',
    label: 'VS Code',
    short: 'VS',
    group: 'Tools',
    context: 'Primary editor for C, Java, Python, SQL, and React prototyping.',
    usedIn: 'Daily Workflow',
  },
  {
    id: 'mobile',
    label: 'Mobile App Dev',
    short: 'Mb',
    group: 'Core CS',
    context: 'Cross-platform mobile UIs and mentoring peers via Mobile App Development Club (ISTE).',
    usedIn: 'Aegis & Club Workshops',
  },
  {
    id: 'dsa',
    label: 'Data Structures & Algo',
    short: 'DS',
    group: 'Core CS',
    context: 'Doubly Linked Lists, Stacks, complexity analysis, and debugging competitions.',
    usedIn: 'Image History Viewer Engine',
  },
  {
    id: 'dbms',
    label: 'DBMS',
    short: 'DM',
    group: 'Core CS',
    context: 'Normalization, keys, relationships, and collision-free schema planning.',
    usedIn: 'Automated Management Systems',
  },
  {
    id: 'os',
    label: 'Operating Systems',
    short: 'OS',
    group: 'Core CS',
    context: 'Memory fundamentals, process scheduling concepts, and low-level C awareness.',
    usedIn: 'Core IT Coursework',
  },
  {
    id: 'iot',
    label: 'IoT Prototyping',
    short: 'Io',
    group: 'Core CS',
    context: 'Hardware sensor integration for real-time climatic risk alerting; Fabriquathon ’26 1st Prize.',
    usedIn: 'Aegis — Climate Emergency Helper',
  },
];
