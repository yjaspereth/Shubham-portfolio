/* =========================================================
   Shubham Jha — Portfolio interactions (vanilla JS)
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  let vh = innerHeight, vw = innerWidth;

  /* ---------- Hero role rotator ---------- */
  const rotator = $('#rotator');
  const roles = ['Web Developer', 'Video Shoot &amp; Edit', 'SEO &amp; Growth', 'Founder : <a href="https://nooblab.in" target="_blank" rel="noopener">NoobLab.in ↗</a>'];
  let ri = 0;
  const measure = html => { const s = document.createElement('span'); s.className = 'rot-word'; s.style.cssText = 'position:absolute;visibility:hidden'; s.innerHTML = html; rotator.appendChild(s); const w = s.offsetWidth; s.remove(); return w; };
  rotator.style.width = measure(roles[0]) + 'px';
  let rotPaused = false;
  rotator.closest('.roles').addEventListener('mouseenter', () => rotPaused = true);
  rotator.closest('.roles').addEventListener('mouseleave', () => rotPaused = false);
  if (!reduce) setInterval(() => {
    if (rotPaused) return;
    ri = (ri + 1) % roles.length;
    const cur = rotator.querySelector('.rot-word:not(.out)');
    const nxt = document.createElement('span');
    nxt.className = 'rot-word in'; nxt.innerHTML = roles[ri];
    rotator.style.width = measure(roles[ri]) + 'px';
    cur.classList.add('out'); rotator.appendChild(nxt);
    setTimeout(() => { cur.remove(); nxt.classList.remove('in'); }, 460);
  }, 2200);

  /* ---------- Word reveal split ---------- */
  const intro = $('#introText');
  // split plain text into word spans; keyword highlights and inline icons stay as single units
  const parts = [];
  [...intro.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      n.textContent.split(/(\s+)/).forEach(t => {
        if (!t) return;
        if (/^\s+$/.test(t)) { parts.push(document.createTextNode(' ')); return; }
        const s = document.createElement('span'); s.className = 'w'; s.textContent = t; parts.push(s);
      });
    } else { n.classList.add('w'); parts.push(n); }
  });
  intro.replaceChildren(...parts);
  const words = $$('#introText > .w');
  const introSec = $('#intro'), introFoot = $('#introFoot'), introBar = $('#introBar');

  /* ---------- Archive: project files ---------- */
  // stamp colours: green = delivered, orange = own venture, blue = proposal, purple = concept/design
  const archiveItems = [
    { t: 'Bright Petals', type: 'Client Work', stamp: 'Delivered', sc: '#16a34a', d: 'Autism rehabilitation centre in Patna: website, SEO & digital presence.', chips: ['Website', 'Local SEO', 'Branding'], g: 'linear-gradient(150deg,#ff9ec4,#7b4fd6)', glyph: '✿', url: 'brightpetals.in', link: 'https://brightpetals.in', img: 'assets/projects/brightpetals.jpg', go: 'client' },
    { t: 'Sparsham', type: 'Client Work', stamp: 'Delivered', sc: '#16a34a', d: 'Autism & child development clinic in Munger & Khagaria: website, SEO & digital presence.', chips: ['Website', 'Healthcare UX', 'SEO'], g: 'linear-gradient(150deg,#38bdf8,#1e3a8a)', glyph: '✦', url: 'sparshamautismclinic.xyz', link: 'https://sparshamautismclinic.xyz', img: 'assets/projects/sparsham.jpg', go: 'client' },
    { t: 'NoobLab', type: 'Own Agency', stamp: 'Founder', sc: '#ff6a13', d: 'Creative technology & digital growth agency. Experiment. Create. Deliver.', chips: ['Brand', 'Pricing', 'Pitching'], g: 'linear-gradient(150deg,#1a1a1a,#ff6a13)', glyph: '◆', url: 'nooblab.in', link: 'https://nooblab.in', img: 'assets/projects/nooblab.jpg', go: 'venture' },
    { t: 'Chaiti Durga Puja', type: 'Shoot & Edit', stamp: 'Delivered', sc: '#16a34a', d: '10 days of Chaitra Navratri coverage every year, shot & edited.', chips: ['Shoot', 'Edit', 'Reels'], g: 'linear-gradient(150deg,#ffcc00,#c2185b)', glyph: '▶', url: 'instagram.com/chaitidurgasarisab', link: 'https://www.instagram.com/chaitidurgasarisab/', img: 'assets/insta-500k.jpg', tall: true, go: '#video' },
    { t: 'Chaiobar', type: 'Website Project', stamp: 'Website Build', sc: '#7c3aed', d: 'Food & beverage ordering platform: frontend, UI/UX and ordering flow.', chips: ['Frontend', 'UI/UX', 'Supabase'], g: 'linear-gradient(150deg,#c87533,#4a2410)', glyph: '☕', url: 'chaiobar', go: 'concept' },
    { t: 'AVI THE GYM', type: 'Product Concept', stamp: 'Concept', sc: '#7c3aed', d: 'Gym website & membership platform for a 5,500 sq. ft. gym in Sarisab.', chips: ['Product', 'Membership', 'UX Flows'], g: 'linear-gradient(150deg,#1b1b1b,#9bb800)', glyph: '⚡', url: 'avithegym', go: 'concept' },
  ];
  const arTrack = $('#arTrack');
  const hrefOf = a => a.go.startsWith('#') ? a.go : '#workGrid';
  arTrack.innerHTML = archiveItems.map((a, i) => `
    <div class="af" style="--sc:${a.sc}">
      <span class="af-tab"><span class="af-label"><b>FILE ${String(i + 1).padStart(2, '0')}</b>${a.type}</span></span>
      <span class="af-back"></span>
      <span class="af-sheet"></span>
      <a class="af-paper" href="${hrefOf(a)}" data-go="${a.go}" aria-label="${a.t}">
        <span class="af-clip"></span>
        <span class="af-win"><i></i><i></i><i></i><em>${a.url}</em></span>
        ${a.img ? `<span class="af-shot has-img${a.tall ? ' tall' : ''}" style="background-image:url('${a.img}')"></span>` : `<span class="af-shot" style="background:${a.g}"><span class="af-glyph">${a.glyph}</span><strong>${a.t}</strong></span>`}
      </a>
      <span class="af-front">
        <span class="af-stamp">${a.stamp}</span>
        <h3>${a.t}</h3>
        <p>${a.d}</p>
        <span class="af-chips">${a.chips.map(x => `<i>${x}</i>`).join('')}</span>
        <span class="af-acts">${a.link ? `<a class="af-live" href="${a.link}" target="_blank" rel="noopener">Visit live ↗</a>` : ''}<a class="af-more" href="${hrefOf(a)}" data-go="${a.go}">Open file →</a></span>
      </span>
    </div>`).join('');
  // index card in front of the first file: an honest count of what is in the drawer
  const cnt = k => archiveItems.filter(k).length;
  const nDel = cnt(a => a.stamp === 'Delivered'), nVen = cnt(a => a.stamp === 'Founder'), nCon = archiveItems.length - nDel - nVen;
  arTrack.insertAdjacentHTML('afterbegin', `
    <div class="ar-intro" aria-hidden="true">
      <span class="ai-top">Drawer A · Projects</span>
      <ul>
        <li style="--c:#16a34a"><b>${String(nDel).padStart(2, '0')}</b>Delivered for clients</li>
        <li style="--c:#ff6a13"><b>${String(nVen).padStart(2, '0')}</b>Own venture</li>
        <li style="--c:#7c3aed"><b>${String(nCon).padStart(2, '0')}</b>Builds &amp; concepts</li>
      </ul>
      <p>Every file is labelled honestly: shipped work vs. explorations.</p>
      <span class="ai-go">scroll to open <i>→</i></span>
    </div>`);
  const arFiles = $$('.af', arTrack), AN = arFiles.length;
  $('#arTotal').textContent = String(AN).padStart(2, '0');
  $('.archive').style.setProperty('--as', AN - 1);
  const arSegs = $('#arSegs');
  arSegs.innerHTML = archiveItems.map(() => '<i><b></b></i>').join('');
  const arSegFill = $$('b', arSegs);
  // clicking a file opens the matching tab in the work grid below
  $$('a[data-go]', arTrack).forEach(l => l.addEventListener('click', ev => {
    const go = l.dataset.go; if (go.startsWith('#')) return;
    const tab = $(`.tab[data-filter="${go}"]`);
    if (tab) { ev.preventDefault(); tab.click(); }
  }));
  // a closed file at the side scrolls the drawer to it instead
  arFiles.forEach((f, i) => f.addEventListener('click', ev => {
    if (f.classList.contains('on')) return;
    ev.preventDefault(); ev.stopPropagation();
    const a = $('.archive'), top = a.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + (i / (AN - 1)) * (a.offsetHeight - innerHeight) + 1, behavior: 'smooth' });
  }, true));
  if (matchMedia('(hover:hover)').matches && !reduce) arFiles.forEach(f => {
    f.addEventListener('pointermove', e => {
      if (!f.classList.contains('on')) return;
      const r = f.getBoundingClientRect();
      f.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 10).toFixed(2) + 'deg');
      f.style.setProperty('--rx', (((e.clientY - r.top) / r.height - .5) * -8).toFixed(2) + 'deg');
    });
    f.addEventListener('pointerleave', () => { f.style.setProperty('--ry', '0deg'); f.style.setProperty('--rx', '0deg'); });
  });
  let arCam = null, arStep = 0;
  const arMeasure = () => { arStep = arFiles[0].offsetWidth + parseFloat(getComputedStyle(arTrack).columnGap || 44); };
  arMeasure(); addEventListener('resize', arMeasure);

  /* ---------- Toolkit keyboard ---------- */
  // [name, glow colour, width in key units]
  const kbRows = [
    ['AI', [['ChatGPT', '#10a37f', 2], ['Claude', '#d97757', 2], ['Gemini', '#9b72cb', 2], ['DeepSeek', '#4d6bfe', 2], ['Antigravity', '#e5e5e5', 2.4]]],
    ['Build', [['VS Code', '#2f9bff', 2], ['Supabase', '#3ecf8e', 2.2], ['Railway', '#c4b5fd', 2]]],
    ['Host', [['GoDaddy', '#1bdbdb', 2], ['Hostinger', '#8b5cf6', 2.2], ['Google Cloud', '#4285f4', 2.6]]],
    ['Grow', [['SEO', '#ef4444', 1.6], ['Google Business Profile', '#34a853', 3.6]]],
    ['Create', [['Video Editing', '#ff7ae0', 2.4], ['CapCut', '#e2e8f0', 1.8], ['Camera', '#facc15', 1.8], ['UI/UX', '#ff6a13', 1.6]]],
  ];
  const kb = $('#kb'), kbType = $('#kbType');
  kb.innerHTML = kbRows.map(([row, keys]) => `
    <div class="kb-row">
      <span class="kc kc-mod" style="--u:1.5"><small>${row}</small></span>
      ${keys.map(([n, col, u]) => `<button class="kc kc-tool" style="--u:${u};--c:${col}" aria-label="${n}"><small>${row}</small><b>${n}</b><i class="kc-led"></i></button>`).join('')}
      <span class="kc kc-fill"></span>
    </div>`).join('');
  const kbKeys = $$('.kc-tool', kb), kbNames = kbRows.flatMap(([, k]) => k.map(x => x[0]));
  let kbTyped = '';
  const kbSet = txt => { if (txt !== kbTyped) { kbTyped = txt; kbType.textContent = txt; } };

  // tool chips reused by the marquee below
  const tools = [
    ['Antigravity', '#0b0b0b', '#fff'], ['Supabase', '#1c1c1c', '#3ecf8e'], ['VS Code', '#0065a9', '#fff'],
    ['ChatGPT', '#10a37f', '#fff'], ['Claude', '#d97757', '#fff'], ['Gemini', 'linear-gradient(135deg,#4285f4,#9b72cb,#d96570)', '#fff'],
    ['DeepSeek', '#4d6bfe', '#fff'], ['GoDaddy', '#111', '#1bdbdb'], ['Hostinger', '#673de6', '#fff'],
    ['Google Cloud', '#fff', '#4285f4'], ['Railway', '#13111c', '#fff'], ['Google Business Profile', '#fff', '#34a853'],
    ['Video Editing', '#2b0a3d', '#ff7ae0'], ['CapCut', '#000', '#fff'], ['Camera', '#1c1917', '#facc15'], ['SEO', '#5a0f14', '#fff'], ['UI/UX', 'linear-gradient(135deg,#ff6a13,#ff2f7a)', '#fff'],
  ];

  /* ---------- Marquee ---------- */
  const mq = $('#marquee');
  const mItems = tools.concat([['Branding', '#ece3d6', '#3b2408'], ['Local SEO', '#fff', '#ea4335'], ['Content', '#000', '#ff6a13']]);
  // monochrome chips; each keeps a small dot in its brand colour
  const dark = v => { if (/^#0{3}$/.test(v)) return true; const m = /^#([0-9a-f]{6})$/i.exec(v); if (!m) return false; const n = parseInt(m[1], 16); return ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) < 40; };
  const lum = v => { const m = /^#([0-9a-f]{6})$/i.exec(v); if (!m) return /^#f{3}$/i.test(v) ? 255 : 128; const n = parseInt(m[1], 16); return (n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11; };
  const dotOf = t => { const d = t[1] === '#fff' || dark(t[1]) ? t[2] : t[1]; return lum(d) > 200 ? (lum(t[1]) < 200 ? t[1] : '#17120d') : d; };
  const chip = t => `<div class="m-item"><i style="background:${dotOf(t)}"></i>${t[0]}</div>`;
  const half = Math.ceil(mItems.length / 2), rowA = mItems.slice(0, half), rowB = mItems.slice(half);
  const rowHtml = r => { const h = r.concat(r).map(chip).join(''); return h + h; };
  mq.innerHTML = rowHtml(rowA); $('#marquee2').innerHTML = rowHtml(rowB);
  // skill cards tilt gently toward the cursor
  $$('.lx-sg').forEach(card => {
    card.addEventListener('pointermove', ev => {
      if (reduce) return; const r = card.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--rx', (-y * 6).toFixed(2) + 'deg'); card.style.setProperty('--ry', (x * 8).toFixed(2) + 'deg');
    });
    card.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
  });

  /* ---------- Work grid (tabs) ---------- */
  const work = [
    { cat: 'client', title: 'Bright Petals', tag: 'Client Project · Delivered', cover: 'linear-gradient(135deg,#ff9ec4,#7b4fd6)', glyph: '✿',
      sub: 'Autism rehabilitation & therapy centre, Patna',
      body: 'Website design & development, service presentation, SEO research and implementation, local SEO, Google Business Profile marketing, social media and therapy-related visual content, and digital branding. Local search work took the centre to #1 on Google for "best autism centre in Patna", and it still ranks #1 (checked Dec 2026).',
      chips: ['Web Design', 'Development', 'Local SEO', 'Google Business Profile', 'Social Media', 'Branding'], link: 'https://brightpetals.in', linkText: 'brightpetals.in' },
    { cat: 'client', title: 'Sparsham', tag: 'Client Project · Delivered', cover: 'linear-gradient(135deg,#38bdf8,#1e3a8a)', glyph: '✦',
      sub: 'Sparsham Autism Clinic & School, Munger & Khagaria',
      body: 'Designed and built the clinic website: evidence-based autism & ADHD care positioning, service pages for speech, occupational and behaviour therapy, team, gallery, parent resources, success stories and blog, appointment booking and online video consultation flow.',
      chips: ['Web Design', 'Development', 'Healthcare UX', 'SEO', 'Booking Flow'], link: 'https://sparshamautismclinic.xyz', linkText: 'sparshamautismclinic.xyz' },
    { cat: 'venture', title: 'NoobLab', tag: 'Own Agency · Founder', cover: 'linear-gradient(135deg,#111,#ff6a13)', glyph: '◆',
      sub: 'Creative Technology & Digital Growth Agency, "Experiment. Create. Deliver."',
      body: 'Built the brand identity, service packages, pricing strategy, proposals and quotations. Pitch to clients and handle communication, project cost and profit calculations, and team profit-sharing. Services: websites, UI/UX, SEO, social media, AI solutions, video and branding.',
      chips: ['Brand Identity', 'Pricing', 'Client Pitching', 'Proposals', 'Agency Ops'], link: 'https://nooblab.in', linkText: 'nooblab.in' },
    { cat: 'concept', title: 'Chaiobar', tag: 'Website Project', cover: 'linear-gradient(135deg,#c87533,#4a2410)', glyph: '☕',
      sub: 'Food & beverage ordering platform',
      body: 'Frontend development, UI/UX and layout planning, online ordering experience, search interface with transparency effects. Planned Supabase backend integration, mobile-number authentication, admin panel requirements and payment gateway integration.',
      chips: ['Frontend', 'UI/UX', 'Supabase', 'Antigravity', 'Ordering Flow'] },
    { cat: 'concept', title: 'AVI THE GYM', tag: 'Product Concept', cover: 'linear-gradient(135deg,#1b1b1b,#7c8f00)', glyph: '⚡',
      sub: '5,500 sq. ft. gym in Sarisab, Benipatti',
      body: 'Gym website and membership platform: monthly/quarterly/half-yearly/yearly plans, membership expiry notifications, a fitness streak system, weight calculator, veg & non-veg protein recommendations, and admin & user experience planning.',
      chips: ['Product Planning', 'Membership System', 'UX Flows', 'Admin Panel'] },
  ];
  // case studies: a 3D ring of project windows; scrolling spins the ring, the front window is the open project
  const grid = $('#workGrid'), accWrap = $('#accWrap'), accNow = $('#accNow');
  const rgRing = $('#rgRing'), rgDetail = $('#rgDetail'), rgMob = $('#rgMob');
  const shots = { 'Bright Petals': 'assets/projects/brightpetals.jpg', 'Sparsham': 'assets/projects/sparsham.jpg', 'NoobLab': 'assets/projects/nooblab.jpg' };
  const urls = { 'Bright Petals': 'brightpetals.in', 'Sparsham': 'sparshamautismclinic.xyz', 'NoobLab': 'nooblab.in' };
  const stateOf = w => /Delivered/.test(w.tag) ? ['#22c55e', 'Delivered'] : /Founder/.test(w.tag) ? ['#ff6a13', 'Founder'] : /Website Project/.test(w.tag) ? ['#d6c3a8', 'Website build'] : ['#d6c3a8', 'Concept'];
  const WN = work.length, pad2 = i => String(i + 1).padStart(2, '0');
  $('#accTotal').textContent = String(WN).padStart(2, '0');
  accWrap.style.setProperty('--n', WN);
  $$('.tab').forEach(t => { t.querySelector('i').textContent = String(work.filter(w => w.cat === t.dataset.filter).length).padStart(2, '0'); });
  const winOf = w => {
    const img = shots[w.title], [, st] = stateOf(w);
    return `<div class="case-win"><span class="case-bar"><i></i><i></i><i></i><em>${urls[w.title] || w.title.toLowerCase().replace(/\s+/g, '')}</em></span>
      ${img ? `<span class="case-shot" style="background-image:url('${img}')"></span>`
            : `<span class="case-shot art"><em>${st}</em><span>${w.glyph}</span><strong>${w.title}</strong><small>${w.sub}</small></span>`}</div>`;
  };
  const detailOf = (w, n) => {
    const [col, st] = stateOf(w);
    return `<div class="rg-l"><span class="rg-meta" style="--sc:${col}"><b>${n}</b><span class="rg-state">${st}</span>${w.tag.replace(/ · Delivered| · Founder/, '')}</span>
        <h3>${w.title}</h3><p class="rg-sub">${w.sub}</p></div>
      <div class="rg-r"><p class="rg-body">${w.body}</p>
        <ul class="rg-chips">${w.chips.map(x => `<li>${x}</li>`).join('')}</ul>
        <div class="rg-foot">${w.link ? `<a class="rg-link" href="${w.link}" target="_blank" rel="noopener">Visit ${w.linkText} <span>↗</span></a>` : ''}${w.note ? `<span class="rg-note">${w.note}</span>` : ''}</div></div>`;
  };
  rgRing.innerHTML = work.map((w, i) => `<button class="rg-card" data-cat="${w.cat}" aria-label="Open ${w.title}">${winOf(w)}</button>`).join('');
  rgMob.innerHTML = work.map((w, i) => `<article class="rg-m">${winOf(w)}<div class="rg-detail">${detailOf(w, pad2(i))}</div></article>`).join('');
  const accPs = $$('.rg-card', rgRing), mobPs = $$('.rg-m', rgMob), tabsEl = $('#tabs'), tabInk = $('.tab-ink', tabsEl);
  const moveInk = () => { const a = $('.tab.active', tabsEl); if (!a) return; tabInk.style.width = a.offsetWidth + 'px'; tabInk.style.transform = `translateX(${a.offsetLeft}px)`; tabInk.style.top = a.offsetTop + 'px'; tabInk.style.height = a.offsetHeight + 'px'; };
  let accIdx = -1, rgCam = null, rgR = 600, rgT = 0;
  const rgMeasure = () => { rgR = accPs[0].offsetWidth * 1.5; };
  rgMeasure(); addEventListener('resize', rgMeasure);
  const setAcc = i => {
    if (i === accIdx) return; accIdx = i;
    accPs.forEach((p, j) => p.classList.toggle('on', j === i));
    rgDetail.innerHTML = detailOf(work[i], pad2(i));
    rgDetail.classList.remove('in'); void rgDetail.offsetWidth; rgDetail.classList.add('in');
    accNow.textContent = pad2(i);
    const cat = work[i].cat;
    $$('.tab', tabsEl).forEach(t => t.classList.toggle('active', t.dataset.filter === cat));
    moveInk();
  };
  const accLive = () => vw > 900 && !reduce;   // on phones every project is simply laid out open
  // jump the page to the scroll position where project i faces front
  const goAcc = (i, smooth = true) => {
    if (!accLive()) { setAcc(i); mobPs[i].scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' }); return; }
    const top = accWrap.getBoundingClientRect().top + scrollY, run = accWrap.offsetHeight - vh;
    scrollTo({ top: top + run * i / (WN - 1), behavior: smooth ? 'smooth' : 'auto' });
  };
  accPs.forEach((p, i) => p.addEventListener('click', () => goAcc(i)));
  $$('.tab', tabsEl).forEach(t => t.addEventListener('click', () => goAcc(work.findIndex(w => w.cat === t.dataset.filter))));
  setAcc(0);
  requestAnimationFrame(moveInk); addEventListener('resize', moveInk); document.fonts && document.fonts.ready.then(moveInk);

  /* ---------- Highlight reels ---------- */
  // Add a clip to any entry with  video: 'assets/videos/name.mp4'  (plays here in a lightbox),
  // or  link: 'https://…'  (opens Instagram / YouTube). poster: 'assets/…jpg' sets the cover image.
  const highlights = [
    { t: 'Artist Reel', s: '@veedoshe · Shoot & edit', d: 'Shot and edited reels for artist @veedoshe.', tag: 'Artist', g: 'linear-gradient(165deg,#ffcf3c,#ff5722)', poster: 'assets/highlights/artist.jpg', link: 'https://www.instagram.com/veedoshe/', lt: 'View @veedoshe ↗' },
    { t: 'Founder Meetup', s: 'Event coverage', d: 'Covered a founder meetup: shot and edited the event video.', tag: 'Event', g: 'linear-gradient(165deg,#f87171,#3e0b0b)', poster: 'assets/highlights/founder-meetup.jpg' },
    { t: 'Noon Villa', s: 'Narkanda · Staycation reel', d: 'Shot and edited a \'POV: your next staycation\' reel for Noon Villa in Narkanda, posted as a collab with @noon.villa.', tag: 'Stay', g: 'linear-gradient(165deg,#7dd3fc,#0f766e)', poster: 'assets/highlights/noonvilla.jpg', link: 'https://www.instagram.com/noon.villa/', lt: 'View @noon.villa ↗' },
    { t: 'Chaiti Durga Puja', s: 'Sarisab · Festival', d: 'Two years of Chaitra Navratri coverage: rituals, crowd and energy. 30K+ average views per festival video.', tag: 'Festival', g: 'linear-gradient(165deg,#ffb347,#c2185b)', poster: 'assets/insta-500k.jpg', link: 'https://www.instagram.com/chaitidurgasarisab/' },
    { t: 'Startup', s: '60 days · 2025', d: '60 days of shooting and editing content for a startup.', tag: 'Startup', g: 'linear-gradient(165deg,#a78bfa,#312e81)', poster: 'assets/highlights/startup.jpg' },
  ];
  // reel tunnel: portrait reels wait at increasing depth; scrolling flies the camera through them
  const hlBox = $('#hlBox'), hlPlayer = $('#hlPlayer'), rtSec = $('#video');
  const rtSpace = $('#rtSpace'), rtInfo = $('#rtInfo'), rtBig = $('#rtBig'), rtFloor = $('#rtFloor'), rtDot = $('#rtDot'), rtMeter = $('.rt-meter');
  const rpad = i => String(i + 1).padStart(2, '0');
  rtSpace.innerHTML = highlights.map(h => {
    const tag = h.link ? 'a' : 'div', href = h.link ? ` href="${h.link}" target="_blank" rel="noopener"` : '';
    return `<${tag} class="rt-card${h.video || h.link ? ' live' : ''}"${href} aria-label="${h.t}" style="background:${h.poster ? `url('${h.poster}') 50% 0/cover` : h.g}">
      ${h.video ? `<video src="${h.video}" muted loop playsinline preload="none"></video>` : ''}
      ${h.poster ? '' : `<strong>${h.t}</strong>`}
      <span class="rt-tag">${h.tag}</span>
      ${h.video || h.link ? '<span class="rt-play">▶</span>' : ''}
    </${tag}>`;
  }).join('');
  const rtCards = $$('.rt-card', rtSpace), RN = rtCards.length;
  $('#rtTotal').textContent = String(RN).padStart(2, '0');
  $('#rtTicks').innerHTML = highlights.map(() => '<i></i>').join('');
  const hlOpen = h => { hlPlayer.innerHTML = `<video src="${h.video}" controls autoplay playsinline></video>`; hlBox.hidden = false; document.body.style.overflow = 'hidden'; };
  rtCards.forEach((el, i) => { if (highlights[i].video) el.addEventListener('click', ev => { ev.preventDefault(); hlOpen(highlights[i]); }); });
  let rtShown = -1, rtCam = null, rtMeterH = 0;
  const rtMeasure = () => { rtMeterH = rtMeter.offsetHeight; };
  rtMeasure(); addEventListener('resize', rtMeasure);
  const rtShow = (i, side) => {
    if (i === rtShown && rtInfo.dataset.side === side) return; rtShown = i;
    const h = highlights[i];
    rtInfo.dataset.side = side;
    $('#rtNow').textContent = rpad(i); rtBig.textContent = rpad(i);
    rtInfo.classList.remove('in'); void rtInfo.offsetWidth;
    rtInfo.innerHTML = `
      <span class="rt-type">${h.tag}<b>Shot &amp; edited</b></span>
      <h3>${h.t}</h3>
      <small>${h.s}</small>
      <p>${h.d}</p>
      ${h.video ? '<button class="rt-link" data-play>Play video ▶</button>' : h.link ? `<a class="rt-link" href="${h.link}" target="_blank" rel="noopener">${h.lt || 'Watch on Instagram ↗'}</a>` : ''}`;
    rtInfo.classList.add('in');
  };
  rtInfo.addEventListener('click', ev => { if (ev.target.closest('[data-play]')) hlOpen(highlights[rtShown]); });
  const hlClose = () => { hlBox.hidden = true; hlPlayer.innerHTML = ''; document.body.style.overflow = ''; };
  hlBox.addEventListener('click', ev => { if (ev.target === hlBox || ev.target.closest('.hl-x')) hlClose(); });
  addEventListener('keydown', ev => { if (ev.key === 'Escape' && !hlBox.hidden) hlClose(); });

  /* ---------- About: chapters ---------- */
  // the chapter nearest the middle of the screen lights up and names itself beside the photo
  const abCh = $('#abCh'), abChs = $$('.ab-ch', abCh), abWord = $('#abWord'), abNum = $('#abNum'), abFill = $('#abFill');
  $('#abTot').textContent = String(abChs.length).padStart(2, '0');
  let abOn = 0;
  const abSet = i => {
    if (i === abOn) return; abOn = i;
    abChs.forEach((el, j) => el.classList.toggle('on', j === i));
    abWord.classList.remove('swap'); void abWord.offsetWidth;
    abWord.textContent = $('h3', abChs[i]).textContent; abNum.textContent = String(i + 1).padStart(2, '0');
    abWord.classList.add('swap');
  };

  /* ---------- Mountains: a postcard that turns over ---------- */
  const pcRun = $('#pcRun'), pcCard = $('#pcCard'), pcBar = $('#pcBar'), pcPol = $('#pcPol'), pcMark = $('#pcMark');
  const pcLive = () => vw > 900 && !reduce;
  let pcT = 0, pcPrev = 0;

  /* ---------- Services: one live demo per service ---------- */
  // the list pins beside a stage; scrolling moves through the four services and swaps the demo
  const sxRun = $('#sxRun'), sxItems = $$('.sx-item'), sxScenes = $$('.sx-scene'), sxFill = $('#sxFill'), sxCard = $('#sxCard'), sxTc = $('#sxTc');
  let sxIdx = -1, sxT0 = 0, sxVis = true, sxLoopN = 0;
  const sxWipe = $('#sxWipe'), sxStage = $('.sx-stage');
  // each demo loops every 9s in three beats that match its three "How I help" steps
  const SX_LOOP = 9000, SX_PH = [0, .3, .62, 1];
  const sxSet = i => {
    if (i === sxIdx) return;
    const first = sxIdx < 0; sxIdx = i;
    sxItems.forEach((el, j) => el.classList.toggle('on', j === i));
    sxCard.style.setProperty('--a', getComputedStyle(sxItems[i]).getPropertyValue('--a'));
    // swap the demo while a colour wipe covers the card
    const swap = () => { if (sxIdx !== i) return; sxScenes.forEach((el, j) => el.classList.toggle('on', j === i)); sxT0 = performance.now(); sxLoopN = 0; };
    if (first || reduce) return swap();
    sxT0 = performance.now() + 380; // steps stay empty until the new demo starts
    sxWipe.dataset.n = '0' + (i + 1);
    sxWipe.classList.remove('go'); void sxWipe.offsetWidth; sxWipe.classList.add('go');
    setTimeout(swap, 380);
  };
  const sxFit = () => sxCard.style.setProperty('--k', (sxCard.clientWidth / 640).toFixed(4));
  sxFit(); addEventListener('resize', sxFit);
  $$('#sxWave i').forEach((b, i) => b.style.height = (18 + Math.abs(Math.sin(i * 0.7) * 50 + Math.sin(i * 2.3) * 28)).toFixed(0) + '%');
  $$('.sx-t').forEach(b => b.addEventListener('click', () => {
    const top = sxRun.getBoundingClientRect().top + scrollY, run = sxRun.offsetHeight - innerHeight;
    scrollTo({ top: top + run * (+b.dataset.i + 0.5) / 4, behavior: 'smooth' });
  }));
  // the steps fill and tick in time with the demo; the video demo also runs a timecode
  setInterval(() => {
    if (!sxVis || sxIdx < 0) return;
    const el = performance.now() - sxT0, ms = el < 0 ? -1 : el % SX_LOOP, t = ms / SX_LOOP;
    const n = Math.floor(el / SX_LOOP);
    if (el >= 0 && n !== sxLoopN) { // new loop: replay the demo from its first beat
      sxLoopN = n; const sc = sxScenes[sxIdx];
      sc.classList.add('rs'); void sc.offsetWidth; sc.classList.remove('rs');
    }
    sxItems[sxIdx].querySelectorAll('.sx-steps li').forEach((li, k) => {
      const a = SX_PH[k], b = SX_PH[k + 1];
      li.classList.toggle('now', t >= a && t < b);
      li.classList.toggle('done', t >= b);
    });
    if (sxIdx === 2 && ms >= 0) {
      const f = Math.floor(ms / 40), p2 = n => String(n).padStart(2, '0');
      sxTc.textContent = `00:00:${p2(Math.floor(f / 25) % 60)}:${p2(f % 25)}`;
    }
  }, 50);
  // the card leans toward the pointer, with a soft glare
  if (!reduce && matchMedia('(hover: hover) and (min-width: 901px)').matches) {
    sxStage.addEventListener('pointermove', ev => {
      const r = sxCard.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
      sxCard.style.setProperty('--ry', ((x - .5) * 9).toFixed(2) + 'deg');
      sxCard.style.setProperty('--rx', ((.5 - y) * 7).toFixed(2) + 'deg');
      sxCard.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      sxCard.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      sxCard.classList.add('tilt');
    });
    sxStage.addEventListener('pointerleave', () => {
      sxCard.style.setProperty('--rx', '0deg'); sxCard.style.setProperty('--ry', '0deg');
      sxCard.classList.remove('tilt');
    });
  }
  sxSet(0);

  /* ---------- Reveal on view ---------- */
  // handled by the reversible reveal in the scroll engine (revealCheck)

  /* ---------- Counters ---------- */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '', from = +(el.dataset.from || 0);
    const t0 = performance.now(), dur = 1600;
    const step = now => {
      const p = clamp((now - t0) / dur), v = Math.round(from + (end - from) * (1 - Math.pow(1 - p, 3)));
      el.textContent = (el.dataset.plain ? String(v) : v.toLocaleString('en-IN')) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step); cio.unobserve(el);
  }), { threshold: 0.6 });
  $$('[data-count]').filter(el => !el.closest('#wall')).forEach(el => cio.observe(el));

  /* ---------- Nav hide/show ---------- */

  /* ---------- Scroll engine ---------- */
  const bgSections = $$('[data-bg]');
  const heroName = $('.hero-name'), heroImg = $('.hero-img');

  /* ---------- Hero: tools orbit ---------- */
  // logos ride a slow tilted ellipse round the photo: in front on the near half, behind it on the far half
  const orb = $('#orb'), orbIs = $$('.orb-i'), orbBack = $('#orbBack'), orbFront = $('#orbFront'), orbNote = $('#orbNote'), heroFig = $('.hero-figure');
  const ORB_LAP = 50000; // ms per full turn
  let oG = null, oAng = 0.5, oSpd = 1, oHover = false, oLast = performance.now();
  const oT0 = oLast;
  const oPos = a => {
    const { cx, cy, rx, ry, t } = oG, x = rx * Math.cos(a), y = ry * Math.sin(a);
    return [cx + x * Math.cos(t) - y * Math.sin(t), cy + x * Math.sin(t) + y * Math.cos(t)];
  };
  const orbFit = () => {
    const cs = getComputedStyle(orb), v = k => parseFloat(cs.getPropertyValue(k));
    const W = heroFig.offsetWidth, H = heroFig.offsetHeight;
    if (!W || !H) return;
    oG = { cx: W * v('--ocx'), cy: H * v('--ocy'), rx: W * v('--orx'), ry: W * v('--ory'), t: v('--otilt') * Math.PI / 180 };
    const { cx, cy, rx, ry } = oG, deg = v('--otilt');
    const arc = sweep => `<path transform="rotate(${deg} ${cx.toFixed(1)} ${cy.toFixed(1)})" d="M${(cx - rx).toFixed(1)} ${cy.toFixed(1)} A${rx.toFixed(1)} ${ry.toFixed(1)} 0 0 ${sweep} ${(cx + rx).toFixed(1)} ${cy.toFixed(1)}"/>`;
    orbBack.innerHTML = arc(1); orbFront.innerHTML = arc(0);
    const [nx, ny] = oPos(0.45);
    orbNote.style.left = (nx + 24).toFixed(0) + 'px'; orbNote.style.top = (ny + 26).toFixed(0) + 'px';
    orbNote.classList.add('on');
  };
  orbFit(); addEventListener('resize', orbFit);
  if (!heroImg.complete) heroImg.addEventListener('load', orbFit);
  orbIs.forEach(el => {
    el.addEventListener('mouseenter', () => oHover = true);
    el.addEventListener('mouseleave', () => oHover = false);
  });
  const orbTick = now => {
    requestAnimationFrame(orbTick);
    const dt = Math.min(64, now - oLast); oLast = now;
    if (!oG || scrollY > innerHeight * 1.3) return;
    // hovering a logo eases the ring to a stop so its name can be read
    oSpd += ((oHover ? 0 : 1) - oSpd) * Math.min(1, dt / 220);
    if (oHover && oSpd < 0.01) oSpd = 0;
    if (!reduce) oAng += dt * oSpd * Math.PI * 2 / ORB_LAP;
    const shift = Math.min(scrollY, innerHeight * 1.2) * 0.08; // follows the photo's scroll parallax
    orbIs.forEach((el, i) => {
      const a = oAng + i * Math.PI * 2 / orbIs.length, s = Math.sin(a), [x, y] = oPos(a);
      const k = reduce ? 1 : clamp((now - oT0 - 500 - i * 150) / 750);
      const pop = 1 + 2.70158 * Math.pow(k - 1, 3) + 1.70158 * Math.pow(k - 1, 2); // ease-out-back entrance
      const sc = (0.7 + 0.3 * (s + 1) / 2) * pop;
      el.style.transform = `translate(${x.toFixed(1)}px, ${(y + shift).toFixed(1)}px) scale(${sc.toFixed(3)})`;
      el.style.zIndex = s > 0 ? 3 : 1;
    });
    orbBack.style.transform = orbFront.style.transform = orbNote.style.translate = `0 ${shift.toFixed(1)}px`;
  };
  requestAnimationFrame(orbTick);
  const archive = $('.archive'), arNow = $('#arNow');
  const toolkit = $('#toolkit');
  const beyond = $('.beyond'), btA = $('.bt-a'), btB = $('.bt-b');
  const wall = $('#wall'), wallItems = $$('#wall > *');
  // reversible reveal: plays in when a widget enters, plays back out when it leaves (either direction)
  const countTo = el => {
    const end = +el.dataset.count, suf = el.dataset.suffix || '', from = +(el.dataset.from || 0), t0 = performance.now();
    const run = el._run = Symbol();
    const step = now => {
      if (el._run !== run) return;
      const p = clamp((now - t0) / 1400), v = Math.round(from + (end - from) * (1 - Math.pow(1 - p, 3)));
      el.textContent = (el.dataset.plain ? String(v) : v.toLocaleString('en-IN')) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const resetCount = el => { el._run = null; el.textContent = (+(el.dataset.from || 0)) + (el.dataset.suffix || ''); };
  const wallFlip = (el, on, i) => {
    if (el.classList.contains('in') === on) return;
    clearTimeout(el._t);
    el.style.transitionDelay = on ? (i * 0.08) + 's' : '0s';
    el.classList.toggle('in', on);
    el.querySelectorAll('[data-count]').forEach(n => on ? setTimeout(() => el.classList.contains('in') && countTo(n), 400) : resetCount(n));
    if (on) el._t = setTimeout(() => { el.style.transitionDelay = '0s'; }, 1400);
  };
  // every .reveal on the page plus the proof wall widgets share the same in/out logic
  const revealAll = [...new Set([...$$('.reveal'), ...wallItems])];
  const revealIdx = el => {
    const w = wallItems.indexOf(el); if (w >= 0) return w;
    return el.parentElement ? [...el.parentElement.children].filter(x => x.classList.contains('reveal')).indexOf(el) : 0;
  };
  revealAll.forEach(el => { el._i = Math.max(0, revealIdx(el)); });
  if (reduce) revealAll.forEach(el => { el.classList.add('in'); el.querySelectorAll('[data-count]').forEach(n => { n.textContent = (n.dataset.plain ? n.dataset.count : (+n.dataset.count).toLocaleString('en-IN')) + (n.dataset.suffix || ''); }); });
  // in while the widget sits inside the middle band of the screen, out as soon as it nears an edge,
  // so the exit plays where the user can still see it
  // measure the element's own layout box (offsetTop ignores transforms), so the in/out
  // animation itself can never push it back across the line and make it blink
  const docTop = el => { let t = 0; for (let n = el; n; n = n.offsetParent) t += n.offsetTop; return t; };
  const revealCheck = () => revealAll.forEach(el => {
    const top = docTop(el) - scrollY, bottom = top + el.offsetHeight, i = el._i;
    if (top < vh * 0.86 && bottom > vh * 0.12) wallFlip(el, true, i);
    else if (top > vh * 0.92 || bottom < vh * 0.06) wallFlip(el, false, i);
  });
  const learnedTitle = $('#learnedTitle');

  const progress = (el) => { // 0 when top hits top, 1 when bottom hits bottom
    const r = el.getBoundingClientRect();
    return clamp(-r.top / (r.height - vh));
  };
  const through = (el) => { // 0 when entering bottom, 1 when leaving top
    const r = el.getBoundingClientRect();
    return clamp((vh - r.top) / (vh + r.height));
  };

  let ticking = false;
  function frame() {
    ticking = false;
    const y = scrollY;

    // background colour
    const mid = vh * 0.5;
    for (const s of bgSections) {
      const r = s.getBoundingClientRect();
      if (r.top <= mid && r.bottom > mid) { document.body.style.backgroundColor = s.dataset.bg; break; }
    }

    if (reduce) { words.forEach(w => w.classList.add('on')); introFoot.classList.add('show'); introBar.style.width = '100%'; return; }

    // hero parallax
    if (y < vh * 1.2) {
      heroName.style.transform = `translate(-50%, ${y * 0.35}px)`;
      heroImg.style.transform = `translateY(${y * 0.08}px) scale(${1 + y / vh * 0.05})`;
    }

    // intro: pinned while words fill in, keywords highlight, icons pop
    const ir = introSec.getBoundingClientRect();
    const ip = clamp((vh * 0.5 - ir.top) / (ir.height - vh * 0.5));
    const on = Math.round(clamp(ip / 0.78) * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < on));
    introFoot.classList.toggle('show', ip > 0.8);
    introBar.style.width = (ip * 100).toFixed(1) + '%';


    // services: the scroll position picks the service; the rail fills as you go
    {
      const r = sxRun.getBoundingClientRect();
      sxVis = r.top < vh && r.bottom > 0;
      if (sxVis) {
        const p = clamp(-r.top / (r.height - vh));
        sxSet(Math.min(3, Math.floor(p * 4)));
        sxFill.style.transform = `scaleY(${p.toFixed(4)})`;
      }
    }

    // archive: the drawer glides sideways (eased toward the scroll position) and pauses on each file;
    // the file at the centre opens
    {
      const ap = progress(archive), t = ap * (AN - 1);
      const k = Math.floor(t), f = t - k, g = clamp((f - 0.2) / 0.6);
      const target = Math.min(AN - 1, k + g * g * (3 - 2 * g));
      if (arCam === null || reduce || Math.abs(target - arCam) > 3) arCam = target;
      else arCam += (target - arCam) * 0.12;
      if (Math.abs(target - arCam) < 0.0008) arCam = target; else req();
      arTrack.style.transform = `translate3d(${(-arCam * arStep).toFixed(1)}px,0,0)`;
      arFiles.forEach((el, i) => {
        const o = clamp(1 - Math.abs(i - arCam) * 1.15);
        el.style.setProperty('--open', o.toFixed(3));
        el.classList.toggle('on', o > 0.6);
      });
      const best = Math.round(arCam);
      arNow.textContent = String(best + 1).padStart(2, '0');
      arSegFill.forEach((b, i) => b.style.transform = `scaleX(${clamp(arCam - i + 1).toFixed(3)})`);
    }

    // reel tunnel: the camera eases toward the scroll position; each reel pauses at the focus plane, then flies past
    {
      const ap = progress(rtSec), t = ap * (RN - 1);
      const k = Math.floor(t), f = t - k;
      const g = clamp((f - 0.2) / 0.6), target = Math.min(RN - 1, k + g * g * (3 - 2 * g));
      if (rtCam === null || reduce || Math.abs(target - rtCam) > 3) rtCam = target;
      else rtCam += (target - rtCam) * 0.12;
      if (Math.abs(target - rtCam) < 0.0008) rtCam = target; else req();
      const cam = rtCam, mob = vw <= 900, D = mob ? 1100 : 1300, sideX = mob ? 0 : vw * 0.17;
      rtCards.forEach((el, i) => {
        const z = (cam - i) * D, side = i % 2 ? 1 : -1;
        const x = side * sideX * (1 + Math.max(0, z) / 500), y = (mob ? -vh * 0.1 : vh * 0.03) + Math.max(0, z) * 0.15;
        const op = z > 0 ? clamp(1 - z / 520) : clamp(1 + (z + D * 2.2) / (D * 0.8));
        el.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateY(${(side * (mob ? 0 : -10)).toFixed(1)}deg)`;
        el.style.opacity = op.toFixed(3);
        el.style.visibility = op <= 0.001 ? 'hidden' : 'visible';
        el.style.setProperty('--f', clamp(1 - Math.abs(z) / (D * 0.5)).toFixed(2));
        el.style.pointerEvents = Math.abs(z) < D * 0.3 ? 'auto' : 'none';
        const v = $('video', el); if (v) Math.abs(z) < D * 0.3 ? v.play().catch(() => {}) : v.pause();
      });
      const act = Math.round(cam), d = Math.abs(cam - act);
      rtShow(act, mob ? 'b' : (act % 2 ? 'l' : 'r'));
      rtInfo.classList.toggle('gone', d > 0.3);
      rtDot.style.transform = `translateY(${(ap * rtMeterH).toFixed(1)}px)`;
      rtFloor.style.transform = `translate3d(0,${((cam * 260) % 130).toFixed(1)}px,0)`;
    }

    // toolkit keyboard: the board tilts up into view, then each key is "typed" in turn and stays lit
    {
      const tp = progress(toolkit), N = kbKeys.length;
      const rise = clamp(tp / 0.22), re = 1 - Math.pow(1 - rise, 3);
      kb.style.setProperty('--kx', (52 - re * 30).toFixed(2) + 'deg');
      kb.style.setProperty('--ky', ((1 - re) * 90).toFixed(1) + 'px');
      kb.style.opacity = (0.25 + re * 0.75).toFixed(3);
      const tt = clamp((tp - 0.16) / 0.72) * N;      // 0..N
      const cur = Math.min(N - 1, Math.floor(tt)), part = tt - Math.floor(tt);
      kbKeys.forEach((k, i) => {
        k.classList.toggle('lit', i < tt);
        k.classList.toggle('down', tt < N && i === cur && part < 0.55);
      });
      kb.classList.toggle('done', tt >= N);
      if (tt <= 0) kbSet('');
      else if (tt >= N) kbSet(`stack --loaded ${N} tools ✓`);
      else { const nm = kbNames[cur]; kbSet('open ' + nm.slice(0, Math.max(1, Math.ceil(Math.min(1, part / 0.6) * nm.length))).toLowerCase()); }
    }

    // case ring: the camera eases toward the scroll position and pauses on each project
    if (accLive()) {
      const t = progress(accWrap) * (WN - 1), k = Math.floor(t), f = t - k;
      // smootherstep dwell: a soft start and stop between projects
      const g = clamp((f - 0.12) / 0.76), target = Math.min(WN - 1, k + g * g * g * (g * (g * 6 - 15) + 10));
      // time-based easing so the glide feels the same at 60Hz and 120Hz
      const now = performance.now(), dt = Math.min(64, now - (rgT || now)); rgT = now;
      if (rgCam === null || reduce || Math.abs(target - rgCam) > 3) rgCam = target;
      else rgCam += (target - rgCam) * (1 - Math.pow(0.91, dt / 16.7));
      if (Math.abs(target - rgCam) < 0.0005) { rgCam = target; rgT = 0; } else req();
      // windows sit 40deg apart (as with nine); with fewer projects they form an arc, not a full circle
      const step = 360 / Math.max(WN, 9);
      // the ring spins level: no lean or tilt while it turns
      rgRing.style.transform = `translateZ(${(-rgR).toFixed(1)}px)`;
      accPs.forEach((el, i) => {
        const a = (i - rgCam) * step, cs = Math.cos(a * Math.PI / 180);
        el.style.transform = `translate(-50%,-50%) rotateY(${a.toFixed(2)}deg) translateZ(${rgR.toFixed(1)}px)`;
        el.style.setProperty('--f', clamp((cs - 0.85) / 0.15).toFixed(3));
        el.style.opacity = clamp((cs + 0.35) / 0.6).toFixed(3);
        el.style.visibility = cs < -0.35 ? 'hidden' : 'visible';
      });
      setAcc(Math.round(rgCam));
      const dd = Math.abs(rgCam - Math.round(rgCam));
      rgDetail.style.opacity = clamp(1 - (dd - 0.08) / 0.25).toFixed(3);
      rgDetail.style.transform = `translateY(${(clamp((dd - 0.08) / 0.25) * 10).toFixed(1)}px)`;
    }

    // about chapters: rail fill follows the reading position; the chapter crossing mid-screen is active
    {
      const r = abCh.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) {
        const rr = abFill.parentNode.getBoundingClientRect();
        abFill.style.transform = `scaleY(${clamp((vh * 0.5 - rr.top) / rr.height).toFixed(4)})`;
        let best = 0, bd = 1e9;
        abChs.forEach((el, i) => { const b = el.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - vh * 0.5); if (d < bd) { bd = d; best = i; } });
        abSet(best);
      }
    }

    // mountains: the postcard turns over as the pinned scene scrolls, then the polaroid slides in
    {
      const r = pcRun.getBoundingClientRect();
      if (!pcLive()) {
        if (pcCard.style.transform) { pcCard.style.transform = ''; pcPol.style.cssText = ''; }
        pcMark.classList.add('on');
      } else if (r.top < vh && r.bottom > 0) {
        const p = clamp(-r.top / (r.height - vh));
        const x = clamp((p - 0.16) / 0.46), goal = x * x * x * (x * (x * 6 - 15) + 10);
        const now = performance.now(), k = 1 - Math.pow(0.88, Math.min(64, now - (pcPrev || now - 16.7)) / 16.7); pcPrev = now;
        pcT += (goal - pcT) * k; if (Math.abs(goal - pcT) > 0.0005) req(); else pcT = goal;
        const lift = Math.sin(pcT * Math.PI), enter = clamp((vh - r.top) / vh);
        pcCard.style.transform = `translate3d(0,${((1 - enter) * 60).toFixed(1)}px,${(lift * 90).toFixed(1)}px) rotateY(${(pcT * 180).toFixed(2)}deg) rotateZ(${(-3 + pcT * 5).toFixed(2)}deg) rotateX(${(lift * 6).toFixed(2)}deg)`;
        pcBar.style.transform = `scaleX(${pcT.toFixed(3)})`;
        const q = clamp((p - 0.66) / 0.2);
        pcPol.style.opacity = q.toFixed(3);
        pcPol.style.transform = `translate3d(${((1 - q) * -50).toFixed(1)}px,${((1 - q) * -70).toFixed(1)}px,0) rotate(${(-18 + q * 8).toFixed(2)}deg)`;
        pcMark.classList.toggle('on', pcT > 0.97);
      }
    }

    // beyond title: the two words slide past each other as the section scrolls through
    {
      const bp = through(beyond);
      btA.style.transform = `translate3d(${((0.5 - bp) * 30).toFixed(2)}vw,0,0)`;
      btB.style.transform = `translate3d(${((bp - 0.5) * 30).toFixed(2)}vw,0,0)`;
    }

    // proof wall: each widget drifts at its own speed
    // tilt eases to 0 as the wall reaches the middle of the screen, and comes back as it leaves
    const wrT = wall.getBoundingClientRect();
    const offT = Math.abs(wrT.top + wrT.height / 2 - vh / 2);
    wall.style.setProperty('--tilt', clamp((offT - vh * 0.08) / (vh * 0.55)).toFixed(3));
    if (vw > 900) {
      const wr = wrT;
      const off = wr.top + wr.height / 2 - vh / 2;
      wallItems.forEach(el => el.style.setProperty('--py', (off * (+el.dataset.speed || 0)).toFixed(1) + 'px'));
    }

    revealCheck();

    // learned title fill
    const lr = learnedTitle.getBoundingClientRect();
    const lp = clamp((vh * 0.9 - lr.top) / (vh * 0.6));
    learnedTitle.style.setProperty('--p', (lp * 100).toFixed(1) + '%');
  }
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };

  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', () => { vh = innerHeight; vw = innerWidth; req(); });
  frame();
})();
