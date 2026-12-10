(() => {
  'use strict';
  const d = window.PORTFOLIO;
  const main = document.getElementById('main');
  const syncVideos = () => main.querySelectorAll('.section-gallery').forEach(g => {
    const vs = [...g.querySelectorAll('video[data-sync]')];
    if (vs.length < 2 || g.dataset.synced) return;
    g.dataset.synced = '1';
    const lead = vs[0], rest = vs.slice(1);
    const align = () => rest.forEach(v => {
      if (Math.abs(v.currentTime - lead.currentTime) > 0.08) v.currentTime = lead.currentTime;
      if (v.paused && !lead.paused) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
    });
    ['timeupdate', 'seeked', 'play'].forEach(e => lead.addEventListener(e, align));
  });
  new MutationObserver(() => { main.querySelectorAll("video[autoplay]").forEach(v => { v.muted = true; const p = v.play(); if (p && p.catch) p.catch(() => {}); }); syncVideos(); }).observe(main, {childList: true, subtree: true});
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const rich = value => esc(value).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>').replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>');
  const safe = url => {
    if (!url || /^(?:javascript|data|vbscript):/i.test(url) || /^\/\//.test(url)) return '';
    return esc(url);
  };
  const external = (url, label) => safe(url) ? `<a href="${safe(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>` : '';
  const ico = {
    mail: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    scholar: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v5M8 8v.01M12 16v-5M12 13c0-1.5 1-2 2.2-2S16 12 16 13.5V16"/></svg>',
    cv: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
    external: '<svg class="contact-trail" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    chevron: '<svg class="contact-trail contact-chevron" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    copy: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>'
  };
  const contactBlock = () => {
    const items = [];
    if (d.email) items.push('<li class="contact-item"><button class="contact-toggle" type="button" id="email-toggle" aria-expanded="false" aria-controls="email-panel">' + ico.mail + '<span class="contact-label">Email</span>' + ico.chevron + '</button><div class="email-panel" id="email-panel" hidden><span class="email-address">' + esc(d.email) + '</span><button class="email-copy" type="button" id="copy-email" aria-label="Copy email">' + ico.copy + '<span>Copy email</span></button></div></li>');
    const link = (url, label, icon) => safe(url) ? '<li class="contact-item"><a class="contact-link" href="' + safe(url) + '" target="_blank" rel="noopener noreferrer">' + icon + '<span class="contact-label">' + esc(label) + '</span>' + ico.external + '</a></li>' : '';
    items.push(link(d.links.scholar, 'Google Scholar', ico.scholar), link(d.links.linkedin, 'LinkedIn', ico.linkedin));
    items.push('<li class="contact-item"><a class="contact-link" href="#cv">' + ico.cv + '<span class="contact-label">CV</span></a></li>');
    return '<ul class="contact-list">' + items.join('') + '</ul>';
  };
  const labLink = () => safe(d.labUrl) ? `<a href="${safe(d.labUrl)}" target="_blank" rel="noopener noreferrer">${esc(d.lab)}</a>` : esc(d.lab);
  const nav = [['about','About'],['research','Research'],['projects','Projects'],['publications','Publications'],['extracurricular','Extracurricular Activities'],['album','Album']];
  const tags = items => `<div class="tags">${items.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>`;
  const draft = () => d.draft ? '<div class="draft-note"><span class="draft-dot"></span>Portfolio draft · Images and videos to be added.</div>' : '';
  const projectHref = p => `#project/${encodeURIComponent(p.id)}`;
  function media(p, detail = false) {
    const src = safe(p.media);
    let body;
    if (!src) body = `<div class="media-placeholder"><span class="symbol" aria-hidden="true">▷</span><b>${esc(p.mediaLabel)}</b><small>${esc(p.mediaHint)}</small></div>`;
    else if (/\.(mp4|webm|ogv)(?:\?.*)?$/i.test(p.media)) body = `<video autoplay muted loop playsinline preload="auto" ${p.poster ? `poster="${safe(p.poster)}"` : ''} aria-label="${esc(p.mediaAlt)}"><source src="${src}">Your browser does not support this video.</video>`;
    else body = `<img src="${src}" alt="${esc(p.mediaAlt)}" loading="lazy">`;
    return `<div class="${detail ? 'hero-media' : 'project-media'}"><div class="media-box"${detail && p.heroRatio ? ` style="aspect-ratio:${esc(p.heroRatio)}"` : ''}>${body}</div>${detail && p.mediaLink && p.mediaLink.url ? `<p class="media-caption"><a href="${safe(p.mediaLink.url)}" target="_blank" rel="noopener noreferrer">${esc(p.mediaLink.label || 'Link')} ↗</a></p>` : (detail || p.kind === 'research') ? `<p class="media-caption">${src ? esc(p.mediaAlt) : 'Visual material to be added.'}</p>` : ''}</div>`;
  }
  function actions() {
    return `<div class="page-actions"><a href="#cv">Experience &amp; CV <span aria-hidden="true">↗</span></a>${external(d.links.scholar, 'Google Scholar')}</div>`;
  }
  function renderProfile(page) {
    document.querySelectorAll('[data-name]').forEach(n => n.textContent = d.name);
    document.getElementById('year').textContent = new Date().getFullYear();
    document.getElementById('profile').innerHTML = `${d.portrait ? `<img class="portrait" src="${safe(d.portrait)}" alt="${esc(d.name)}">` : `<div class="portrait" aria-label="${esc(d.name)} initials">${esc(d.initials)}</div>`}<h2>${esc(d.name)}</h2><p>${esc(d.role)}<br>${esc(d.university)}</p><p class="department">${esc(d.department)}</p><p class="lab">${labLink()}</p><p class="location">⌖ &nbsp;${esc(d.location)}</p><div class="contact">${contactBlock()}${!d.email && !Object.values(d.links).some(Boolean) ? '<span class="pending">Contact details to be added</span>' : ''}</div><nav class="side-nav" aria-label="Profile navigation">${nav.map(([id,label]) => `<a href="#${id}" ${page === id ? 'class="active" aria-current="page"' : ''}>${label}</a>`).join('')}</nav>`;
    document.querySelectorAll('[data-page]').forEach(a => {
      const active = a.dataset.page === page;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
    });
    const copy = document.getElementById('copy-email');
    if (copy) copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(d.email); copy.classList.add('copied'); copy.setAttribute('title', 'Copied'); setTimeout(() => { copy.classList.remove('copied'); copy.setAttribute('title', 'Copy email'); }, 1500); }
      catch { window.prompt('Copy email', d.email); }
    });
    const emailToggle = document.getElementById('email-toggle');
    const emailPanel = document.getElementById('email-panel');
    if (emailToggle && emailPanel) emailToggle.addEventListener('click', () => {
      const open = emailToggle.getAttribute('aria-expanded') === 'true';
      emailToggle.setAttribute('aria-expanded', String(!open));
      emailPanel.hidden = open;
    });
  }
  function projectCard(p, i) {
    return `<article class="project" id="${esc(p.id)}">${media(p)}<div class="project-copy"><div class="number">${String(i+1).padStart(2,'0')}${p.badge ? `<span class="project-badge">${esc(p.badge)}</span>` : ''}</div><p class="category">${esc(p.category)}</p><h2><a href="${projectHref(p)}">${esc(p.title)}</a></h2><p class="summary">${esc(p.summary)}</p><a class="explore" href="${projectHref(p)}">Explore project <span aria-hidden="true">→</span></a></div></article>`;
  }
  function renderCollection(kind) {
    const isResearch = kind === 'research';
    const items = d.projects.filter(p => p.kind === kind);
    main.innerHTML = `<div class="eyebrow">${items.length} ${isResearch ? 'research areas' : 'engineering projects'}</div><h1>${isResearch ? 'Research' : 'Projects'}</h1><p class="intro">${isResearch ? 'Experiments, physical modeling, and collective dynamics.' : 'From mechanical concepts to functional prototypes.'}</p>${actions()}<div class="projects">${items.map(projectCard).join('')}</div>`;
    index(items.map(p => [p.id,p.title]), true);
  }
  function renderProjects() { renderCollection('project'); }
  function renderResearch() { renderCollection('research'); }
  function index(items, anchors = false) {
    const el = document.getElementById('page-index');
    const base = location.hash.startsWith('#project/') ? location.hash.split('/').slice(0,2).join('/') : '#'+(location.hash.slice(1).split('/')[0] || 'about');
    el.innerHTML = items.length ? `<strong>On this page</strong>${items.map(([id,label]) => `<a ${anchors ? `data-scroll="${esc(id)}"` : ''} href="${anchors ? `${base}${base.startsWith('#project/') ? '/section/' : '/'}${encodeURIComponent(id)}` : `#${id}`}">${esc(label)}</a>`).join('')}` : '';
    el.querySelectorAll('[data-scroll]').forEach(a => a.addEventListener('click', e => {
      if(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); document.getElementById(a.dataset.scroll)?.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block:'start'});
    }));
  }
  function workout() {
    const picks = ['deadlift-gym', 'squat-gym', 'ohp'];
    const items = picks.map(n => (d.extracurricular || []).find(x => x.media.endsWith(`/${n}.mp4`))).filter(Boolean);
    if (!items.length) return '';
    return `<section id="activities"><h2 class="section-heading">Extracurricular Activities</h2><div class="subsection-title-row"><h3>Workout</h3><a href="#extracurricular" class="text-link">View more →</a></div><div class="workout-grid">${items.map(x => `<figure><video autoplay muted loop playsinline preload="auto" poster="${safe(x.poster)}" src="${safe(x.media)}" aria-label="${esc(x.alt)}" style="object-position:${esc(x.focus || '50% 50%')}"></video><figcaption><strong>${esc(x.title)}</strong><span>${esc(x.detail || '')}</span></figcaption></figure>`).join('')}</div></section>`;
  }
  function education() {
    return d.education.map(e => `<div class="education"><div><strong>${esc(e.degree)}</strong><p>${esc(e.institution)}</p>${e.notes.map(n=>`<p>${esc(n)}</p>`).join('')}</div><span class="record-period">${esc(e.period)}</span></div>`).join('');
  }
  function records(items) {
    return `<div class="records">${items.map(r => `<div class="record"><div><strong>${esc(r.title)}</strong><p>${esc(r.organization)}</p>${r.description ? `<p>${esc(r.description)}</p>` : ''}</div><span class="record-period">${esc(r.period)}</span></div>`).join('')}</div>`;
  }
  function renderAbout() {
    const featured = d.featured.map(id=>d.projects.find(p=>p.id===id)).filter(Boolean);
    main.innerHTML = `<div class="eyebrow">Mechanical engineering · Seoul National University</div><h1>${esc(d.name)}</h1><p class="intro">${esc(d.tagline)}</p><p class="bio">${esc(d.bio)}</p>${actions()}${draft()}<section id="selected-work"><div class="section-title-row"><h2 class="section-heading">Selected work</h2><a href="#research" class="text-link">All research →</a></div><div class="projects featured-projects">${featured.map(projectCard).join('')}</div></section><section id="education"><h2 class="section-heading">Education</h2>${education()}</section>${workout()}<section id="interests"><h2 class="section-heading">Research interests</h2>${tags(d.interests)}</section><section id="contact"><h2 class="section-heading">Contact</h2><p class="prose"><a href="mailto:${esc(d.email)}">${esc(d.email)}</a><br>${labLink()}<br>${esc(d.university)} · ${esc(d.location)}</p></section>`;
    index([['selected-work','Selected work'],['education','Education'],['activities','Extracurricular Activities'],['interests','Research interests'],['contact','Contact']],true);
  }
  function publicationList(items) {
    return `<ol class="pub-list">${items.map(p => `<li>${safe(p.url) ? `<a href="${safe(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.title)} ↗</a>` : `<strong>${esc(p.title)}</strong>`}<br>${esc(p.authors).replace('Sanghyun Cho','<strong>Sanghyun Cho</strong>')}<br><em>${esc(p.venue).replace(/\(([^)]*)\)/g,'</em>($1)<em>')}</em>${p.year ? `, ${esc(p.year)}` : ''}${p.status ? `<br><span class="publication-status">${esc(p.status)}</span>` : ''}</li>`).join('')}</ol>`;
  }
  function renderPublications() {
    main.innerHTML = `<div class="eyebrow">Research output</div><h1>Publications</h1><p class="intro">Manuscripts and conference contributions.</p><section id="manuscripts"><h2 class="section-heading">Manuscripts</h2>${publicationList(d.publications.filter(p=>p.type==='manuscript'))}</section><section id="conferences"><h2 class="section-heading">Conference presentations</h2>${publicationList(d.publications.filter(p=>p.type==='conference'))}</section>`;
    index([['manuscripts','Manuscripts'],['conferences','Conferences']],true);
  }
  function renderCV() {
    main.innerHTML = `<div class="eyebrow">Experience &amp; education</div><h1>Curriculum Vitae</h1><div class="page-actions"><a href="${safe(d.cv)}" download>Download CV ↓</a></div><div class="cv-viewer"><iframe src="${safe(d.cv)}#toolbar=0&navpanes=0&scrollbar=1&view=FitH" title="Curriculum Vitae (PDF)"></iframe></div>`;
  }
  function sectionMedia(v) {
    if (Array.isArray(v.gallery) && v.gallery.length) return `<div class="section-gallery${v.stack ? " stack" : ""}${v.fit ? " fit" : ""}"${v.width ? ` style="max-width:${esc(v.width)};margin-left:auto;margin-right:auto"` : ''}>${v.gallery.map(g => sectionMedia(Object.assign({heading: v.heading}, g))).join('')}</div>`;
    const src = safe(v.media);
    if (!src) return v.text ? `<figure class="section-media section-text"><p>${esc(v.text)}</p></figure>` : '';
    const alt = esc(v.mediaAlt || v.heading);
    const body = /\.(mp4|webm|ogv|mov)(?:\?.*)?$/i.test(v.media)
      ? `<video autoplay muted loop playsinline ${v.sync ? 'data-sync ' : ''}${v.controls ? 'controls ' : ''}preload="auto" ${v.poster ? `poster="${safe(v.poster)}"` : ''} aria-label="${alt}"><source src="${src}">Your browser does not support this video.</video>`
      : `<img src="${src}" alt="${alt}" loading="lazy">`;
    const style = [v.ratio ? `flex:${Number(v.ratio)} 1 0` : '', v.width ? `max-width:${esc(v.width)};margin-left:auto;margin-right:auto` : ''].filter(Boolean).join(';');
    return `<figure class="section-media"${style ? ` style="${style}"` : ''}>${body}${v.caption ? `<figcaption>${rich(v.caption)}</figcaption>` : ''}</figure>`;
  }
  function citeHtml(c) {
    const s = String(c || "");
    const q = s.indexOf("“");
    const au = q < 0 ? s : s.slice(0, q);
    const ti = q < 0 ? "" : s.slice(q);
    return esc(au).replace("Sanghyun Cho", "<strong>Sanghyun Cho</strong>") + (ti ? `<strong>${esc(ti)}</strong>` : "");
  }
  function sectionGroups(v) {
    if (!Array.isArray(v.groups) || !v.groups.length) return "";
    return v.groups.map(g => `<h3 class="sec-group">${esc(g.label)}</h3><ul class="sec-pubs">${(g.items || []).map(it => `<li>${citeHtml(it.cite)}${it.venue ? `<br><span class="pub-venue">${esc(it.venue).replace(/\b(PRL|ORAL)\b/g, "<strong>$1</strong>")}</span>` : ""}</li>`).join("")}</ul>`).join("");
  }
  function sectionLink(v) {
    if (!v.link || !v.link.href) return "";
    return `<p class="sec-link"><a href="${safe(v.link.href)}">${esc(v.link.label || v.link.href)} <span aria-hidden="true">→</span></a></p>`;
  }
  function sectionBlock(v, i) {
    return `<section class="detail-block" id="detail-${i}"><h2>${esc(v.heading)}</h2>${v.body ? v.body.split("\n\n").map(t => `<p>${rich(t)}</p>`).join("") : ""}${sectionGroups(v)}${sectionMedia(v)}${(v.parts || []).map(pt => `${pt.body ? pt.body.split("\n\n").map(t => `<p>${rich(t)}</p>`).join("") : ""}${sectionMedia(Object.assign({heading: v.heading}, pt))}`).join("")}${sectionLink(v)}</section>`;
  }
  function storyFigure(f) {
    return `<figure${f.width ? ` style="max-width:${esc(f.width)}"` : ''}><a class="figure-link" href="${safe(f.src)}" target="_blank" rel="noopener noreferrer" aria-label="Open figure: ${esc(f.alt)}"><img src="${safe(f.src)}" alt="${esc(f.alt)}" loading="lazy" decoding="async"></a><figcaption>${esc(f.caption)}</figcaption></figure>`;
  }
  function storyVideo(v, caption = true) {
    const auto = v.autoplay && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    return `<figure class="story-video"><video controls muted playsinline ${auto ? 'autoplay loop' : ''} preload="${auto ? 'metadata' : 'none'}" poster="${safe(v.poster)}" aria-label="${esc(v.label)}"><source src="${safe(v.src)}" type="video/mp4">Your browser cannot play this video. <a href="${safe(v.src)}">Open MP4</a></video>${caption ? `<figcaption>${esc(v.caption)}</figcaption>` : ''}</figure>`;
  }
  function storyBlock(b) {
    if (b.type === 'video') return storyVideo(b);
    if (b.type === 'video-gallery') return `<div class="story-video-comparison"><div class="story-video-gallery">${b.items.map(v=>`<div><h4>${esc(v.label)}</h4>${storyVideo(v)}</div>`).join('')}</div><p class="comparison-note">${esc(b.caption)}</p></div>`;
    if (b.type === 'info') return `<ul style="margin:14px 0 22px;padding-left:18px;color:#626e78">${b.items.map(i=>`<li><strong>${esc(i[0])}:</strong> ${esc(i[1])}</li>`).join('')}</ul>`;
    if (b.type === 'paragraph') return `<p>${esc(b.text)}</p>`;
    if (b.type === 'subsection') {
      const heading = Array.isArray(b.heading)
        ? b.heading.map(part => `<span style="font-weight:${part.bold ? 700 : 400}${part.smaller ? ';font-size:calc(1em - 2pt)' : ''}">${esc(part.text)}</span>`).join('')
        : esc(b.heading);
      const paras = b.paragraphs || (b.text ? [b.text] : []);
      return `<div class="story-subsection"><h3>${heading}</h3>${paras.map(t=>`<p>${esc(t)}</p>`).join('')}</div>`;
    }
    if (b.type === 'figure') return storyFigure(b);
    if (b.type === 'gallery') return `<figure><div class="story-gallery">${b.items.map(f=>`<a class="figure-link" href="${safe(f.src)}" target="_blank" rel="noopener noreferrer" aria-label="Open figure: ${esc(f.alt)}"><img src="${safe(f.src)}" alt="${esc(f.alt)}" loading="lazy" decoding="async"></a>`).join('')}</div><figcaption>${esc(b.caption)}</figcaption></figure>`;
    if (b.type === 'table') return `<div class="story-table-wrap" role="region" aria-label="${esc(b.caption)}" tabindex="0"><table><caption>${esc(b.caption)}</caption><thead><tr>${b.headers.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r=>`<tr>${r.map((c,i)=>i===0?`<th scope="row">${esc(c)}</th>`:`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    if (b.type === 'download') return `<p class="report-download"><a href="${safe(b.src)}" download>${esc(b.label)} ↓</a></p>`;
    return '';
  }
  function renderCaseStudy(p) {
    main.innerHTML = `<article class="detail case-study"><a class="back" href="#projects">← Back to Projects</a><div class="eyebrow">${esc(p.category)}</div><h1>${esc(p.title)}</h1><p class="project-role">Project period: ${esc(p.period)}<br>${esc(p.role)}</p><p class="intro">${esc(p.summary)}</p>${p.story.map(s=>`<section class="story-section" id="${esc(s.id)}"><h2>${esc(s.heading)}</h2>${s.blocks.map(storyBlock).join('')}</section>`).join('')}<a class="back end-back" href="#projects">← Back to Projects</a></article>`;
    index(p.story.map(s=>[s.id,s.heading]),true);
  }
  function renderProject(id) {
    const p = d.projects.find(x => x.id === id);
    if (!p) { main.innerHTML = '<h1>Project not found</h1><a href="#research">Back to research →</a>'; index([]); return; }
    if (p.caseStudy) { renderCaseStudy(p); return; }
    const back = p.kind === 'research' ? 'research' : 'projects';
    const hasRoles = Array.isArray(p.roles) && p.roles.length;
    const sections = hasRoles ? p.sections : [...p.sections, {heading:'My contribution',body:p.contribution,gallery:p.contributionGallery,stack:true}];
    const stats = Array.isArray(p.stats) ? p.stats : [];
    const catTags = String(p.category || '').split('·').map(t => t.trim()).filter(Boolean);
    const first = p.links && p.links[0];
    const primary = first && safe(first.url)
      ? `<a class="btn-primary" href="${safe(first.url)}" target="_blank" rel="noopener noreferrer">${esc(first.label)} ↗</a>`
      : (p.id === 'hanging-ribbon' ? '<a class="btn-primary" href="#publications">Publications →</a>' : '');
    const status = [p.badge, p.role].filter(Boolean).map(esc).join(' · ');
    const roleSection = hasRoles ? `<section class="detail-block" id="detail-role"><h2>${esc(p.rolesHeading || 'My role')}</h2><div class="role-grid">${p.roles.map((r, i) => `<div class="role-card"><span class="role-num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(r.title)}</h3><p>${esc(r.body)}</p></div>`).join('')}</div></section>` : '';
    const statSection = stats.length ? `<section class="detail-block" id="detail-results"><h2>At a glance</h2><div class="stat-grid">${stats.map(s => `<div class="stat-card"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`).join('')}</div></section>` : '';
    const head = sections.slice(0, 1).map((v, i) => sectionBlock(v, i)).join('');
    const rest = sections.slice(1).map((v, i) => sectionBlock(v, i + 1)).join('');
    main.innerHTML = `<article class="detail"><a class="back" href="#${back}">← Back to ${back}</a><header class="detail-head">${catTags.length ? `<div class="detail-tags">${catTags.map(esc).join(' · ')}</div>` : ''}<h1>${esc(p.title)}</h1><p class="intro">${esc(p.summary)}</p>${status ? `<p class="detail-status">${status}</p>` : ''}${p.period ? `<p class="detail-period"><b>Project period:</b> ${esc(p.period)}</p>` : ''}<div class="detail-buttons">${primary}${hasRoles ? '<a class="btn-link" data-scroll="detail-role" href="#detail-role">My contributions ↓</a>' : ''}<a class="btn-link" data-scroll="detail-1" href="#detail-1">Details ↓</a></div></header>${media(p,true)}${head}${roleSection}${statSection}${rest}${p.figures.map(f => `<figure><img src="${safe(f.src)}" alt="${esc(f.alt)}" loading="lazy"><figcaption>${esc(f.caption)}</figcaption></figure>`).join('')}${p.links.length ? `<div class="page-actions">${p.links.map(l=>external(l.url,l.label)).join('')}</div>` : ''}</article>`;
    main.querySelectorAll('.detail-buttons [data-scroll]').forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      document.getElementById(a.dataset.scroll)?.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block:'start'});
    }));
    const idx = [];
    if (sections[0]) idx.push(['detail-0', sections[0].heading]);
    if (hasRoles) idx.push(['detail-role', p.rolesHeading || 'My role']);
    if (stats.length) idx.push(['detail-results', 'At a glance']);
    sections.slice(1).forEach((v, i) => idx.push(['detail-' + (i + 1), v.heading]));
    index(idx, true);
  }
  function decode(value) { try { return decodeURIComponent(value); } catch { return ''; } }
  /* Album: every image/video on the site in one grid, with a full-screen viewer */
  let albumList = [], lb = null, lbIndex = 0, lbLast = null;
  function albumItems() {
    return (Array.isArray(d.album) ? d.album : []).filter(a => a && a.media).map(a => ({
      src: a.media,
      alt: a.mediaAlt || a.caption || "Album item",
      caption: a.caption || "",
      project: a.title || "",
      video: /\.(mp4|webm|ogv|mov)(\?.*)?$/i.test(a.media)
    }));
  }
  function renderExtracurricular() {
    const items = Array.isArray(d.extracurricular) ? d.extracurricular : [];
    albumList = items.map(x => ({ src: x.media, alt: x.alt, project: x.title, caption: x.detail || x.caption || x.title, video: /\.mp4$/i.test(x.media), gray: true }));
    const card = (x, i) => `<button class="activity-card" style="--w:${Number(x.width) || 232};--focus:${esc(x.focus || '50% 50%')}" type="button" data-i="${i}" aria-label="Enlarge: ${esc(x.title)}"><span class="activity-thumb">${albumList[i].video ? `<video autoplay muted loop playsinline preload="auto" poster="${safe(x.poster)}" src="${safe(x.media)}"></video>` : `<img class="contain" src="${safe(x.media)}" alt="${esc(x.alt)}">`}</span><strong>${esc(x.title)}</strong>${x.detail ? `<span class="activity-detail">${esc(x.detail)}</span>` : ''}</button>`;
    main.innerHTML = `<div class="eyebrow">Beyond research</div><h1>Extracurricular Activities</h1><div class="activity-mosaic">${items.map(card).join('')}</div>`;
    main.querySelectorAll('video').forEach(v => { v.muted = true; v.play().catch(() => {}); });
    main.querySelectorAll('.activity-card').forEach(c => c.addEventListener('click', () => openAlbum(Number(c.dataset.i))));
    index([]);
  }
  function renderAlbum() {
    albumList = albumItems();
    const tiles = albumList.map((it, i) => `<button class="album-item" type="button" data-i="${i}" aria-label="${esc(it.alt)}">${it.video ? `<video muted playsinline preload="metadata" src="${safe(it.src)}#t=0.1"></video><span class="album-play" aria-hidden="true">▶</span>` : `<img src="${safe(it.src)}" alt="${esc(it.alt)}" loading="lazy">`}</button>`).join("");
    main.innerHTML = `<div class="eyebrow">${albumList.length} items</div><h1>Album</h1><p class="intro">Photos and videos from research and projects.</p>${albumList.length ? `<div class="album-grid">${tiles}</div>` : `<p class="pending">No photos yet.</p>`}`;
    main.querySelectorAll(".album-item").forEach(b => b.addEventListener("click", () => openAlbum(Number(b.dataset.i))));
    index([]);
  }
  function openAlbum(i) {
    lbIndex = i;
    lbLast = document.activeElement;
    if (!lb) {
      lb = document.createElement("div");
      lb.className = "lightbox";
      lb.setAttribute("role", "dialog");
      lb.setAttribute("aria-modal", "true");
      lb.setAttribute("aria-label", "Album viewer");
      lb.innerHTML = `<button class="lb-close" type="button" aria-label="Close">×</button><button class="lb-nav lb-prev" type="button" aria-label="Previous">‹</button><figure class="lb-stage"></figure><button class="lb-nav lb-next" type="button" aria-label="Next">›</button>`;
      lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lb-stage")) closeAlbum(); });
      lb.querySelector(".lb-close").addEventListener("click", closeAlbum);
      lb.querySelector(".lb-prev").addEventListener("click", () => stepAlbum(-1));
      lb.querySelector(".lb-next").addEventListener("click", () => stepAlbum(1));
      let x0 = null;
      lb.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
      lb.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) stepAlbum(dx < 0 ? 1 : -1); });
      document.body.appendChild(lb);
    }
    showAlbum();
    lb.classList.add("open");
    document.body.classList.add("lb-lock");
    lb.querySelector(".lb-close").focus();
  }
  function showAlbum() {
    const it = albumList[lbIndex];
    if (!it) return;
    const media = it.video ? `<video src="${safe(it.src)}" autoplay muted loop playsinline controls></video>` : `<img src="${safe(it.src)}" alt="${esc(it.alt)}">`;
    const text = it.caption || it.alt;
    lb.querySelector(".lb-stage").innerHTML = `${media}<figcaption><span class="lb-count">${lbIndex + 1} / ${albumList.length}</span>${[it.project, text !== it.project ? text : ""].filter(Boolean).map(esc).join(" — ")}</figcaption>`;
    lb.classList.toggle("single", albumList.length < 2);
    lb.classList.toggle("gray", !!it.gray);
  }
  function stepAlbum(n) {
    lbIndex = (lbIndex + n + albumList.length) % albumList.length;
    showAlbum();
  }
  function closeAlbum() {
    if (!lb || !lb.classList.contains("open")) return;
    lb.classList.remove("open");
    document.body.classList.remove("lb-lock");
    lb.querySelector(".lb-stage").innerHTML = "";
    if (lbLast && lbLast.focus) lbLast.focus({ preventScroll: true });
  }
  document.addEventListener("keydown", e => {
    if (!lb || !lb.classList.contains("open")) return;
    if (e.key === "Escape") closeAlbum();
    else if (e.key === "ArrowLeft") stepAlbum(-1);
    else if (e.key === "ArrowRight") stepAlbum(1);
  });
  function route() {
    closeAlbum();
    const hash = location.hash.slice(1) || 'about';
    const [page, ...parts] = hash.split('/');
    const name = page === 'exercise' ? 'extracurricular' : page;
    const key = ['research','projects','project','about','publications','cv','extracurricular','album'].includes(name) ? name : 'about';
    const p = key==='project' ? d.projects.find(x=>x.id===decode(parts[0] || '')) : null;
    renderProfile(key === 'project' ? (p?.kind==='research' ? 'research' : 'projects') : key);
    if (key === 'project') renderProject(decode(parts[0] || ''));
    else ({research:renderResearch,projects:renderProjects,about:renderAbout,publications:renderPublications,cv:renderCV,extracurricular:renderExtracurricular,album:renderAlbum})[key]();
    document.title = `${key === 'project' ? (p?.title || 'Project') : ({research:'Research',projects:'Projects',about:'About',publications:'Publications',cv:'CV',extracurricular:'Extracurricular Activities',album:'Album'})[key]} | ${d.name}`;
    window.scrollTo({top:0,behavior:'instant'});
    document.getElementById('topnav').classList.remove('open');
    document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');
    if (key === 'project' && parts[1]==='section' && parts[2]) document.getElementById(decode(parts[2]))?.scrollIntoView();
    if (key !== 'project' && parts[0]) document.getElementById(decode(parts[0]))?.scrollIntoView();
  }
  document.querySelector('.menu-toggle').addEventListener('click', e => {
    const open = document.getElementById('topnav').classList.toggle('open');
    e.currentTarget.setAttribute('aria-expanded', String(open));
  });
  window.addEventListener('hashchange', () => { route(); main.focus({preventScroll:true}); });
  route();
})();
