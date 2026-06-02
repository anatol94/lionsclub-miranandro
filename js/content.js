/* ============================================================
   Lions Club MIRANANDRO — Dynamic Content Loader
   Fetches JSON from /content/ and populates the DOM
   ============================================================ */

const CMS = {

  lang: localStorage.getItem('lc-lang') || 'fr',

  /* ---- Security: escape user-supplied text before HTML interpolation ---- */
  escape(str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(String(str ?? '')));
    return div.innerHTML;
  },

  /* ---- Fetch helpers ---- */
  async fetchJSON(path) {
    const res = await fetch(path);
    if (!res.ok) throw new Error(`Failed to load ${path}`);
    return res.json();
  },

  async fetchNewsFiles() {
    /* Fetch the manifest listing, then each individual file */
    const index = await this.fetchJSON('/content/news-index.json').catch(() => null);
    if (index) {
      return Promise.all(index.map(f => this.fetchJSON(`/content/news/${f}`)));
    }
    /* Fallback: known files (used locally without a server-side listing) */
    const known = [
      '2025-03-15-gala.json',
      '2025-02-02-vaccination.json',
      '2025-01-18-bibliotheque.json'
    ];
    const results = await Promise.allSettled(
      known.map(f => this.fetchJSON(`/content/news/${f}`))
    );
    return results.filter(r => r.status === 'fulfilled').map(r => r.value);
  },

  async fetchTeamFiles() {
    const known = [
      '01-president.json',
      '02-vice-presidente.json',
      '03-secretaire.json',
      '04-tresoriere.json'
    ];
    const results = await Promise.allSettled(
      known.map(f => this.fetchJSON(`/content/team/${f}`))
    );
    return results
      .filter(r => r.status === 'fulfilled')
      .map(r => r.value)
      .sort((a, b) => a.ordre - b.ordre);
  },

  /* ---- Icon helper ---- */
  icon(name, style = '') {
    return `<i data-lucide="${name}" ${style ? `style="${style}"` : ''}></i>`;
  },

  /* ---- News card ---- */
  newsCard(article, delay = '') {
    const title   = this.escape(this.lang === 'en' ? article.titre_en  : article.titre_fr);
    const resume  = this.escape(this.lang === 'en' ? article.resume_en : article.resume_fr);
    const date    = this.escape(this.lang === 'en' ? article.date_en   : article.date_fr);
    const readMore = this.lang === 'en' ? 'Read more' : 'Lire la suite';
    const bg      = this.escape(article.bg_color);
    const stroke  = this.escape(article.icon_color);
    const icon    = this.escape(article.icon);

    return `
      <div class="news-card reveal ${delay}">
        <div class="news-card__placeholder" style="background:${bg}">
          ${this.icon(icon, `stroke:${stroke}`)}
        </div>
        <div class="news-card__body">
          <div class="news-card__date">${date}</div>
          <h3 class="news-card__title">${title}</h3>
          <p class="news-card__excerpt">${resume}</p>
          <a href="news.html" class="news-card__link">${readMore} →</a>
        </div>
      </div>`;
  },

  /* ---- Featured news block ---- */
  featuredNews(article) {
    const title  = this.escape(this.lang === 'en' ? article.titre_en  : article.titre_fr);
    const resume = this.escape(this.lang === 'en' ? article.resume_en : article.resume_fr);
    const date   = this.escape(this.lang === 'en' ? article.date_en   : article.date_fr);
    const badge  = this.lang === 'en' ? 'Featured' : 'À la une';
    const readMore = this.lang === 'en' ? 'Read more' : 'Lire la suite';
    const icon   = this.escape(article.icon);

    return `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:3rem;align-items:center;background:var(--off-white);border-radius:20px;overflow:hidden;margin-bottom:3rem" class="reveal">
        <div style="background:var(--navy);min-height:320px;display:flex;align-items:center;justify-content:center">
          ${this.icon(icon, `width:72px;height:72px;stroke:var(--gold);stroke-width:1.2;fill:none`)}
        </div>
        <div style="padding:2.5rem">
          <span style="display:inline-block;background:var(--gold);color:var(--navy-dark);padding:0.3rem 0.8rem;border-radius:50px;font-family:var(--font-heading);font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:1rem">${badge}</span>
          <div style="font-family:var(--font-heading);font-size:0.82rem;font-weight:600;color:var(--gold-dark);margin-bottom:0.5rem">${date}</div>
          <h2 style="font-size:1.5rem;margin-bottom:1rem">${title}</h2>
          <p>${resume}</p>
          <a href="#" class="btn btn--navy" style="margin-top:0.5rem">${readMore}</a>
        </div>
      </div>`;
  },

  /* ---- Action card ---- */
  actionCard(action, delay = '') {
    const title  = this.escape(this.lang === 'en' ? action.titre_en : action.titre_fr);
    const desc   = this.escape(this.lang === 'en' ? action.desc_en  : action.desc_fr);
    const cats   = {
      sante:        { fr: 'Santé',         en: 'Health' },
      education:    { fr: 'Éducation',     en: 'Education' },
      environnement:{ fr: 'Environnement', en: 'Environment' },
      social:       { fr: 'Social',        en: 'Social' }
    };
    const catLabel = this.escape(cats[action.category]?.[this.lang] || action.category);
    const bg     = this.escape(action.bg_color);
    const stroke = this.escape(action.icon_color);
    const icon   = this.escape(action.icon);
    const cat    = this.escape(action.category);

    return `
      <div class="action-card reveal ${delay}" data-category="${cat}">
        <div class="action-card__placeholder" style="background:${bg}">
          ${this.icon(icon, `stroke:${stroke}`)}
        </div>
        <div class="action-card__body">
          <span class="action-card__category" style="background:${bg};color:${stroke}">${catLabel}</span>
          <h3 class="action-card__title">${title}</h3>
          <p class="action-card__desc">${desc}</p>
        </div>
      </div>`;
  },

  /* ---- Team card ---- */
  teamCard(member, delay = '') {
    const role = this.escape(this.lang === 'en' ? member.role_en : member.role_fr);
    const nom  = this.escape(member.nom);
    const avatar = member.photo
      ? `<img src="${this.escape(member.photo)}" alt="${nom}" class="team-card__avatar" />`
      : `<div class="team-card__avatar-placeholder">${this.icon('user-round')}</div>`;

    return `
      <div class="team-card reveal ${delay}">
        ${avatar}
        <h4 class="team-card__name">${nom}</h4>
        <div class="team-card__role">${role}</div>
      </div>`;
  },

  /* ---- Contact info ---- */
  applySettings(settings) {
    const s = settings;

    /* All pages: update footer contact */
    document.querySelectorAll('[data-cms="email"]').forEach(el => {
      el.textContent = s.email;
    });
    document.querySelectorAll('[data-cms="phone"]').forEach(el => {
      el.textContent = s.phone;
    });
    document.querySelectorAll('[data-cms="address"]').forEach(el => {
      el.textContent = s.address;
    });

    /* Contact page specific */
    const meetingEl = document.querySelector('[data-cms="meeting"]');
    if (meetingEl) {
      const text = this.lang === 'en' ? s.meeting_en : s.meeting_fr;
      meetingEl.textContent = '';
      String(text ?? '').split('\n').forEach((line, i, arr) => {
        meetingEl.appendChild(document.createTextNode(line));
        if (i < arr.length - 1) meetingEl.appendChild(document.createElement('br'));
      });
    }

    /* Social links */
    const socials = { facebook: s.facebook, instagram: s.instagram, linkedin: s.linkedin, youtube: s.youtube };
    Object.entries(socials).forEach(([network, url]) => {
      document.querySelectorAll(`[data-cms-social="${network}"]`).forEach(el => {
        if (url) {
          el.href = url;
          el.style.display = '';
        } else {
          el.style.display = 'none';
        }
      });
    });
  },

  /* ---- Page: index.html ---- */
  async loadHomePage() {
    const [newsArticles, settings] = await Promise.allSettled([
      this.fetchNewsFiles(),
      this.fetchJSON('/content/settings.json')
    ]);

    if (settings.status === 'fulfilled') {
      this.applySettings(settings.value);
    }

    const newsContainer = document.getElementById('cms-news-grid');
    if (newsContainer && newsArticles.status === 'fulfilled') {
      const articles = newsArticles.value.slice(0, 3);
      const delays = ['delay-1', 'delay-2', 'delay-3'];
      newsContainer.innerHTML = articles
        .map((a, i) => this.newsCard(a, delays[i] || ''))
        .join('');
      if (typeof lucide !== 'undefined') lucide.createIcons();
      initReveal();
    }
  },

  /* ---- Page: news.html ---- */
  async loadNewsPage() {
    const [newsArticles, settings] = await Promise.allSettled([
      this.fetchNewsFiles(),
      this.fetchJSON('/content/settings.json')
    ]);

    if (settings.status === 'fulfilled') {
      this.applySettings(settings.value);
    }

    const container = document.getElementById('cms-news-container');
    if (!container || newsArticles.status !== 'fulfilled') return;

    const articles = newsArticles.value;
    const featured = articles.find(a => a.featured);
    const rest     = articles.filter(a => !a.featured);

    let html = '';
    if (featured) html += this.featuredNews(featured);

    html += '<div class="news-grid">';
    const delays = ['delay-1', 'delay-2', 'delay-3', 'delay-1', 'delay-2', 'delay-3'];
    rest.forEach((a, i) => { html += this.newsCard(a, delays[i] || ''); });
    html += '</div>';

    container.innerHTML = html;
    if (typeof lucide !== 'undefined') lucide.createIcons();
    initReveal();
  },

  /* ---- Page: actions.html ---- */
  async loadActionsPage() {
    const [actionsData, settings] = await Promise.allSettled([
      this.fetchJSON('/content/actions.json'),
      this.fetchJSON('/content/settings.json')
    ]);

    if (settings.status === 'fulfilled') {
      this.applySettings(settings.value);
    }

    const container = document.getElementById('cms-actions-grid');
    if (!container || actionsData.status !== 'fulfilled') return;

    const delays = ['delay-1', 'delay-2', 'delay-3'];
    container.innerHTML = actionsData.value.actions
      .map((a, i) => this.actionCard(a, delays[i % 3]))
      .join('');

    if (typeof lucide !== 'undefined') lucide.createIcons();
    initReveal();
    initFilter();
  },

  /* ---- Page: about.html ---- */
  async loadAboutPage() {
    const [teamData, settings] = await Promise.allSettled([
      this.fetchTeamFiles(),
      this.fetchJSON('/content/settings.json')
    ]);

    if (settings.status === 'fulfilled') {
      this.applySettings(settings.value);
    }

    const container = document.getElementById('cms-team-grid');
    if (!container || teamData.status !== 'fulfilled') return;

    const delays = ['delay-1', 'delay-2', 'delay-3', 'delay-4'];
    container.innerHTML = teamData.value
      .map((m, i) => this.teamCard(m, delays[i] || ''))
      .join('');

    if (typeof lucide !== 'undefined') lucide.createIcons();
    initReveal();
  },

  /* ---- Page: contact.html ---- */
  async loadContactPage() {
    const settings = await this.fetchJSON('/content/settings.json').catch(() => null);
    if (settings) this.applySettings(settings);
  },

  /* ---- Auto-detect page ---- */
  async init() {
    const page = location.pathname.split('/').pop() || 'index.html';
    try {
      if (page === '' || page === 'index.html') {
        await this.loadHomePage();
      } else if (page === 'news.html') {
        await this.loadNewsPage();
      } else if (page === 'actions.html') {
        await this.loadActionsPage();
      } else if (page === 'about.html') {
        await this.loadAboutPage();
      } else if (page === 'contact.html' || page === 'join.html') {
        await this.loadContactPage();
      }
    } catch (err) {
      console.warn('CMS content load error:', err);
    }
  }
};

document.addEventListener('DOMContentLoaded', () => CMS.init());
