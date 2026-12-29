(() => {
  'use strict';

  // Add verified project records here. The category counts mirror the supplied archive reference;
  // only projects with information visible in the screenshots are populated below.
  const categories = [
 {
  "id": "A",
  "name": "Planning & retirement",
  "count": "02",
  "title": "Financial planning, retirement & pensions",
  "description": "HNW plans · retirement income · pensions · wealth transfer"
 },
 {
  "id": "B",
  "name": "Advice platforms & mortgages",
  "count": "02",
  "title": "Advice platforms, mortgages & protection",
  "description": "Digital planning journeys · mortgage advice · protection"
 },
 {
  "id": "C",
  "name": "Investment & portfolios",
  "count": "04",
  "title": "Investment & portfolio analysis",
  "description": "Asset allocation · portfolio construction · risk"
 }
];

  const projects = [
 {
  "id": "hnw-investment-portfolio-financial-planning",
  "number": "01",
  "category": "A",
  "title": "HNW investment portfolio & financial planning",
  "organisation": "Professional · Bajaj Capital",
  "date": "Mar 2022 – Aug 2025",
  "metric": "€80.5m",
  "metricLabel": "portfolio managed",
  "flagship": true,
  "caseNumber": "Case study 01",
  "question": "How do you grow and protect an €80m HNW and affluent book while keeping every recommendation suitable?",
  "overview": "Managed investment and financial planning for high-net-worth individuals, corporate clients and professionals across a wide range of products and financial goals.",
  "scope": [
   "Investment strategy and asset allocation",
   "Portfolio construction and rebalancing",
   "Alternative investment funds and private equity products",
   "Mutual funds, fixed income and bonds",
   "Retirement and pension planning",
   "Risk profiling and suitability",
   "Tax-efficient financial planning",
   "Client reporting and performance reviews",
   "Client acquisition, retention and relationships"
  ],
  "numbers": [
   [
    "€80.5m",
    "portfolio size"
   ],
   [
    "+25%",
    "portfolio growth"
   ],
   [
    "+30%",
    "client base"
   ],
   [
    "+40%",
    "client satisfaction"
   ]
  ],
  "steps": null,
  "chart": null,
  "table": null,
  "finding": null,
  "recommendation": null,
  "contribution": null,
  "tools": null,
  "whyItMatters": "Shows hands-on investment and client experience in financial services, not only coursework.",
  "downloads": null,
  "availability": null,
  "cautionNote": "Client details are kept confidential."
 },
 {
  "id": "retiremap-closing-the-retirement-gap",
  "number": "02",
  "category": "A",
  "title": "RetireMap: closing the retirement gap",
  "organisation": "Group project · UCD Private Equity & Startup Finance",
  "date": "Jun 2026",
  "metric": "€7.0m",
  "metricLabel": "seed pre-money",
  "flagship": true,
  "caseNumber": "Case study 02",
  "question": "Is a retirement-gap planning app for Irish workers investable at seed, and at what price?",
  "overview": null,
  "scope": null,
  "numbers": [
   [
    "€1.2m",
    "seed raise"
   ],
   [
    "€13.3m",
    "Year 5 ARR"
   ],
   [
    "28.8x",
    "LTV:CAC (4.0x stress)"
   ],
   [
    "10.2x",
    "base-case MOIC"
   ]
  ],
  "steps": [
   "Sized the market bottom-up: TAM €28.5bn (EU workers), SAM €402m (Ireland), Year 3 SOM €5.2m.",
   "Built a 5-year ARR model across employer (B2B2C), direct-subscription and marketplace channels, tied to a sales funnel.",
   "Tested unit economics in base and stress cases: CAC, churn, LTV:CAC and payback.",
   "Valued the round with the VC method, adjusting for Series A dilution, and built the cap table.",
   "Ran founder-risk and default-alive tests and pitched to peers and faculty."
  ],
  "chart": {
   "type": "bars",
   "title": "Modelled ARR, years 1–5 (€m)",
   "rows": [
    [
     "Y1",
     0.27
    ],
    [
     "Y2",
     1.8
    ],
    [
     "Y3",
     5.2
    ],
    [
     "Y4",
     8.58
    ],
    [
     "Y5",
     13.3
    ]
   ],
   "fmt": "€{}m"
  },
  "table": [
   [
    "Scenario",
    "Exit multiple",
    "MOIC",
    "IRR"
   ],
   [
    "Conservative",
    "6x ARR",
    "7.6x",
    "50%"
   ],
   [
    "Base",
    "8x ARR",
    "10.2x",
    "59%"
   ]
  ],
  "finding": "The persona (34, €72k salary) faces a €441k retirement gap on today’s auto-enrolment rates, or €106k on the phased schedule: the product problem. Base-case payback is 2.8 months, 11.9 months under stress.",
  "recommendation": "Raise €1.2m at €7.0m pre-money (14.6% to seed investors), with employer contracts as the core channel.",
  "contribution": null,
  "tools": "Excel (revenue, cap table, VC method)",
  "whyItMatters": "Shows how auto-enrolment, fees and contribution rates drive a client’s retirement outcome, and how a planning product can close the gap.",
  "downloads": [
   [
    "Pitch deck (PDF)",
    "files/RetireMap-Pitch-Deck.pdf"
   ]
  ],
  "availability": null,
  "cautionNote": "Group project at UCD Smurfit. Classmates’ names are removed from the shared deck; the full model is available on request."
 },
 {
  "id": "lifegoals-digital-financial-planning-platform",
  "number": "03",
  "category": "B",
  "title": "LifeGoals: digital financial planning platform",
  "organisation": "Professional · J.P. Nugent",
  "date": "Jul 2026 – present",
  "metric": "12",
  "metricLabel": "partners diligenced",
  "flagship": true,
  "caseNumber": "Case study 03",
  "question": "Which technology partners should a financial planning business build its digital platform on?",
  "overview": null,
  "scope": null,
  "numbers": [
   [
    "12",
    "providers evaluated"
   ],
   [
    "7",
    "criteria"
   ],
   [
    "3",
    "shortlisted"
   ],
   [
    "5",
    "team led"
   ]
  ],
  "steps": [
   "Scored 12 providers across commercial, technical and integration criteria, and shortlisted three partners.",
   "Designed the entire platform: the customer journey and the advice pathway, from first contact to recommendation.",
   "Built an easy, client-friendly financial planning tool that shows people what they are missing if their goals are not planned.",
   "Used the tool to give more advice, generate more leads and make the advice process smoother for clients."
  ],
  "chart": null,
  "table": null,
  "finding": "Clients can see the gap between where they are heading and their goals in minutes, which makes the advice conversation easier to start and the next step clearer.",
  "recommendation": null,
  "contribution": "Designed the platform end to end, from the customer journey and advice pathway to the planning tool, and led the partner evaluation.",
  "tools": null,
  "whyItMatters": "Shows hands-on experience designing the adviser and client planning journey.",
  "downloads": null,
  "availability": null,
  "cautionNote": null
 },
 {
  "id": "mortgagestop-mortgage-proposition-and-business-development",
  "number": "04",
  "category": "B",
  "title": "MortgageStop: mortgage proposition and business development",
  "organisation": "Professional · J.P. Nugent",
  "date": "Jul 2026 – present",
  "metric": "131",
  "metricLabel": "housing developments mapped",
  "flagship": false,
  "caseNumber": "Case study 04",
  "question": "How can a mortgage proposition connect a client’s borrowing decision to their wider financial plan?",
  "overview": "Developing a mortgage advisory proposition that links client financial planning with mortgage origination and adviser workflows.",
  "scope": [
   "First-time buyer journey",
   "Affordability assessment",
   "Mortgage options and lender selection",
   "Application documentation",
   "Protection planning",
   "Irish housing-market research",
   "Builder and development mapping",
   "Lead-generation strategy"
  ],
  "numbers": [
   [
    "8",
    "stage customer journey"
   ],
   [
    "131",
    "Irish developments in pipeline"
   ]
  ],
  "steps": null,
  "chart": null,
  "table": null,
  "finding": null,
  "recommendation": null,
  "contribution": null,
  "tools": null,
  "whyItMatters": "Brings together property, consumer finance and pipeline building.",
  "downloads": null,
  "availability": null,
  "cautionNote": null
 },
 {
  "id": "estimation-risk-in-portfolio-optimisation",
  "number": "05",
  "category": "C",
  "title": "Estimation risk in portfolio optimisation",
  "organisation": "Group 22 · Portfolio & Risk Management",
  "date": "Mar 2026",
  "metric": "0.306 → 0.081",
  "metricLabel": "tangency Sharpe, in vs out of sample",
  "flagship": false,
  "caseNumber": "Case study 05",
  "question": "Do “optimal” mean-variance portfolios survive outside the sample they were built on?",
  "overview": null,
  "scope": null,
  "numbers": null,
  "steps": [
   "Built frontiers for 30 industry portfolios (1980–2025), single stocks and FF3/FF5 factors.",
   "Applied Bayes-Stein mean and Ledoit-Wolf covariance shrinkage.",
   "Ran split-sample tests and Jobson-Korkie / bootstrap Sharpe tests, plus ETF implementation and mutual fund checks."
  ],
  "chart": {
   "type": "bars",
   "title": "Monthly Sharpe ratio, 30 industries",
   "rows": [
    [
     "Tangency in-sample",
     0.306
    ],
    [
     "Tangency out-of-sample",
     0.081
    ],
    [
     "GMV in-sample",
     0.174
    ],
    [
     "GMV out-of-sample",
     0.165
    ]
   ],
   "fmt": "{}"
  },
  "table": null,
  "finding": "The tangency portfolio collapses out of sample, while the minimum-variance portfolio holds up. Constraints cut gross leverage from 5.34x to 1.00x.",
  "recommendation": "Prefer robust portfolios (GMV, shrinkage, constraints) over the textbook tangency portfolio.",
  "contribution": null,
  "tools": "Python · Kenneth French data",
  "whyItMatters": "Shows why robust, diversified portfolios beat “optimal” ones in practice: the basis of sound asset allocation for clients.",
  "downloads": null,
  "availability": "Full report available on request (group work with named classmates).",
  "cautionNote": null
 },
 {
  "id": "market-risk-var-and-expected-shortfall",
  "number": "06",
  "category": "C",
  "title": "Market risk: VaR and Expected Shortfall",
  "organisation": "Group 11 · Portfolio & Risk Management",
  "date": "Apr 2026",
  "metric": "FHS",
  "metricLabel": "model selected",
  "flagship": false,
  "caseNumber": "Case study 06",
  "question": "Which risk model should a board use for one-day VaR and ES on equity, bond and 60/40 portfolios of $1m each?",
  "overview": null,
  "scope": null,
  "numbers": null,
  "steps": [
   "Built Normal, Student-t, historical and filtered historical simulation models.",
   "Backtested with Kupiec, Christoffersen and Acerbi-Szekely at 95%, 97.5% and 99%.",
   "Checked subadditivity and spectral risk; ran sensitivity tests."
  ],
  "chart": null,
  "table": [
   [
    "Portfolio",
    "Filtered HS",
    "Student-t",
    "Normal"
   ],
   [
    "Equity",
    "4/4 tests",
    "4/4",
    "4/4"
   ],
   [
    "Interest rate",
    "4/4",
    "2/4",
    "2/4"
   ],
   [
    "Mixed 60/40",
    "4/4",
    "2/4",
    "3/4"
   ]
  ],
  "finding": "Filtered HS passes all four backtests for every portfolio. Student-t breaks down for bonds (ν ≈ 2). Diversification cuts 60/40 ES by $1,033.",
  "recommendation": "Use Filtered HS as the core model, with quarterly backtest reviews.",
  "contribution": "Coded the parametric Normal and Student-t models and ES analytics, the one-day risk computation and tail figures; co-edited the report.",
  "tools": "Python · LaTeX",
  "whyItMatters": "Shows a clear grasp of downside risk, the basis of suitability and honest conversations with clients about losses.",
  "downloads": null,
  "availability": "Full report available on request (group work with named classmates).",
  "cautionNote": null
 },
 {
  "id": "dell-costco-portfolio-and-bond-analysis",
  "number": "07",
  "category": "C",
  "title": "Dell & Costco: portfolio and bond analysis",
  "organisation": "Group 19 · Capital Markets & Instruments",
  "date": "Sep 2025",
  "metric": "CAL",
  "metricLabel": "my section",
  "flagship": false,
  "caseNumber": "Case study 07",
  "question": "How should an investor combine two very different stocks (DELL, COST) over July 2020 – June 2025?",
  "overview": null,
  "scope": null,
  "numbers": null,
  "steps": [
   "Returns, volatility, correlation and the efficient frontier.",
   "Capital Allocation Line and bond valuation (my parts).",
   "CAPM, beta regressions, Jensen’s alpha and investor utility."
  ],
  "chart": null,
  "table": null,
  "finding": null,
  "recommendation": null,
  "contribution": "Parts 6 and 10: the Capital Allocation Line and bond valuation (calculations, analysis and presentation).",
  "tools": "Excel",
  "whyItMatters": "Practical portfolio construction, bond valuation and risk–return trade-offs.",
  "downloads": null,
  "availability": "Full report available on request (group work with named classmates).",
  "cautionNote": null
 },
 {
  "id": "the-silent-revenue-drain-fx-hedging-for-asset-managers",
  "number": "08",
  "category": "C",
  "title": "The Silent Revenue Drain: FX hedging for asset managers",
  "organisation": "Individual report · Advanced Treasury",
  "date": "Jun 2026",
  "metric": "£97.7m",
  "metricLabel": "annual FX swing",
  "flagship": true,
  "caseNumber": "Case study 08",
  "question": "How much do currency moves erode an asset manager’s reported fees, and is hedging worth it?",
  "overview": null,
  "scope": null,
  "numbers": [
   [
    "£621m",
    "non-GBP fee base"
   ],
   [
    "£97.7m",
    "annual FX swing"
   ],
   [
    "£11.2m",
    "hedging cost"
   ]
  ],
  "steps": [
   "Measured FX translation exposure on foreign-currency management fees, using ICG with Julius Baer and UBS as peers.",
   "Priced forwards with covered interest parity and found the break-even.",
   "Designed a rolling 12-month hedge with IFRS 9 cash-flow hedge accounting."
  ],
  "chart": {
   "type": "bars",
   "title": "ICG example (£m)",
   "rows": [
    [
     "Non-GBP fee base",
     621
    ],
    [
     "Annual FX swing",
     97.7
    ],
    [
     "Hedging cost",
     11.2
    ]
   ],
   "fmt": "£{}m"
  },
  "table": null,
  "finding": "A hedge costing about £11.2m protects against a £97.7m swing in reported fees.",
  "recommendation": "Adopt a rolling 12-month forward programme with board-approved hedge ratios.",
  "contribution": null,
  "tools": "Excel",
  "whyItMatters": "Shows how currency risk quietly erodes a wealth manager’s fee income, and how a simple hedging programme protects it.",
  "downloads": [
   [
    "Board paper (PDF)",
    "files/The-Silent-Revenue-Drain-FX-Hedging.pdf"
   ]
  ],
  "availability": null,
  "cautionNote": "Illustrative estimates based on project assumptions."
 }
];

  const $ = selector => document.querySelector(selector);
  const categoryList = $('#category-list');
  const projectList = $('#project-list');
  const modal = $('#project-modal');
  if (!categoryList || !projectList || !modal) return;

  let activeCategory = 'A';
  let activeProject = null;
  let returnFocus = null;
  let lastFocused = null;
  let previousOverflow = '';
  const dialog = $('.modal-dialog');
  const focusableSelector = 'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

  const renderCategories = () => {
    categoryList.innerHTML = categories.map(category => `
      <button class="category-option${category.id === activeCategory ? ' is-active' : ''}" type="button" data-category="${category.id}" aria-pressed="${category.id === activeCategory}">
        <span>${category.name}</span><span class="category-option-count">${category.count} projects</span>
      </button>`).join('');
  };

  const renderProjects = () => {
    const category = categories.find(item => item.id === activeCategory);
    const visible = projects.filter(project => project.category === activeCategory);
    $('#active-category-kicker').textContent = `Category ${category.id} · ${category.count} projects`;
    $('#active-category-title').textContent = category.title;
    $('#active-category-description').textContent = category.description;
    projectList.classList.remove('is-changing');
    void projectList.offsetWidth;
    projectList.classList.add('is-changing');

    if (!visible.length) {
      projectList.innerHTML = '<div class="archive-empty"><strong>No projects in this category yet.</strong></div>';
      return;
    }
    projectList.innerHTML = visible.map(project => `
      <article class="project-entry" role="button" tabindex="0" data-project="${project.id}" aria-label="Open ${project.title}">
        <div class="project-index"><span>${project.number}</span>${project.flagship ? '<span class="project-flag">Flagship</span>' : ''}</div>
        <div class="project-copy"><h3>${project.title}</h3><p>${project.organisation} · ${project.date}</p></div>
        <div class="project-metric"><strong>${project.metric}</strong><span>${project.metricLabel}</span></div>
        <span class="project-open" aria-hidden="true">→</span>
      </article>`).join('');
  };

  // All project details below are sourced from the supplied portfolio specification.
  const detailTemplate = project => ({
    overview: project.overview || '',
    scope: (project.scope && project.scope.length) ? project.scope : [],
    keyFinding: project.keyFinding || '',
    whyItMatters: project.whyItMatters || ''
  });

  const addSection = (label, content, highlight = false, list = false) => {
    const section = document.createElement('section');
    section.className = `modal-section${highlight ? ' is-highlight' : ''}`;
    const heading = document.createElement('h3');
    heading.className = 'modal-section-label';
    heading.textContent = label;
    const body = document.createElement('div');
    body.className = 'modal-section-content';
    if (list) {
      const ul = document.createElement('ul');
      ul.className = 'modal-scope-list';
      content.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        ul.append(li);
      });
      body.append(ul);
    } else {
      const p = document.createElement('p');
      p.textContent = content;
      body.append(p);
    }
    section.append(heading, body);
    $('#modal-sections').append(section);
  };

  const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const addHTML = (label, html, cls = '') => {
    const section = document.createElement('section');
    section.className = `modal-section ${cls}`.trim();
    section.innerHTML = `<h3 class="modal-section-label">${esc(label)}</h3><div class="modal-section-content">${html}</div>`;
    $('#modal-sections').append(section);
  };
  const chartHTML = ch => {
    const max = Math.max(...ch.rows.map(r => r[1]));
    const fmt = v => (ch.fmt || '{}').replace('{}', v);
    return `<figure class="case-chart"><figcaption>${esc(ch.title)}</figcaption>${ch.rows.map(([l, v]) => `
      <div class="case-bar"><span class="case-bar-label">${esc(l)}</span><span class="case-bar-track"><span class="case-bar-fill" style="--w:${(v / max * 100).toFixed(1)}%"></span></span><span class="case-bar-value">${esc(fmt(v))}</span></div>`).join('')}</figure>`;
  };
  const tableHTML = t => `<div class="case-table-wrap"><table class="case-table"><thead><tr>${t[0].map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const renderModal = project => {
    $('#modal-category').textContent = categories.find(c => c.id === project.category).title;
    $('#modal-title').textContent = project.title;
    $('#modal-organisation').textContent = project.organisation;
    $('#modal-date').textContent = project.date;
    $('#modal-flagship').hidden = !project.flagship;
    $('#modal-metric-value').textContent = project.metric || '—';
    $('#modal-metric-label').textContent = project.metricLabel || '';
    $('#modal-case-number').textContent = project.caseNumber;
    $('#modal-sections').replaceChildren();
    if (project.question) addHTML('The question', `<p class="case-question">${esc(project.question)}</p>`, 'is-highlight');
    if (project.numbers) addHTML('Key numbers', `<div class="case-numbers">${project.numbers.map(([v, l]) => `<div><strong>${esc(v)}</strong><span>${esc(l)}</span></div>`).join('')}</div>`);
    if (project.overview) addHTML('Overview', `<p>${esc(project.overview)}</p>`);
    if (project.scope) addHTML('Scope', `<ul class="modal-scope-list">${project.scope.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`);
    if (project.steps) addHTML('What I did', `<ol class="case-steps">${project.steps.map(i => `<li>${esc(i)}</li>`).join('')}</ol>`);
    if (project.chart) addHTML('The numbers', chartHTML(project.chart));
    if (project.table) addHTML(project.chart ? 'Scenarios' : 'The numbers', tableHTML(project.table));
    if (project.finding) addHTML('Findings', `<p>${esc(project.finding)}</p>`);
    if (project.recommendation) addHTML('Recommendation', `<p>${esc(project.recommendation)}</p>`, 'is-recommendation');
    if (project.contribution) addHTML('My part', `<p>${esc(project.contribution)}</p>`);
    if (project.tools) addHTML('Tools', `<p>${esc(project.tools)}</p>`);
    if (project.whyItMatters) addHTML('Why it matters', `<p>${esc(project.whyItMatters)}</p>`);
    if (project.downloads && project.downloads.length) addHTML('Documents', `<div class="case-downloads">${project.downloads.map(([l, h]) => `<a class="case-download" href="${esc(h)}" target="_blank" rel="noopener">${esc(l)} <span aria-hidden="true">↗</span></a>`).join('')}</div>`);
    else if (project.availability) addHTML('Documents', `<p class="case-avail">${esc(project.availability)}</p>`);
    if (project.cautionNote) addHTML('Note', `<p class="case-note">${esc(project.cautionNote)}</p>`);
    $('#modal-prev').disabled = projects.indexOf(project) <= 0;
    $('#modal-next').disabled = projects.indexOf(project) >= projects.length - 1;
    $('#modal-scroll').scrollTop = 0;
  };

  const openModal = project => {
    activeProject = project;
    returnFocus = document.activeElement;
    lastFocused = null;
    renderModal(project);
    previousOverflow = document.body.style.overflow;
    document.body.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => $('.modal-close').focus({ preventScroll: true }));
  };

  const closeModal = () => {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    document.body.style.overflow = previousOverflow;
    activeProject = null;
    if (returnFocus && document.contains(returnFocus)) returnFocus.focus({ preventScroll: true });
  };

  const moveModal = direction => {
    if (!activeProject) return;
    const index = projects.indexOf(activeProject);
    const next = projects[index + direction];
    if (!next) return;
    activeProject = next;
    if (next.category !== activeCategory) { activeCategory = next.category; renderCategories(); renderProjects(); }
    renderModal(next);
    $('.modal-close').focus({ preventScroll: true });
  };

  categoryList.addEventListener('click', event => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    activeCategory = button.dataset.category;
    renderCategories();
    renderProjects();
  });

  const activateProjectEntry = entry => {
    const project = projects.find(item => item.id === entry.dataset.project);
    if (project) openModal(project);
  };
  projectList.addEventListener('click', event => {
    const entry = event.target.closest('[data-project]');
    if (entry) activateProjectEntry(entry);
  });
  projectList.addEventListener('keydown', event => {
    if (event.target.matches('[data-project]') && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault(); activateProjectEntry(event.target);
    }
  });
  modal.addEventListener('click', event => { if (event.target.closest('[data-modal-close]')) closeModal(); });
  $('#modal-prev').addEventListener('click', () => moveModal(-1));
  $('#modal-next').addEventListener('click', () => moveModal(1));

  document.addEventListener('keydown', event => {
    if (!modal.classList.contains('is-open')) return;
    if (event.key === 'Escape') { event.preventDefault(); closeModal(); return; }
    if (event.key !== 'Tab') return;
    const focusables = [...dialog.querySelectorAll(focusableSelector)].filter(el => !el.hidden && el.offsetParent !== null);
    if (!focusables.length) { event.preventDefault(); dialog.focus(); return; }
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });

  renderCategories();
  renderProjects();
})();
