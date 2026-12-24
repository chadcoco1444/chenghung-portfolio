export const SYSTEMS_PROFILE = {
  zh: {
    title: '資深系統軟體工程師｜C/C++・Python・演算法設計與即時系統開發',
    summaryLead:
      '7 年以上 C/C++ 即時系統軟體開發經驗，專注於從 3GPP 規格設計並落地搜尋與排序演算法、維護大型狀態機系統，以及以 Python 開發自動化診斷分析工具。',
    summaryBullets: [
      '<b>規格落地與找網演算法：</b>於聯發科依 3GPP 規格實作 NR/LTE 找網與選網模組，設計多維度 cell 排序（cell-ranking）、候選 cell 選擇與快速回網策略；碩士論文以 CUDA 多 GPU 平行演算法將 Snort 封包比對加速 40 倍達 70 Gbps。',
      '<b>系統除錯、品質與自動化：</b>累計分析 750+ 現場問題並修正 200+ bug，開發自動化 issue/log 分析工具減少 34.3% CR 分析工時，並使用 GoogleTest、libFuzzer、MISRA C、Coverity 與 UBSan 維護程式品質。',
    ],
    experience: [
      {
        when: 'Nov 2021 – Mar 2026',
        where: '台北',
        role: '資深系統軟體／韌體工程師',
        org: '聯發科技股份有限公司（MediaTek Inc.）',
        bullets: [
          '依 3GPP TS 38.304/38.331 實作找網模組從規格設計到商用落地，設計多維度 <b>cell 排序（cell-ranking）與候選 cell 選擇演算法</b>，並完成 <b><span class="nb">Rel-17</span> NTN、5G RedCap 選網</b>與雙卡干擾抑制，優化 VoNR/VoLTE 通話品質。',
          '設計<b>多層快速找網與 AI 輔助回復策略</b>（結合 MCC 與訊號強度縮短 OOS 回網時間），優化 <b>5G/4G 跨系統（inter-RAT）</b>及電梯、地鐵、高鐵等移動場景的找網流程。',
          '於 RTOS 平台依 3GPP 規格（TS 24.501/24.301、38.331/36.331）維護<b>非同步狀態機（NR/LTE NAS/RRC）</b>與 <span class="nb">A-GPS</span>/LPP 定位模組，為主要 OEM 與一級電信商交付客製功能；累計<b>分析 750+ 問題並修正 200+ bug</b>。',
          '以 <b>Python</b> 開發自動化 issue/log 分析工具，<b>減少 34.3% CR 分析工作量</b>；運用 <b>Splunk</b> 與腳本分析實網數據以輔助演算法參數調優。',
          '擔任 <b>Feature Project Manager（FPM）</b>，協調 L1、NAS、RRC 團隊從規格拆解到量產，跨兩代平台<b>如期交付超過 30 項功能</b>並指導新人。',
          '透過 <b>GoogleTest</b>、<b>libFuzzer</b> 與 <b>MISRA C、Coverity、UBSan</b> 強化程式碼品質，並<b>優化 CI/CD 流程</b>及擔任團隊安全審查窗口；重構資料結構<b>減少 250+ KB 記憶體用量</b>。',
        ],
      },
      {
        when: 'Sep 2018 – Oct 2021',
        where: '台北',
        role: '車用電子軟體工程師',
        org: '光寶科技股份有限公司（LITEON Technology Corp.）',
        bullets: [
          '以 C/C++ 於 <b>NXP 與 Renesas</b> 平台開發車用 15W 無線充電器與主機顯示器的 RTOS 系統軟體與 <b>bootloader（整合 LIN/CAN 診斷）</b>，並於 Renesas 專案參與 <b>Yocto 系統映像整合</b>。',
          '實作 15W 無線充電系統的<b>溫度控制測試與異物偵測（FOD）演算法</b>，並整合 I2C、SPI、UART、CAN、LIN 介面。',
          '依循 <b>ISO 26262 功能安全</b>與 <b>ASPICE</b> 工程流程執行設計與驗證。',
        ],
      },
    ],
    skills: [
      {
        group: '演算法與核心程式語言',
        items: [
          'C/C++',
          'Python',
          '演算法與資料結構',
          '搜尋與排序演算法',
          '狀態機設計',
          'CUDA',
          'POSIX Threads',
          'RTOS',
        ],
      },
      {
        group: '自動化與系統診斷',
        items: ['Python 自動化腳本', 'Issue / Log 分析工具', 'Splunk', 'Git, SVN', '記憶體最佳化'],
      },
      {
        group: '品質、測試與靜態分析',
        items: [
          'GoogleTest',
          'Unit Testing',
          'libFuzzer',
          'MISRA C',
          'Static Analysis',
          'Coverity',
          'UBSan',
          'CI/CD',
        ],
      },
      {
        group: '系統與協定領域',
        items: [
          '3GPP 規格落地（NR/LTE）',
          'Embedded Linux',
          'Bootloader',
          'Yocto',
          'NXP / Renesas',
          'CAN/LIN Diagnostics',
          'I2C, SPI, UART, CAN, LIN',
          'ISO 26262',
          'ASPICE',
        ],
      },
    ],
  },
  en: {
    title: 'Senior Systems Software Engineer · C/C++, Python, Algorithms &amp; RTOS',
    summaryLead:
      'Systems software engineer with 7+ years of C/C++ real-time systems experience, focused on implementing search and ranking algorithms from 3GPP specifications, maintaining large state-machine codebases, and building Python diagnostic tools.',
    summaryBullets: [
      '<b>Spec-to-Production &amp; Search Algorithms:</b> Implemented NR/LTE network-search and cell-selection modules from 3GPP specs at MediaTek, including multi-criteria cell-ranking, candidate selection, and fast-recovery strategies; M.S. GPU/CUDA work accelerated Snort NIDS 40x to 70 Gbps.',
      '<b>Systems Debugging, Quality &amp; Automation:</b> Analyzed 750+ field issues (200+ bug fixes), built automated issue/log-analysis tooling cutting CR triage effort by 34.3%, and maintained code quality with GoogleTest, libFuzzer, MISRA C, Coverity, and UBSan.',
    ],
    experience: [
      {
        when: 'Nov 2021 – Mar 2026',
        where: 'Taipei, Taiwan',
        role: 'Senior Systems Software / Firmware Engineer',
        org: 'MediaTek Inc.',
        bullets: [
          'Implemented NR/LTE network-search modules from 3GPP specs (TS 38.304/38.331) to release; designed multi-criteria <b>cell-ranking, sorting, and candidate cell-selection algorithms</b> balancing signal quality with OEM policies; shipped <b><span class="nb">Rel-17</span> NTN and 5G RedCap selection</b> and improved Dual SIM coexistence to optimize VoNR/VoLTE call quality.',
          'Designed <b>multi-stage fast network search and AI-assisted OOS recovery</b> (using MCC and signal strength), and improved <b>5G/4G <span class="nb">inter-RAT</span></b> and high-mobility (elevator, subway, high-speed rail) search.',
          'Maintained <b>asynchronous RTOS state-machine software</b> (NR/LTE NAS/RRC per TS 24.501/24.301 and 38.331/36.331) and <span class="nb">A-GPS</span>/LPP modules for major OEMs and <span class="nb">Tier-1</span> operators; <b>triaged 750+ production issues and fixed 200+ bugs</b>.',
          'Built automated issue/log-analysis tooling in <b>Python</b> that <b>cut CR triage effort by 34.3%</b>, and used <b>Splunk</b> and scripts on field telemetry data to guide search-algorithm parameter tuning.',
          'Coordinated L1, NAS, and RRC teams as <b>Feature Project Manager</b> from spec breakdown to mass production, <b>delivering 30+ features on schedule</b> across two product generations and mentoring new engineers.',
          'Improved code quality with <b>GoogleTest</b>, <b>libFuzzer</b>, and <b>MISRA C, Coverity, and UBSan</b>; <b>enhanced CI/CD workflows</b> and served as team contact for security reviews; redesigned data structures <b>saving 250+ KB memory</b>.',
        ],
      },
      {
        when: 'Sep 2018 – Oct 2021',
        where: 'Taipei, Taiwan',
        role: 'Automotive Electronic Software Engineer',
        org: 'LITEON Technology Corp.',
        bullets: [
          'Developed C/C++ RTOS software and <b>bootloaders (with LIN and CAN bus diagnostics)</b> on <b>NXP and Renesas</b> platforms for 15W automotive wireless chargers and head unit displays, and contributed to <b>Yocto image integration</b> on Renesas.',
          'Implemented <b>thermal control testing and Foreign Object Detection (FOD) algorithms</b> for 15W Qi wireless chargers alongside I2C, SPI, UART, CAN, and LIN integration.',
          'Followed <b>ISO 26262</b> functional safety and <b>ASPICE</b> processes across design, verification, and release.',
        ],
      },
    ],
    skills: [
      {
        group: 'Algorithms &amp; Core Languages',
        items: [
          'C/C++',
          'Python',
          'Algorithms &amp; Data Structures',
          'Search &amp; Ranking Algorithms',
          'State-Machine Architecture',
          'CUDA',
          'POSIX Threads',
          'RTOS',
        ],
      },
      {
        group: 'Automation &amp; Diagnostics',
        items: [
          'Python Scripting',
          'Issue / Log Analysis Tooling',
          'Splunk',
          'Git, SVN',
          'Memory Optimization',
        ],
      },
      {
        group: 'Quality, Testing &amp; Static Analysis',
        items: [
          'GoogleTest',
          'Unit Testing',
          'libFuzzer',
          'MISRA C',
          'Static Analysis',
          'Coverity',
          'UBSan',
          'CI/CD',
        ],
      },
      {
        group: 'Systems &amp; Protocol Domain',
        items: [
          '3GPP Spec-to-Production (NR/LTE)',
          'Embedded Linux',
          'Bootloader',
          'Yocto',
          'NXP / Renesas',
          'CAN/LIN Diagnostics',
          'I2C, SPI, UART, CAN, LIN',
          'ISO 26262',
          'ASPICE',
        ],
      },
    ],
  },
};
