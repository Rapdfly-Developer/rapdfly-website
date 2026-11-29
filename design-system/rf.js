/* Rapdfly design system behaviours, v1.2. Vanilla, no build step.
   Every behaviour is opt-in through a data attribute or class. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- Theme: system by default, manual choice remembered ---------- */
  const root = document.documentElement;
  try { const t = localStorage.getItem('rf-theme'); if (t) root.dataset.theme = t; } catch (e) {}
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  const syncThemeIcon = () => document.querySelectorAll('[data-theme-toggle]').forEach(b => {
    const i = b.querySelector('i'); if (i) i.className = isDark() ? 'ph ph-sun' : 'ph ph-moon';
    b.setAttribute('aria-pressed', isDark());
    b.setAttribute('aria-label', isDark() ? 'Switch to light theme' : 'Switch to dark theme');
  });
  document.querySelectorAll('[data-theme-toggle]').forEach(btn => btn.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    const apply = () => { root.dataset.theme = next; syncThemeIcon(); };
    try { localStorage.setItem('rf-theme', next); } catch (e) {}
    if (document.startViewTransition && !reduce) document.startViewTransition(apply); else apply();
  }));
  syncThemeIcon();

  /* ---------- Word rise: split headlines into masked words ---------- */
  document.querySelectorAll('[data-split]').forEach(el => {
    let n = 0;
    const walk = node => [...node.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const w = document.createElement('span'); w.className = 'w';
          const s = document.createElement('span'); s.textContent = part; s.style.setProperty('--wi', n++);
          w.append(s); frag.append(w);
        });
        c.replaceWith(frag);
      } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
    });
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    walk(el);
    [...el.querySelectorAll('.w')].forEach(w => w.setAttribute('aria-hidden', 'true'));
  });

  /* ---------- Smooth scroll: Lenis, gentle lerp so it never feels hijacked ---------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9 });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href'); if (id.length < 2) return;
      const el = document.querySelector(id);
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: id === '#top' ? 0 : -24 }); }
    }));
    window.rfLenis = lenis;
  }

  /* ---------- Scroll engine: one loop, many listeners ---------- */
  const onScroll = [];
  let velocity = 0, ticking = false;
  const run = () => { ticking = false; onScroll.forEach(f => f()); };
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } };
  if (lenis) lenis.on('scroll', e => { velocity = e.velocity; request(); });
  else addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  addEventListener('load', request);
  window.rfOnScroll = f => { onScroll.push(f); request(); };
  const vh = () => innerHeight;

  /* ---------- Reveals: Rise, Reveal, Word rise ---------- */
  const revealables = document.querySelectorAll('[data-lift],[data-door],[data-split],[data-count]');
  if ('IntersectionObserver' in window) {
    // A fully clipped [data-door] never intersects, so watch its parent instead.
    const owner = new Map();
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = owner.get(en.target) || en.target;
      el.classList.add('is-in');
      if (el.hasAttribute('data-count')) countUp(el);
      io.unobserve(en.target);
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealables.forEach(el => {
      const target = el.hasAttribute('data-door') ? el.parentElement : el;
      // Already on screen at load (even at the very bottom edge): reveal now.
      const r = target.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0 && !target.closest('[hidden]')) {
        setTimeout(() => { el.classList.add('is-in'); if (el.hasAttribute('data-count')) countUp(el); }, 60);
        return;
      }
      owner.set(target, el);
      io.observe(target);
    });
  } else revealables.forEach(el => el.classList.add('is-in'));
  window.rfReplay = scope => {
    const els = scope.querySelectorAll('[data-lift],[data-door],[data-split]');
    els.forEach(el => el.classList.remove('is-in'));
    requestAnimationFrame(() => requestAnimationFrame(() => els.forEach(el => el.classList.add('is-in'))));
  };

  /* ---------- Count: numbers run up once when seen ---------- */
  function countUp(el) {
    const to = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length;
    const pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    const fmt = v => pre + v.toLocaleString('en-IN', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
    if (reduce) { el.textContent = fmt(to); return; }
    const start = performance.now(), dur = 1400;
    const step = t => {
      const p = clamp((t - start) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(to * e);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Spotlight ---------- */
  if (finePointer) document.addEventListener('pointermove', e => {
    const el = e.target.closest && e.target.closest('.spot'); if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });

  /* ---------- Magnetic: primary CTAs lean toward the pointer ---------- */
  if (finePointer && !reduce) document.querySelectorAll('[data-magnetic]').forEach(el => {
    el.style.transition = 'transform 500ms var(--ease-out)';
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px, ${(e.clientY - r.top - r.height / 2) * .28}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  if (reduce) return; // everything below is purely decorative motion

  /* ---------- Drift: marquee speed follows scroll velocity ---------- */
  document.querySelectorAll('.marquee-track').forEach(track => {
    const anim = track.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }],
      { duration: Number(track.dataset.duration || 42000), iterations: Infinity });
    let rate = 1;
    const settle = () => {
      const target = 1 + clamp(Math.abs(velocity) * .35, 0, 6);
      rate += (target - rate) * .08; velocity *= .9;
      anim.playbackRate = rate;
      requestAnimationFrame(settle);
    };
    requestAnimationFrame(settle);
    track.parentElement.addEventListener('pointerenter', () => anim.pause());
    track.parentElement.addEventListener('pointerleave', () => anim.play());
  });

  /* ---------- Parallax: media drifts slower than the page ---------- */
  const para = [...document.querySelectorAll('[data-parallax]')];
  if (para.length) rfOnScroll(() => para.forEach(el => {
    const r = el.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh()) return;
    const p = (r.top + r.height / 2 - vh() / 2) / vh();
    el.style.transform = `translate3d(0, ${(p * Number(el.dataset.parallax) * 100).toFixed(2)}px, 0) scale(1.08)`;
  }));

  /* ---------- Stack: earlier cards settle back as the next arrives ---------- */
  document.querySelectorAll('.stack').forEach(stack => {
    const items = [...stack.querySelectorAll('.stack-item')];
    items.forEach((it, i) => it.style.setProperty('--si', i));
    rfOnScroll(() => {
      if (innerWidth <= 860) return;
      items.forEach((it, i) => {
        const next = items[i + 1]; const card = it.firstElementChild;
        if (!next) { card.style.transform = ''; card.style.filter = ''; return; }
        const top = parseFloat(getComputedStyle(it).top);
        const p = clamp(1 - (next.getBoundingClientRect().top - top) / (vh() - top));
        card.style.transform = `scale(${1 - p * .06})`;
        card.style.filter = `brightness(${1 - p * .18})`;
      });
    });
  });

  /* ---------- Pan: vertical scroll moves a horizontal track ---------- */
  document.querySelectorAll('.pan').forEach(pan => {
    const track = pan.querySelector('.pan-track');
    const size = () => {
      if (innerWidth <= 860) { pan.style.height = ''; return; }
      pan.style.height = `${vh() + Math.max(0, track.scrollWidth - innerWidth)}px`;
    };
    size(); addEventListener('resize', size); addEventListener('load', size);
    rfOnScroll(() => {
      if (innerWidth <= 860) return;
      const dist = Math.max(0, track.scrollWidth - innerWidth);
      const p = clamp(-pan.getBoundingClientRect().top / Math.max(1, dist));
      track.style.transform = `translate3d(${-p * dist}px, 0, 0)`;
      pan.style.setProperty('--pan-p', p.toFixed(4));
    });
  });

  /* ---------- Timeline: fill follows the reading line at 60% of the viewport ---------- */
  document.querySelectorAll('.timeline').forEach(tl => {
    const steps = [...tl.querySelectorAll('.tl-step')];
    rfOnScroll(() => {
      const r = tl.getBoundingClientRect(), line = vh() * .6;
      tl.style.setProperty('--tl-p', clamp((line - r.top) / r.height).toFixed(4));
      steps.forEach(s => s.classList.toggle('is-lit', s.getBoundingClientRect().top < line));
    });
  });
})();

