import { Project, Experience, SkillCategory, Publication, OpenSourceProject } from './types';

export const PERSONAL_INFO = {
  name: 'Cheng-hung Hsieh',
  title: 'Senior Firmware & Embedded Systems Engineer',
  company: 'Open to Opportunities',
  location: 'Taipei, Taiwan',
  email: 'chadcoco1444@gmail.com',
  phone: '(+886) 989-365-782',
  linkedin: 'https://www.linkedin.com/in/chenghunghsieh',
  github: 'https://github.com/chadcoco1444',
  bio: 'Firmware and systems software engineer with 7+ years of C/C++ RTOS experience across cellular modem protocol stacks (MediaTek) and automotive electronics (LITEON). Experienced in 3GPP NR/LTE search and cell-ranking algorithms, Embedded Linux (Yocto), bootloaders with LIN/CAN diagnostics, Linux-to-firmware IPC/Mailbox/Socket interfaces, Python diagnostic automation, code-quality and security reviews, and global cross-site Feature Project Management.',
  tagline:
    'Senior Firmware & Embedded Systems Engineer · C/C++, RTOS, Embedded Linux (Yocto) & 5G NR/LTE Protocol Stack',
};

export const WEB3FORMS_ACCESS_KEY = 'd3d4c6f2-ce66-45b5-b17d-000528d71852';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'NR/LTE Cell Ranking, Rel-17 NTN & 5G RedCap',
    description:
      'Implemented NR/LTE network-search modules from 3GPP specs (TS 38.304/38.331) to commercial release, designing multi-criteria cell-ranking, Rel-17 NTN, 5G RedCap, AI-assisted OOS recovery, and 5G/4G inter-RAT fast-return algorithms while optimizing Dual SIM VoNR/VoLTE call quality.',
    techStack: ['C/C++', 'RTOS', '3GPP Rel-17', 'RRC/NAS', 'NTN', '5G RedCap'],
  },
  {
    id: 2,
    title: 'A-GPS/LPP Positioning & GCF Conformance',
    description:
      'Developed LPP Control Plane (CP) and User Plane (UP) positioning for A-GNSS and maintained A-GPS modules (MO-LR, MT-LR, SI, NI). Delivered custom features for major OEM phone makers and ran GCF conformance regressions (TS 38.523-1, incl. NTN) on Anritsu and Keysight systems.',
    techStack: ['C/C++', 'LPP', 'A-GPS', 'SUPL', 'GCF TS 38.523-1'],
  },
  {
    id: 3,
    title: 'Quality Engineering, Security Review & Python Automation',
    description:
      'Built an automated Python issue/log-analysis tool cutting CR triage effort by 34.3% and used Splunk for field telemetry tuning. Enhanced CI/CD and served as team code-quality and security reviewer (GoogleTest, libFuzzer, MISRA C, Coverity, UBSan), auditing for memory leaks, buffer overflows, OTA intrusion, and data leakage.',
    techStack: ['Python', 'GoogleTest', 'libFuzzer', 'MISRA C', 'Coverity', 'UBSan', 'CI/CD'],
  },
  {
    id: 4,
    title: 'RTOS Memory Optimization & Field Diagnostics',
    description:
      'Analyzed 750+ customer and field issues with 200+ bug fixes across major OEMs and Tier-1 operators, and redesigned core modem data structures in C/C++ to reduce runtime memory footprint by over 250 KB.',
    techStack: ['C/C++', 'RTOS', 'Splunk', 'Memory Optimization'],
  },
  {
    id: 5,
    title: 'Automotive 15W Qi Wireless Charger Firmware',
    description:
      'Developed C/C++ RTOS firmware and custom bootloaders (with LIN/CAN bus diagnostics) on NXP and Renesas platforms. Implemented thermal control testing and Foreign Object Detection (FOD) algorithms validated through Qi (WPC) compliance under ISO 26262 and ASPICE.',
    techStack: ['C/C++', 'NXP', 'Renesas', 'Bootloader', 'LIN/CAN', 'ISO 26262', 'ASPICE'],
  },
  {
    id: 6,
    title: 'GPU-Accelerated NIDS (IEEE ICASI Best Paper)',
    description:
      'Proposed a three-level hierarchical parallelism architecture (multi-GPU, CUDA streams, PFAC) for Snort NIDS, achieving 70 Gbps on 4 GPUs (40x faster than Snort AC) and 99.2% state-machine memory reduction via perfect hashing. Awarded Best Conference Paper at IEEE ICASI 2018.',
    techStack: ['C/C++', 'CUDA', 'OpenMP', 'PFAC', 'Perfect Hashing', 'Snort'],
  },
  {
    id: 7,
    title: 'Automotive Head Unit Display & Embedded Linux (Yocto)',
    description:
      'Developed C/C++ RTOS firmware on NXP and Renesas platforms, contributed to Renesas Yocto (Embedded Linux) image integration, and built Linux-to-firmware communication interfaces (IPC, Mailbox, Socket). Integrated I2C, SPI, UART, CAN, LIN, ADC, and PWM with oscilloscope and JTAG/SWD bring-up.',
    techStack: ['C/C++', 'Embedded Linux', 'Yocto', 'IPC', 'Mailbox', 'Socket', 'JTAG/SWD'],
  },
  {
    id: 8,
    title: 'IoT Energy Monitoring System',
    description:
      'Built an IoT-based energy monitoring system using Raspberry Pi, Arduino, and ESP8266. Integrated OpenEnergyMonitor for real-time temperature, humidity, and power consumption monitoring.',
    techStack: ['Raspberry Pi', 'Arduino', 'ESP8266', 'IoT', 'OpenEnergyMonitor'],
  },
];

