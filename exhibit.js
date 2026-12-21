/* 그림으로 읽는 성경 — 전시 페이지 공통 그리기 코드
   window.VCS_EXHIBIT(사이트 쪽 자료)와 번역문을 받아 페이지를 그린다.
   번역문은 공개용 window.VCS_TEXT, 또는 검토용 window.VCS_REVIEW(링크의 #review= 열쇠로만 열림)에서 온다.
   그림 확대 보기는 홍지훈의 「수태고지 그림 확대 보기」를 바탕으로 했다.
   번역문은 언제나 textContent로만 넣는다.

   2026-12-14 · 지훈 님 요청 · VCS(미셸 플레처 박사)에 보낼 최종본
     - 그림은 일부러 줄인 판(열화판)으로 싣고, 그림마다 'VCS에서 고화질로 보기'로 이어 준다.
       VCS에 가서 원본을 볼 때의 만족감이 커지도록 하려는 것이다. 그림 곁에 '위키미디어 공용 · 라이선스 · VCS가 제공한 그림이 아닙니다'.
     - 08:36 요청: 움직이며 확대하는 보기(그림 위 번호를 누르거나 문장 번호를 누르면 그 자리로 다가감)를 예전처럼 되살림.
       확대용 그림도 줄인 판이다(09:04 요청으로 더 줄였다가, 12:28 요청으로 '딱 알아볼 수 있을 만큼' 되돌림: 처음 그림 긴 쪽 500~700px,
       확대용 긴 쪽 1000~1600px, 그림이 화면에서 두 배 넘게 늘어나기 전까지만 확대). 아주 작은 부분은 잘라 낸 '부분 그림'을 '그림에서 볼 것' 칸에 함께 보인다.
     - 해설마다 '한눈에' 요약, 위쪽 VCS 소개와 차례, 끝에 'VCS에서 이어 보기'를 더했다.
     - 08:36 요청: 검토용 링크도 승인 뒤 독자가 볼 모습 그대로 연다. 검토 도구(영어 원문, 덧붙인 글의 영어, 안내판, 메모)는
       지우지 않고 꺼 두었다가, VCS가 원하면 링크 끝에 &tools 를 붙여 켠다. */
