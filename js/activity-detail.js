const activities = {
  spring: {
    title: '在春天，重新认识一粒种子', category: '四时农耕 · 年度主题活动', year: '时间 · 20XX年春季', date: '20XX年 · 春季', place: '地点 · 云峰耕读园', format: '形式 · 农耕体验与共学', theme: '春日播种与土地观察',
    lead: '这是一段用于呈现活动缘起与核心体验的导语占位。青年伙伴从一粒种子开始，在共同劳动中理解季节、土地与彼此的关系。',
    story: ['活动当天从认识种子与节气开始，参与者随后进入田地完成整理、播种和观察记录。此处未来可替换为真实活动流程与现场故事。','下午的共学环节围绕土地、食物与日常生活展开。此处预留活动成果、讨论内容及后续行动的介绍。'],
    highlights: [['认识一粒种子','品种与生长知识占位'],['完成一次播种','实践流程说明占位'],['留下田野笔记','观察与记录成果占位']]
  },
  mountain: {
    title: '沿着山路去阅读', category: '山野共读 · 自然观察', year: '时间 · 20XX年夏季', date: '20XX年 · 夏季', place: '地点 · 山林路线占位', format: '形式 · 徒步观察与自然共读', theme: '山林行走与自然阅读',
    lead: '沿着山路缓慢行走，把植物、声音与天气当作可以阅读的文本。这段占位导语用于介绍活动方法与参与体验。',
    story: ['参与者在带领下辨认沿途植物、记录环境变化，并在不同观察点完成安静聆听与小组分享。','行走结束后，大家以文字、声音或图像整理当天的发现，让自然观察成为可以持续练习的能力。'],
    highlights: [['山林观察','路线与物种记录占位'],['自然共读','阅读材料与讨论占位'],['声音地图','现场创作成果占位']]
  },
  craft: {
    title: '润唇膏手作课堂',
    category: '匠心手作 · 孟冬特别活动',
    year: '时间 · 2026年冬季',
    date: '2026年 · 冬季',
    place: '地点 · 水墨云峰',
    format: '形式 · 技艺体验',
    theme: '地方材料与传统手作',
    audience: '云峰学园学生',
    cover: 'images/activities/craft/cover.jpg',
    mainImage: {
      src: 'images/activities/craft/cover.jpg',
      alt: '润唇膏手作课堂开场讲解',
      caption: '课堂开场：老师讲解天然植物油脂配比与润唇膏制作流程'
    },
    gallery: [
      {
        src: 'images/activities/craft/01.jpg',
        alt: '活动现场照片 1',
        orientation: 'landscape',
        position: 'center 22%'
      },
      {
        src: 'images/activities/craft/02.jpg',
        alt: '活动现场照片 2',
        orientation: 'landscape',
        position: 'center 22%'
      },
      {
        src: 'images/activities/craft/03.jpg',
        alt: '活动现场照片 3',
        orientation: 'portrait',
        position: '18% 18%'
      },
      {
        src: 'images/activities/craft/04.jpg',
        alt: '活动现场照片 4',
        orientation: 'portrait',
        position: 'center 25%'
      },
      {
        src: 'images/activities/craft/05.jpg',
        alt: '活动现场照片 5',
        orientation: 'portrait',
        position: 'center 52%'
      }
    ],
    lead: '摒弃繁杂，回归自然的馈赠。在这堂充满香气的手作课中，同学们体验了从植物油脂到固态唇膏的奇妙转化。在仪器的碰撞中，同学们亲手调配、耐心等待，定制出一支支精美的猫爪唇膏，用双手留住冬日里的自然温度。',
    story: [
      '重温手作课堂，镜头定格了许多专注而动人的瞬间。没有了平日里的快节奏，同学们在桌前放慢了脚步。无论是聆听老师讲解时的专注眼神，还是称量原料、融制注模时的细致入微，都展现了同学们静下心来打磨一件小物件的匠心。',
      '通过这次活动，耕读园成功地将生活常识与科学实践相结合，让同学们在体验造物乐趣的同时，也收获了属于自己的专属护肤好物与一份难忘的集体回忆。'
    ],
    highlights: [
      ['材料识别', '了解天然植物油脂与蜂蜡特性，学习基础配比原理'],
      ['技艺练习', '体验精准称量、水浴融化及灌装倒模全流程'],
      ['作品分享', '展示专属猫爪润唇膏成品，交流手作体验']
    ],
    note: '本次“润唇膏手作”活动圆满落幕。这不仅是一次解锁生活技能的新奇体验，更是云峰青年耕读园践行“知行合一”理念的生动实践。活动将科学知识科普与手工劳动巧妙结合，让青年们走出了书本，在真实的操作环境中体会到了“纸上得来终觉浅，绝知此事要躬行”的道理。通过这一方小小的手作课堂，我们不仅培养了同学们的专注力与动手能力，更让大家在快节奏的学习生活之余，找到了一处能静心创造、感受生活温度的精神角落。未来，耕读园将继续探索更多元化的实践课程，陪伴青年们在动手与思考中不断成长。'
  },
  'night-talk': {
    title: '围炉交换彼此的答案', category: '山野共读 · 青年夜话', year: '时间 · 20XX年冬季', date: '20XX年 · 冬季', place: '地点 · 围谈场地占位', format: '形式 · 主题分享与开放讨论', theme: '青年行动与乡土想象',
    lead: '围绕一个共同关心的问题，青年伙伴分享各自的行动、困惑与正在寻找的答案。这里用于承载真实的对谈主题。',
    story: ['夜话从几位伙伴的短分享开始，随后进入开放提问与小组交流。现场不追求统一结论，而是鼓励真实经验的相互照见。','讨论结束后，参与者将关键词写入共同笔记，作为未来活动和行动方向的线索。'],
    highlights: [['主题分享','分享嘉宾信息占位'],['开放对谈','讨论议题内容占位'],['共同笔记','现场观点整理占位']]
  },
  'field-class': {
    title: '把课堂搬到田埂上', category: '四时农耕 · 节气共学', year: '时间 · 20XX年节气日', date: '20XX年 · 节气占位', place: '地点 · 农田场域占位', format: '形式 · 户外课堂与田野实践', theme: '节气知识与农事体验',
    lead: '课堂从室内来到田埂，知识也与眼前的作物、土壤和天气建立联系。这里预留真实课程目标与内容说明。',
    story: ['课程围绕当日节气展开，通过观察作物状态、土壤湿度和天气变化，将抽象知识放回真实环境。','参与者分组完成一项简单农事实践，并在结尾整理观察结果与新的问题。'],
    highlights: [['节气观察','物候与天气记录占位'],['田野课堂','课程内容说明占位'],['农事实践','参与任务成果占位']]
  },
  village: {
    title: '用镜头记录村落的一天', category: '乡土实践 · 在地实践', year: '时间 · 20XX年', date: '20XX年 · 日期占位', place: '地点 · 村落名称占位', format: '形式 · 走访记录与影像共创', theme: '村落日常与青年记录',
    lead: '以一天为时间尺度，青年伙伴通过观察、访问与影像记录，尝试理解村落日常中容易被忽略的细节。',
    story: ['活动开始前进行访问方法与影像伦理说明，随后小组进入不同区域完成观察和交流。','傍晚大家整理素材并进行首次分享。这里未来可放置真实作品、受访者故事和活动成果链接。'],
    highlights: [['村落走访','观察路线说明占位'],['人物访问','访问对象信息占位'],['影像共创','作品成果展示占位']]
  }
};