export const OPEN_SOURCE_PROJECTS: OpenSourceProject[] = [
  {
    id: 4,
    title: 'LumeSpec',
    description:
      "Turn any product URL into a polished, code-driven demo video in ~60 seconds — authored from the page's own copy and screenshots. Playwright crawls the live page, Claude Sonnet writes a Storyboard JSON (gated by a 7-layer defense that rejects anything the model invents), and Remotion compiles it into a 1280×720 MP4. Bilingual EN / 中 intent presets, a dark glassmorphic UI with live SSE progress, and a 4-stage isolated-worker pipeline.",
    techStack: [
      'Next.js 14',
      'Fastify',
      'TypeScript',
      'BullMQ',
      'Redis',
      'Playwright',
      'Remotion 4',
      'Claude Sonnet',
      'NextAuth v5',
      'PostgreSQL',
      'S3 / MinIO',
    ],
    github: 'https://github.com/chadcoco1444/LumeSpec',
    liveUrl: 'https://chadcoco1444.github.io/LumeSpec/',
    highlights: [
      '4-stage isolated BullMQ pipeline: Crawl → Think → Render → Deliver',
      '7-layer Claude output defense — extractive whitelist rejects any invented copy',
      '7 Remotion scene types compiled from React (Bento · StatsCounter · DeviceMockup · CodeToUI…)',
      'Bilingual EN / 中 intent → matching storyboard, no translation layer',
      'Google + GitHub OAuth + History Vault; fork any past job without re-crawling',
      '817 tests across 121 files · one-command local dev via `pnpm lume start`',
    ],
  },
  {
    id: 5,
    title: 'TradeMatrix',
    description:
      "A Taiwan-stock institutional-flow analytics platform that surfaces what brokerages won't: foreign / investment-trust / dealer positioning, consensus-volume rankings, and chip concentration — often 1–3 trading days before the K-line reacts. Unifies 360° per-stock deep-dives, a market-regime sentiment dashboard, a multi-criteria screener with point-in-time backtesting, and US-stock support via SEC EDGAR. Local-first, millisecond UI, zero ads.",
    techStack: [
      'Next.js',
      'React',
      'FastAPI',
      'SQLAlchemy',
      'PostgreSQL',
      'Lightweight Charts',
      'visx',
      'FinMind',
      'SEC EDGAR',
      'Groq LLM',
      'APScheduler',
    ],
    github: 'https://github.com/chadcoco1444/TradeMatrix',
    liveUrl: 'https://tradematrix.dev/',
    highlights: [
      'Institutional-flow radar: 3-layer consensus-volume / first-appearance / volume-surge ranking',
      '360° per-stock deep-dive — 6 tabs unifying data scattered across 5+ official sources',
      'Market regime + sentiment dashboard (foreign futures OI · retail long/short contra-indicator · breadth/ADL)',
      'Multi-criteria screener + backtesting engine with honest survivorship disclosure',
      'US-stock fundamentals via SEC EDGAR XBRL; Taiwan data via FinMind, auto-updated daily',
      'LLM-polished daily morning briefing · PWA · Basic/Pro tier gating with trial quotas',
    ],
  },
  {
    id: 3,
    title: 'SKILL Platform (AI Pair Programmer)',
    description:
      'An AI-powered algorithm tutor and online judge platform that guides users through Blind 75 interview problems using Socratic dialogue. Built on the SKILL framework (Socratic → Knowledge → Iterative → Logic → Evolution), featuring a conversational UI with inline code editor, real-time execution in Docker sandboxes, and adaptive learning via a knowledge graph.',
    techStack: [
      'Next.js 15',
      'React 19',
      'tRPC v11',
      'PostgreSQL',
      'Prisma',
      'Redis',
      'Gemini API',
      'Docker',
      'BullMQ',
    ],
    github: 'https://github.com/chadcoco1444/ai-pair-programmer',
    highlights: [
      'SKILL tutoring framework — AI never hands out answers',
      'Blind 75 problem bank (71 problems across 10 categories)',
      'Multi-language code execution in Docker sandbox (Python, C, C++, JS)',
      'Adaptive learning path powered by a knowledge graph',
      'Type-safe end-to-end via tRPC + monorepo architecture',
    ],
  },
  {
    id: 6,
    title: 'Claude Task Tracker',
    description:
      'A VSCode extension that visualizes Claude Code task progress, subagent convergence, and session lifecycle — across one or many windows, grouped by repo and git worktree. Claude Code hooks append events to a JSONL stream; the extension watches the file, reduces events into state, and renders a live tree (repo ▸ worktree ▸ feature ▸ task / subagent), a dashboard webview, and a status-bar summary.',
    techStack: [
      'TypeScript',
      'VSCode Extension API',
      'esbuild',
      'Vitest',
      'Claude Code Hooks',
      'JSONL',
    ],
    github: 'https://github.com/chadcoco1444/claude-task-tracker',
    highlights: [
      'Live tree: repo ▸ worktree ▸ feature ▸ task / subagent with done/total progress bars',
      'Reduces a Claude Code hook event stream (`events.jsonl`) into session state in real time',
      'Status lifecycle: active / done / idle / ended with auto-hide for completed work',
      'Falls back to the newest `plans/*.md` as a planned skeleton before any todos exist',
      'Dashboard webview + status-bar item that never headlines another workspace',
      'One-command hook install into `~/.claude/settings.json`; ships as an installable VSIX',
    ],
  },
  {
    id: 2,
    title: 'Portfolio',
    description:
      'Personal portfolio website built with React + TypeScript and Tailwind CSS, featuring a Precision Instrument design language. Dark glassmorphism interface, custom SVG illustrations, and scroll-reveal animations.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/chadcoco1444/chenghung-portfolio',
    highlights: [
      'Precision Instrument design system',
      'Glassmorphism + noise texture visual style',
      'Custom SVG technical illustrations',
      'Scroll-reveal staggered animations',
    ],
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    title: 'A Novel Hierarchical Parallelism for Accelerating NIDS Using GPUs',
    authors: 'Cheng-Hung Lin, Cheng-Hung Hsieh',
    conference: 'IEEE International Conference on Applied System Innovation (ICASI)',
    year: 2018,
    award: 'Best Conference Paper Award',
    pdf: 'assets/papers/A_Novel_Hierarchical_Parallelism_for_Accelerating_NIDS_Using_GPUs.pdf',
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 1,
    company: 'MediaTek Inc.',
    role: 'Senior Firmware Engineer (RTOS Systems & Protocol Stack)',
    period: 'Nov 2021 – Mar 2026',
    description: [
      'Implemented NR/LTE network-search modules from 3GPP specs (TS 38.304/38.331) to release; designed cell-ranking, Rel-17 NTN, 5G RedCap, AI-assisted OOS recovery, and 5G/4G inter-RAT fast-return algorithms, optimizing Dual SIM VoNR/VoLTE call quality',
      'Maintained asynchronous RTOS NAS/RRC procedures (TS 24.501/24.301, 38.331/36.331) and A-GPS/LPP (CP/UP; MO-LR, MT-LR, SI, NI) positioning modules',
      'Built an automated Python issue/log-analysis tool cutting CR triage effort by 34.3% and used Splunk for field telemetry tuning; enhanced CI/CD and served as team code-quality and security reviewer (GoogleTest, libFuzzer, MISRA C, Coverity, UBSan) auditing for memory leaks, buffer overflows, OTA intrusion, and data leakage',
      'Coordinated global cross-site L1, NAS, and RRC teams as Feature Project Manager, delivering 30+ features on schedule across two product generations and mentoring new engineers',
      'Delivered custom features for major OEM phone makers, analyzed 750+ customer/field issues (200+ bug fixes), and ran GCF conformance regressions (TS 38.523-1, incl. NTN) on Anritsu and Keysight systems',
      'Redesigned core modem data structures in C/C++, reducing runtime memory footprint by over 250 KB',
    ],
    skills: [
      'C/C++',
      'Python',
      'RTOS',
      '3GPP NR/LTE',
      'Rel-17 NTN',
      '5G RedCap',
      'A-GPS/LPP',
      'GoogleTest',
      'libFuzzer',
      'MISRA C',
      'Coverity',
      'UBSan',
      'CI/CD',
      'Splunk',
    ],
  },
  {
    id: 2,
    company: 'LITEON Technology Corp.',
    role: 'Automotive Electronic Software Engineer',
    period: 'Sep 2018 – Oct 2021',
    description: [
      'Developed C/C++ RTOS firmware and custom bootloaders (with LIN and CAN bus diagnostics) on NXP and Renesas platforms for 15W automotive wireless chargers and head unit displays',
      'Participated in Renesas Yocto (Embedded Linux) image integration and developed Linux-to-firmware communication interfaces (IPC, Mailbox, Socket) between Linux and MCU RTOS firmware',
      'Implemented thermal control testing and Foreign Object Detection (FOD) algorithms for 15W wireless chargers validated through Qi (WPC) compliance testing',
      'Integrated I2C, SPI, UART, CAN, LIN, ADC, and PWM interfaces, debugged hardware with oscilloscopes and JTAG/SWD, and followed ISO 26262 and ASPICE processes',
    ],
    skills: [
      'C/C++',
      'RTOS',
      'Embedded Linux',
      'Yocto',
      'Bootloader',
      'IPC',
      'Mailbox',
      'Socket',
      'NXP',
      'Renesas',
      'I2C',
      'SPI',
      'UART',
      'CAN',
      'LIN',
      'ISO 26262',
      'ASPICE',
    ],
  },
  {
    id: 3,
    company: 'National Taiwan Normal University',
    role: 'M.S. in Electrical Engineering',
    period: 'Sep 2016 – Jun 2018',
    description: [
      'Thesis: "A Novel Hierarchical Parallelism for Accelerating NIDS Using GPUs" — 70 Gbps on 4 GPUs (40x faster than Snort AC) and 99.2% state-machine memory reduction via perfect hashing',
      'Awarded IEEE ICASI 2018 Best Conference Paper Award (Chiba, Japan — oral presentation) and Phi Tau Phi Honor Society Honorary Member (2018)',
    ],
    skills: ['C/C++', 'CUDA', 'OpenMP', 'GPU Programming', 'PFAC', 'Parallel Computing'],
  },
  {
    id: 4,
    company: 'National Taiwan Normal University',
    role: 'B.S. in Electrical Engineering',
    period: 'Sep 2012 – Jun 2016',
    description: [
      'Coursework: Parallel Computing, Advanced Computer Networks, Computer Networks, Random Processes, Communication Systems Simulation, Computer Vision',
    ],
    skills: ['C/C++', 'Python', 'Electrical Engineering'],
  },
];

