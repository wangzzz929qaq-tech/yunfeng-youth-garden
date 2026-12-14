const THEMES = {
  all: {
    pageTitle: '全部活动｜云峰青年耕读园',
    eyebrow: 'ACTIVITY ARCHIVE',
    heroTitleHtml: '每一次走进山野，<br>都是一段新的故事',
    heroIntro: '这里集中展示耕读园的活动记录，点击任一活动卡片即可查看对应详情内容。',
    sectionTitle: '活动一览',
    breadcrumbHtml: '<a href="index.html">首页</a><span>/</span><span>全部活动</span>'
  },
  farming: {
    pageTitle: '四时农耕｜云峰青年耕读园',
    eyebrow: 'SEASONAL FARMING · 主题 01',
    heroTitleHtml: '四时农耕',
    heroIntro: '跟随节气进入田野，在播种、照料与收获中理解土地。',
    sectionTitle: '四时农耕 · 活动一览',
    breadcrumbHtml: '<a href="index.html">首页</a><span>/</span><a href="activities.html">全部活动</a><span>/</span><span>四时农耕</span>'
  },
  reading: {
    pageTitle: '山野共读｜云峰青年耕读园',
    eyebrow: 'NATURE READING · 主题 02',
    heroTitleHtml: '山野共读',
    heroIntro: '以自然为背景展开阅读与对话，让知识回到真实的生活现场。',
    sectionTitle: '山野共读 · 活动一览',
    breadcrumbHtml: '<a href="index.html">首页</a><span>/</span><a href="activities.html">全部活动</a><span>/</span><span>山野共读</span>'
  },
  practice: {
    pageTitle: '乡土实践｜云峰青年耕读园',
    eyebrow: 'LOCAL PRACTICE · 主题 03',
    heroTitleHtml: '乡土实践',
    heroIntro: '从村落观察到共同创作，以青年行动回应真实的在地议题。',
    sectionTitle: '乡土实践 · 活动一览',
    breadcrumbHtml: '<a href="index.html">首页</a><span>/</span><a href="activities.html">全部活动</a><span>/</span><span>乡土实践</span>'
  }
};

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
  if (eyebrowEl) eyebrowEl.innerHTML = `<span></span>${theme.eyebrow}`;
  if (heroTitleEl) heroTitleEl.innerHTML = theme.heroTitleHtml;
  if (heroIntroEl) heroIntroEl.textContent = theme.heroIntro;
  if (sectionTitleEl) sectionTitleEl.textContent = theme.sectionTitle;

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
