const THEMES = {
  all: {
    pageTitle: '全部活动｜云峰青年耕读园',
    eyebrow: 'ACTIVITY ARCHIVE',
    heroTitleHtml: '每一次走进山野，<br>都是一段新的故事',
    heroIntro: '每一次动手实践，都是全新的体验——一点一滴记录我们亲手创造的美好时刻。',
    sectionTitle: '活动一览',
    breadcrumbHtml: '<a href="index.html">首页</a><span>/</span><span>全部活动</span>'
  },
  farming: {
    pageTitle: '四时躬耕｜云峰青年耕读园',
    eyebrow: 'SEASONAL FARMING · 主题 01',
    heroTitleHtml: '四时躬耕',
    heroIntro: '跟随节气进入田野，在播种、照料与收获中理解土地。',
    sectionTitle: '四时躬耕 · 活动一览',
    breadcrumbHtml: '<a href="index.html">首页</a><span>/</span><a href="activities.html">全部活动</a><span>/</span><span>四时躬耕</span>'
  },
  reading: {
    pageTitle: '匠心手作｜云峰青年耕读园',
    eyebrow: 'HANDCRAFT · 主题 02',
    heroTitleHtml: '匠心手作',
    heroIntro: '香水、胸针、润唇膏，用应季的材料亲手制作精美的生活小物件。',
    sectionTitle: '匠心手作 · 活动一览',
    breadcrumbHtml: '<a href="index.html">首页</a><span>/</span><a href="activities.html">全部活动</a><span>/</span><span>匠心手作</span>'
  },
  practice: {
    pageTitle: '焦点对话｜云峰青年耕读园',
    eyebrow: 'FOCUS DIALOGUE · 主题 03',
    heroTitleHtml: '焦点对话',
    heroIntro: '从实验室到展览馆，和实物对话，和现场对话，和一线工作者对话。',
    sectionTitle: '焦点对话 · 活动一览',
    breadcrumbHtml: '<a href="index.html">首页</a><span>/</span><a href="activities.html">全部活动</a><span>/</span><span>焦点对话</span>'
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
