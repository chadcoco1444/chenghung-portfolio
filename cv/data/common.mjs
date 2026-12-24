export const COMMON = {
  icons: {
    phone:
      'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z',
    email:
      'M12 2a10 10 0 1 0 5.3 18.5l-1-1.7A8 8 0 1 1 20 12v1a2 2 0 0 1-4 0V7h-2v.9A5 5 0 1 0 15.4 15 4 4 0 0 0 22 13v-1A10 10 0 0 0 12 2zm0 13a3 3 0 1 1 0-6 3 3 0 0 1 0 6z',
    location:
      'M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z',
    linkedin:
      'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z',
    star: 'M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z',
    grad: 'M12 3L1 9l11 6 9-4.9V17h2V9zM5 13.2v4L12 21l7-3.8v-4L12 17z',
    check: 'M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z',
  },
  zh: {
    docTitleSuffix: '謝政宏 — 履歷',
    htmlLang: 'zh-Hant-TW',
    bodyClass: 'zh',
    name: '謝政宏',
    nameAlt: 'Cheng-hung Hsieh',
    contact: {
      phone: '(+886) 989-365-782',
      email: 'chadcoco1444@gmail.com',
      location: '台北',
      linkedinLabel: 'linkedin.com/in/cheng-hung-hsieh-b36487b6',
      linkedinUrl: 'https://www.linkedin.com/in/cheng-hung-hsieh-b36487b6',
    },
    headings: {
      summary: '專業摘要',
      experience: '工作經歷',
      education: '學歷',
      achievements: '重要成就',
      skills: '技能',
      additional: '其他',
    },
    education: [
      {
        when: '2016/09 – 2018/06',
        where: '台北',
        role: '電機工程學系 碩士',
        org: '國立臺灣師範大學',
        bullets: [
          '論文：利用圖形處理器與階層式平行技術加速網路入侵偵測系統。以多 GPU 資料平行、CUDA stream 任務平行與 PFAC 資料平行三層架構加速 Snort 字串比對，<b>4 張 GPU 達 70 Gbps、較 Snort 原生 Aho-Corasick 快 40 倍</b>；以 perfect hashing <b>減少 99.2% 狀態機記憶體</b>（21.8 MB → 0.17 MB）。',
          '相關修課：平行計算、高等計算機網路、電腦網路、隨機程序、通訊系統電腦模擬、電腦視覺',
        ],
      },
      {
        when: '2012/09 – 2016/06',
        where: '台北',
        role: '電機工程學系 學士',
        org: '國立臺灣師範大學',
      },
    ],
    achievements: [
      {
        icon: 'star',
        title: 'IEEE ICASI 2018 最佳會議論文獎',
        detail:
          '日本千葉。C.-H. Lin, C.-H. Hsieh, “A Novel Hierarchical Parallelism for Accelerating NIDS Using GPUs”（口頭發表）',
      },
      {
        icon: 'grad',
        title: '斐陶斐榮譽學會 榮譽會員',
        detail: '2018，畢業成績優異獲選',
      },
      {
        icon: 'check',
        title: '碩士 GPA 4.21 / 4.30',
        detail: '學位考試成績 A+',
      },
    ],
    additional: [
      { label: '兵役', value: '研發替代役期滿退役（2018/09 – 2021/08，服役單位：光寶科技）' },
      { label: '語言', value: '中文（母語）、英文（可作為工作語言）' },
    ],
  },
  en: {
    docTitleSuffix: 'Cheng-hung Hsieh — CV',
    htmlLang: 'en',
    bodyClass: '',
    name: 'Cheng-hung Hsieh',
    contact: {
      phone: '(+886) 989-365-782',
      email: 'chadcoco1444@gmail.com',
      location: 'Taipei, Taiwan',
      linkedinLabel: 'linkedin.com/in/cheng-hung-hsieh-b36487b6',
      linkedinUrl: 'https://www.linkedin.com/in/cheng-hung-hsieh-b36487b6',
    },
    headings: {
      summary: 'Summary',
      experience: 'Experience',
      education: 'Education',
      achievements: 'Key Achievements',
      skills: 'Skills',
      additional: 'Additional Information',
    },
    education: [
      {
        when: 'Sep 2016 – Jun 2018',
        where: 'Taipei, Taiwan',
        role: 'M.S. in Electrical Engineering',
        org: 'National Taiwan Normal University',
        bullets: [
          "Thesis: Accelerated Snort NIDS pattern matching with three-level hierarchical parallelism (multi-GPU data, CUDA-stream task, and PFAC data parallelism) — <b>70 Gbps on 4 GPUs, 40× faster</b> than Snort's Aho-Corasick; perfect hashing <b>cut state-machine memory by 99.2%</b> (21.8 MB → 0.17 MB).",
          'Relevant coursework: Parallel Computing, Advanced Computer Networks, Computer Networks, Random Processes, Communication Systems Simulation, Computer Vision',
        ],
      },
      {
        when: 'Sep 2012 – Jun 2016',
        where: 'Taipei, Taiwan',
        role: 'B.S. in Electrical Engineering',
        org: 'National Taiwan Normal University',
      },
    ],
    achievements: [
      {
        icon: 'star',
        title: 'Best Conference Paper Award',
        detail:
          'IEEE ICASI 2018, Chiba, Japan — C.-H. Lin, C.-H. Hsieh, “A Novel Hierarchical Parallelism for Accelerating NIDS Using GPUs” (oral presentation)',
      },
      {
        icon: 'grad',
        title: 'Phi Tau Phi Honor Society',
        detail: 'Honorary Member, 2018 — selected for academic excellence upon graduation',
      },
      {
        icon: 'check',
        title: 'M.S. GPA 4.21 / 4.30',
        detail: 'Thesis defense graded A+',
      },
    ],
    additional: [
      {
        label: 'Military Service',
        value:
          'Completed R&amp;D Substitute Service (Sep 2018 – Aug 2021) at LITEON Technology; fulfilled.',
      },
      {
        label: 'Languages',
        value: 'Mandarin (native), English (professional working proficiency)',
      },
    ],
  },
};
