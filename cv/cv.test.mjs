import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { COMMON } from './data/common.mjs';
import { renderCvHtml } from './template.mjs';
import { TELECOM_PROFILE } from './data/telecom.mjs';
import { EMBEDDED_PROFILE } from './data/embedded.mjs';
import { SYSTEMS_PROFILE } from './data/systems.mjs';
import { CV_JOBS, filterJobs } from './build.mjs';

const MOCK_PROFILE = {
  zh: {
    title: '測試職稱',
    summaryLead: '摘要開頭。',
    summaryBullets: ['<b>焦點：</b>內容'],
    experience: [
      {
        when: '2021/11 – 2026/03',
        where: '台北',
        role: '資深工程師',
        org: '測試公司',
        promo: '三年內晉升',
        bullets: ['<b>重點：</b>成果 <span class="nb">Rel-17</span>'],
      },
    ],
    skills: [{ group: '核心技能', items: ['C/C++', 'Python'] }],
  },
  en: {
    title: 'Test Title',
    summaryLead: 'Summary lead.',
    summaryBullets: ['<b>Focus:</b> Details'],
    experience: [
      {
        when: '2021/11 – 2026/03',
        where: 'Taipei, Taiwan',
        role: 'Senior Engineer',
        org: 'Test Corp.',
        bullets: ['<b>Impact:</b> Result'],
      },
    ],
    skills: [{ group: 'Core', items: ['C/C++', 'Python'] }],
  },
};

