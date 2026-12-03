/* ------------------------------------------------------------
 * 서사 화면들: 랜딩 / 만화 인트로 / 전화 수신 / 납품(Finder)
 * ---------------------------------------------------------- */
(function () {
  'use strict';
  const { esc, pad } = App;

  /* ================= 1. LANDING : 알림 ================= */
  // 흰 화면 → 첫 알림이 "띠롱" → 스크롤할 때마다 다음 알림(메시지/부재중 전화)이 쌓임
  // repeat 가 있는 알림은 스크롤 한 번에 여러 통이 도로로록 연달아 쌓임 → 다 쌓이면 클릭해서 인트로
  const ICON_GRAD = (id) =>
    `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">` +
      '<stop offset="0" stop-color="#6BF27F"/><stop offset="1" stop-color="#0FC738"/></linearGradient></defs>' +
    `<rect width="100" height="100" rx="23" fill="url(#${id})"/>`;
  const ICONS = {
    message:
      '<svg viewBox="0 0 100 100" aria-hidden="true">' + ICON_GRAD('ntg-m') +
        '<ellipse cx="50" cy="47" rx="33" ry="27.5" fill="#fff"/>' +
        '<path d="M29 62 C 28.5 70, 25 76, 18.5 80.5 C 28 81, 36 77.5, 41.5 72 Z" fill="#fff"/>' +
      '</svg>',
    call:
      '<svg viewBox="0 0 100 100" aria-hidden="true">' + ICON_GRAD('ntg-c') +
        '<g transform="translate(21 21) scale(2.45)">' +
          '<path fill="#fff" d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>' +
        '</g>' +
      '</svg>'
  };

  const PERSON_ICON =
    '<svg viewBox="0 0 100 100" aria-hidden="true">' +
      '<defs><linearGradient id="dlg-g" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#B4B4B9"/><stop offset="1" stop-color="#6E6E73"/></linearGradient></defs>' +
      '<rect width="100" height="100" rx="23" fill="url(#dlg-g)"/>' +
      '<circle cx="50" cy="38" r="15" fill="#fff"/>' +
      '<path d="M22 80 C 22 63, 35 56, 50 56 C 65 56, 78 63, 78 80 Z" fill="#fff"/>' +
    '</svg>';

  // 짧은 알림음 (WebAudio 합성). 브라우저 정책상 사용자가 한 번 클릭/키 입력한 뒤부터 소리가 남
  let actx = null;
  function ding(type) {
    try {
      if (!actx || actx.state !== 'running') return;
      const t = actx.currentTime;
      const notes = type === 'call' ? [[880, 0]] : [[1318.5, 0], [1760, 0.09]];
      const len = type === 'call' ? 0.18 : 0.45;
      notes.forEach(([f, d]) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0, t + d);
        g.gain.linearRampToValueAtTime(0.14, t + d + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d + len);
        o.connect(g).connect(actx.destination);
        o.start(t + d); o.stop(t + d + len + 0.05);
      });
    } catch (_) {}
  }
  const unlockAudio = () => {
    try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); actx.resume(); } catch (_) {}
  };

  App.route('landing', (root, _p, data) => {
    const op = data.opening || {};
    const dlg = op.dialog || {};
    const src = (op.notifications || []).filter(Boolean);
    const STEP = 0.6;       // 스크롤 한 단계 길이 (화면 높이 비율)
    const BURST_GAP = 110;  // 도로로록 간격(ms)
    const STEP_GAP = 200;   // 스크롤을 빨리 내렸을 때 단계 사이 간격(ms)

    // 알림 → 카드 목록으로 펼치기 (repeat 만큼 복제, 같은 step 번호)
    const items = [];
    const stepEnd = []; // 각 단계까지 누적 카드 수
    src.forEach((n, step) => {
      const k = Math.max(1, Math.min(30, parseInt(n.repeat, 10) || 1));
      for (let j = 0; j < k; j++) items.push({ ...n, step });
      stepEnd.push(items.length);
    });

    root.innerHTML = `
      <section class="nt-scene" style="height:${100 + Math.max(src.length - 1, 0) * STEP * 100}vh">
        <div class="nt-stage">
          <div class="nt-list">
            ${items.map((n) => {
              const type = n.type === 'call' ? 'call' : 'message';
              return `
              <div class="nt nt--${type}" role="status" data-step="${n.step}" data-type="${type}">
                <div class="nt-icon">${ICONS[type]}</div>
                <div class="nt-txt">
                  <div class="nt-row"><span class="nt-name">${esc(n.sender)}</span><span class="nt-time">${esc(n.time || '지금')}</span></div>
                  <p class="nt-msg">${esc(n.text || (type === 'call' ? '부재중 전화' : ''))}</p>
                </div>
              </div>`;
            }).join('')}
          </div>
          <p class="nt-cue" aria-hidden="true">SCROLL ↓</p>
          <div class="dlg-wrap" aria-hidden="true">
            <div class="dlg" role="alertdialog" aria-modal="true" aria-labelledby="dlgTitle" aria-describedby="dlgBody">
              <span class="dlg-help" aria-hidden="true">?</span>
              <div class="dlg-icon">${PERSON_ICON}</div>
              <p class="dlg-title" id="dlgTitle">${esc(dlg.title || '')}</p>
              <p class="dlg-body" id="dlgBody">${esc(dlg.body || '')}</p>
              <div class="dlg-btns">
                <button type="button" class="dlg-btn dlg-no">${esc(dlg.no || '아니오')}</button>
                <button type="button" class="dlg-btn dlg-yes">${esc(dlg.yes || '예')}</button>
              </div>
            </div>
          </div>
        </div>
      </section>`;

    const listEl = root.querySelector('.nt-list');
    const cards = [...root.querySelectorAll('.nt')];
    const cue = root.querySelector('.nt-cue');
    const stage = root.querySelector('.nt-stage');
    const wrap = root.querySelector('.dlg-wrap');
    const box = root.querySelector('.dlg');
    const yesBtn = root.querySelector('.dlg-yes');
    const noBtn = root.querySelector('.dlg-no');
    let shown = 0, target = 0, timer = null, askTimer = null;

    // 알림이 다 쌓이면 잠시 뒤 알림이 흐려지고 그 위에 확인창이 뜸
    function setAsk(on) {
      stage.classList.toggle('is-ask', on);
      wrap.setAttribute('aria-hidden', on ? 'false' : 'true');
      wrap.inert = !on;
      if (on) setTimeout(() => { if (stage.classList.contains('is-ask')) yesBtn.focus({ preventScroll: true }); }, 900);
    }

    // 가장 최근 알림이 화면 중앙에 오도록 목록을 위로 밀어올림
    function center() {
      const last = cards[shown - 1];
      if (!last) return;
      listEl.style.transform = `translate(-50%, ${-(last.offsetTop + last.offsetHeight / 2)}px)`;
    }
    function apply() {
      cards.forEach((c, i) => c.classList.toggle('on', i < shown));
      center();
      const done = shown >= cards.length;
      cue.classList.toggle('off', done);
      clearTimeout(askTimer);
      if (done) askTimer = setTimeout(() => setAsk(true), App.reduceMotion() ? 300 : 1400);
      else setAsk(false);
    }
    // 목표 개수까지 한 장씩 (같은 묶음이면 도로로록 빠르게)
    function pump() {
      if (timer || shown >= target) return;
      shown++;
      apply();
      ding(cards[shown - 1].dataset.type);
      if (shown < target) {
        const burst = cards[shown].dataset.step === cards[shown - 1].dataset.step;
        timer = setTimeout(() => { timer = null; pump(); }, burst ? BURST_GAP : STEP_GAP);
      }
    }
    function setSteps(n) {
      n = Math.max(0, Math.min(n, stepEnd.length));
      target = n ? stepEnd[n - 1] : 0;
      if (shown > target) {
        clearTimeout(timer); timer = null;
        shown = target; apply();
      } else pump();
    }

    // 자동 진행: 스크롤을 안 하면 1초 → 점점 빨라지며 알림이 저절로 쌓이고,
    // 마지막까지 가면 확인창에서 멈춤 ('예'를 눌러야 넘어감).
    // 스크롤해도 같이 진행되고, 스크롤을 멈추면 1초 뒤 자동 진행이 다시 이어짐.
    const AUTO_START = 1000; // 첫 간격(ms)
    const AUTO_ACCEL = 0.8;  // 매번 간격에 곱하는 값 (작을수록 더 빨리 빨라짐)
    const AUTO_MIN = 180;    // 가장 빠를 때 간격(ms)
    const totalSteps = stepEnd.length;
    let started = false;
    let reached = 0;          // 지금까지 도달한 단계 (뒤로 돌아가지 않음)
    let autoDelay = AUTO_START;
    let autoTimer = null;

    function goTo(n) {
      n = Math.min(n, totalSteps);
      if (n <= reached) return;
      reached = n;
      setSteps(n);
    }
    function scheduleAuto(delay) {
      clearTimeout(autoTimer);
      if (reached >= totalSteps) return; // 확인창에서 멈춤
      autoTimer = setTimeout(() => {
        goTo(reached + 1);
        autoDelay = Math.max(AUTO_MIN, autoDelay * AUTO_ACCEL);
        scheduleAuto(autoDelay);
      }, delay);
    }
    function onScroll() {
      if (!started) return;
      const vh = window.innerHeight;
      goTo(1 + Math.floor((window.scrollY + vh * 0.15) / (vh * STEP)));
      scheduleAuto(Math.max(autoDelay, 1000)); // 스크롤 중엔 자동 진행 잠시 쉼
    }

    const first = setTimeout(() => {
      started = true;
      goTo(1);
      scheduleAuto(AUTO_START);
    }, App.reduceMotion() ? 0 : 900);
    const onDown = () => unlockAudio();
    const enter = () => App.go('#/chat');

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', center);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('keydown', onDown);
    wrap.inert = true;
    yesBtn.addEventListener('click', enter);
    // '아니오'는 거절할 수 없음: macOS 처럼 창이 좌우로 흔들리기만 함
    noBtn.addEventListener('click', () => {
      box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake');
    });

    return () => {
      clearTimeout(first); clearTimeout(timer); clearTimeout(askTimer); clearTimeout(autoTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', center);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('keydown', onDown);
    };
  });

  /* ================= 2. CHAT : 을의 시점 메시지 대화 ================= */
  // 독자 = 디자이너(나). 스크롤할 때마다 한 줄씩 메시지가 오가고, 대화는 항상 화면 아래에서 위로 쌓임
  App.route('chat', (root, _p, data) => {
    const c = data.chat || {};
    const items = (c.items || []).filter(Boolean);
    const STEP = 0.42; // 메시지 한 줄당 스크롤 길이 (화면 높이 비율)

    const itemHTML = (it) => {
      const t = it.type;
      if (t === 'time') return `<p class="ms ms--time">${esc(it.text)}</p>`;
      if (t === 'read') return `<p class="ms ms--read">${esc(it.text || '읽음')}</p>`;
      if (t === 'system') {
        const [head, ...rest] = String(it.text || '').split('\n');
        return `<div class="ms ms--them ms--system"><b>${esc(head)}</b>${rest.map((r) => esc(r)).join('<br>')}</div>`;
      }
      return `<div class="ms ms--${t === 'me' ? 'me' : 'them'}">${esc(it.text)}</div>`;
    };

    root.innerHTML = `
      <section class="ch-scene" style="height:${100 + items.length * STEP * 100}vh">
        <div class="ch-stage">
          <header class="ch-head">
            <span class="ch-ava" aria-hidden="true">${esc((c.contact || '?').charAt(0))}</span>
            <span class="ch-name">${esc(c.contact || '')} <i aria-hidden="true">›</i></span>
          </header>
          <div class="ch-view">
            <div class="ch-list" role="log" aria-live="polite">${items.map(itemHTML).join('')}</div>
          </div>
          <p class="ch-cue" aria-hidden="true">SCROLL ↓</p>
          <a class="ch-next" href="#/archive" data-go>${esc(c.next || '계속 →')}</a>
        </div>
      </section>`;

    const els = [...root.querySelectorAll('.ms')];
    const cue = root.querySelector('.ch-cue');
    const next = root.querySelector('.ch-next');
    let shown = 0;

    function show(n) {
      n = Math.max(1, Math.min(n, els.length));
      if (n === shown) return;
      els.forEach((el, i) => {
        const on = i < n;
        el.classList.toggle('pop', on && i >= shown);
        el.classList.toggle('on', on);
      });
      // 같은 사람이 연달아 보낸 말풍선은 마지막 것만 꼬리
      const side = (el) => el.classList.contains('ms--me') ? 'me' : (el.classList.contains('ms--them') ? 'them' : '');
      els.forEach((el, i) => {
        el.classList.toggle('notail', !!side(el) && i + 1 < n && side(els[i + 1]) === side(el));
      });
      // '읽음'은 마지막 내 메시지 바로 아래 것 하나만 보이게 (실제 메시지 앱처럼)
      els.forEach((el, i) => {
        if (!el.classList.contains('ms--read')) return;
        const later = els.slice(i + 1, n);
        el.classList.toggle('gone', later.some((x) => x.classList.contains('ms--me') || x.classList.contains('ms--read')));
      });
      shown = n;
      const done = n >= els.length;
      cue.classList.toggle('off', done);
      next.classList.toggle('on', done);
    }

    function onScroll() {
      const vh = window.innerHeight;
      show(1 + Math.floor((window.scrollY + vh * 0.1) / (vh * STEP)));
    }
    show(1);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  });

  /* ================= 3. COMIC INTRO ================= */
  App.route('intro', (root, _p, data) => {
    const intro = data.intro || {};
    const panels = intro.panels || [];
    root.innerHTML = `
      <section class="intro">
        <header class="intro-head">
          <span>${esc(intro.kicker || 'PROLOGUE')}</span>
          <span>${esc(intro.title || '')}</span>
          <span>SCROLL ↓</span>
        </header>
        ${panels.map((pn, i) => `
          <figure class="comic reveal">
            ${App.media(pn, `COMIC ${pad(i + 1)}`, 'comic-media')}
            ${pn.caption ? `<figcaption class="comic-cap">${esc(pn.caption)}</figcaption>` : ''}
          </figure>`).join('')}
        <div class="intro-end reveal">
          <p class="intro-time">${esc(intro.endTime || '02:47')}</p>
          <p class="intro-end-text">${esc(intro.endText || '')}</p>
          <a class="btn" href="#/call" data-go>CONTINUE →</a>
        </div>
      </section>`;
    return App.observeReveal(root);
  });

  /* ================= 4. INCOMING CALL ================= */
  const ICON_PHONE =
    '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>';
  const ICON_ALARM =
    '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="13" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 9v4l2.5 2M5 4 2.5 6.5M19 4l2.5 2.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  const ICON_MSG =
    '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 4C6.8 4 3 7.2 3 11c0 2.2 1.3 4.2 3.4 5.4L6 20l3.6-2.2c.8.1 1.6.2 2.4.2 5.2 0 9-3.2 9-7S17.2 4 12 4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  const ICON_STATUS =
    '<svg viewBox="0 0 64 14" width="64" height="14" aria-hidden="true" fill="currentColor">' +
      '<rect x="0" y="9" width="3" height="4" rx="1"/><rect x="5" y="6" width="3" height="7" rx="1"/><rect x="10" y="3" width="3" height="10" rx="1"/><rect x="15" y="0" width="3" height="13" rx="1"/>' +
      '<rect x="36" y="1" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="38.5" y="3.5" width="6" height="7" rx="1.5"/><rect x="60.5" y="5" width="2" height="4" rx="1"/></svg>';

  App.route('call', (root, _p, data) => {
    const c = data.call || {};
    const caller = c.caller || 'A사 담당자';
    const label = c.sliderLabel || '밀어서 사연보기';
    root.innerHTML = `
      <section class="call">
        <div class="phone${App.reduceMotion() ? '' : ' is-ringing'}">
          <div class="phone-status"><span>${esc(c.time || '02:47')}</span><span class="phone-island"></span>${ICON_STATUS}</div>
          <div class="caller">
            <div class="caller-avatar"><span>${esc(caller.trim().charAt(0))}</span></div>
            <p class="caller-sub">${esc(c.subtitle || '휴대전화')}</p>
            <h2 class="caller-name">${esc(caller)}</h2>
          </div>
          <div class="call-quick">
            <span>${ICON_ALARM}<em>알림</em></span>
            <span>${ICON_MSG}<em>메시지</em></span>
          </div>
          <div class="slider">
            <span class="slider-fill"></span>
            <span class="slider-label">${esc(label)}</span>
            <button class="slider-knob" type="button" role="slider" aria-label="${esc(label)}"
                    aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">${ICON_PHONE}</button>
          </div>
          <span class="phone-home" aria-hidden="true"></span>
        </div>
      </section>`;

    const slider = root.querySelector('.slider');
    const knob = root.querySelector('.slider-knob');
    const fill = root.querySelector('.slider-fill');
    const lab = root.querySelector('.slider-label');
    const INSET = 4;
    let startX = 0, x = 0, max = 0, dragging = false, done = false;

    const measure = () => { max = Math.max(0, slider.clientWidth - knob.offsetWidth - INSET * 2); };
    function set(v) {
      x = v;
      knob.style.transform = `translateX(${v}px)`;
      fill.style.width = `${v + knob.offsetWidth + INSET * 2}px`;
      lab.style.opacity = String(Math.max(0, 1 - v / (max * 0.55 || 1)));
      knob.setAttribute('aria-valuenow', String(Math.round((v / (max || 1)) * 100)));
    }
    function complete() {
      if (done) return;
      done = true;
      measure();
      set(max);
      slider.classList.add('is-done');
      setTimeout(() => App.go('#/archive'), 260);
    }

    knob.addEventListener('pointerdown', (e) => {
      if (done) return;
      dragging = true;
      measure();
      knob.setPointerCapture(e.pointerId);
      startX = e.clientX - x;
      slider.classList.add('is-drag');
    });
    knob.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      set(Math.min(max, Math.max(0, e.clientX - startX)));
    });
    const end = () => {
      if (!dragging) return;
      dragging = false;
      slider.classList.remove('is-drag');
      if (x >= max * 0.9) complete();
      else set(0); // 스프링백 (CSS transition)
    };
    knob.addEventListener('pointerup', end);
    knob.addEventListener('pointercancel', end);
    knob.addEventListener('keydown', (e) => {
      if (['Enter', ' ', 'ArrowRight', 'End'].includes(e.key)) { e.preventDefault(); complete(); }
    });
  });

  /* ================= 7. DELIVERY (Finder) ================= */
  App.route('delivery', (root, _p, data) => {
    const d = data.delivery || {};
    const files = d.files || [];
    const folder = d.folder || '납품_최종';
    const FOLDER_ICON = '<svg viewBox="0 0 20 16" width="18" height="14" aria-hidden="true"><path d="M1 3a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';

    root.innerHTML = `
      <section class="desk">
        <div class="finder">
          <div class="finder-bar">
            <span class="lights" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="finder-nav" aria-hidden="true">‹ ›</span>
            <span class="finder-title">${FOLDER_ICON}${esc(folder)}</span>
          </div>
          <div class="finder-body">
            <nav class="finder-side" aria-label="Sidebar">
              <p>즐겨찾기</p>
              <span>최근 항목</span><span>데스크탑</span><span>다운로드</span>
              <span class="on">${esc(folder)}</span>
              <p>위치</p>
              <span>iCloud Drive</span><span>외장하드_백업3</span>
            </nav>
            <div class="finder-list">
              <div class="frow frow--head" aria-hidden="true">
                <span>이름</span><span class="fc-date">수정일</span><span class="fc-size">크기</span><span class="fc-kind">종류</span>
              </div>
              <ul class="files"></ul>
            </div>
          </div>
          <div class="finder-status"><span class="fcount">0개 항목</span></div>
        </div>

        <div class="ql" role="dialog" aria-live="polite" hidden>
          <div class="ql-bar"><span class="ql-name"></span><button type="button" class="ql-close">CLOSE</button></div>
          <p class="ql-text"></p>
        </div>

        <div class="desk-foot">
          <a class="link-inv" href="#/archive" data-go>← 외주_사례</a>
          <span>${esc(d.note || '')}</span>
        </div>
      </section>`;

    const list = root.querySelector('.files');
    const countEl = root.querySelector('.fcount');
    const ql = root.querySelector('.ql');
    const qlName = root.querySelector('.ql-name');
    const qlText = root.querySelector('.ql-text');

    function openQL(f) {
      if (!f.testimony) { ql.hidden = true; return; }
      qlName.textContent = f.name;
      qlText.textContent = f.testimony;
      ql.hidden = false;
    }
    root.querySelector('.ql-close').addEventListener('click', () => { ql.hidden = true; });

    function addFile(f, i) {
      const li = document.createElement('li');
      li.innerHTML =
        `<button type="button" class="frow" data-i="${i}">` +
          `<span class="fname"><span class="ficon" aria-hidden="true">Ai</span><em></em>${f.testimony ? '<b class="fdot" aria-hidden="true"></b>' : ''}</span>` +
          `<span class="fc-date">${esc(f.date || '')}</span>` +
          `<span class="fc-size">${esc(f.size || '')}</span>` +
          `<span class="fc-kind">${esc(f.kind || 'Illustrator 문서')}</span>` +
        '</button>';
      li.querySelector('em').textContent = f.name;
      list.appendChild(li);
      list.scrollTop = list.scrollHeight;
      countEl.textContent = `${i + 1}개 항목`;
    }

    list.addEventListener('click', (e) => {
      const btn = e.target.closest('.frow');
      if (!btn) return;
      list.querySelectorAll('.frow.sel').forEach((el) => el.classList.remove('sel'));
      btn.classList.add('sel');
      openQL(files[Number(btn.dataset.i)]);
    });

    // 파일이 하나씩 "쌓이는" 연출
    let i = 0;
    let timer = null;
    if (App.reduceMotion()) files.forEach(addFile);
    else {
      timer = setInterval(() => {
        if (i >= files.length) { clearInterval(timer); return; }
        addFile(files[i], i); i++;
      }, 160);
    }

    // 창 드래그 (마우스 기기)
    const finder = root.querySelector('.finder');
    const bar = root.querySelector('.finder-bar');
    let drag = null, ox = 0, oy = 0;
    bar.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      drag = { sx: e.clientX - ox, sy: e.clientY - oy };
      bar.setPointerCapture(e.pointerId);
    });
    bar.addEventListener('pointermove', (e) => {
      if (!drag) return;
      ox = e.clientX - drag.sx; oy = e.clientY - drag.sy;
      finder.style.transform = `translate(${ox}px, ${oy}px)`;
    });
    const stop = () => { drag = null; };
    bar.addEventListener('pointerup', stop);
    bar.addEventListener('pointercancel', stop);

    const onKey = (e) => { if (e.key === 'Escape') ql.hidden = true; };
    document.addEventListener('keydown', onKey);
    return () => { clearInterval(timer); document.removeEventListener('keydown', onKey); };
  });
})();
