import type { PortfolioData, ProjectCategory } from '../types/portfolio';

const withBase = (assetPath: string) =>
  `${import.meta.env.BASE_URL}${assetPath.replace(/^\/+/, '')}`;

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Work',
  'Mobile & IoT',
  'Full-Stack & DB',
  'Systems & DSA',
];

export const DEFAULT_PORTFOLIO: PortfolioData = {
  profile: {
    name: 'Thirukumaran P S',
    roleLabel: 'B.Tech IT Student & Developer',
    location: 'Trichy, Tamil Nadu',
    phone: '+91 9345013394',
    email: 'thirukumaranps7654@gmail.com',
    resumeUrl: withBase('assets/aistudio/Thirukumaran_PS_Resume_62df24e9.pdf'),
    heroHeadline: 'Hi, I’m Thirukumaran. I build apps, systems & IoT tools.',
    heroLead:
      'Information Technology student focused on full-stack development, mobile apps, database design, and core data structures—turning real problems into working prototypes and hackathon builds.',
    aboutHeading: 'Learning by shipping real projects, not just studying theory.',
    aboutParagraphOne:
      'I am pursuing a B.Tech in Information Technology at M. Kumarasamy College of Engineering (Expected May 2028). Most of my work starts with a practical bottleneck—whether tracking climatic risks from hardware sensors, removing timetable clashes in SQL, or making undo/redo history feel instant in C.',
    aboutParagraphTwo:
      'I enjoy hackathons, debugging, and working across both software logic and user interfaces. Outside classes, I take on community and mentoring roles to learn alongside peers and help others build their first apps.',
    heroImage: withBase('assets/aistudio/WhatsApp_Image_2026-12-26_at_10.56.43_AM_10cbcea0.jpeg'),
    availability: 'Open to software engineering internships & hackathon teams',
    socialLinks: [
      { label: 'GitHub', href: 'https://github.com/Thirukumaran-007' },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/thirukumaran-p-s' },
    ],
    metrics: [
      { value: '1st Prize', label: 'Fabriquathon 2026 Winner' },
      { value: '3 Builds', label: 'Mobile/IoT, Java/SQL & C' },
      { value: '7.7 / 10', label: 'B.Tech IT CGPA (Up to Sem 4)' },
      { value: '2028', label: 'Expected Graduation' },
    ],
    experiences: [
      {
        period: 'Club Term',
        role: 'President — Mobile App Development Club (Powered by ISTE)',
        organization: 'M. Kumarasamy College of Engineering',
        note: 'Leading technical workshops, hackathon mentoring sessions, and hands-on app development bootcamps for fellow students during the club term.',
      },
      {
        period: 'Completed Term',
        role: 'Google Student Ambassador (GSA)',
        organization: 'Google Developer Community',
        note: 'Organized technical seminars, introduced modern cloud and developer tools, and supported peer-learning cohorts.',
      },
    ],
    education: [
      {
        period: 'Expected May 2028',
        institution: 'M. Kumarasamy College of Engineering',
        location: 'Karur, Tamil Nadu',
        degree: 'Bachelor of Technology (B.Tech) in Information Technology',
        score: 'CGPA: 7.7 / 10.0 (Up to Sem 4)',
      },
      {
        period: 'May 2024',
        institution: 'Lakshmi Matriculation Higher Secondary School',
        location: 'Tamil Nadu',
        degree: 'Higher Secondary Certificate (HSC)',
        score: 'Score: 85%',
      },
    ],
    honors: [
      {
        title: 'Winner (1st Prize) — Fabriquathon 2026',
        detail:
          'National Level 24-Hour Hardware & IoT Hackathon, SRM Valliammai Engineering College.',
      },
      {
        title: 'Student of the Month (Feb 2025)',
        detail:
          'Awarded by the Dept. of Information Technology for academic and technical merit.',
      },
      {
        title: 'Participant — TCS CodeVita Season 13',
        detail: 'Global Competitive Programming Challenge.',
      },
      {
        title: 'Participant — HackFest 2K26',
        detail:
          '36-Hour Hackathon focused on rapid prototyping and collaborative software engineering.',
      },
      {
        title: 'Symposium Competitor — SYMPO-2K26',
        detail:
          'Paper Presentation & Technical Debugging, K. Ramakrishnan College of Engineering.',
      },
    ],
    certifications: [
      {
        label: 'Technical',
        items: [
          'Python Programming Workshop (IIT Madras / Mechanica)',
          'GitHub Copilot Fundamentals',
        ],
      },
      {
        label: 'Professional & Leadership',
        items: [
          'HP LIFE Executive Certifications in Effective Leadership, Success Mindset, and Business Communication',
        ],
      },
    ],
  },
  projects: [
    {
      id: 'aegis-climate',
      index: '01',
      title: 'Aegis — Climate Emergency Helper',
      subtitle: 'Disaster management mobile app interfaced with IoT sensors for real-time risk alerts',
      category: 'Mobile & IoT',
      year: '2026',
      role: 'Mobile & IoT Developer',
      client: 'Project Exhibition ’26 (National Science Day)',
      duration: 'Exhibition Build',
      stack: 'Mobile Development · IoT Hardware',
      visualKind: 'aegis',
      imageAlt: 'Interactive climate sensor and risk alert preview for Aegis',
      featuredSpan: 'wide',
      summary:
        'Architected an emergency disaster management mobile app connected directly to IoT sensor hardware to trigger real-time climatic risk alerts and record live emergency telemetry.',
      challenge:
        'Sudden weather shifts and flood risks often outpace manual checks. Communities need sensor-backed live tracking that surfaces clear alert levels quickly.',
      approach:
        'Connected hardware sensor inputs to a mobile monitoring flow with continuous tracking views and structured emergency data logging, demonstrated live at Project Exhibition ’26 (National Science Day).',
      processSteps: [
        'Connected environmental IoT sensor hardware to a live mobile data stream',
        'Built real-time climatic risk alerting and structured emergency logging',
        'Demonstrated functional live tracking at Project Exhibition ’26 (National Science Day)',
      ],
      deliverables: ['Mobile App Prototype', 'IoT Sensor Pipeline', 'Live Exhibition Demo'],
      outcomes: [
        { label: 'Showcased at', value: 'NSD ’26' },
        { label: 'Alerting flow', value: 'Real-time' },
        { label: 'Data pipeline', value: 'Live IoT' },
      ],
    },
    {
      id: 'automated-management',
      index: '02',
      title: 'Automated Management Systems',
      subtitle: 'Institutional software for timetable generation and student attendance tracking',
      category: 'Full-Stack & DB',
      year: '2025',
      role: 'Java & Database Developer',
      client: 'Institutional Software Project',
      duration: 'Academic Term',
      stack: 'Java · MySQL',
      visualKind: 'management',
      imageAlt: 'Interactive timetable matrix and collision check preview',
      featuredSpan: 'wide',
      summary:
        'Developed automated institutional software combining Timetable Generation and Student Attendance tracking, powered by normalized relational schemas and Java scheduling logic.',
      challenge:
        'Manual timetable planning caused recurring slot collisions between faculty, rooms, and batches, while attendance records were tedious to maintain accurately.',
      approach:
        'Designed optimized MySQL relational tables and back-end Java scheduling checks to automatically prevent timetable collision bottlenecks and keep attendance logs structured.',
      processSteps: [
        'Normalized MySQL database schema for classes, faculty, slots, and attendance',
        'Wrote conflict-aware Java scheduling logic to eliminate slot collisions',
        'Connected timetable generation directly with student attendance tracking',
      ],
      deliverables: ['Java Back-End Engine', 'MySQL Database Schema', 'Attendance & Timetable Modules'],
      outcomes: [
        { label: 'Back-end language', value: 'Java' },
        { label: 'Database engine', value: 'MySQL' },
        { label: 'Slot collisions', value: 'Resolved' },
      ],
    },
    {
      id: 'image-history-engine',
      index: '03',
      title: 'Image History Viewer Engine',
      subtitle: 'Custom Doubly Linked List & Stack traversal engine in C for instant Undo/Redo',
      category: 'Systems & DSA',
      year: '2025',
      role: 'Systems & DSA Developer',
      client: 'Core Computer Science Build',
      duration: 'Systems Project',
      stack: 'C · Doubly Linked Lists · Stacks',
      visualKind: 'history-engine',
      imageAlt: 'Interactive doubly linked list and undo/redo stack engine preview',
      featuredSpan: 'wide',
      summary:
        'Built an image traversal engine in C using custom Doubly Linked Lists and Stack memory models to deliver predictable, zero-latency Undo and Redo actions.',
      challenge:
        'Moving back and forth across image states without copying large history buffers requires careful pointer management and constant-time transitions.',
      approach:
        'Implemented bidirectional Doubly Linked List nodes paired with explicit Undo and Redo stack structures so every traversal and history revert happens cleanly in O(1) steps.',
      processSteps: [
        'Designed custom Doubly Linked List node links for bidirectional image history',
        'Added explicit Stack memory models to handle clean Undo/Redo state branches',
        'Tuned pointer updates for immediate, zero-latency traversal responses',
      ],
      deliverables: ['C Traversal Engine', 'Doubly Linked List Model', 'Undo/Redo Stack'],
      outcomes: [
        { label: 'Step complexity', value: 'O(1)' },
        { label: 'Undo/Redo latency', value: 'Instant' },
        { label: 'Language', value: 'C' },
      ],
    },
  ],
  crafts: [
    {
      id: 'skill-languages',
      number: '01.',
      title: 'Programming Languages',
      summary: 'Python, Java, C++, JavaScript, C, HTML5, CSS3, SQL',
      details:
        'Hands-on coursework and project coding across C/C++ memory structures, Java application logic, Python scripting, web markup/styling, and SQL querying.',
      metaLabel: '8 languages',
      tools: ['Python', 'Java', 'C++', 'JavaScript', 'C', 'HTML5', 'CSS3', 'SQL'],
      visualKind: 'history-engine',
    },
    {
      id: 'skill-frameworks',
      number: '02.',
      title: 'Frameworks & Libraries',
      summary: 'React.js, NumPy, Pandas',
      details:
        'Building interactive web interfaces with React.js alongside structured data handling and numerical analysis with NumPy and Pandas.',
      metaLabel: 'Web & data',
      tools: ['React.js', 'NumPy', 'Pandas'],
      visualKind: 'motion-lab',
    },
    {
      id: 'skill-tools',
      number: '03.',
      title: 'Databases & Developer Tools',
      summary: 'MySQL, Git, GitHub, VS Code',
      details:
        'Designing relational MySQL schemas, tracking versions and collaborating through Git/GitHub, and iterating efficiently inside VS Code.',
      metaLabel: 'Storage & workflow',
      tools: ['MySQL', 'Git', 'GitHub', 'VS Code'],
      visualKind: 'management',
    },
    {
      id: 'skill-core',
      number: '04.',
      title: 'Core Competencies',
      summary: 'Mobile App Development, DSA, DBMS, OS, IoT Prototyping',
      details:
        'Applying core computer science fundamentals—Data Structures & Algorithms, Database Management Systems, and Operating Systems—to mobile apps and hardware-connected IoT builds.',
      metaLabel: 'CS foundations',
      tools: ['Mobile App Dev', 'DSA', 'DBMS', 'OS', 'IoT Prototyping'],
      visualKind: 'aegis',
    },
  ],
};
