const { S: SITE, rich: richText, esc: escText } = window.YF;
const crumb = name => `<a href="index.html">${escText(SITE.site.nav.home)}</a><span>/</span>` + (name ? `<a href="activities.html">${escText(SITE.site.nav.archive)}</a><span>/</span><span>${escText(name)}</span>` : `<span>${escText(SITE.site.nav.archive)}</span>`);
const THEMES = {
  all: { path: 'archive', pageTitle: `${SITE.site.nav.archive}｜${SITE.site.name}`, eyebrow: SITE.archive.eyebrow, title: SITE.archive.title, intro: SITE.archive.intro, sectionTitle: SITE.archive.list, breadcrumbHtml: crumb() }
};
SITE.categories.forEach((c, i) => { THEMES[c.key] = { path: `categories.${i}`, pageTitle: `${c.name}｜${SITE.site.name}`, eyebrow: c.eyebrow, title: c.name, intro: c.text, sectionTitle: `${c.name} · ${SITE.archive.list}`, breadcrumbHtml: crumb(c.name) }; });

const breadcrumbEl = document.getElementById('archive-breadcrumb');
const eyebrowEl = document.getElementById('archive-eyebrow');
const heroTitleEl = document.getElementById('archive-hero-title');
const heroIntroEl = document.getElementById('archive-hero-intro');
const sectionTitleEl = document.getElementById('archive-title');
const subtitleEl = document.getElementById('archive-subtitle');
const listEl = document.querySelector('.activity-list');
const cards = [...document.querySelectorAll('.activity-list .activity-card')];

const getCategoryFromUrl = () => {
  const key = new URLSearchParams(window.location.search).get('category');
  return key && Object.prototype.hasOwnProperty.call(THEMES, key) ? key : 'all';
};

const applyCategory = category => {
  const theme = THEMES[category] || THEMES.all;

  document.title = theme.pageTitle;
  if (breadcrumbEl) breadcrumbEl.innerHTML = theme.breadcrumbHtml;
  if (eyebrowEl) eyebrowEl.innerHTML = `<span></span>${escText(theme.eyebrow)}`;
  if (heroTitleEl) heroTitleEl.innerHTML = richText(theme.title);
  if (heroIntroEl) heroIntroEl.textContent = theme.intro;
  if (sectionTitleEl) sectionTitleEl.textContent = theme.sectionTitle;

  [[eyebrowEl, 'eyebrow'], [heroTitleEl, category === 'all' ? 'title' : 'name'], [heroIntroEl, category === 'all' ? 'intro' : 'text']].forEach(([el, key]) => { if (el) el.dataset.yf = `${theme.path}.${key}`; });

  let visibleCount = 0;
  cards.forEach(card => {
    const matches = category === 'all' || card.dataset.category === category;
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  if (listEl) listEl.classList.toggle('is-filtered', category !== 'all');
  if (subtitleEl) {
    subtitleEl.textContent = `当前共展示 ${visibleCount} 场活动记录，点击任一卡片可查看详情。`;
  }
};

applyCategory(getCategoryFromUrl());
