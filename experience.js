(() => {
  // A mobile browser can restore a stale horizontal offset after page navigation.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('pageshow', () => {
    if (window.scrollX !== 0) window.scrollTo({ left: 0, top: window.scrollY, behavior: 'instant' });
  });
  const body = document.body;
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  const timeline = document.querySelector('#timeline-entries');
  const detail = document.querySelector('#role-detail');

  const roles = [
 {
  "id": "jp-nugent",
  "period": "Jul 2026 – Present",
  "location": "Dublin",
  "company": "J.P. Nugent",
  "title": "Financial Planning and Mortgage Advisor",
  "description": "Financial planning & mortgage advisory · LifeGoals and MortgageStop · fact finds, cash-flow plans, mortgage and protection advice",
  "metrics": [
   [
    "2",
    "Planning platforms built"
   ],
   [
    "5",
    "Team led"
   ]
  ],
  "expertise": [
   "Financial planning",
   "Cash-flow modelling",
   "Mortgages and protection",
   "Digital planning journeys",
   "Referrals and CRM",
   "Team leadership"
  ],
  "skills": [
   "Lifetime cash-flow modelling",
   "Digital fact-find design",
   "Mortgage and protection advice process",
   "Provider and platform research",
   "Advanced Excel"
  ],
  "awards": [
   "Built a digital financial planning platform"
  ]
 },
 {
  "id": "bajaj",
  "period": "Mar 2022 – Aug 2025",
  "location": "Mumbai",
  "company": "Bajaj Capital",
  "title": "Wealth Manager · Private Clients",
  "badge": "Promoted",
  "previousRole": "Assistant Wealth Manager → Wealth Manager · La Premier team",
  "description": "Investments, pensions, retirement and protection for high-net-worth individuals, corporate clients and professionals.",
  "metrics": [
   [
    "€80.5m",
    "HNW and affluent book"
   ],
   [
    "+25%",
    "Book growth"
   ]
  ],
  "expertise": [
   "Private wealth advisory",
   "Retirement and pensions",
   "Wealth transfer",
   "Suitability",
   "Referrals and introducers",
   "Mentoring 10+ advisers"
  ],
  "skills": [
   "Financial planning",
   "Retirement and pension planning",
   "Attitude to risk and capacity for loss",
   "Suitability and annual reviews",
   "Portfolio reviews and rebalancing",
   "CRM pipeline"
  ],
  "awards": [
   "Best Annual Performer, 3 times",
   "Fast Track Qualifier, 6 times",
   "Gold Club Retirement Planning Award",
   "Silver Club Retirement Planning Award",
   "New Joiner Award",
   "Promoted to a managerial role within a year"
  ],
  "recommendations": [
   {
    "quote": "Ms Pooja Tirupati has been part of our La Premier team in Mumbai as a Wealth manager for more than 3 years now. She has demonstrated fast learning skills and has contributed to the growth of her vertical in a significant manner.",
    "name": "Anil Chopra",
    "role": "Group Director, Corporate Affairs, Bajaj Capital"
   },
   {
    "quote": "I’ve had the pleasure of working with Pooja Tirupati at Bajaj Capital Ltd, and I can confidently say she is one of the most dedicated and client-focused professionals I’ve come across. She brings a rare blend of strong portfolio management skills, exceptional client-handling ability, and an inspiring team spirit.",
    "name": "Surajit Banerjee",
    "role": "HNI & UHNI Unit Head, Bajaj Capital · managed Pooja"
   },
   {
    "quote": "Pooja has been my Wealth Manager for a while and she has been doing an excellent job. She is proactive and keeps me updated with latest information.",
    "name": "Sumit Singh Roy",
    "role": "Head Finance Shared Services · Pooja’s client"
   },
   {
    "quote": "Her ability to provide apt financial guidance and deliver quick solutions with precision and leadership consistently impressed not just me, but the clients and seniors as well. She brings the combination of strategic thinking and attention to detail that makes her an invaluable asset.",
    "name": "Akanksha Kaushik",
    "role": "VP, Investment Banking · worked together 2 years"
   },
   {
    "quote": "She is confident professional, also she is sincere and dedicated. Best part is she uses all her knowledge of CFP and client first approach while dealing with clients.",
    "name": "Vishal Lakhani",
    "role": "Sr. AVP & Branch Head, Bajaj Capital"
   },
   {
    "quote": "Pooja is a very hardworking and relationship oriented person. Her attention to details and solution oriented approach will see her excel further in her career.",
    "name": "Preeti Swaroop",
    "role": "Director, Investment Banking, Bajaj Capital Securities"
   },
   {
    "quote": "Pooja is an exceptionally skilled and dedicated Wealth Manager with a profound understanding of financial planning and investment strategies. Her client-centric approach, combined with a strong work ethic and strategic insight, truly sets her apart.",
    "name": "Siddhi Shah",
    "role": "Wealth Manager, Motilal Oswal · same team"
   },
   {
    "quote": "I know Pooja well. She has good hold on the subject matter, guides well on making a proper financial plan and suggesting the investments.",
    "name": "Tanushri Singh",
    "role": "Manager, Bajaj Capital Investment Advisers"
   }
  ]
 },
 {
  "id": "bnp-paribas",
  "period": "Jul 2020 – Jan 2022",
  "location": "India",
  "company": "BNP Paribas",
  "title": "Investment Adviser",
  "description": "Sharekhan (BNP Paribas) · equity, derivatives, commodity and FX",
  "metrics": [],
  "expertise": [
   "Investment advice",
   "Multi-asset dealing",
   "Portfolio rebalancing",
   "Dealing controls"
  ],
  "skills": [
   "Equity and derivatives execution",
   "Client portfolio rebalancing",
   "Bloomberg",
   "Dealing controls"
  ],
  "awards": [
   "Annual Performer Award"
  ]
 }
];

  // Temporary duplicate entries: replace their details when the remaining
  // company history is available. These intentionally copy the third card.
  // roles.push(
  //   JSON.parse(JSON.stringify(roles[2])),
  //   JSON.parse(JSON.stringify(roles[2]))
  // );

  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  let activeIndex = 1;
  let transitionTimer = 0;
  let transitionFrame = 0;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function buildTimeline() {
    timeline.innerHTML = roles.map((role, index) => `
      <button class="timeline-entry${index === 1 ? ' is-active' : ''}"
        type="button" data-role-index="${index}" aria-pressed="${index === 1}">
        <span class="timeline-period">${escapeHTML(role.period)}</span>
        <span class="timeline-company">${escapeHTML(role.company)}</span>
        <span class="timeline-position">[${escapeHTML(role.title.split(' · ')[0])}]</span>${role.badge ? `<span class="timeline-badge">${escapeHTML(role.badge)}</span>` : ''}
      </button>
    `).join('');
  }

  function setActiveTimeline(index) {
    timeline.querySelectorAll('[data-role-index]').forEach(button => {
      const selected = Number(button.dataset.roleIndex) === index;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }

  let recommendationIndex = 0;

  const tags = list => `<ul class="tag-list">${list.map(t => `<li>${escapeHTML(t)}</li>`).join('')}</ul>`;

  function awardMarkup(awards) {
    if (!awards || !awards.length) return '';
    return `<section class="awards-section">
      <div class="special-section-heading"><h3 class="detail-label">Recognition</h3><span class="special-count">${String(awards.length).padStart(2,'0')} ${awards.length === 1 ? 'HONOUR' : 'HONOURS'}</span></div>
      <div class="awards-list">${awards.map(title => `
        <article class="award-card"><span class="award-icon" aria-hidden="true">✦</span>
          <div><h4>${escapeHTML(title)}</h4></div>
        </article>`).join('')}</div>
    </section>`;
  }

  function recMarkup(role) {
    if (!role.recommendations) return '';
    const r = role.recommendations[recommendationIndex % role.recommendations.length];
    return `<section class="recommendations-section">
      <div class="special-section-heading"><h3 class="detail-label">In their words</h3>
        <a class="linkedin-recommendations-link" href="https://www.linkedin.com/in/poojatirupati/details/recommendations/" target="_blank" rel="noopener noreferrer">View all <span aria-hidden="true">↗</span></a>
        <span class="special-count">${String(recommendationIndex+1).padStart(2,'0')} / ${String(role.recommendations.length).padStart(2,'0')}</span></div>
      <article class="recommendation-card"><p class="recommendation-quote">${escapeHTML(r.quote)}</p>
        <div class="recommendation-person"><strong>${escapeHTML(r.name)}</strong><span>${escapeHTML(r.role)}</span></div>
        <div class="recommendation-controls"><button type="button" data-rec-step="-1" aria-label="Previous recommendation">←</button><button type="button" data-rec-step="1" aria-label="Next recommendation">→</button></div>
      </article>
    </section>`;
  }

  function renderRole(role) {
    const metrics = role.metrics && role.metrics.length ? `<section class="metrics-row metrics-row--${role.metrics.length}">${role.metrics.map(([value,label]) => `
      <div class="metric"><strong>${escapeHTML(value)}</strong><span>${escapeHTML(label)}</span></div>`).join('')}</section>` : '';
    const cols = `<div class="tag-columns">
      <section><h3 class="detail-label">Areas of expertise</h3>${tags(role.expertise)}</section>
      <section><h3 class="detail-label">Skills</h3>${tags(role.skills)}</section></div>`;
    const lower = role.recommendations
      ? `<div class="awards-recommendations">${awardMarkup(role.awards)}${recMarkup(role)}</div>`
      : awardMarkup(role.awards);
    return metrics + cols + lower;
  }

  function populateRole(index) {
    const role = roles[index];
    const special = document.querySelector('#experience-special-content');
    recommendationIndex = 0;
    detail.classList.toggle('is-bajaj', !!role.recommendations);
    document.querySelector('#role-meta').textContent = `${role.location}  ·  ${role.period}`;
    document.querySelector('#role-title').textContent = role.title;
    document.querySelector('#role-company').textContent = role.company;
    document.querySelector('#role-description').textContent = role.description;
    document.querySelectorAll('.contributions-section, #role-detail > .expertise-section').forEach(n => { n.hidden = true; n.style.display = 'none'; });
    special.hidden = false;
    special.innerHTML = renderRole(role);
    document.querySelectorAll('#role-detail .previous-role').forEach(node => node.remove());
    if (role.previousRole) {
      document.querySelector('#role-title').insertAdjacentHTML('afterend',
        `<span class="previous-role">${escapeHTML(role.previousRole)}</span>`);
    }
    wireRecommendationControls();
    if (detail) detail.scrollTop = 0;
  }

  function wireRecommendationControls() {
    const role = roles[activeIndex];
    if (!role || !role.recommendations) return;
    document.querySelectorAll('#experience-special-content [data-rec-step]').forEach(button => {
      button.onclick = () => {
        const direction = Number(button.dataset.recStep);
        const special = document.querySelector('#experience-special-content');
        const card = special.querySelector('.recommendation-card');
        if (!card) return;
        card.classList.remove('recommendation-enter', 'recommendation-leave');
        card.classList.add('recommendation-leave');
        window.setTimeout(() => {
          recommendationIndex = (recommendationIndex + direction + role.recommendations.length) % role.recommendations.length;
          special.innerHTML = renderRole(role);
          const nextCard = special.querySelector('.recommendation-card');
          if (nextCard) nextCard.classList.add('recommendation-enter');
          wireRecommendationControls();
        }, 180);
      };
    });
  }

  function selectRole(index) {
    if (!Number.isInteger(index) || index < 0 || index >= roles.length || index === activeIndex) return;
    activeIndex = index;
    setActiveTimeline(index);

    window.clearTimeout(transitionTimer);
    window.cancelAnimationFrame(transitionFrame);

    if (reducedMotion.matches) {
      detail.classList.remove('is-changing', 'is-entering');
      populateRole(index);
      return;
    }

    detail.classList.remove('is-entering');
    detail.classList.add('is-changing');

    transitionTimer = window.setTimeout(() => {
      populateRole(index);
      detail.classList.remove('is-changing');
      // Force the outgoing state to settle before starting the staggered reveal.
      void detail.offsetWidth;
      transitionFrame = window.requestAnimationFrame(() => {
        detail.classList.add('is-entering');
      });
    }, 175);
  }

  timeline.addEventListener('click', event => {
    const button = event.target.closest('[data-role-index]');
    if (button) selectRole(Number(button.dataset.roleIndex));
  });

  timeline.addEventListener('keydown', event => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    const current = Number(event.target.closest('[data-role-index]')?.dataset.roleIndex ?? activeIndex);
    const next = event.key === 'ArrowRight' ? Math.min(roles.length - 1, current + 1)
      : event.key === 'ArrowLeft' ? Math.max(0, current - 1)
      : event.key === 'Home' ? 0 : roles.length - 1;
    event.preventDefault();
    timeline.querySelector(`[data-role-index="${next}"]`)?.focus();
    selectRole(next);
  });

  detail.addEventListener('animationend', event => {
    if (event.animationName === 'role-content-in' &&
        event.target.matches('.tag-list li:last-child, .expertise-item:last-child')) {
      detail.classList.remove('is-entering');
    }
  });

  const closeMenu = ({ restoreFocus = false } = {}) => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
    nav?.classList.remove('is-open');
    body.classList.remove('menu-open');
    body.style.removeProperty('overflow');
    document.documentElement.style.removeProperty('overflow');
    if (restoreFocus) menuButton?.focus({ preventScroll: true });
  };

  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    if (open) {
      closeMenu();
      return;
    }
    menuButton.setAttribute('aria-expanded', 'true');
    menuButton.setAttribute('aria-label', 'Close navigation');
    nav?.classList.add('is-open');
    body.classList.add('menu-open');
  });
  nav?.addEventListener('click', event => {
    if (event.target.closest('a[href]')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu({ restoreFocus: true });
  });
  document.addEventListener('pointerdown', event => {
    if (nav?.classList.contains('is-open') &&
        !nav.contains(event.target) && !menuButton?.contains(event.target)) closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.matchMedia('(min-width: 761px)').matches) closeMenu();
  }, { passive: true });
  window.addEventListener('pageshow', () => closeMenu());

  document.querySelectorAll('[data-placeholder-link]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      const target = link.getAttribute('href') || 'this destination';
      window.alert(`Development placeholder: replace “${target}” with the verified destination before publishing.`);
    });
  });

  buildTimeline();
  populateRole(1);
  requestAnimationFrame(() => body.classList.add('is-ready'));
})();