const params = new URLSearchParams(window.location.search);
const requestedId = params.get('id');
const isInvalidId = Boolean(requestedId) && !Object.prototype.hasOwnProperty.call(activities, requestedId);

if (isInvalidId) {
  document.title = '未找到该活动｜云峰青年耕读园';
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
  const activity = (requestedId && activities[requestedId]) || activities.craft;

  document.title = `${activity.title}｜云峰青年耕读园`;
  document.getElementById('nav-activity-title').textContent = activity.title;
  document.getElementById('crumb-title').textContent = activity.title;
  document.getElementById('detail-category').textContent = activity.category;
  document.getElementById('detail-title').textContent = activity.title;
  document.getElementById('detail-year').textContent = activity.year;
  document.getElementById('detail-place').textContent = activity.place;
  document.getElementById('detail-format').textContent = activity.format;
  document.getElementById('detail-lead').textContent = activity.lead;
  document.getElementById('detail-story-one').textContent = activity.story[0] || '';
  const storyTwoEl = document.getElementById('detail-story-two');
  if (activity.story[1]) {
    storyTwoEl.textContent = activity.story[1];
    storyTwoEl.hidden = false;
  } else {
    storyTwoEl.textContent = '';
    storyTwoEl.hidden = true;
  }
  document.getElementById('detail-note').textContent =
    activity.note || '这里预留参与者感受、带队人观察或活动成果总结。未来替换为真实文字后，可以让每个活动页面拥有更完整的故事。';
  document.getElementById('aside-theme').textContent = activity.theme;
  document.getElementById('aside-date').textContent = activity.date;
  document.getElementById('aside-place').textContent = activity.place.replace('地点 · ', '');
  document.getElementById('aside-audience').textContent = activity.audience || '青年伙伴 · 人数占位';
  document.getElementById('detail-highlights').innerHTML = activity.highlights.map(item => `<div class="detail-highlight"><strong>${item[0]}</strong><span>${item[1]}</span></div>`).join('');

  const heroEl = document.getElementById('detail-hero');
  if (heroEl && activity.cover) {
    const resolvedCover = new URL(activity.cover, window.location.href).href;
    heroEl.classList.add('has-cover');
    heroEl.style.setProperty('--hero-cover', `url("${resolvedCover}")`);
  }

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
