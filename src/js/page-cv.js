// ============================================================
// CV страница — рендер секций
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  const c = initPage('cv');
  const cv = c.cv;
  const main = document.getElementById('main');

  // Секции CV в порядке отображения.
  // Номер секции — по индексу (см. sectionN); источник порядка только здесь.
  const sections = [
    [sectionCvAbout,     cv.about],
    [sectionExperience,  cv.experience],
    [sectionCases,       cv.cases],
    [sectionSkills,      cv.skills],
    [sectionLanguages,   cv.languages],
    [sectionEducation,   cv.education],
    [renderContacts,     takeaway(c)],
  ];
  main.innerHTML = sections.map(([fn, data], i) => fn(data, sectionN(i))).join('');

  initScrollReveal();
  initCaseAccordion();
});

// ── Контакты CV: резюме первым пунктом ──
// Список тот же, что на личной странице, плюс строка с PDF впереди. Собираем
// локальную копию: c.contacts не мутируется, поэтому на /life/ резюме не течёт.
function takeaway(c) {
  const pdf = {
    label: c.cv.contact.label,
    handle: 'PDF · ' + updatedLabel(c.meta),
    href: cvPdfHref(),
    icon: 'download',
  };
  return {
    ...c.contacts,
    title: c.cv.contact.title,
    sub: c.cv.contact.sub,
    links: [pdf, ...c.contacts.links],
  };
}

function initCaseAccordion() {
  let transitioning = false;

  document.querySelectorAll('.case-header').forEach(btn => {
    btn.addEventListener('click', () => {
      if (transitioning) return;
      transitioning = true;

      const item = btn.parentNode;
      const isOpen = item.classList.contains('is-open');
      // Закрыть все
      document.querySelectorAll('.case-item.is-open').forEach(el => {
        el.classList.remove('is-open');
        el.querySelector('.case-header').setAttribute('aria-expanded', 'false');
      });
      // Открыть текущий (если был закрыт)
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }

      setTimeout(() => { transitioning = false; }, 350);
    });
  });
}

// ── About (CV) ──
function sectionCvAbout(d, n) {
  const body = d.body.map(p => `<p class="para">${p}</p>`).join('');

  return `<section class="sect sect-about" id="about">`
    + asciiRuleHTML(d.head, n)
    + `<div class="sect-grid">`
    +   `<div class="sect-title"><h2>${d.title}</h2></div>`
    +   `<div class="sect-body">${body}</div>`
    + `</div>`
    + `</section>`;
}

// ── Experience ──
function sectionExperience(d, n) {
  const items = d.items.map(exp => {
    const groups = exp.groups.map(g => {
      const lis = g.items.map(item => `<li>${item}</li>`).join('');
      return `<div class="exp-group-title">${g.title}</div>`
        + `<ul class="exp-list-items">${lis}</ul>`;
    }).join('');

    return `<article class="exp-item">`
      + `<div class="exp-head">`
      +   `<div class="exp-title">${exp.title}</div>`
      +   `<div class="exp-period">${exp.period}</div>`
      + `</div>`
      + `<div class="exp-company">${exp.company}</div>`
      + `<p class="exp-project">${exp.project}</p>`
      + groups
      + `</article>`;
  }).join('');

  return `<section class="sect sect-experience" id="experience">`
    + asciiRuleHTML(d.head, n)
    + `<div class="sect-grid">`
    +   `<div class="sect-title"><h2>${d.title}</h2></div>`
    +   `<div class="exp-list stagger">${items}</div>`
    + `</div>`
    + `</section>`;
}

// ── Cases (accordion) ──
function sectionCases(d, n) {
  const items = d.items.map(c =>
    `<article class="case-item">`
    + `<button class="case-header" aria-expanded="false">`
    +   `<div class="case-num">${c.num}</div>`
    +   `<h3 class="case-title">${escapeHTML(c.title)}</h3>`
    +   `<span class="case-chevron">${icon('arrow', 14)}</span>`
    + `</button>`
    + `<div class="case-body">`
    +   `<div class="case-body-inner">`
    +     `<div class="case-block">`
    +       `<div class="case-label">${_lang === 'en' ? 'Challenge' : 'Задача'}</div>`
    +       `<p class="case-text">${c.task}</p>`
    +     `</div>`
    +     `<div class="case-block">`
    +       `<div class="case-label">${_lang === 'en' ? 'Solution' : 'Что сделал'}</div>`
    +       `<p class="case-text">${c.did}</p>`
    +     `</div>`
    +     `<div class="case-block">`
    +       `<div class="case-label">${_lang === 'en' ? 'Result' : 'Результат'}</div>`
    +       `<p class="case-text">${c.result}</p>`
    +     `</div>`
    +     `<div class="case-block">`
    +       `<div class="case-label">${_lang === 'en' ? 'Lesson' : 'Урок'}</div>`
    +       `<p class="case-text">${c.lesson}</p>`
    +     `</div>`
    +   `</div>`
    + `</div>`
    + `</article>`
  ).join('');

  return `<section class="sect sect-cases" id="cases">`
    + asciiRuleHTML(d.head, n)
    + `<div class="sect-grid">`
    +   `<div class="sect-title"><h2>${d.title}</h2></div>`
    +   `<div class="cases-list stagger">${items}</div>`
    + `</div>`
    + `</section>`;
}

// ── Skills ──
function sectionSkills(d, n) {
  const groups = d.groups.map(g => {
    const tags = g.items.map(t => `<span class="skill-tag">${escapeHTML(t)}</span>`).join('');
    return `<div class="skill-group">`
      + `<div class="skill-group-title">${g.title}</div>`
      + `<div class="skill-tags">${tags}</div>`
      + `</div>`;
  }).join('');

  return `<section class="sect sect-skills" id="skills">`
    + asciiRuleHTML(d.head, n)
    + `<div class="sect-grid">`
    +   `<div class="sect-title"><h2>${d.title}</h2></div>`
    +   `<div class="skills-grid stagger">${groups}</div>`
    + `</div>`
    + `</section>`;
}

// ── Languages ──
function sectionLanguages(d, n) {
  const items = d.items.map(l =>
    `<div class="lang-item">`
    + `<span class="lang-name">${escapeHTML(l.name)}</span>`
    + `<span class="lang-level">${l.level}</span>`
    + `</div>`
  ).join('');

  return `<section class="sect sect-languages" id="languages">`
    + asciiRuleHTML(d.head, n)
    + `<div class="sect-grid">`
    +   `<div class="sect-title"><h2>${d.title}</h2></div>`
    +   `<div class="lang-list">${items}</div>`
    + `</div>`
    + `</section>`;
}

// ── Education ──
function sectionEducation(d, n) {
  const items = d.items.map(e =>
    `<div class="edu-item">`
    + `<div class="edu-title">${escapeHTML(e.title)}</div>`
    + `<div class="edu-detail">${e.detail}</div>`
    + `<div class="edu-year">${e.year}</div>`
    + `</div>`
  ).join('');

  return `<section class="sect sect-education" id="education">`
    + asciiRuleHTML(d.head, n)
    + `<div class="sect-grid">`
    +   `<div class="sect-title"><h2>${d.title}</h2></div>`
    +   `<div class="edu-list">${items}</div>`
    + `</div>`
    + `</section>`;
}
