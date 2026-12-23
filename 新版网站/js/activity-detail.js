const { activities, shown: shownActivities, S: SITE, esc: escText } = window.YF;
const params = new URLSearchParams(window.location.search);
const requestedId = params.get('id');
const isInvalidId = Boolean(requestedId) && !Object.prototype.hasOwnProperty.call(activities, requestedId);

if (isInvalidId) {
  document.title = '未找到该活动｜' + SITE.site.name;
  document.getElementById('nav-activity-title').textContent = '未找到对应活动';
  document.getElementById('crumb-title').textContent = '未找到对应活动';
  document.getElementById('detail-category').textContent = '活动提示';
  document.getElementById('detail-title').textContent = '未找到对应活动';

  const metaEl = document.querySelector('.detail-meta');
  if (metaEl) metaEl.hidden = true;
  const asideEl = document.querySelector('.detail-aside');
  if (asideEl) asideEl.hidden = true;
  const layoutEl = document.querySelector('.detail-layout');
  if (layoutEl) layoutEl.style.gridTemplateColumns = '1fr';

  const articleEl = document.querySelector('.detail-article');
  if (articleEl) {
    articleEl.innerHTML = `
      <div class="detail-not-found">
        <h2>该活动页面不存在或链接已更新</h2>
        <p>请返回「全部活动」浏览已发布的活动记录，或回到首页继续探索云峰青年耕读园。</p>
        <div class="detail-not-found-actions">
          <a class="button button-gold" href="activities.html">返回全部活动</a>
          <a class="button button-outline" href="index.html">回到首页</a>
        </div>
      </div>
    `;
  }
} else {
  const activity = (requestedId && activities[requestedId]) || activities.craft || shownActivities[0];

  document.title = `${activity.title}｜${SITE.site.name}`;
  document.getElementById('nav-activity-title').textContent = activity.title;
  document.getElementById('crumb-title').textContent = activity.title;
  document.getElementById('detail-category').textContent = activity.tag;
  document.getElementById('detail-title').textContent = activity.title;
  const put = (id, text, hideWhenEmpty) => { const el = document.getElementById(id); el.textContent = text || ''; if (hideWhenEmpty) (hideWhenEmpty === 'row' ? el.parentElement : el).hidden = !text; return el; };
  put('detail-year', activity.when && `时间 · ${activity.when}`, true);
  put('detail-place', activity.place && `地点 · ${activity.place}`, true);
  put('detail-format', activity.format && `形式 · ${activity.format}`, true);
  put('detail-lead', activity.lead, true);
  // 回顾：一段对应一个段落，数量不限；没有填写的部分整块不显示
  const story = (activity.story || []).filter(Boolean), storyOne = put('detail-story-one', story[0], true), storyTwo = put('detail-story-two', story[1], true);
  let lastStory = storyTwo; story.slice(2).forEach(text => { const p = document.createElement('p'); p.textContent = text; lastStory.after(p); lastStory = p; });
  document.getElementById('detail-story-title').hidden = !story.length;
  put('detail-note', activity.note, true); document.getElementById('detail-note-title').hidden = !activity.note;
  put('aside-theme', activity.theme, 'row'); put('aside-date', activity.date || activity.when, 'row'); put('aside-place', activity.place, 'row'); put('aside-audience', activity.audience, 'row');
  const highlights = (activity.highlights || []).filter(h => h && (h[0] || h[1])), highlightsEl = document.getElementById('detail-highlights');
  highlightsEl.innerHTML = highlights.map(item => `<div class="detail-highlight"><strong>${escText(item[0])}</strong><span>${escText(item[1])}</span></div>`).join('');
  highlightsEl.hidden = document.getElementById('detail-highlights-title').hidden = !highlights.length;
  // 编辑器预览用：每一处对应哪一项内容
  Object.entries({ 'detail-title': 'title', 'detail-category': 'tag', 'detail-year': 'when', 'detail-place': 'place', 'detail-format': 'format', 'detail-lead': 'lead', 'detail-story-one': 'story', 'detail-story-two': 'story', 'detail-highlights': 'highlights', 'detail-note': 'note', 'detail-main-media': 'mainSrc', 'detail-scene-media': 'gallery', 'aside-theme': 'theme', 'aside-date': 'date', 'aside-place': 'place', 'aside-audience': 'audience' }).forEach(([id, key]) => { document.getElementById(id).dataset.yf = `activity.${activity.id}.${key}`; });

  const heroEl = document.getElementById('detail-hero');
  if (heroEl && activity.cover) {
    const resolvedCover = new URL(activity.cover, window.location.href).href;
    heroEl.classList.add('has-cover');
    heroEl.style.setProperty('--hero-cover', `url("${resolvedCover}")`);
  }

  if (!activity.holders) { if (!activity.mainImage) document.getElementById('detail-main-media').remove(); if (!(activity.gallery || []).length) document.getElementById('detail-scene-media').remove(); }

  const lightboxPhotos = [];
  const createPhotoFigure = (photo, index, { className = '', eager = false } = {}) => {
    const figure = document.createElement('figure');
    if (className) figure.className = className;

    const trigger = document.createElement('button');
    trigger.className = 'detail-photo-trigger';
    trigger.type = 'button';
    trigger.dataset.lightboxIndex = String(index);
    trigger.setAttribute('aria-label', `放大查看：${photo.alt || photo.caption || activity.title}`);

    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = photo.alt || photo.caption || activity.title;
    img.loading = eager ? 'eager' : 'lazy';
    if (photo.position) img.style.objectPosition = photo.position;
    trigger.appendChild(img);
    figure.appendChild(trigger);

    if (photo.caption) {
      const figcaption = document.createElement('figcaption');
      figcaption.textContent = photo.caption;
      figure.appendChild(figcaption);
    }

    return figure;
  };

  const mainMediaEl = document.getElementById('detail-main-media');
  if (mainMediaEl && activity.mainImage) {
    const index = lightboxPhotos.push(activity.mainImage) - 1;
    const figure = createPhotoFigure(activity.mainImage, index, { className: 'detail-figure', eager: true });
    figure.dataset.yf = mainMediaEl.dataset.yf;
    mainMediaEl.replaceWith(figure);
  }

  const sceneMediaEl = document.getElementById('detail-scene-media');
  if (sceneMediaEl && Array.isArray(activity.gallery) && activity.gallery.length > 0) {
    const galleryContainer = document.createElement('div');
    galleryContainer.className = 'detail-gallery';

    const indexedItems = activity.gallery.map(item => ({
      item,
      index: lightboxPhotos.push(item) - 1
    }));

    const landscapeItems = indexedItems.filter(entry => entry.item.orientation !== 'portrait');
    const portraitItems = indexedItems.filter(entry => entry.item.orientation === 'portrait');

    const rows = (landscapeItems.length === 2 && portraitItems.length === 3)
      ? (galleryContainer.className = 'detail-gallery is-bento-5', [
          { list: [landscapeItems[0], portraitItems[1]], rowClass: 'detail-gallery-row bento-row-top' },
          { list: [portraitItems[0], landscapeItems[1], portraitItems[2]], rowClass: 'detail-gallery-row bento-row-bottom' }
        ])
      : [
          { list: landscapeItems, rowClass: 'detail-gallery-row is-landscape' },
          { list: portraitItems, rowClass: 'detail-gallery-row is-portrait' }
        ];

    rows.forEach(({ list, rowClass }) => {
      if (list.length === 0) return;
      const row = document.createElement('div');
      row.className = rowClass;
      list.forEach(({ item, index }) => {
        row.appendChild(createPhotoFigure(item, index, { className: 'detail-gallery-item' }));
      });
      galleryContainer.appendChild(row);
    });

    galleryContainer.dataset.yf = sceneMediaEl.dataset.yf;
    sceneMediaEl.replaceWith(galleryContainer);
  }

  if (lightboxPhotos.length > 0) {
    const lightbox = document.createElement('div');
    lightbox.className = 'photo-lightbox';
    lightbox.hidden = true;
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', '活动照片大图预览');

    const closeBtn = document.createElement('button');
    closeBtn.className = 'lightbox-close';
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', '关闭大图预览');
    closeBtn.textContent = '×';

    const prevBtn = document.createElement('button');
    prevBtn.className = 'lightbox-nav lightbox-prev';
    prevBtn.type = 'button';
    prevBtn.setAttribute('aria-label', '上一张照片');
    prevBtn.textContent = '‹';

    const nextBtn = document.createElement('button');
    nextBtn.className = 'lightbox-nav lightbox-next';
    nextBtn.type = 'button';
    nextBtn.setAttribute('aria-label', '下一张照片');
    nextBtn.textContent = '›';

    const stage = document.createElement('figure');
    stage.className = 'lightbox-stage';
    const stageImg = document.createElement('img');
    const stageCaption = document.createElement('figcaption');
    const stageMeta = document.createElement('div');
    stageMeta.className = 'lightbox-meta';
    const captionText = document.createElement('span');
    const counterText = document.createElement('small');

    stageMeta.appendChild(captionText);
    stageMeta.appendChild(counterText);
    stageCaption.appendChild(stageMeta);
    stage.appendChild(stageImg);
    stage.appendChild(stageCaption);

    lightbox.appendChild(closeBtn);
    lightbox.appendChild(prevBtn);
    lightbox.appendChild(stage);
    lightbox.appendChild(nextBtn);
    document.body.appendChild(lightbox);

    let currentIndex = 0;
    let lastTrigger = null;

    const showPhoto = index => {
      currentIndex = (index + lightboxPhotos.length) % lightboxPhotos.length;
      const photo = lightboxPhotos[currentIndex];
      stageImg.src = photo.src;
      stageImg.alt = photo.alt || photo.caption || activity.title;
      captionText.textContent = photo.caption || '';
      counterText.textContent = `${currentIndex + 1} / ${lightboxPhotos.length}`;
      const multi = lightboxPhotos.length > 1;
      prevBtn.hidden = !multi;
      nextBtn.hidden = !multi;
    };

    const openLightbox = (index, trigger) => {
      lastTrigger = trigger || null;
      showPhoto(index);
      lightbox.hidden = false;
      document.body.classList.add('lightbox-open');
      closeBtn.focus();
    };

    const closeLightbox = () => {
      if (lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.classList.remove('lightbox-open');
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
      lastTrigger = null;
    };

    document.addEventListener('click', event => {
      const trigger = event.target.closest('.detail-photo-trigger');
      if (!trigger) return;
      const idx = Number(trigger.dataset.lightboxIndex);
      if (!Number.isNaN(idx)) openLightbox(idx, trigger);
    });

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', () => showPhoto(currentIndex - 1));
    nextBtn.addEventListener('click', () => showPhoto(currentIndex + 1));

    lightbox.addEventListener('click', event => {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', event => {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPhoto(currentIndex - 1);
      if (event.key === 'ArrowRight') showPhoto(currentIndex + 1);
    });
  }
}