/* ---------- Tabs and demo sheet (run even under reduced motion) ---------- */
(() => {
  /* Segmented tabs with a sliding indicator */
  document.querySelectorAll('[data-tabs]').forEach(group => {
    const tabs = [...group.querySelectorAll('[role="tab"]')];
    const ind = group.querySelector('.tabs-ind');
    const move = t => { if (ind && t) { ind.style.width = t.offsetWidth + 'px'; ind.style.transform = `translateX(${t.offsetLeft}px)`; } };
    const select = (t, replay = true) => {
      tabs.forEach(x => {
        const on = x === t;
        x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(x.getAttribute('aria-controls'));
        if (panel) { panel.hidden = !on; if (on && replay && window.rfReplay) rfReplay(panel); }
      });
      move(t);
      group.dispatchEvent(new CustomEvent('rf:tab', { detail: t }));
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', e => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); select(n); }
      });
    });
    const initial = tabs.find(t => t.getAttribute('aria-selected') === 'true') || tabs[0];
    select(initial, false);
    const current = () => tabs.find(t => t.getAttribute('aria-selected') === 'true');
    document.fonts && document.fonts.ready.then(() => move(current()));
    addEventListener('resize', () => move(current()));
  });

})();

/* ---------- Island navigation ---------- */
(() => {
  const nav = document.querySelector('[data-nav]');
  if (!nav) return;
  const ul = nav.querySelector('.nav-links'), pill = ul && ul.querySelector('.nav-hover');
  const links = ul ? [...ul.querySelectorAll('a')] : [];
  let active = null;

  /* The pill sits on the section being read; hovering borrows it for a moment */
  const place = a => {
    if (!pill) return;
    if (!a) { pill.style.opacity = 0; return; }
    pill.style.width = a.offsetWidth + 'px'; pill.style.transform = `translateX(${a.offsetLeft}px)`; pill.style.opacity = 1;
  };
  links.forEach(a => a.addEventListener('pointerenter', () => place(a)));
  ul && ul.addEventListener('pointerleave', () => place(active));

  /* Morph into the island after the first 80px, ring shows page progress */
  rfOnScroll(() => {
    nav.classList.toggle('is-island', scrollY > 80);
    const max = document.documentElement.scrollHeight - innerHeight;
    nav.style.setProperty('--nav-p', (scrollY / Math.max(1, max)).toFixed(4));
  });
  nav.addEventListener('transitionend', e => { if (e.target === nav && e.propertyName === 'width') place(active); });

  /* Track the section in view; a link whose href matches it becomes active */
  const sections = [...document.querySelectorAll('[data-stop]')];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const id = '#' + e.target.id;
    active = links.find(a => a.getAttribute('href') === id) || null;
    links.forEach(a => a.classList.toggle('is-on', a === active));
    if (!ul || !ul.matches(':hover')) place(active);
  }), { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => io.observe(s));
  addEventListener('resize', () => place(active));
  document.fonts && document.fonts.ready.then(() => place(active));
})();