describe('renderCvHtml', () => {
  it('renders zh HTML with body.zh, nameAlt, LinkedIn & website links, and default cssHref', () => {
    const html = renderCvHtml(COMMON, MOCK_PROFILE, 'zh');
    assert.match(html, /<html lang="zh-Hant-TW">/);
    assert.match(html, /<body class="zh">/);
    assert.match(html, /<link rel="stylesheet" href="\.\.\/\.\.\/cv\/cv\.css" \/>/);
    assert.match(html, /謝政宏<span class="alt">Cheng-hung Hsieh<\/span>/);
    assert.match(html, /https:\/\/www\.linkedin\.com\/in\/chenghunghsieh/);
    assert.match(html, /https:\/\/chadcoco1444\.github\.io\/chenghung-portfolio\//);
    assert.match(html, /<div class="promo">三年內晉升<\/div>/);
    assert.match(html, /<span>C\/C\+\+<\/span>/);
  });

  it('renders en HTML without body.zh, omits missing promo, and respects custom cssHref', () => {
    const html = renderCvHtml(COMMON, MOCK_PROFILE, 'en', { cssHref: 'cv.css' });
    assert.match(html, /<html lang="en">/);
    assert.match(html, /<body>/);
    assert.match(html, /<link rel="stylesheet" href="cv\.css" \/>/);
    assert.doesNotMatch(html, /<div class="promo">/);
    assert.match(html, /IEEE ICASI 2018/);
  });

  it('throws on unsupported language', () => {
    assert.throws(() => renderCvHtml(COMMON, MOCK_PROFILE, 'jp'), /Unsupported lang/);
  });
});

const PROFILES = [
  ['telecom', TELECOM_PROFILE],
  ['embedded', EMBEDDED_PROFILE],
  ['systems', SYSTEMS_PROFILE],
];

describe('role profiles invariants', () => {
  for (const [name, profile] of PROFILES) {
    for (const lang of ['zh', 'en']) {
      it(`${name}/${lang} renders with required content and zero forbidden terms`, () => {
        const html = renderCvHtml(COMMON, profile, lang);
        assert.equal(profile[lang].experience, undefined);
        assert.equal(profile[lang].skills, undefined);
        assert.equal(COMMON[lang].experience.length, 2);
        assert.equal(COMMON[lang].skills.length, 4);
        assert.match(html, /NXP/);
        assert.match(html, /Renesas/);
        assert.match(html, /LIN/);
        assert.match(html, /CAN/);
        assert.match(html, /UART/);
        assert.match(html, /bootloader/i);
        assert.match(html, /Yocto/);
        assert.match(html, /Embedded Linux/);
        assert.match(html, /IPC/);
        assert.match(html, /Mailbox/);
        assert.match(html, /Socket/);
        assert.match(html, /CI\/CD/);
        assert.match(html, /OTA/);
        assert.match(html, /class="tl-row"/);
        assert.doesNotMatch(html, /I2C\/SPI\/UART\/CAN\/LIN/);
        assert.doesNotMatch(html, /IPC\/Mailbox\/Socket/);
        assert.doesNotMatch(html, /Git\/SVN/);
        if (lang === 'en') {
          assert.match(html, /Nov 2021 – Mar 2026/);
        }
        assert.match(html, /FOD/);
        assert.match(html, /ASPICE/);
        assert.match(html, /ISO 26262/);
        assert.match(html, /linkedin\.com\/in\/chenghunghsieh/);
        assert.match(html, /chadcoco1444\.github\.io\/chenghung-portfolio/);
        assert.doesNotMatch(html, /STM32/i);
        assert.doesNotMatch(
          html,
          /LumeSpec|TradeMatrix|Next\.js|FastAPI|PostgreSQL|SKILL Platform/i,
        );
      });
    }
  }

  it('differentiates title and summary across all 3 tracks while sharing body', () => {
    for (const lang of ['zh', 'en']) {
      const titles = new Set(PROFILES.map(([, p]) => p[lang].title));
      const summaries = new Set(PROFILES.map(([, p]) => p[lang].summaryBullets.join(' ')));
      assert.equal(titles.size, 3);
      assert.equal(summaries.size, 3);
    }
  });

  it('does not conflate Splunk with the 34.3% CR-triage log-analysis tool in systems summary', () => {
    assert.doesNotMatch(SYSTEMS_PROFILE.zh.summaryBullets.join(' '), /Splunk[^。]*34\.3%/);
    assert.doesNotMatch(SYSTEMS_PROFILE.en.summaryBullets.join(' '), /Splunk[^.]*34\.3%/);
  });

  it('omits 200ms->50ms, 1.5h->8m, 3-year promotion, uncovering-5-bugs, and bold-label bullet prefixes across all 6 CVs', () => {
    for (const [, profile] of PROFILES) {
      for (const lang of ['zh', 'en']) {
        const html = renderCvHtml(COMMON, profile, lang);
        assert.doesNotMatch(html, /200\s*ms/i);
        assert.doesNotMatch(html, /1\.5\s*(hr|hours|小時)/i);
        assert.doesNotMatch(html, /三年內|within 3 years/i);
        assert.doesNotMatch(html, /100%.*80%/);
        assert.doesNotMatch(html, /uncovering 5|捕獲 5 個/i);
        assert.match(html, /MISRA C/);
        for (const exp of COMMON[lang].experience) {
          assert.equal(exp.promo, undefined);
          for (const b of exp.bullets) {
            assert.doesNotMatch(b, /^<b>[^<]+[:：]<\/b>/);
          }
        }
      }
    }
  });

  it('enforces unified ordering: core dev/algorithms first, 750+ issues second-to-last, memory optimization last, and clean summaries', () => {
    for (const [name, profile] of PROFILES) {
      for (const lang of ['zh', 'en']) {
        const summaryText = [profile[lang].summaryLead, ...profile[lang].summaryBullets].join(' ');
        assert.doesNotMatch(
          summaryText,
          /70 Gbps|Snort|CUDA/i,
          `${name}/${lang} summary should leave M.S. thesis to Education`,
        );
        assert.doesNotMatch(
          summaryText,
          /250.*KB|footprint/i,
          `${name}/${lang} summary should omit memory footprint`,
        );
        const mtkBullets = COMMON[lang].experience[0].bullets;
        assert.match(
          mtkBullets[0],
          /cell 排序|選網|cell-ranking|cell selection/i,
          `${name}/${lang} MediaTek bullet 1 must lead with core algorithm/development`,
        );
        assert.match(
          mtkBullets[mtkBullets.length - 2],
          /750(\+| 件)/,
          `${name}/${lang} MediaTek second-to-last bullet must be 750+ issue analysis`,
        );
        assert.match(
          mtkBullets[mtkBullets.length - 1],
          /250.*KB/i,
          `${name}/${lang} MediaTek last bullet must be memory optimization`,
        );
      }
    }
  });
});

describe('build pipeline job selection', () => {
  it('defines 6 jobs with only Telecom EN under public/assets', () => {
    assert.equal(CV_JOBS.length, 6);
    const publicJobs = CV_JOBS.filter((j) => j.pdfOut.startsWith('public/'));
    assert.deepEqual(
      publicJobs.map((j) => [j.role, j.lang, j.pdfOut]),
      [['telecom', 'en', 'public/assets/Hsieh_Cheng-hung_CV_EN.pdf']],
    );
    const privateJobs = CV_JOBS.filter((j) => j.pdfOut.startsWith('private/'));
    assert.equal(privateJobs.length, 5);
  });

  it('filters by role, language, or combined id and throws on unknown filter', () => {
    assert.equal(filterJobs(CV_JOBS, []).length, 6);
    assert.equal(filterJobs(CV_JOBS, ['embedded']).length, 2);
    assert.equal(filterJobs(CV_JOBS, ['zh']).length, 3);
    assert.equal(filterJobs(CV_JOBS, ['systems', 'en']).length, 1);
    assert.equal(filterJobs(CV_JOBS, ['embedded-zh']).length, 1);
    assert.throws(() => filterJobs(CV_JOBS, ['nonexistent']), /No CV jobs matched/);
  });
});