(function () {
  'use strict';
  const calm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  // 좁은 화면과 가로로 긴 작품은 그림이 해설 위에 따로 놓인다.
  const narrow = window.matchMedia ? window.matchMedia('(max-width: 900px)') : { matches: false };
  const stacked = viewer => narrow.matches || viewer.root.matches('.vx-body.wide > .vx-viewer');
  const smooth = () => (calm.matches ? 'auto' : 'smooth');
  let REVIEW = false; // 검토 도구가 켜져 있는지 (낱말 풀이 말풍선이 영어를 함께 보일지 정한다)

  function el(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    if (attrs) {
      for (const k of Object.keys(attrs)) {
        const v = attrs[k];
        if (v === null || v === undefined || v === false) continue;
        if (k === 'class') e.className = v;
        else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
        else e.setAttribute(k, v === true ? '' : String(v));
      }
    }
    for (const kid of kids.flat(Infinity)) {
      if (kid === null || kid === undefined || kid === false) continue;
      e.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return e;
  }

  /* 낱말 풀이 말풍선 */
  const pop = {
    box: null, owner: null,
    ensure() {
      if (this.box) return;
      this.box = el('div', { class: 'vx-pop', role: 'dialog', 'aria-label': '낱말 풀이', hidden: true });
      document.body.append(this.box);
      document.addEventListener('click', e => { if (this.owner && !this.box.contains(e.target) && e.target !== this.owner) this.close(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && this.owner) { const o = this.owner; this.close(); o.focus(); } });
      window.addEventListener('resize', () => this.close());
    },
    open(btn, g) {
      this.ensure();
      if (this.owner === btn) { this.close(); return; }
      this.close();
      // 2026-12-14 · 지훈 님 요청 · 검토용에서는 낱말 풀이의 영어도 함께 보여 VCS가 확인할 수 있게
      this.box.replaceChildren(el('b', null, g.t), el('span', null, g.d), REVIEW && g.en ? el('span', { class: 'en', lang: 'en' }, 'Site addition — ' + g.en) : null);
      this.box.hidden = false;
      const r = btn.getBoundingClientRect();
      const w = Math.min(340, window.innerWidth * 0.86);
      const left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8));
      this.box.style.left = (left + window.scrollX) + 'px';
      this.box.style.top = (r.bottom + window.scrollY + 6) + 'px';
      btn.setAttribute('aria-expanded', 'true');
      this.owner = btn;
    },
    close() {
      if (!this.box) return;
      this.box.hidden = true;
      if (this.owner) this.owner.setAttribute('aria-expanded', 'false');
      this.owner = null;
    }
  };

  function glossify(str, used, list) {
    const out = [];
    let rest = str;
    while (rest) {
      let best = null;
      for (const g of list) {
        if (used.has(g.t)) continue;
        const i = rest.indexOf(g.t);
        if (i >= 0 && (!best || i < best.i)) best = { i, g };
      }
      if (!best) { out.push(rest); break; }
      if (best.i > 0) out.push(rest.slice(0, best.i));
      const g = best.g;
      used.add(g.t);
      out.push(el('button', { type: 'button', class: 'vx-gl', 'aria-expanded': 'false', title: '낱말 풀이 보기', onclick: e => { e.stopPropagation(); pop.open(e.currentTarget, g); } }, g.t));
      rest = rest.slice(best.i + g.t.length);
    }
    return out;
  }

  const segsOf = v => (v === undefined || v === null ? null : Array.isArray(v) ? v : [String(v)]);
  const charCount = segs => segs.reduce((a, s) => a + (typeof s === 'string' ? s.length : (s && s.tn ? s.tn.length : 0)), 0);
  const nLabel = ns => `${ns.join('·')}번 문장`;

  /* 그림 하나를 화면 가득 — 2026-12-14 · 지훈 님 요청 · 이 사이트의 그림은 줄인 판이라고 알리고, 고화질은 VCS로 이어 준다 */
  function lightbox(o) {
    const prev = document.activeElement;
    const close = () => { box.remove(); document.documentElement.classList.remove('vx-noscroll'); document.removeEventListener('keydown', key); try { if (prev && prev.focus) prev.focus({ preventScroll: true }); } catch (_) { } };
    const key = e => { if (e.key === 'Escape') close(); };
    const x = el('button', { type: 'button', class: 'vx-closefull', 'aria-label': '닫기', onclick: close }, '✕');
    const box = el('div', { class: 'vx-lightbox', role: 'dialog', 'aria-modal': 'true', 'aria-label': o.alt },
      el('img', { src: o.src, alt: o.alt }),
      el('div', { class: 'vx-lb-text' },
        o.cap ? el('p', null, o.cap) : null,
        o.credit ? el('p', { class: 'cr' }, o.credit, ' · ', el('b', null, 'VCS가 제공한 그림이 아닙니다')) : null,
        o.href ? el('p', { class: 'go' },
          el('a', { class: 'vx-btn solid', href: o.href }, 'VCS에서 고화질로 보기 ↗'),
          el('span', null, '이 사이트의 그림은 일부러 작게 줄인 판이에요.')) : null),
      x);
    box.addEventListener('click', e => { if (e.target === box) close(); });
    document.body.append(box); document.documentElement.classList.add('vx-noscroll'); document.addEventListener('keydown', key);
    x.focus();
  }

  /* 그림 확대 보기 하나 — 2026-12-14 · 지훈 님 요청(08:36) · '움직이며 확대하는 보기'를 예전 모습 그대로 되살림.
     달라진 점: 그림은 줄인 판(lo·hi 모두 열화판), 그림 아래 설명에 출처와 'VCS에서 고화질로 보기',
     '그림에서 볼 것' 칸에 그 문장의 부분 그림(있으면). o = { onPick, cap, detBy, onDetail } */
  const STRETCH = 2; // 2026-12-14 12:28 · 지훈 님 요청 · 줄인 그림을 화면에서 최대 몇 배까지 늘려 보여 줄지 (넘으면 뭉개져 알아보기 어려움)
  function Viewer(id, sec, o) {
    const im = sec.image, self = this, onPick = o.onPick;
    this.id = id; this.sec = sec; this.detBy = o.detBy || new Map(); this.onDetail = o.onDetail || (() => { });
    this.W0 = im.ref; this.H0 = im.ref * im.h / im.w; this.SMAX = im.smax || 6;
    // 2026-12-14 12:28 · 지훈 님 요청('화질이 너무 심하네요 … 딱 알아볼 수 있을 만큼') · 줄인 그림을 너무 크게 키우면 뭉개져 알아볼 수 없다.
    // 그래서 확대는 그림이 화면에서 두 배(STRETCH) 넘게 늘어나기 전까지만 한다. HIW = 확대용 그림의 너비(px, 자료의 hiw)
    this.HIW = im.hiw || 0;
    this.by = new Map((sec.spots || []).map(s => [s.n, s]));
    this.order = (sec.spots || []).map(s => s.n);
    this.v = { s: 1, tx: 0, ty: 0 }; this.W = 1; this.H = 1; this.active = null; this.anim = 0;

    this.img = el('img', { src: im.lo, alt: im.alt, decoding: 'async' });
    this.world = el('div', { class: 'vx-world' }, this.img);
    this.boxes = el('div');
    this.ov = el('div', { class: 'vx-ov' });
    this.pins = [];
    for (const s of sec.spots || []) {
      s.pins.forEach((q, i) => {
        const b = el('button', { type: 'button', class: 'vx-pin', 'data-n': s.n, 'data-i': i, 'aria-label': `${s.n}번 문장: ${s.label}` }, String(s.n));
        b.addEventListener('click', () => { if (!self.moved) onPick(s.n, 'pin'); });
        this.pins.push(b); this.ov.append(b);
      });
    }
    this.ov.append(this.boxes);
    this.load = el('div', { class: 'vx-load' }, '큰 그림을 불러오는 중');
    this.stage = el('div', { class: 'vx-stage', role: 'group', tabindex: '0', 'aria-label': `${sec.work.title} 확대 보기. 번호 단추를 누르면 그 부분으로 다가갑니다.` }, this.world, this.ov, this.load);
    this.ar = im.w / im.h;
    this.stage.style.setProperty('--ar', String(this.ar));
    const zb = (label, txt, fn, cls) => el('button', { type: 'button', 'aria-label': label, class: cls || null, onclick: fn }, txt);
    this.fullBtn = zb('그림을 화면 가득 크게 보기', '크게 보기 ⤢', () => (this.isFull ? this.closeFull() : this.openFull('self')), 'big');
    this.bareBtn = zb('해설 글 숨기기', '글 숨기기', () => this.toggleBare(), 'only-full');
    this.hint = el('span', { class: 'hint' }, '끌어서 옮기기 · 두 손가락이나 Ctrl+휠로 확대');
    this.ctl = el('div', { class: 'vx-ctl' },
      this.fullBtn,
      zb('줄이기', '−', () => this.zoomAt(1 / 1.6, this.W / 2, this.H / 2, 300)),
      zb('키우기', '+', () => this.zoomAt(1.6, this.W / 2, this.H / 2, 300)),
      zb('그림 전체 보기', '전체', () => onPick(null, 'home')),
      this.bareBtn, this.hint);
    this.cap = o.cap || el('div', { class: 'vx-cap' });
    this.card = el('div', { class: 'vx-spot', 'aria-live': 'polite' });
    // 2026-12-14 · 지훈 님 요청(09:04) · 디자인 다듬기: '그림에서 볼 것'(누를 때마다 바뀌는 칸)을 그림 이름표보다 위에 —
    // 그림이 따라 내려오는 넓은 화면에서도 번호를 누르면 그 설명이 화면 안에 보이도록
    this.panel = el('div', { class: 'vx-panel' }, this.ctl, this.card, this.cap);
    this.closeX = el('button', { type: 'button', class: 'vx-closefull', 'aria-label': '크게 보기 닫기', onclick: () => this.closeFull() }, '✕');
    this.root = el('div', { class: 'vx-viewer' }, this.stage, this.panel, this.closeX);
    this.root.style.setProperty('--ar', String(this.ar));
    this.isFull = false;
    this.onPick = onPick;
    this.showCard();
    this.bind();
    this.loadHi();
  }
  Viewer.prototype = {
    measure() { const r = this.stage.getBoundingClientRect(); this.W = r.width || 1; this.H = r.height || 1; },
    // 지금 그림 칸의 너비에서 허락하는 가장 큰 배율 (12:28 요청 — 위 HIW 설명). 화면이 아주 커도 1.5배까지는 키울 수 있게
    smax() { return this.HIW ? Math.min(this.SMAX, Math.max(1.5, STRETCH * this.HIW / this.W)) : this.SMAX; },
    clamp(t) {
      const s = Math.min(this.smax(), Math.max(1, t.s));
      return { s, tx: Math.min(0, Math.max(this.W - s * this.W, t.tx)), ty: Math.min(0, Math.max(this.H - s * this.H, t.ty)) };
    },
    sx(x) { return this.v.tx + this.v.s * x / this.W0 * this.W; },
    sy(y) { return this.v.ty + this.v.s * y / this.H0 * this.H; },
    draw() {
      const v = this.v, W = this.W, H = this.H;
      /* 2026-12-14 09:04 · 지훈 님 요청(디자인 다듬기) · 그림의 움직임과 번호·네모의 자리를 px 대신 %로 적는다.
         그림 칸의 크기가 바뀌어도(인쇄·PDF처럼 다시 그리지 않는 때에도) 번호가 제자리에 있고, PDF가 저절로 작아지지 않는다. */
      const px = x => this.sx(x) / W * 100, py = y => this.sy(y) / H * 100;
      this.world.style.transform = `translate(${v.tx / W * 100}%,${v.ty / H * 100}%) scale(${v.s})`;
      for (const p of this.pins) {
        const q = this.by.get(+p.dataset.n).pins[+p.dataset.i];
        p.style.left = px(q[0]) + '%'; p.style.top = py(q[1]) + '%';
      }
      this.boxes.replaceChildren();
      const a = this.by.get(this.active);
      if (a) {
        a.boxes.forEach((b, j) => {
          const d = el('div', { class: 'vx-box' });
          d.style.left = px(b[0]) + '%'; d.style.top = py(b[1]) + '%';
          d.style.width = (px(b[2]) - px(b[0])) + '%'; d.style.height = (py(b[3]) - py(b[1])) + '%';
          const t = a.tags ? a.tags[j] : '';
          if (t) {
            const at = (a.tagAt && a.tagAt[j]) || 'above';
            const cls = at === 'under' ? (this.sy(b[3]) > this.H - 26 ? ' in' : ' under') : (this.sy(b[1]) < 26 ? ' in' : '');
            d.append(el('span', { class: 'vx-tag' + cls }, t));
          }
          this.boxes.append(d);
        });
      }
      this.stage.classList.toggle('zoomed', v.s > 1.01);
    },
    go(t, ms) {
      t = this.clamp(t); cancelAnimationFrame(this.anim);
      if (calm.matches || !ms) { this.v = t; this.draw(); return; }
      const f = { ...this.v }, t0 = performance.now();
      const step = now => {
        const k = Math.min(1, (now - t0) / ms), e = k < 0.5 ? 4 * k * k * k : 1 - ((-2 * k + 2) ** 3) / 2;
        this.v = { s: f.s + (t.s - f.s) * e, tx: f.tx + (t.tx - f.tx) * e, ty: f.ty + (t.ty - f.ty) * e };
        this.draw(); if (k < 1) this.anim = requestAnimationFrame(step);
      };
      this.anim = requestAnimationFrame(step);
    },
    fit(boxes) {
      const W0 = this.W0, H0 = this.H0, W = this.W, H = this.H;
      const x0 = Math.min(...boxes.map(b => b[0])), y0 = Math.min(...boxes.map(b => b[1]));
      const x1 = Math.max(...boxes.map(b => b[2])), y1 = Math.max(...boxes.map(b => b[3]));
      const bw = (x1 - x0) / W0 * W, bh = (y1 - y0) / H0 * H;
      const s = Math.min(this.smax(), Math.max(1, Math.min(W / (bw * 1.6), H / (bh * 1.6))));
      const cx = (x0 + x1) / 2 / W0 * W, cy = (y0 + y1) / 2 / H0 * H;
      return { s, tx: W / 2 - s * cx, ty: H / 2 - s * cy };
    },
    select(n, ms = 650) {
      this.measure();
      this.active = this.by.has(n) ? n : null;
      for (const p of this.pins) p.classList.toggle('dim', this.active !== null && +p.dataset.n !== this.active);
      this.showCard();
      this.go(this.active ? this.fit(this.by.get(this.active).boxes) : { s: 1, tx: 0, ty: 0 }, ms);
    },
    showCard() {
      const a = this.by.get(this.active), sec = this.sec;
      if (!a) {
        this.card.replaceChildren(...[
          el('p', { class: 'intro' }, '그림 위 번호는 해설의 문장 번호예요. 번호를 누르면 그 문장이 말하는 곳으로 다가갑니다.'),
          sec.viewNote ? el('p', { class: 'note' }, sec.viewNote) : null,
          this.order.length ? el('div', { class: 'nav' }, el('button', { type: 'button', onclick: () => this.onPick(this.order[0], 'nav') }, `${this.order[0]}번부터 보기`)) : null].filter(Boolean));
        return;
      }
      const i = this.order.indexOf(a.n);
      const prev = i > 0 ? this.order[i - 1] : null, next = i < this.order.length - 1 ? this.order[i + 1] : null;
      // 2026-12-14 · 지훈 님 요청 · 줄인 그림으로는 잘 안 보이는 아주 작은 부분은 잘라 낸 부분 그림을 함께 (누르면 크게)
      const di = this.detBy.get(a.n), d = di !== undefined && sec.details ? sec.details[di] : null;
      this.card.replaceChildren(...[
        el('h3', null, el('span', { class: 'no' }, String(a.n)), a.label),
        a.look ? el('p', { class: 'look' }, el('b', null, '그림에서 볼 것'), a.look) : null,
        d ? el('button', { type: 'button', class: 'det', 'aria-label': `${a.n}번 문장의 부분 그림 크게 보기`, onclick: () => this.onDetail(di) },
          el('img', { src: d.src, alt: d.alt, width: d.w, height: d.h, loading: 'lazy', decoding: 'async' }),
          el('span', null, el('b', null, '부분 그림'), ' 아주 작은 곳이라 잘라 낸 그림으로도 보여 드려요. 누르면 크게 보여요.')) : null,
        this.isFull ? sentenceNode(this.id, a.n) : null,
        el('div', { class: 'nav' },
          el('button', { type: 'button', disabled: prev === null, onclick: () => prev !== null && this.onPick(prev, 'nav') }, '이전'),
          el('button', { type: 'button', disabled: next === null, onclick: () => next !== null && this.onPick(next, 'nav') }, '다음'),
          el('button', { type: 'button', onclick: () => this.onPick(null, 'home') }, '전체 그림'),
          el('button', { type: 'button', class: 'back', onclick: () => { const s = document.getElementById(`${this.id}-s${a.n}`); if (s) s.scrollIntoView({ behavior: smooth(), block: 'center' }); } }, '해설로 돌아가기'))].filter(Boolean));
    },
    openFull(from) {
      if (this.isFull) return;
      this.isFull = true; this.from = from || 'self';
      this.prevFocus = document.activeElement;
      this.root.classList.add('vx-fullmode');
      this.layoutFull();
      document.documentElement.classList.add('vx-noscroll');
      this.fullBtn.textContent = '작게 보기'; this.fullBtn.setAttribute('aria-label', '크게 보기 닫기');
      this.hint.textContent = '휠이나 두 손가락으로 확대 · 끌어서 옮기기 · ← → 번호 넘기기';
      this.onResizeFull = () => this.layoutFull();
      window.addEventListener('resize', this.onResizeFull);
      if (this.root.requestFullscreen && !document.fullscreenElement) { try { const r = this.root.requestFullscreen(); if (r && r.catch) r.catch(() => { }); } catch (_) { } }
      this.showCard();
      requestAnimationFrame(() => { this.measure(); this.select(this.active, 0); try { this.stage.focus({ preventScroll: true }); } catch (_) { } });
    },
    layoutFull() {
      const wide = window.innerWidth > 760 && window.innerWidth / Math.max(1, window.innerHeight) > this.ar * 1.1;
      this.root.classList.toggle('side', wide && !this.root.classList.contains('bare'));
    },
    toggleBare() {
      const bare = this.root.classList.toggle('bare');
      this.bareBtn.textContent = bare ? '글 보기' : '글 숨기기';
      this.layoutFull();
      requestAnimationFrame(() => { this.measure(); this.select(this.active, 0); });
    },
    closeFull() {
      if (!this.isFull) return;
      this.isFull = false;
      this.root.classList.remove('vx-fullmode', 'side', 'bare');
      this.bareBtn.textContent = '글 숨기기';
      document.documentElement.classList.remove('vx-noscroll');
      this.fullBtn.textContent = '크게 보기 ⤢'; this.fullBtn.setAttribute('aria-label', '그림을 화면 가득 크게 보기');
      this.hint.textContent = '끌어서 옮기기 · 두 손가락이나 Ctrl+휠로 확대';
      window.removeEventListener('resize', this.onResizeFull);
      if (document.fullscreenElement === this.root && document.exitFullscreen) { try { const r = document.exitFullscreen(); if (r && r.catch) r.catch(() => { }); } catch (_) { } }
      this.showCard();
      requestAnimationFrame(() => {
        this.measure(); this.select(this.active, 0);
        if (this.from === 'self' && this.active && !stacked(this)) { const s = document.getElementById(`${this.id}-s${this.active}`); if (s) s.scrollIntoView({ block: 'center' }); }
        try { if (this.prevFocus && this.prevFocus.focus) this.prevFocus.focus({ preventScroll: true }); } catch (_) { }
      });
    },
    zoomAt(f, px, py, ms) {
      this.measure();
      const v = this.v, s = Math.min(this.smax(), Math.max(1, v.s * f));
      this.go({ s, tx: px - (px - v.tx) * s / v.s, ty: py - (py - v.ty) * s / v.s }, ms);
    },
    loadHi() {
      const im = this.sec.image;
      if (!im.hi || im.hi === im.lo) { this.load.hidden = true; return; }
      const start = () => {
        const hi = new Image(); hi.src = im.hi;
        (hi.decode ? hi.decode() : Promise.resolve())
          .then(() => { this.img.src = hi.src; this.load.hidden = true; })
          .catch(() => { this.load.textContent = '큰 그림을 불러오지 못해 작은 그림으로 보여 드려요'; });
      };
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: '300px' });
        io.observe(this.stage);
      } else start();
    },
    bind() {
      const stage = this.stage, pts = new Map();
      let last = null;
      this.moved = false;
      stage.addEventListener('wheel', e => {
        if (!(e.ctrlKey || e.metaKey || this.isFull)) return;
        e.preventDefault(); cancelAnimationFrame(this.anim); this.measure();
        const r = stage.getBoundingClientRect();
        this.zoomAt(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0025)), e.clientX - r.left, e.clientY - r.top, 0);
      }, { passive: false });
      stage.addEventListener('dblclick', e => {
        if (e.target.closest('button')) return;
        const r = stage.getBoundingClientRect(); this.zoomAt(2, e.clientX - r.left, e.clientY - r.top, 300);
      });
      stage.addEventListener('pointerdown', e => { pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); this.moved = false; last = null; cancelAnimationFrame(this.anim); this.measure(); });
      stage.addEventListener('pointermove', e => {
        if (!pts.has(e.pointerId)) return;
        const prev = pts.get(e.pointerId), r = stage.getBoundingClientRect();
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pts.size === 1) {
          if (this.v.s <= 1.01) return;
          const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
          if (Math.abs(dx) + Math.abs(dy) > 2 && !this.moved) { this.moved = true; try { stage.setPointerCapture(e.pointerId); } catch (_) { } stage.classList.add('drag'); }
          if (this.moved) { this.v = this.clamp({ s: this.v.s, tx: this.v.tx + dx, ty: this.v.ty + dy }); this.draw(); }
        } else if (pts.size === 2) {
          const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y), m = { x: (a.x + b.x) / 2 - r.left, y: (a.y + b.y) / 2 - r.top };
          if (last) {
            this.moved = true;
            const s = Math.min(this.smax(), Math.max(1, this.v.s * d / last.d));
            this.v = this.clamp({ s, tx: m.x - (last.m.x - this.v.tx) * s / this.v.s, ty: m.y - (last.m.y - this.v.ty) * s / this.v.s }); this.draw();
          }
          last = { d, m };
        }
      });
      const up = e => { pts.delete(e.pointerId); if (pts.size < 2) last = null; if (!pts.size) { stage.classList.remove('drag'); setTimeout(() => { this.moved = false; }, 0); } };
      stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
      this.root.addEventListener('keydown', e => {
        if (e.target.closest('input,textarea')) return;
        const i = this.order.indexOf(this.active);
        if (e.key === 'ArrowRight' && this.order.length) { e.preventDefault(); this.onPick(this.order[Math.min(this.order.length - 1, i + 1)], 'nav'); }
        else if (e.key === 'ArrowLeft' && i > 0) { e.preventDefault(); this.onPick(this.order[i - 1], 'nav'); }
        else if (e.key === 'Escape') { if (this.isFull) this.closeFull(); else this.onPick(null, 'home'); }
      });
      document.addEventListener('fullscreenchange', () => {
        if (this.wasFs && document.fullscreenElement !== this.root && this.isFull) this.closeFull();
        this.wasFs = document.fullscreenElement === this.root;
      });
      if ('ResizeObserver' in window) {
        new ResizeObserver(() => {
          const W = this.W, H = this.H, v = this.v;
          const cx = (W / 2 - v.tx) / (v.s * W), cy = (H / 2 - v.ty) / (v.s * H);
          this.measure();
          const s = Math.min(this.smax(), Math.max(1, v.s)); // 12:28 · 칸이 커지면(크게 보기 등) 허락하는 배율도 줄어든다
          this.v = this.clamp({ s, tx: this.W / 2 - cx * s * this.W, ty: this.H / 2 - cy * s * this.H }); this.draw();
        }).observe(stage);
      }
      requestAnimationFrame(() => { this.measure(); this.draw(); });
    }
  };

  /* 크게 보기 패널에 보여 줄 해설 문장 — 이미 그려진 문장을 그대로 본뜬다(글은 textContent로만 들어가 있다) */
  function sentenceNode(id, n) {
    const s = document.getElementById(`${id}-s${n}`);
    if (!s) return null;
    const c = s.cloneNode(true);
    c.removeAttribute('id'); c.className = 'vx-sent';
    c.querySelectorAll('.vx-sn, .vx-note').forEach(x => x.remove());
    c.querySelectorAll('.vx-gl').forEach(x => x.replaceWith(document.createTextNode(x.textContent)));
    c.querySelectorAll('[id]').forEach(x => x.removeAttribute('id'));
    return c;
  }

  function footer(site) {
    return el('footer', { class: 'vx-foot' }, el('div', { class: 'vx-wrap' },
      el('span', null, el('a', { href: site.home }, site.name), ` · ${site.sub}`),
      el('span', null, '해설과 번역의 저작권은 필자와 VCS에 있습니다 · 그림은 위키미디어 공용의 파일로, 각 라이선스를 따릅니다')));
  }

  /* 검토용 메모 — 2026-12-14 · 지훈 님 요청 · 검토 기능: VCS가 문장이나 덧붙인 글마다 메모를 남기고, 한꺼번에 복사해 메일로 보낸다.
     메모는 그 사람의 브라우저에만 남는다(서버로 가지 않는다). */
  function Notes(exId, onChange) {
    const key = `vcs-ko-notes-${exId}`;
    let store = {}, kept = true, ord = 0;
    try { store = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (_) { kept = false; store = {}; }
    const places = new Map(); // 메모 자리 → { where, ctx, ord, btns }
    const write = () => {
      try { localStorage.setItem(key, JSON.stringify(store)); kept = true; } catch (_) { kept = false; }
      for (const [k, p] of places) p.btns.forEach(b => paint(b, k));
      if (onChange) onChange();
    };
    const paint = (b, k) => {
      const has = !!(store[k] && store[k].text);
      b.classList.toggle('has', has);
      b.textContent = has ? '✎ Note ✓' : '✎ Note';
      b.setAttribute('aria-label', has ? `Edit your note on: ${places.get(k).where}` : `Add a note on: ${places.get(k).where}`);
    };
    const api = {
      button(k, where, ctx) {
        if (!places.has(k)) places.set(k, { where, ctx, ord: ord++, btns: [] });
        const b = el('button', { type: 'button', class: 'vx-note', lang: 'en', onclick: e => { e.stopPropagation(); api.edit(k); } });
        places.get(k).btns.push(b); paint(b, k);
        return b;
      },
      edit(k) {
        const p = places.get(k); if (!p) return;
        editor(p.where, p.ctx, store[k] ? store[k].text : '', t => {
          if (t) store[k] = { where: p.where, text: t, at: new Date().toISOString() };
          else delete store[k];
          write();
        }, () => { delete store[k]; write(); });
      },
      list() {
        // 페이지에 놓인 차례대로 (그 자리의 메모 단추 위치로 정렬)
        const node = k => { const p = places.get(k); return p && p.btns[0] && p.btns[0].isConnected ? p.btns[0] : null; };
        return Object.keys(store).filter(k => store[k] && store[k].text)
          .map(k => ({ k, where: (places.get(k) || store[k]).where, text: store[k].text, ord: places.has(k) ? places.get(k).ord : 1e6, n: node(k) }))
          .sort((a, b) => (a.n && b.n ? (a.n.compareDocumentPosition(b.n) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1) : a.ord - b.ord));
      },
      focus(k) { const p = places.get(k); if (p && p.btns[0]) { p.btns[0].scrollIntoView({ behavior: smooth(), block: 'center' }); p.btns[0].focus({ preventScroll: true }); } },
      kept: () => kept
    };
    return api;
  }

  function editor(where, ctx, value, onSave, onDelete) {
    const prev = document.activeElement;
    const ta = el('textarea', { rows: '5', 'aria-label': 'Your note', placeholder: 'Your comment or correction…' });
    ta.value = value || '';
    const close = () => { box.remove(); document.documentElement.classList.remove('vx-noscroll'); document.removeEventListener('keydown', key); try { if (prev && prev.focus) prev.focus({ preventScroll: true }); } catch (_) { } };
    const key = e => { if (e.key === 'Escape') close(); };
    const box = el('div', { class: 'vx-modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Note', lang: 'en' },
      el('div', { class: 'card' },
        el('p', { class: 'k' }, 'Note on'),
        el('h3', null, where),
        ctx ? el('blockquote', null, ctx) : null,
        ta,
        el('div', { class: 'row' },
          el('button', { type: 'button', class: 'vx-btn solid', onclick: () => { onSave(ta.value.trim()); close(); } }, 'Save note'),
          value ? el('button', { type: 'button', class: 'vx-btn', onclick: () => { onDelete(); close(); } }, 'Delete') : null,
          el('button', { type: 'button', class: 'vx-btn', onclick: close }, 'Cancel')),
        el('p', { class: 'hint' }, 'Notes stay in this browser only. When you have finished, use “Copy all notes” in the review panel at the top and paste them into your reply.')));
    box.addEventListener('click', e => { if (e.target === box) close(); });
    document.body.append(box); document.documentElement.classList.add('vx-noscroll'); document.addEventListener('keydown', key);
    ta.focus();
  }

  function render(root, ex, text, opts) {
    opts = opts || {};
    const T = text && text.exhibit === ex.id && text.sections ? text : null;
    const works = ex.order.filter(id => ex.sections[id].kind === 'work');
    const gl = ex.glossary || [];
    const perMin = ex.readPerMinute || 500;
    const site = opts.site || window.VCS_SITE || { name: '그림으로 읽는 성경', sub: 'VCS 해설 한국어 번역', home: 'index.html' };
    const V = site.vcs || null;
    const orig = opts.orig || null;
    const review = !!opts.preview; // 잠금 파일의 번역으로 그리는 중 (검토용 링크·페이지 만들기)
    // 2026-12-14 · 지훈 님 요청(08:36) · 검토용 링크도 승인 뒤 독자가 볼 모습 그대로. 검토 도구는 tools가 켜질 때만(링크 끝 &tools)
    const tools = review && !!opts.tools;
    const R = tools && opts.review ? opts.review : null; // 검토 안내판에 넣을 글 (잠금 파일 안에만 있다)
    REVIEW = tools;
    const viewers = {};
    root.replaceChildren();
    root.classList.toggle('vx-en-on', tools && opts.enOn !== false && !!orig);
    root.classList.toggle('vx-rv-mode', tools);

    let refreshNotes = () => { };
    const notes = tools ? Notes(ex.id, () => refreshNotes()) : null;
    // 검토용에서만 보이는 영어 한 줄(사이트가 덧붙인 글의 영어, 그림 설명의 영어)
    const EN = (t, tag) => (tools && t ? el(tag || 'p', { class: 'vx-en', lang: 'en' }, t) : null);
    const noteBtn = (k, where, ctx) => (tools ? notes.button(k, where, ctx) : null);

    const workLabel = id => { const s = ex.sections[id]; return s.kind === 'work' ? `그림 ${s.no}` : '비교 해설'; };
    const vcsHref = id => { const s = ex.sections[id]; return s && s.vcsAnchor ? `${ex.vcs}#${s.vcsAnchor}` : ex.vcs; };
    /* 2026-12-14 · 지훈 님 요청 · 페이지 안에서 옮겨 다닐 때 주소의 #를 바꾸지 않는다(검토용 링크의 열쇠가 지워지지 않게) */
    const jump = (e, id) => { if (e) e.preventDefault(); const t = document.getElementById(id); if (t) t.scrollIntoView({ behavior: smooth(), block: 'start' }); };

    let current = null;
    const mark = (id, n) => {
      if (current) current.classList.remove('on');
      current = n ? document.getElementById(`${id}-s${n}`) : null;
      if (current) current.classList.add('on');
      if (n && history.replaceState && !review) history.replaceState(null, '', `#${id}-s${n}`);
    };
    /* 2026-12-14 · 지훈 님 요청(08:36) · 문장 번호·그림 위 번호·구절 지도를 누르면 예전처럼 그림이 그 자리로 움직이며 다가간다 */
    const api = {
      pick(id, n, from) {
        const vw = viewers[id];
        mark(id, n);
        if (vw) {
          vw.select(vw.by.has(n) ? n : null);
          if (vw.isFull) return;
          if (from === 'text' && stacked(vw) && vw.by.has(n)) vw.root.scrollIntoView({ behavior: smooth(), block: 'start' });
          if ((from === 'pin' || from === 'nav') && !stacked(vw) && current) {
            const r = current.getBoundingClientRect();
            if (r.top < 0 || r.bottom > window.innerHeight) current.scrollIntoView({ behavior: smooth(), block: 'center' });
          }
        }
      },
      go(id, n) {
        const sec = document.getElementById(id);
        const vw = viewers[id];
        if (vw && vw.by.has(n)) {
          (stacked(vw) ? vw.root : sec).scrollIntoView({ behavior: smooth(), block: 'start' });
          setTimeout(() => api.pick(id, n, 'map'), calm.matches ? 0 : 450);
        } else {
          const t = document.getElementById(`${id}-s${n}`) || sec;
          if (t) t.scrollIntoView({ behavior: smooth(), block: 'center' });
          mark(id, n);
        }
      }
    };

    /* 그림 출처 한 줄 */
    const fileLink = c => el('a', { href: c.url }, '위키미디어 공용');
    const licNode = c => (c.licenseUrl ? el('a', { href: c.licenseUrl }, c.license) : c.license);
    const srcLine = c => (c.author
      ? ['사진: ', c.author, ', ', c.authorUrl ? el('a', { href: c.authorUrl }, c.authorSite) : c.authorSite, ', License ', licNode(c), ' · ', fileLink(c)]
      : ['이미지: ', fileLink(c), ' · ', licNode(c)]);
    const srcText = c => (c.author ? `사진: ${c.author}, ${c.authorSite}, License ${c.license} · 위키미디어 공용` : `이미지: 위키미디어 공용 · ${c.license}`);
    const srcEn = c => `Image: Wikimedia Commons, “${c.file}”${c.author ? `, photograph by ${c.author} (${c.authorSite})` : ''}, ${c.licenseEn || c.license}; reduced in size${c.changesEn ? ` (${c.changesEn})` : ''}. Labelled “not supplied by the VCS”, with the link “See the high-resolution image on the VCS”.`;

    /* 머리 — 2026-12-14 · 지훈 님 요청(09:04) · 디자인을 더 예쁘고 완성도 있게: 성모의 망토 빛(울트라마린) 벽에
       이 전시의 그림 세 점을 나란히 걸어, 첫눈에 전시 전체가 보이게 한다. 그림을 누르면 그 해설로 간다. */
    const titleOf = id => (T && T.sections[id] && T.sections[id].title) || ex.sections[id].en;
    root.append(el('header', { class: 'vx-hero' }, el('div', { class: 'vx-wrap' },
      el('div', { class: 'vx-bar' },
        el('nav', { class: 'vx-crumb', 'aria-label': '현재 위치' },
          el('a', { class: 'vx-brand', href: site.home }, el('b', null, site.name), el('small', null, site.sub)),
          el('span', { 'aria-hidden': 'true' }, '›'), el('span', null, ex.book)),
        el('a', { class: 'vx-pill', href: ex.vcs }, 'VCS 원문 보기 (영어) ↗')),
      el('div', { class: 'vx-hero-in' },
        el('div', { class: 'vx-hero-t' },
          el('p', { class: 'vx-ref' }, ex.passage.ko),
          el('h1', null, ex.title),
          el('p', { class: 'vx-orig', lang: 'en' }, ex.original),
          el('p', { class: 'vx-meta' }, el('span', null, `해설 ${ex.author}`), el('span', null, `옮긴이 ${ex.translator.ko}`))),
        el('nav', { class: 'vx-hang', 'aria-label': `이 전시의 그림 ${works.length}점`, style: `--sum:${works.reduce((a, id) => a + ex.sections[id].image.w / ex.sections[id].image.h, 0).toFixed(3)};--n:${works.length}` }, works.map(id => {
          const s = ex.sections[id];
          return el('a', { class: 'vx-hung', href: `#${id}`, onclick: e => jump(e, id), style: `--ar:${s.image.w / s.image.h}` },
            el('span', { class: 'frame' }, el('img', { src: s.image.lo, alt: '', width: Math.round(200 * s.image.w / s.image.h), height: 200, decoding: 'async' })),
            el('span', { class: 'cap' }, el('b', null, `그림 ${s.no}`), el('span', { class: 't' }, titleOf(id)), el('span', { class: 'a' }, s.short || s.work.artist)));
        }))),
      el('nav', { class: 'vx-jump', 'aria-label': '차례' },
        [['vx-passage-sec', '본문과 구절 지도']].concat(ex.order.filter(id => ex.sections[id].kind !== 'work').map(id => [id, '비교 해설']), ex.more && V ? [['vx-next', 'VCS에서 이어 보기']] : [])
          .map(([h, t]) => el('a', { href: `#${h}`, onclick: e => jump(e, h) }, t))))));

    root.append(el('div', { class: 'vx-notice' }, el('div', { class: 'vx-wrap' }, el('p', null,
      T ? `이 글은 Visual Commentary on Scripture(VCS, 킹스 칼리지 런던)의 전시 「${ex.original}」의 한국어 번역입니다. VCS의 허락을 받아 옮겼습니다. `
        : `Visual Commentary on Scripture(VCS, 킹스 칼리지 런던)의 전시 「${ex.original}」 한국어판을 준비하는 페이지입니다. `,
      el('a', { href: ex.vcs }, '원문 보기 ↗')))));

    const main = el('main', { class: 'vx-wrap vx-main', id: 'main' });
    root.append(main);

    /* 검토 안내판 — 2026-12-14 · 지훈 님 요청 · 검토용 기능을 따로: VCS가 한곳에서 바뀐 점·확인할 점·그림 출처·메모를 본다 */
    if (tools) main.append(reviewPanel());

    if (opts.reviewFailed) {
      const f = opts.reviewFailed, when = f.made ? `(${f.made}에 만든 것)` : '';
      const ko = f.why === 'missing' ? '사이트에 아직 잠금 파일이 없어요. 파일을 막 올렸다면 1~2분 뒤에 다시 열어 보세요.'
        : f.why === 'mismatch' ? `이 링크는 지금 사이트에 올라가 있는 잠금 파일${when}과 짝이 아니에요. 페이지 만들기에 지금 보이는 링크를 쓰거나, 이 링크와 함께 받은 파일을 다시 올려 주세요. 파일을 막 올렸다면 1~2분 뒤에 다시 열어 보세요.`
        : `검토용 링크로 번역을 열지 못했어요. 링크가 끝까지 복사됐는지, 지금 올라가 있는 잠금 파일${when}과 짝인지 확인해 주세요. 파일을 막 올렸다면 1~2분 뒤에 다시 열어 보세요.`;
      main.append(el('p', { class: 'vx-pending' }, ko, ' ', el('span', { lang: 'en' }, 'This preview link could not open the translation. If the file was just updated, please try again in a minute or two.')));
    }
    if (!T) main.append(el('p', { class: 'vx-pending' }, '해설 번역은 VCS의 확인을 받은 뒤 이 자리에 실립니다. 지금은 문장 번호와 그림만 보입니다.'));

    /* VCS 소개 — 2026-12-14 · 지훈 님 요청 · VCS를 잘 소개하는 데 초점: 이 해설이 어디서 왔는지 맨 먼저 알린다.
       (09:04) 숫자는 상자 대신 글 속에 — 꾸밈보다 읽히는 쪽으로 */
    if (V) {
      main.append(el('section', { class: 'vx-vcs', id: 'vx-vcs', 'aria-labelledby': 'vx-vcs-h' },
        el('h2', { id: 'vx-vcs-h' }, '이 해설은 VCS에서 왔어요'),
        el('div', { class: 'txt' },
          el('p', null, V.intro.ko),
          ex.about ? el('p', null, ex.about.author.ko, ' ', ex.about.audio.ko) : null,
          EN(V.intro.en), ex.about ? EN(`${ex.about.author.en} ${ex.about.audio.en}`) : null,
          noteBtn('vcs', 'Site addition — introduction to the VCS', V.intro.en)),
        el('p', { class: 'vx-btns' },
          el('a', { class: 'vx-btn solid', href: ex.vcs }, `VCS에서 「${ex.original}」 보기 ↗`),
          el('a', { class: 'vx-btn', href: V.home }, 'VCS 둘러보기 ↗'))));
    }

    /* 본문과 구절 지도 — 한 자리에 나란히 */
    main.append(el('section', { class: 'vx-passage', id: 'vx-passage-sec', 'aria-labelledby': 'vx-passage' },
      el('div', { class: 'p-text' },
        el('h2', { id: 'vx-passage' }, ex.passage.ko),
        ex.passage.story ? el('p', { class: 'vx-story' }, ex.passage.story.ko) : null,
        ex.passage.story ? EN(ex.passage.story.en) : null,
        ex.passage.story ? noteBtn('passage', 'Site addition — the story in two sentences', ex.passage.story.en) : null,
        el('p', { class: 'vx-btns' },
          el('a', { class: 'vx-btn solid', href: ex.passage.bible }, '개역개정으로 읽기 ↗'),
          el('a', { class: 'vx-btn', href: ex.vcs }, '영어 본문 (VCS) ↗'))),
      ex.verses && ex.verses.length ? el('div', { class: 'vx-map' },
        el('h3', null, '구절 지도'),
        el('p', { class: 'vx-lead' }, '본문의 한 구절을 화가들은 어떻게 그렸을까요? 단추를 누르면 그 문장으로 가서 그림이 그 자리로 다가가요.'),
        EN('Site addition — verse map: each verse of Luke 1:26–38 (quoted briefly from the Korean Bible) links to the sentences of the commentaries that discuss it.'),
        el('ul', null, ex.verses.map(v => el('li', null,
          el('p', { class: 'vv' }, el('span', { class: 'v' }, v.v),
            v.desc ? el('span', { class: 'd' }, v.desc)
              : v.url ? el('a', { href: v.url }, el('q', null, v.text)) : el('q', null, v.text)),
          el('p', { class: 'go' }, v.go.map(([id, n]) => el('button', { type: 'button', class: 'vx-chip', onclick: () => api.go(id, n) }, `${workLabel(id)} · ${n}번`)))))),
        noteBtn('map', 'Site addition — verse map')) : null));

    /* 부분 그림 열기 */
    const openDetail = (id, i) => {
      const sec = ex.sections[id], d = sec.details[i];
      lightbox({ src: d.src, alt: d.alt, cap: `${nLabel(d.n)} · ${d.cap}`, credit: `부분 그림 · ${srcText(sec.credit || {})}`, href: vcsHref(id) });
    };

    /* 뒷이야기: 더 궁금한 독자를 위해 이 사이트가 덧붙인 글. 접어 두고, 인쇄할 때는 펼친다 */
    const backTo = (id, n) => api.go(id, n);
    const backBlock = (id, list) => el('div', { class: 'vx-back' },
      el('p', { class: 'tag' }, el('b', null, '뒷이야기'), el('span', null, '더 궁금한 분을 위해 이 사이트가 덧붙인 글이에요')),
      list.map((b, i) => el('details', null,
        el('summary', null, b.title),
        el('div', { class: 'in' },
          (Array.isArray(b.text) ? b.text : [b.text]).map(t => el('p', null, t)),
          tools && b.en ? el('p', { class: 'vx-en', lang: 'en' }, b.en) : null,
          el('p', { class: 'meta' },
            (b.n || []).map(n => el('button', { type: 'button', class: 'vx-chip', onclick: () => backTo(id, n) }, `${n}번 문장 보기`)),
            b.src && b.src.length ? el('span', { class: 'src' }, '출처 ', b.src.map((s, j) => [j ? ' · ' : '', el('a', { href: s.href }, s.label)])) : null,
            noteBtn(`back:${id}:${i}`, `Site addition — background note “${b.en ? b.en.replace(/^Background note:\s*/, '').slice(0, 60) + '…' : b.title}”`, b.en))))));

    /* 12번 그림으로 보기 (리피) — 그림만 잘라 낸 두 성인 */
    const figureBlock = (id, f) => el('div', { class: 'vx-fig' },
      el('h3', null, f.title),
      el('p', { class: 'lead' }, f.lead),
      EN(f.en ? `${f.en}: ${f.leadEn}` : f.leadEn),
      el('div', { class: 'row' }, f.items.map(it => el('figure', null,
        el('button', { type: 'button', class: 'pic', 'aria-label': `${it.alt} — 크게 보기`, onclick: () => lightbox({ src: it.src, alt: it.alt, cap: it.cap, credit: `부분 그림 · 이미지: 위키미디어 공용 · ${f.credit.files[0].license}`, href: vcsHref(id) }) },
          el('img', { src: it.src, alt: it.alt, width: it.w, height: it.h, loading: 'lazy', decoding: 'async' })),
        el('figcaption', null, it.cap, EN(it.en, 'span'))))),
      f.verses ? el('p', { class: 'vs' }, '성경 근거 (개역개정)') : null,
      f.verses ? el('ul', null, f.verses.map(v => el('li', null, el('a', { href: v.url }, v.ref), ` “${v.text}”`))) : null,
      f.credit ? el('p', { class: 'cr' }, f.credit.text, ' 이미지: ', f.credit.files.map((c, i) => [i ? ', ' : '', el('a', { href: c.url }, `위키미디어 공용 「${c.file}」`), ` (${c.license})`]), ' · 줄인 판 · ', el('b', null, 'VCS가 제공한 그림이 아닙니다')) : null,
      noteBtn(`fig:${id}`, 'Site addition — “Sentence 12 in pictures”', f.leadEn));

    /* 해설 한 편의 글 */
    const textBlock = (id, sec) => {
      const tsec = T && T.sections[id];
      const spotSet = new Set((sec.spots || []).map(x => x.n));
      const labels = new Map((sec.spots || []).map(x => [x.n, x.label]));
      const used = new Set();
      const box = el('div', { class: 'vx-text' });
      let chars = 0;
      const starts = sec.paras && sec.paras.length ? sec.paras : [1];
      for (let p = 0; p < starts.length; p++) {
        const a = starts[p], b = p + 1 < starts.length ? starts[p + 1] - 1 : sec.sentences;
        const para = el('p', tsec ? null : { class: 'vx-php' });
        for (let n = a; n <= b; n++) {
          const segs = tsec ? segsOf(tsec.s[String(n)]) : null;
          const span = el('span', { class: 'vx-s', id: `${id}-s${n}` });
          // 2026-12-14 · 지훈 님 요청(08:36) · 예전처럼: 그림 속 자리가 있는 문장의 번호를 누르면 그림이 그 자리로 다가간다
          span.append(spotSet.has(n)
            ? el('button', { type: 'button', class: 'vx-sn', 'aria-label': `${n}번 문장: 그림에서 보기`, onclick: () => api.pick(id, n, 'text') }, String(n))
            : el('span', { class: 'vx-sn plain', title: '그림의 특정 부분을 말하지 않는 문장' }, String(n)));
          if (segs) {
            const en = tools && orig && orig[id] && orig[id][String(n)]; // 영어 원문은 검토 도구를 켰을 때만
            if (en) span.classList.add('has-en');
            for (const s of segs) {
              if (typeof s === 'string') span.append(...glossify(s, used, gl));
              else if (s && s.tn) span.append(el('span', { class: 'vx-tn' }, el('b', null, '옮긴이'), s.tn));
            }
            if (en) span.append(el('span', { class: 'vx-en', lang: 'en' }, en, noteBtn(`s:${id}:${n}`, `${sec.en}, sentence ${n}`, en)));
            chars += charCount(segs);
          } else {
            span.append(el('span', { class: 'vx-ph' }, el('i'), labels.has(n) ? `[번역 자리] ${labels.get(n)}` : '[번역 자리]'));
          }
          para.append(span, ' ');
        }
        box.append(para);
        if (sec.figure && sec.figure.after >= a && sec.figure.after <= b) box.append(figureBlock(id, sec.figure));
      }
      if (sec.backstory && sec.backstory.length) box.append(backBlock(id, sec.backstory));
      // 2026-12-14 · 지훈 님 요청 · 해설 끝마다 VCS 원문(영어 글과 음성)으로 이어 준다
      box.append(el('p', { class: 'vx-golink' },
        el('a', { href: vcsHref(id) }, 'VCS에서 영어 원문 읽기 · 음성으로 듣기 ↗'),
        el('span', null, ' 참고 문헌도 그곳에 있어요.')));
      const minutes = tsec ? Math.max(1, Math.round(chars / perMin)) : 0;
      return { box, minutes, title: tsec && tsec.title };
    };

    /* 한눈에 — 이 사이트가 쓴 쉬운 요약 (번역이 실릴 때만) */
    const summaryBox = (id, sec) => (T && sec.summary ? el('div', { class: 'vx-sum' },
      // 2026-12-14 · 지훈 님 요청(09:04) · 디자인 다듬기: 요약은 이 사이트의 글, 아래 해설은 VCS 글의 번역임을 또렷이
      el('p', { class: 'tag' }, el('b', null, '한눈에'), el('span', null, '이 사이트가 정리한 요약이에요. VCS 해설의 번역은 아래에 있어요.')),
      el('p', null, sec.summary.ko),
      EN(`Site addition — summary: ${sec.summary.en}`),
      noteBtn(`sum:${id}`, `Site addition — summary before “${sec.en}”`, sec.summary.en)) : null);

    const firstLook = (id, sec) => el('div', { class: 'vx-first' },
      el('p', null, el('b', null, '먼저 보기'), el('span', null, sec.firstLook), el('span', { class: 'vx-ours' }, '사이트 안내')),
      sec.firstLookEn ? EN(`Site addition — look first: ${sec.firstLookEn}`) : null,
      noteBtn(`first:${id}`, `Site addition — “look first” prompt for “${sec.en}”`, sec.firstLookEn));

    const head = (id, sec, t, eyebrow) => {
      const sub = [sec.en, `해설 ${ex.author}`];
      if (t.minutes) sub.push(`읽는 시간 약 ${t.minutes}분`);
      // 2026-12-14 · 지훈 님 요청(09:04) · 디자인 다듬기: 덧붙은 정보는 가운뎃점 대신 간격으로 나눈다
      return el('div', { class: 'vx-head' },
        el('p', { class: 'vx-no' }, eyebrow),
        el('h2', { id: `${id}-h` }, t.title || sec.en),
        el('p', { class: 'vx-sub' }, (t.title ? sub : sub.slice(1)).map((x, i) => el('span', i === 0 && t.title ? { lang: 'en' } : null, x))));
    };

    /* 그림 아래 설명: 작품 정보, 출처(줄인 판 · VCS가 제공한 그림이 아님), VCS 고화질 링크 */
    const capNode = (id, sec) => {
      const w = sec.work, c = sec.credit || {};
      return el('div', { class: 'vx-cap' },
        el('span', { class: 'l' }, el('b', null, w.artist), el('br'), `${w.title}, ${w.date}`, el('br'), `${w.medium} · ${w.place}`),
        el('span', { class: 'vx-photo' }, srcLine(c), ' · 줄인 판 · ', el('b', null, 'VCS가 제공한 그림이 아닙니다')),
        sec.photoNote ? el('span', { class: 'vx-photo' }, sec.photoNote) : null,
        el('a', { class: 'vx-hires', href: vcsHref(id) }, 'VCS에서 고화질로 보기 ↗'),
        EN(srcEn(c), 'span'));
    };
    const detMap = sec => {
      const m = new Map();
      (sec.details || []).forEach((d, i) => d.n.forEach(n => { if (!m.has(n)) m.set(n, i); }));
      return m;
    };

    for (const id of ex.order) {
      const sec = ex.sections[id];
      const t = textBlock(id, sec);
      if (sec.kind === 'work') {
        const ar = sec.image.w / sec.image.h;
        const layout = ar > 1.6 ? 'wide' : ar < 0.8 ? 'tall' : 'mid';
        const vw = new Viewer(id, sec, { onPick: (n, from) => api.pick(id, n, from), cap: capNode(id, sec), detBy: detMap(sec), onDetail: i => openDetail(id, i) });
        viewers[id] = vw;
        main.append(el('section', { class: 'vx-work', id, 'aria-labelledby': `${id}-h` },
          head(id, sec, t, `그림 ${sec.no} / ${works.length}`),
          sec.firstLook ? firstLook(id, sec) : null,
          el('div', { class: `vx-body ${layout}` }, vw.root, el('div', { class: 'vx-textcol' }, summaryBox(id, sec), t.box))));
      } else {
        const cm = sec.compare;
        main.append(el('section', { class: 'vx-work vx-comp', id, 'aria-labelledby': `${id}-h` },
          head(id, sec, t, '비교 해설'),
          sec.firstLook ? firstLook(id, sec) : null,
          cm ? el('div', { class: 'vx-marys' },
            el('div', { class: 'row' }, cm.items.map(it => {
              const s = ex.sections[it.work];
              return el('figure', { style: `--ar:${it.w / it.h}` },
                el('button', { type: 'button', class: 'pic', 'aria-label': `그림 ${s.no}의 마리아 크게 보기`, onclick: () => lightbox({ src: it.src, alt: it.alt, cap: `그림 ${s.no} · ${s.work.artist}의 마리아`, credit: `부분 그림 · ${srcText(s.credit || {})}`, href: vcsHref(it.work) }) },
                  el('img', { src: it.src, alt: it.alt, width: it.w, height: it.h, loading: 'lazy', decoding: 'async' })),
                el('figcaption', null, el('a', { href: `#${it.work}`, onclick: e => jump(e, it.work) }, `그림 ${s.no} · ${s.short || s.work.artist}`)));
            })),
            el('p', { class: 'vx-src' }, '세 그림에서 마리아만 잘라 낸 줄인 판이에요. 출처는 각 그림 곁과 맨 아래 ‘출처와 저작권’에 있어요 · ', el('b', null, 'VCS가 제공한 그림이 아닙니다')),
            EN(`Site addition — ${cm.en}, cropped from the same Wikimedia Commons images, to go with the “look first” prompt.`),
            noteBtn('marys', 'Site addition — the three Marys (details)')) : null,
          el('div', { class: 'vx-comp-text' }, summaryBox(id, sec), t.box)));
      }
    }

    /* 우리 질문 */
    if (ex.questions && ex.questions.length) {
      main.append(el('section', { class: 'vx-qs', 'aria-labelledby': 'vx-qs' },
        el('p', { class: 'tag' }, '이 사이트가 덧붙인 질문 · VCS의 글이 아닙니다'),
        el('h2', { id: 'vx-qs' }, '함께 이야기해 볼 질문'),
        el('ol', null, ex.questions.map((q, i) => el('li', null, q, ex.questionsEn ? EN(ex.questionsEn[i], 'span') : null))),
        ex.course ? el('a', { href: ex.course.href, class: 'course' }, ex.course.label + ' ↗') : null, // 09:04 디자인 다듬기: 다른 사이트로 가는 링크라 ↗
        EN('Site addition — discussion questions, with a link to this site’s Advent course for church teachers.'),
        noteBtn('qs', 'Site addition — discussion questions')));
    }

    /* VCS에서 이어 보기 — 2026-12-14 · 지훈 님 요청 · 사람들의 흥미가 VCS로 이어지게: 다음 장면, 성탄 묶음, 메일·팟캐스트·영상 */
    if (V && ex.more) {
      const M = ex.more;
      main.append(el('section', { class: 'vx-next', id: 'vx-next', 'aria-labelledby': 'vx-next-h' },
        el('h2', { id: 'vx-next-h' }, '이야기는 VCS에서 계속돼요'),
        el('p', { class: 'lead' }, M.lead.ko, ' ', V.tip.ko),
        EN(`Site addition — “Continue on the VCS”: ${M.lead.en} ${V.tip.en}`),
        el('h3', null, '누가복음을 따라 성탄까지'),
        el('div', { class: 'vx-cards' }, M.next.map(c => el('a', { class: 'vx-ncard' + (c.star ? ' star' : ''), href: c.href },
          el('span', { class: 'ref' }, c.ref),
          el('b', { lang: 'en' }, c.title),
          el('span', { class: 'd' }, c.ko),
          EN(c.en, 'span'),
          el('span', { class: 'go' }, 'VCS에서 보기 ↗')))),
        M.series ? el('a', { class: 'vx-ncard wide', href: M.series.href },
          el('span', { class: 'ref' }, 'VCS 큐레이션'),
          el('b', { lang: 'en' }, M.series.title),
          el('span', { class: 'd' }, M.series.ko),
          EN(M.series.en, 'span'),
          el('span', { class: 'go' }, 'VCS에서 보기 ↗')) : null,
        el('h3', null, 'VCS와 꾸준히 만나기'),
        el('ul', { class: 'vx-stay' }, V.stay.map(s => el('li', null,
          el('a', { href: s.href, lang: 'en' }, s.title, ' ↗'),
          el('span', null, s.ko),
          EN(s.en, 'span')))),
        el('p', { class: 'vx-browse' }, el('b', null, 'VCS 둘러보기'), V.browse.map(b => el('a', { href: b.href }, b.ko))),
        el('p', { class: 'vx-btns' }, el('a', { class: 'vx-btn solid', href: V.home }, 'VCS 첫 화면으로 ↗')),
        noteBtn('next', 'Site addition — “Continue on the VCS”', M.lead.en)));
    }

    /* 출처 */
    const imgLine = id => {
      const s = ex.sections[id], w = s.work, c = s.credit || {};
      return el('li', null, `그림 ${s.no} — ${w.artist}, ${w.title}, ${w.date}, ${w.place}. `,
        c.author ? ['사진: ', c.author, ', ', el('a', { href: c.authorUrl }, c.authorSite), ', '] : '이미지: ',
        el('a', { href: c.url }, `위키미디어 공용 「${c.file}」`), ', ', licNode(c),
        c.changes ? ` — ${c.changes}` : '', c.sa ? `. ${c.sa}` : '', '.');
    };
    const figs = works.map(id => ex.sections[id].figure).filter(Boolean);
    main.append(el('section', { class: 'vx-credits', 'aria-labelledby': 'vx-credits' },
      el('h2', { id: 'vx-credits' }, '출처와 저작권 · Source and copyright'),
      el('div', { class: 'cols' },
        el('div', null,
          el('p', null, `원문: 「${ex.original}」, The Visual Commentary on Scripture, `, el('a', { href: ex.vcs }, ex.vcs.replace(/^https?:\/\//, '')),
            `. 해설: ${ex.author}. 글의 저작권은 필자와 VCS에 있으며, VCS의 허락을 받아 한국어로 옮겼습니다. 번역 글을 다른 곳에 옮겨 실으려면 VCS의 허락이 필요합니다.`),
          el('p', null, ex.translatorNote || `옮긴이: ${ex.translator.ko}. AI 번역 도구로 초벌을 만든 뒤 원문과 대조해 다듬었습니다. 잘못 옮긴 곳을 알려 주시면 고치겠습니다.`),
          el('p', null, 'VCS 소개, ‘먼저 보기’, ‘한눈에’ 요약, 그림 위 번호와 ‘그림에서 볼 것’, 부분 그림, 낱말 풀이, 구절 지도, 뒷이야기, 함께 이야기해 볼 질문, ‘VCS에서 이어 보기’는 이 사이트가 덧붙인 것입니다.')),
        el('div', { lang: 'en' },
          el('p', null, `Original: “${ex.original}”, The Visual Commentary on Scripture, `, el('a', { href: ex.vcs }, ex.vcs.replace(/^https?:\/\//, '')),
            `. Commentary by ${ex.author}. Korean translation by ${ex.translator.en}, published with the permission of the VCS.`),
          el('p', null, 'Copyright in the text remains with the author and the VCS. Please ask the VCS before reproducing the translation elsewhere. The translation began as a machine draft and was checked against the original by hand.'),
          el('p', null, 'The introduction to the VCS, the “look first” prompts, the “in a nutshell” summaries, the numbered markers on the paintings and their notes, the details, the glossary, the verse map, the background notes, the discussion questions and “Continue on the VCS” are additions by this site.'))),
      el('h3', null, '그림 · Images'),
      el('ul', null, works.map(imgLine),
        figs.map(f => el('li', null, f.credit.text, ' 이미지: ', f.credit.files.map((c, i) => [i ? ', ' : '', el('a', { href: c.url }, `위키미디어 공용 「${c.file}」`), `, ${c.license}`]), '.'))),
      el('p', null, '이 페이지의 그림은 모두 위키미디어 공용의 파일을 일부러 작게 줄여 실은 것이고(확대해도 원본보다 한참 작은 그림이에요), 부분 그림도 같은 파일에서 잘라 냈습니다. 그림 위의 번호와 네모는 해설의 문장이 가리키는 곳을 보여 드리려고 이 사이트가 얹은 것입니다. ', el('b', null, 'VCS가 제공한 그림이 아닙니다.'), ' 고화질 그림은 VCS의 원문 전시에서 볼 수 있습니다.'),
      el('p', { lang: 'en' }, 'All images on this page are files from Wikimedia Commons, deliberately reduced in size (even when zoomed, well below the original resolution); the details are cropped from the same files. The numbers and boxes on the paintings are added by this site to show where each sentence points. None of the images is supplied by the VCS. High-resolution images can be seen in the original exhibition on the VCS.')));

    root.append(footer(site));

    const h = /^#([a-z0-9]+)-s(\d+)$/.exec(location.hash);
    if (h && ex.sections[h[1]] && !review) setTimeout(() => api.go(h[1], +h[2]), 60);
    return api;

    /* ── 검토 안내판 (검토용 링크에서만) ── */
    function reviewPanel() {
      const enBtn = el('button', { type: 'button', class: 'vx-btn', 'aria-pressed': 'false', lang: 'en' });
      const paintEn = () => {
        const on = root.classList.contains('vx-en-on');
        enBtn.setAttribute('aria-pressed', String(on));
        enBtn.textContent = on ? 'English: shown · 영어 숨기기' : 'English: hidden · 영어 보기';
      };
      enBtn.addEventListener('click', () => { root.classList.toggle('vx-en-on'); paintEn(); });
      paintEn();
      if (!orig) enBtn.hidden = true;

      const noteList = el('ol', { class: 'vx-rv-notes' });
      const noteOut = el('textarea', { readonly: true, rows: '6', 'aria-label': 'All notes as text', class: 'vx-rv-out' });
      const notesBtn = el('button', { type: 'button', class: 'vx-btn', lang: 'en', onclick: () => { notesDet.open = true; notesDet.scrollIntoView({ behavior: smooth(), block: 'start' }); } }, 'Your notes (0)');
      const copyBtn = el('button', { type: 'button', class: 'vx-btn solid', lang: 'en' }, 'Copy all notes');
      const noteState = el('p', { class: 'vx-rv-hint', lang: 'en' });
      const notesWrap = el('div', { class: 'vx-rv-notewrap', hidden: true }, noteList, el('p', { class: 'vx-btns' }, copyBtn), noteOut);
      const asText = () => {
        const L = notes.list();
        if (!L.length) return '';
        const made = R && R.made ? ` (review copy of ${R.made})` : '';
        return `Notes on the Korean translation of “${ex.original}”${made}\n\n`
          + L.map((x, i) => `${i + 1}. ${x.where}\n   ${x.text.replace(/\n/g, '\n   ')}`).join('\n\n') + '\n';
      };
      refreshNotes = () => {
        const L = notes.list();
        notesBtn.textContent = `Your notes (${L.length})`;
        noteList.replaceChildren(...L.map(x => el('li', null,
          el('b', null, x.where), el('span', null, x.text),
          el('span', { class: 'acts' },
            el('button', { type: 'button', class: 'vx-linkbtn', onclick: () => notes.focus(x.k) }, 'Show'),
            el('button', { type: 'button', class: 'vx-linkbtn', onclick: () => notes.edit(x.k) }, 'Edit')))));
        noteOut.value = asText();
        notesWrap.hidden = !L.length;
        noteState.textContent = L.length
          ? (notes.kept() ? 'Your notes are kept in this browser until you copy them.' : 'This browser cannot keep notes after the page is closed, so please copy them before leaving.')
          : 'No notes yet. With English shown, every sentence and every box added by this site has a “✎ Note” button.';
      };
      copyBtn.addEventListener('click', async () => {
        const v = asText();
        try { await navigator.clipboard.writeText(v); copyBtn.textContent = 'Copied'; }
        catch (_) { noteOut.focus(); noteOut.select(); try { document.execCommand('copy'); copyBtn.textContent = 'Copied'; } catch (__) { copyBtn.textContent = 'Select the text below and copy it'; } }
        setTimeout(() => { copyBtn.textContent = 'Copy all notes'; }, 2200);
      });

      const det = (title, open, ...kids) => el('details', open ? { open: true } : null, el('summary', null, title), el('div', { class: 'in' }, kids));
      const goBtns = list => (list || []).map(([id, n]) => el('button', { type: 'button', class: 'vx-chip', onclick: () => api.go(id, n) }, `${ex.sections[id].en}, sentence ${n}`));

      // 그림 출처 표: 자료(data)에서 저절로 만든다
      const rows = [];
      for (const id of works) {
        const s = ex.sections[id], c = s.credit || {};
        const n = 1 + (s.details || []).length + (ex.sections.comparative && ex.sections.comparative.compare ? ex.sections.comparative.compare.items.filter(i => i.work === id).length : 0);
        rows.push([`Painting ${s.no}: ${s.en}`, `${n} (the painting${n > 1 ? `, ${n - 1} detail${n > 2 ? 's' : ''}` : ''})`, c.author ? `Wikimedia Commons, photograph by ${c.author} (${c.authorSite})` : 'Wikimedia Commons', `${c.licenseEn || c.license}${c.changesEn ? `; ${c.changesEn}` : ''}`]);
        if (s.figure && s.figure.credit) {
          const f = s.figure.credit.files[0];
          rows.push([`Sentence ${s.figure.after} of “${s.en}”`, `${s.figure.items.length} details of the Seven Saints`, 'Wikimedia Commons', f.licenseEn || f.license]);
        }
      }
      const imgTable = el('div', { class: 'vx-rv-table' }, el('table', { lang: 'en' },
        el('thead', null, el('tr', null, ['Where', 'Images', 'Source', 'Licence'].map(h => el('th', null, h)))),
        el('tbody', null, rows.map(r => el('tr', null, r.map(c => el('td', null, c)))))));

      const points = R && R.points && R.points.length ? det(`${R.pointsTitle || 'Points to confirm'} (${R.points.length})`, true,
        R.pointsLead ? el('p', { lang: 'en' }, R.pointsLead) : null,
        el('ol', { class: 'vx-rv-points', lang: 'en' }, R.points.map(p => el('li', null,
          el('b', null, p.title), el('p', null, p.text),
          p.img ? el('button', { type: 'button', class: 'pic vx-rv-thumb', 'aria-label': `${p.img.alt} — enlarge`, onclick: () => lightbox({ src: p.img.src, alt: p.img.alt, cap: p.img.cap || p.img.alt, credit: p.img.credit || '', href: p.img.href || null }) },
            el('img', { src: p.img.src, alt: p.img.alt, width: p.img.w, height: p.img.h, loading: 'lazy' })) : null,
          el('p', { class: 'go' }, goBtns(p.go)))))) : null;

      const panel = el('section', { class: 'vx-rv', 'aria-labelledby': 'vx-rv-h' },
        el('div', { class: 'top' },
          el('div', null,
            el('p', { class: 'k' }, 'VCS review copy · 검토용'),
            el('h2', { id: 'vx-rv-h', lang: 'en' }, R && R.title ? R.title : 'Preview for review by the VCS'),
            el('p', { class: 'sub', lang: 'en' }, R && R.sub ? R.sub : 'Not yet published. This page opens only through this link; the published page will show the Korean text only.')),
          el('div', { class: 'vx-btns' }, enBtn,
            notesBtn,
            el('button', { type: 'button', class: 'vx-btn', lang: 'en', onclick: () => window.print() }, 'Print or save as PDF'))),
        R && R.changes && R.changes.length ? det(R.changesTitle || 'What has changed', true, el('ul', { lang: 'en' }, R.changes.map(c => el('li', null, c)))) : null,
        points,
        det('How to read this copy', !R, el('ul', { lang: 'en' },
          el('li', null, 'Each Korean sentence of the commentaries carries the number of the sentence it translates, with your English original below it (use the “English” button to hide or show it).'),
          el('li', null, 'Everything this site adds is marked “Site addition”, with an English version below it in this copy only: the introduction to the VCS, the “look first” prompts, the short summaries, the details and their captions, the verse map, the background notes, the questions and “Continue on the VCS”.'),
          el('li', null, 'Translator’s notes inside the text are marked 옮긴이 (“translator”). Words with a dotted underline open a short explanation (glossary, listed below).'),
          el('li', null, 'As before, the numbers on each painting match the sentence numbers. Choosing a number (on the painting or in the text) moves and zooms the painting to the place the sentence describes; for very small details the note beside the painting also shows a small crop.'))),
        det('Images and credits', false, el('p', { lang: 'en' }, 'Every image is a Wikimedia Commons file, deliberately reduced in size (even when zoomed, well below the original resolution), labelled with its source and licence and with the words “VCS가 제공한 그림이 아닙니다” (“not supplied by the VCS”). The numbers and boxes on the paintings are this site’s guides to the sentences. Each painting links to its place in your exhibition with “VCS에서 고화질로 보기” (“See the high-resolution image on the VCS”).'), imgTable),
        gl.length ? det(`Words explained in pop-ups (${gl.length}, site addition)`, false, el('ul', { class: 'vx-rv-gl', lang: 'en' }, gl.map(g => el('li', null, el('b', null, g.t), ' — ', g.en || '')))) : null);
      const notesDet = det('Your notes', false, noteState, notesWrap);
      panel.append(notesDet);
      setTimeout(refreshNotes, 0);
      return panel;
    }
  }

  /* 검토용 잠금 — 브라우저의 Web Crypto(AES-GCM)만 쓴다. 열쇠는 링크의 # 뒤에만 있고 서버로 가지 않는다. */
  const b64u = {
    enc(buf) { const u = new Uint8Array(buf); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
    dec(str) { let t = String(str).replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '='; const s = atob(t), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
  };
  /* 열쇠 지문: 열쇠를 드러내지 않고, 링크와 잠금 파일이 짝인지만 알아보는 짧은 표시 */
  const kidOf = async raw => b64u.enc(await crypto.subtle.digest('SHA-256', raw)).slice(0, 8);
  const stamp = () => new Date().toLocaleString('ko-KR', { month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  async function seal(obj, keyStr) {
    const raw = keyStr ? b64u.dec(keyStr) : crypto.getRandomValues(new Uint8Array(32)), iv = crypto.getRandomValues(new Uint8Array(12));
    if (raw.length !== 32) throw new Error('열쇠의 길이가 맞지 않아요.');
    const key = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt']);
    const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(obj)));
    const made = stamp();
    return { box: { v: 1, kid: await kidOf(raw), made, iv: b64u.enc(iv), ct: b64u.enc(ct) }, key: b64u.enc(raw), made };
  }
  async function unseal(box, keyStr) {
    const key = await crypto.subtle.importKey('raw', b64u.dec(keyStr), 'AES-GCM', false, ['decrypt']);
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64u.dec(box.iv) }, key, b64u.dec(box.ct));
    return JSON.parse(new TextDecoder().decode(pt));
  }

  /* 검토 파일은 브라우저에 남은 예전 것이 아니라 언제나 사이트의 지금 파일을 받아 온다. */
  const loadFresh = src => new Promise(res => {
    const s = document.createElement('script');
    s.src = location.protocol === 'file:' ? src : `${src}?t=${Date.now()}`;
    s.onload = () => res(true); s.onerror = () => res(false);
    document.head.append(s);
  });

  /* 전시 페이지 시작: 검토용 링크면 잠긴 번역을 열고, 아니면 공개 번역(없으면 빈 틀)을 그린다. */
  async function boot(root, ex) {
    const site = window.VCS_SITE;
    const m = /(?:^#|&)review=([A-Za-z0-9_-]{20,})/.exec(location.hash);
    const store = 'vcs-review-' + ex.id;
    let key = m ? m[1] : null;
    try { if (key) sessionStorage.setItem(store, key); else key = sessionStorage.getItem(store); } catch (_) { }
    if (!key) return render(root, ex, window.VCS_TEXT || null, { site });
    root.replaceChildren(el('p', { class: 'vx-opening' }, '검토용 번역을 여는 중… · Opening the preview…'));
    window.VCS_REVIEW = null;
    await loadFresh(`https://christculture.net/_read/v/text/${ex.id}.review.js`);
    const box = window.VCS_REVIEW;
    let why = box ? 'broken' : 'missing';
    if (box && window.crypto && crypto.subtle) {
      try {
        if (box.kid && box.kid !== await kidOf(b64u.dec(key))) why = 'mismatch';
        else {
          const p = await unseal(box, key);
          // 2026-12-14 · 지훈 님 요청(08:36) · 검토용 링크도 승인 뒤 독자가 볼 모습 그대로 연다.
          // 링크 끝에 &tools 가 있을 때만 검토 도구(영어 원문·덧붙인 글의 영어·안내판·메모)를 켠다.
          const tools = /(?:^#|&)tools(?:=1)?(?:&|$)/.test(location.hash);
          if (p && p.text && p.text.exhibit === ex.id) return render(root, ex, p.text, { site, preview: true, orig: p.orig || null, review: p.review || null, tools, enOn: true });
        }
      } catch (_) { }
    }
    if (!m) { try { sessionStorage.removeItem(store); } catch (_) { } }
    return render(root, ex, window.VCS_TEXT || null, { site, reviewFailed: m ? { why, made: box && box.made } : null });
  }

  /* 인쇄(PDF)할 때는 접어 둔 뒷이야기와 검토 안내를 모두 펼치고, 끝나면 되돌린다 */
  window.addEventListener('beforeprint', () => {
    document.querySelectorAll('.vx-back details:not([open]), .vx-rv details:not([open])').forEach(d => { d.open = true; d.dataset.printOpen = '1'; });
  });
  window.addEventListener('afterprint', () => {
    document.querySelectorAll('details[data-print-open]').forEach(d => { d.open = false; delete d.dataset.printOpen; });
  });

  window.VCSExhibit = { render, boot, seal, unseal, footer, version: '11' }; // 가로로 긴 작품도 문장과 그림 사이를 오갈 수 있게 함
})();