/* ---------- Demo request sheet ----------
   Built from one product list so every page gets the same sheet. Sends through
   /api/contact with the same honeypot ("website") and fill-time ("elapsed") checks. */
(() => {
  if (!document.querySelector('[data-demo]')) return;
  const PRODUCTS = window.RF_PRODUCTS || [
    { id: 'Business OS', type: 'Software', img: '../hero-built-for-enterprise.webp', line: 'Operations, CRM and reporting in one workspace.', topics: ['CRM and sales', 'Operations', 'Reporting', 'Integrations', 'Pricing'] },
    { id: 'RF Power', type: 'Clean energy', img: '../rfpower-hero.png', line: 'Silent 240V power that replaces the diesel generator.', topics: ['Runtime and loads', 'On-site trial', 'Bulk orders', 'Charging', 'Pricing'] },
    { id: 'Husk Wood Platform', type: 'Agri-tech', img: '../husk-wood-hero.png', line: 'Farm waste in, wood-grade boards out.', topics: ['Process walkthrough', 'Output quality', 'Plant setup', 'Carbon credits', 'Pricing'] },
    { id: 'Early access', type: 'Coming soon', img: '../hero-connected-everything.webp', line: 'An early look at what we are building next.', topics: ['Product roadmap', 'Pilot programme', 'Partnership'], hidden: true },
  ];
  const esc = v => String(v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const check = '<i class="ph ph-check"></i>';

  const sheet = document.createElement('dialog');
  sheet.className = 'sheet demo'; sheet.id = 'demo-sheet'; sheet.setAttribute('aria-labelledby', 'demo-title');
  sheet.innerHTML = `
    <div class="sheet-inner">
      <div class="demo-hero">
        <img src="${PRODUCTS[0].img}" alt="">
        <button class="icon-btn" type="button" data-close aria-label="Close"><i class="ph ph-x"></i></button>
        <div class="demo-hero-text"><span class="t-label">Product demo</span><b id="demo-title">${PRODUCTS[0].id}</b><span data-line>${PRODUCTS[0].line}</span></div>
      </div>
      <form class="sheet-body" id="demo-form" novalidate>
        <div class="demo-promise"><span class="chip"><i class="ph ph-clock"></i>30 minute walkthrough</span><span class="chip"><i class="ph ph-video-camera"></i>Online or on site</span><span class="chip"><i class="ph ph-chat-circle"></i>Reply in 1 business day</span></div>
        <div class="hp" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
        <fieldset class="demo-step"><legend><span class="n">1</span>Which product?</legend>
          <div class="choices">${PRODUCTS.map((p, i) => `
            <label class="choice"${p.hidden ? ' hidden' : ''}><input type="radio" name="product" value="${esc(p.id)}"${i === 0 ? ' checked' : ''}>
              <span class="thumb"><img src="${p.img}" alt="" loading="lazy"></span><b>${esc(p.id)}</b><small>${esc(p.type)}</small></label>`).join('')}
          </div></fieldset>
        <fieldset class="demo-step"><legend><span class="n">2</span>About you</legend>
          <div class="form-grid">
            <div class="field"><label for="d-name">Full name</label><input class="input" id="d-name" name="name" required maxlength="120" autocomplete="name"><span class="err">Please add your name.</span></div>
            <div class="field"><label for="d-email">Work email</label><input class="input" id="d-email" name="email" type="email" required maxlength="160" autocomplete="email"><span class="err">Enter a valid email.</span></div>
            <div class="field"><label for="d-company">Company</label><input class="input" id="d-company" name="company" maxlength="160" autocomplete="organization"></div>
            <div class="field"><label for="d-phone">Phone <span class="t-quiet">(optional)</span></label><input class="input" id="d-phone" name="phone" type="tel" maxlength="40" autocomplete="tel"></div>
          </div>
          <div style="display:grid;gap:8px"><span style="font-size:.8125rem;font-weight:500">Team size</span>
            <div class="picks" role="radiogroup" aria-label="Team size">${['1 to 10', '11 to 50', '51 to 250', '250+'].map(t => `<label class="pick"><input type="radio" name="teamSize" value="${t}"><span>${check}${t}</span></label>`).join('')}</div></div>
        </fieldset>
        <fieldset class="demo-step"><legend><span class="n">3</span>What should we show you? <small>Pick any</small></legend>
          <div class="picks" data-topics></div>
          <div class="field"><label for="d-msg">Anything else? <span class="t-quiet">(optional)</span></label><textarea class="textarea" id="d-msg" name="message" maxlength="4000" style="min-height:96px" placeholder="Your setup, timeline, questions"></textarea></div>
        </fieldset>
        <p class="form-status" role="status" aria-live="polite"></p>
      </form>
      <div class="sheet-foot">
        <p class="form-note"><i class="ph ph-lock-simple"></i>Only the Rapdfly team sees this.</p>
        <button class="btn btn--signal" type="submit" form="demo-form"><span>Request demo</span><span class="btn-ico"><i class="ph ph-arrow-right"></i><i class="ph ph-arrow-right"></i></span></button>
      </div>
      <div class="demo-done" hidden>
        <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30"/><path pathLength="1" d="M20 33 28 41 45 24"/></svg>
        <h3 class="t-h2">Request received.</h3>
        <p class="t-body" data-done-line></p>
        <dl class="demo-summary"></dl>
        <button class="btn btn--ghost" type="button" data-close>Back to the page<span class="btn-ico"><i class="ph ph-arrow-right"></i><i class="ph ph-arrow-right"></i></span></button>
      </div>
    </div>`;
  document.body.append(sheet);

  const form = sheet.querySelector('form'), hero = sheet.querySelector('.demo-hero');
  const title = sheet.querySelector('#demo-title'), line = sheet.querySelector('[data-line]');
  const topics = sheet.querySelector('[data-topics]'), foot = sheet.querySelector('.sheet-foot'), done = sheet.querySelector('.demo-done');
  const status = form.querySelector('.form-status'), btn = foot.querySelector('[type="submit"]'), label = btn.querySelector('span');
  let openedAt = Date.now(), heroImg = hero.querySelector('img');

  const setProduct = id => {
    const p = PRODUCTS.find(x => x.id === id) || PRODUCTS[0];
    form.querySelector(`input[name="product"][value="${CSS.escape(p.id)}"]`).checked = true;
    sheet.querySelectorAll('.choice').forEach(c => { if (c.querySelector('input').value === 'Early access') c.hidden = p.id !== 'Early access'; });
    title.textContent = p.id; line.textContent = p.line;
    topics.innerHTML = p.topics.map(t => `<label class="pick"><input type="checkbox" name="topic" value="${esc(t)}"><span>${check}${esc(t)}</span></label>`).join('');
    if (heroImg.getAttribute('src') !== p.img) {
      const old = heroImg, img = new Image(); img.alt = ''; img.src = p.img; img.className = 'is-out';
      old.after(img); heroImg = img;
      img.getBoundingClientRect(); // commit the hidden state so the fade runs
      img.classList.remove('is-out'); old.classList.add('is-out');
      setTimeout(() => old.remove(), 650);
    }
  };
  form.addEventListener('change', e => { if (e.target.name === 'product') setProduct(e.target.value); });

  const showForm = () => {
    done.hidden = true; done.classList.remove('is-in'); form.hidden = false; foot.hidden = false;
    status.textContent = ''; status.removeAttribute('data-state');
    form.querySelectorAll('[data-invalid]').forEach(f => f.removeAttribute('data-invalid'));
  };
  document.addEventListener('click', e => {
    const trigger = e.target.closest('[data-demo]');
    if (!trigger) return;
    e.preventDefault();
    showForm(); setProduct(trigger.getAttribute('data-demo'));
    openedAt = Date.now();
    sheet.showModal();
    form.scrollTop = 0;
    window.rfLenis && rfLenis.stop();
  });
  sheet.addEventListener('close', () => window.rfLenis && rfLenis.start());
  sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close(); });
  sheet.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => sheet.close()));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    let bad = false;
    form.querySelectorAll('.field').forEach(f => {
      const input = f.querySelector('.input'); if (!input) return;
      const ok = input.checkValidity(); f.toggleAttribute('data-invalid', !ok);
      if (!ok && !bad) { input.focus(); bad = true; }
    });
    if (bad) return;
    const fd = new FormData(form), d = Object.fromEntries(fd.entries());
    const focus = fd.getAll('topic');
    const payload = {
      name: d.name, email: d.email, company: d.company, phone: d.phone,
      engagementModel: 'Product demo',
      service: `Demo request: ${d.product}`,
      message: `Product: ${d.product}\nTeam size: ${d.teamSize || 'Not specified'}\nShow us: ${focus.join(', ') || 'Not specified'}\n\n${d.message || 'No extra notes.'}`,
      website: d.website || '',
      elapsed: Date.now() - openedAt,
    };
    btn.setAttribute('aria-busy', 'true'); label.textContent = 'Sending';
    status.removeAttribute('data-state'); status.textContent = '';
    try {
      let res;
      // Local preview has no serverless function; simulate the success path.
      if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
        await new Promise(r => setTimeout(r, 900)); res = { ok: true, json: async () => ({ success: true }) };
      } else {
        res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      }
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Something went wrong.');
      sheet.querySelector('[data-done-line]').textContent = `We'll reply to ${d.email} within one business day to set up your ${d.product} demo.`;
      sheet.querySelector('.demo-summary').innerHTML = [['Product', d.product], ['Name', d.name], ['Company', d.company || 'Not given'], ['Team size', d.teamSize || 'Not given'], ['Show us', focus.join(', ') || 'Everything']]
        .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
      form.hidden = true; foot.hidden = true; done.hidden = false;
      requestAnimationFrame(() => done.classList.add('is-in'));
      form.reset(); setProduct(d.product);
    } catch (err) {
      status.dataset.state = 'error';
      status.textContent = `${err.message} You can also write to gowtham@rapdfly.com.`;
    } finally {
      btn.removeAttribute('aria-busy'); label.textContent = 'Request demo';
    }
  });
})();

/* ---------- Rotator: cycles phrases while on screen and the tab is visible ---------- */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-rotate]').forEach(el => {
    const items = [...el.children];
    if (items.length < 2) return;
    let i = 0, timer = null, visible = true;
    items[0].classList.add('is-on');
    const step = () => {
      const cur = items[i]; i = (i + 1) % items.length; const next = items[i];
      cur.classList.remove('is-on'); cur.classList.add('is-out');
      next.classList.remove('is-out');
      next.getBoundingClientRect(); // restart from below
      next.classList.add('is-on');
      setTimeout(() => cur.classList.remove('is-out'), 900);
    };
    const ms = Number(el.dataset.rotate) || 2800;
    const run = () => { clearInterval(timer); if (visible && !document.hidden && !reduce) timer = setInterval(step, ms); };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }).observe(el);
    document.addEventListener('visibilitychange', run);
  });
})();
