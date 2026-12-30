const GOOGLE_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;800&family=Open+Sans:wght@400;600;700&display=block';

function svgIcon(pathD) {
  return `<svg viewBox="0 0 24 24"><path d="${pathD}" /></svg>`;
}

function renderBullets(bullets) {
  if (!bullets || bullets.length === 0) return '';
  const items = bullets.map((b) => `            <li>${b}</li>`).join('\n');
  return `\n          <ul>\n${items}\n          </ul>`;
}

function renderTimelineEntries(entries) {
  return entries
    .map((entry) => {
      const promoHtml = entry.promo ? `\n            <div class="promo">${entry.promo}</div>` : '';
      return `        <div class="tl-row">
          <div class="when"><b>${entry.when}</b><span>${entry.where}</span></div>
          <div class="what">
            <div class="role">${entry.role}</div>
            <div class="org">${entry.org}</div>${promoHtml}${renderBullets(entry.bullets)}
          </div>
        </div>`;
    })
    .join('\n\n');
}

export function renderCvHtml(common, profile, lang, options = {}) {
  if (lang !== 'zh' && lang !== 'en') {
    throw new Error(`Unsupported lang: ${lang}`);
  }
  const c = common[lang];
  const p = profile[lang];
  const icons = common.icons;
  const cssHref = options.cssHref ?? '../../cv/cv.css';
  const bodyTag = c.bodyClass ? `<body class="${c.bodyClass}">` : '<body>';
  const nameAltHtml = c.nameAlt ? `<span class="alt">${c.nameAlt}</span>` : '';

  const summaryBulletsHtml =
    p.summaryBullets && p.summaryBullets.length > 0
      ? `\n      <ul>\n${p.summaryBullets.map((b) => `        <li>${b}</li>`).join('\n')}\n      </ul>`
      : '';

  const achievementsHtml = c.achievements
    .map(
      (a) => `        <div>
          ${svgIcon(icons[a.icon])}
          <div><b>${a.title}</b><small>${a.detail}</small></div>
        </div>`,
    )
    .join('\n');

  const experience = p.experience ?? c.experience;
  const skills = p.skills ?? c.skills;
  const websiteHtml = c.contact.websiteUrl
    ? `\n        <a href="${c.contact.websiteUrl}">${svgIcon(icons.globe)}${c.contact.websiteLabel}</a>`
    : '';

  const skillsHtml = skills
    .map(
      (group) => `        <div>
          <div class="sg">${group.group}</div>
          <div class="chips">
            ${group.items.map((item) => `<span>${item}</span>`).join('')}
          </div>
        </div>`,
    )
    .join('\n');

  const additionalHtml = c.additional
    .map((row) => `        <b>${row.label}</b>\n        <div>${row.value}</div>`)
    .join('\n');

  return `<!doctype html>
<html lang="${c.htmlLang}">
  <head>
    <meta charset="utf-8" />
    <title>${c.docTitleSuffix}</title>
    <link rel="stylesheet" href="${GOOGLE_FONTS_HREF}" />
    <link rel="stylesheet" href="${cssHref}" />
  </head>
  ${bodyTag}
    <header>
      <h1>${c.name}${nameAltHtml}</h1>
      <div class="title">${p.title}</div>
      <div class="contact">
        <span>${svgIcon(icons.phone)}${c.contact.phone}</span>
        <span>${svgIcon(icons.email)}${c.contact.email}</span>
        <span>${svgIcon(icons.location)}${c.contact.location}</span>
        <a href="${c.contact.linkedinUrl}">${svgIcon(icons.linkedin)}${c.contact.linkedinLabel}</a>${websiteHtml}
      </div>
    </header>

    <section class="summary">
      <h2>${c.headings.summary}</h2>
      <p>${p.summaryLead}</p>${summaryBulletsHtml}
    </section>

    <section>
      <h2>${c.headings.experience}</h2>
      <div class="tl">
${renderTimelineEntries(experience)}
      </div>
    </section>

    <section class="edu">
      <h2>${c.headings.education}</h2>
      <div class="tl">
${renderTimelineEntries(c.education)}
      </div>
    </section>

    <section>
      <h2>${c.headings.achievements}</h2>
      <div class="ach">
${achievementsHtml}
      </div>
    </section>

    <section>
      <h2>${c.headings.skills}</h2>
      <div class="skills">
${skillsHtml}
      </div>
    </section>

    <section>
      <h2>${c.headings.additional}</h2>
      <div class="addl">
${additionalHtml}
      </div>
    </section>
  </body>
</html>
`;
}