export const SKILLS: SkillCategory[] = [
  {
    category: 'Languages & Systems',
    skills: [
      'C/C++',
      'Python',
      'RTOS',
      'Embedded Linux',
      'CUDA',
      'POSIX Threads',
      'State-Machine Architecture',
      'Search & Ranking Algorithms',
    ],
  },
  {
    category: 'Embedded & Automotive',
    skills: [
      'Bootloader',
      'Yocto',
      'IPC',
      'Mailbox',
      'Socket',
      'NXP MCU/MPU',
      'Renesas MCU',
      'I2C',
      'SPI',
      'UART',
      'CAN',
      'LIN',
      'CAN/LIN Diagnostics',
      'ADC',
      'PWM',
      'Oscilloscope',
      'JTAG/SWD',
      'Qi (WPC)',
      'ISO 26262',
      'ASPICE',
    ],
  },
  {
    category: '3GPP & Wireless Protocols',
    skills: [
      'NR/LTE RRC & NAS',
      'Cell Selection',
      'PLMN Selection',
      'Rel-17 NTN',
      '5G RedCap',
      'A-GPS / A-GNSS',
      'LPP/LPPe',
      'SUPL',
      '3GPP TS 38.331 / 38.304 / 24.501 / 38.523-1',
      'GCF Conformance',
      'Anritsu / Keysight',
    ],
  },
  {
    category: 'Testing, Quality & Tooling',
    skills: [
      'GoogleTest',
      'Unit Testing',
      'libFuzzer',
      'MISRA C',
      'Static Analysis',
      'Coverity',
      'UBSan',
      'CI/CD',
      'Splunk',
      'Git',
      'SVN',
    ],
  },
];
