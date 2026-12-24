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
  it('renders zh HTML with body.zh, nameAlt, LinkedIn link, and default cssHref', () => {
    const html = renderCvHtml(COMMON, MOCK_PROFILE, 'zh');
    assert.match(html, /<html lang="zh-Hant-TW">/);
    assert.match(html, /<body class="zh">/);
    assert.match(html, /<link rel="stylesheet" href="\.\.\/\.\.\/cv\/cv\.css" \/>/);
    assert.match(html, /謝政宏<span class="alt">Cheng-hung Hsieh<\/span>/);
    assert.match(html, /https:\/\/www\.linkedin\.com\/in\/cheng-hung-hsieh-b36487b6/);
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
        assert.equal(profile[lang].experience.length, 2);
        assert.equal(profile[lang].skills.length, 4);
        assert.match(html, /NXP/);
        assert.match(html, /Renesas/);
        assert.match(html, /LIN/);
        assert.match(html, /CAN/);
        assert.match(html, /UART/);
        assert.match(html, /bootloader/i);
        assert.match(html, /Yocto/);
        assert.match(html, /Embedded Linux/);
        assert.match(html, /CI\/CD/);
        assert.match(html, /class="tl-row"/);
        assert.doesNotMatch(html, /I2C\/SPI\/UART\/CAN\/LIN/);
        assert.doesNotMatch(html, /Git\/SVN/);
        if (lang === 'en') {
          assert.match(html, /Nov 2021 – Mar 2026/);
        }
        assert.match(html, /FOD/);
        assert.match(html, /ASPICE/);
        assert.match(html, /ISO 26262/);
        assert.match(html, /linkedin\.com\/in\/cheng-hung-hsieh-b36487b6/);
        assert.doesNotMatch(html, /STM32/i);
        assert.doesNotMatch(
          html,
          /LumeSpec|TradeMatrix|Next\.js|FastAPI|PostgreSQL|SKILL Platform/i,
        );
      });
    }
  }

  it('orders first skill group according to target role', () => {
    assert.match(TELECOM_PROFILE.en.skills[0].group, /3GPP/i);
    assert.match(EMBEDDED_PROFILE.en.skills[0].group, /Embedded/i);
    assert.match(SYSTEMS_PROFILE.en.skills[0].group, /Systems|Core/i);
    assert.match(TELECOM_PROFILE.zh.skills[0].group, /3GPP/);
    assert.match(EMBEDDED_PROFILE.zh.skills[0].group, /嵌入式/);
    assert.match(SYSTEMS_PROFILE.zh.skills[0].group, /系統|程式/);
  });

  it('does not conflate Splunk with the 34.3% CR-triage log-analysis tool in systems summary', () => {
    assert.doesNotMatch(SYSTEMS_PROFILE.zh.summaryBullets.join(' '), /Splunk[^。]*34\.3%/);
    assert.doesNotMatch(SYSTEMS_PROFILE.en.summaryBullets.join(' '), /Splunk[^.]*34\.3%/);
  });

  it('omits 200ms->50ms, 1.5h->8m, 3-year promotion, and bold-label bullet prefixes across all 6 CVs', () => {
    for (const [, profile] of PROFILES) {
      for (const lang of ['zh', 'en']) {
        const html = renderCvHtml(COMMON, profile, lang);
        assert.doesNotMatch(html, /200\s*ms/i);
        assert.doesNotMatch(html, /1\.5\s*(hr|hours|小時)/i);
        assert.doesNotMatch(html, /三年內|within 3 years/i);
        assert.doesNotMatch(html, /100%.*80%/);
        assert.doesNotMatch(html, /buffer-overflow|緩衝區溢位/i);
        assert.match(html, /MISRA C/);
        for (const exp of profile[lang].experience) {
          assert.equal(exp.promo, undefined);
          for (const b of exp.bullets) {
            assert.doesNotMatch(b, /^<b>[^<]+[:：]<\/b>/);
          }
        }
      }
    }
  });

  it('leads systems track experience with 3GPP spec-to-production cell-ranking and fast-search algorithms', () => {
    assert.match(SYSTEMS_PROFILE.zh.experience[0].bullets[0], /3GPP.*cell 排序|cell-ranking/);
    assert.match(SYSTEMS_PROFILE.zh.experience[0].bullets[1], /快速找網/);
    assert.match(SYSTEMS_PROFILE.en.experience[0].bullets[0], /3GPP.*cell-ranking/i);
    assert.match(SYSTEMS_PROFILE.en.experience[0].bullets[1], /fast network search/i);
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
