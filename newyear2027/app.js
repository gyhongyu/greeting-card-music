/**
 * app.js - Zero-CDN Cinematic Video + Dual BGM + Interactive Spark Controller
 * Uses a single requestAnimationFrame loop (zero setInterval / setTimeout!).
 */

(function () {
    const I18N = window.NY2027_I18N;
    const $ = (id) => document.getElementById(id);

    const els = {
        video: $('cinema-video'),
        bgm: $('bgm-player'),
        sparkCanvas: $('spark-canvas'),
        toast: $('ny-toast'),
        gate: $('welcome-gate'),
        gateLangBtn: $('gate-lang-btn'),
        gateLangLabel: $('gate-lang-label'),
        gateEyebrow: $('gate-eyebrow'),
        gateTitle: $('gate-title'),
        gateRecipient: $('gate-recipient'),
        gateSubtitle: $('gate-subtitle'),
        gateProgressWrap: $('gate-progress-wrap'),
        gateProgressBar: $('gate-progress-bar'),
        gateProgressLabel: $('gate-progress-label'),
        gateEnterBtn: $('gate-enter-btn'),
        gateEnterText: $('gate-enter-text'),
        hudTop: $('hud-top'),
        hudBottom: $('hud-bottom'),
        hudLangLabel: $('hud-lang-label'),
        btnLang: $('btn-lang'),
        btnBgm: $('btn-bgm'),
        iconBgmVocal: $('icon-bgm-vocal'),
        iconBgmInst: $('icon-bgm-inst'),
        btnSound: $('btn-sound'),
        iconSoundOn: $('icon-sound-on'),
        iconSoundOff: $('icon-sound-off'),
        btnPause: $('btn-pause'),
        iconPause: $('icon-pause'),
        iconPlay: $('icon-play'),
        blessingStage: $('blessing-stage'),
        blessingCard: $('blessing-card'),
        blessingMain: $('blessing-main'),
        blessingSub: $('blessing-sub'),
        tapHint: $('tap-hint'),
        btnSpark: $('btn-spark'),
        btnLetter: $('btn-letter'),
        btnReplay: $('btn-replay'),
        btnShare: $('btn-share'),
        letterDialog: $('letter-dialog'),
        keepsakeCard: $('keepsake-card'),
        letterCloseBtn: $('letter-close-btn'),
        letterBadge: $('letter-badge'),
        letterHeading: $('letter-heading'),
        letterRecipient: $('letter-recipient'),
        letterParagraphs: $('letter-paragraphs'),
        letterSender: $('letter-sender'),
        letterShareBtn: $('letter-share-btn'),
        letterCopyBtn: $('letter-copy-btn')
    };

    const BGM_TRACKS = {
        vocal: './bgm_vocal.mp3',
        inst: './bgm_inst.mp3'
    };

    const reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const params = new URLSearchParams(window.location.search);

    let bgmMode = (params.get('bgm') || '').toLowerCase() === 'inst' ? 'inst' : 'vocal';
    let phase = 'preload'; // 'preload' | 'ready' | 'playing'
    let muted = false;
    let paused = false;
    let posterReady = false;
    let videoReady = false;
    let preloadProgress = 0;
    let preloadStart = performance.now();
    let lastTick = performance.now();

    let targetVol = 0.9;
    let currentVol = 0.0;
    let toastTimer = 0;
    let hintTimer = 0;
    let blessingIdx = 0;
    let blessingPhase = 'in';
    let blessingTimer = 0;

    // Set initial default soundtrack (only loads ONE track on initial page open!)
    els.bgm.src = BGM_TRACKS[bgmMode];
    els.bgm.volume = 0;

    /* ---------------- LIGHTWEIGHT CANVAS 2D GOLDEN SPARK ENGINE ---------------- */
    const sCtx = els.sparkCanvas.getContext('2d');
    let sw = 0, sh = 0;
    const sparks = [];
    const bokeh = [];
    const SPARK_COLORS = ['#fffdf0', '#fde68a', '#fbbf24', '#f59e0b', '#fb7185', '#fef3c7'];

    function resizeSparkCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
        sw = window.innerWidth;
        sh = window.innerHeight;
        els.sparkCanvas.width = Math.floor(sw * dpr);
        els.sparkCanvas.height = Math.floor(sh * dpr);
        if (sCtx) sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeSparkCanvas();
    window.addEventListener('resize', resizeSparkCanvas);

    // Subtle soft circular golden bokeh floating gently (ZERO sharp squares!)
    const bokehCount = reducedMotion ? 8 : 18;
    for (let i = 0; i < bokehCount; i++) {
        bokeh.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            r: 2.2 + Math.random() * 4.5,
            vy: -(10 + Math.random() * 18),
            vx: (Math.random() - 0.5) * 8,
            a: 0.16 + Math.random() * 0.28,
            ph: Math.random() * Math.PI * 2
        });
    }

    function burstSparks(x, y, count = 42, power = 1.0) {
        if (reducedMotion) count = Math.round(count * 0.45);
        for (let i = 0; i < count; i++) {
            const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.24;
            const speed = (1.6 + Math.random() * 5.2) * power;
            sparks.push({
                x, y,
                vx: Math.cos(ang) * speed,
                vy: Math.sin(ang) * speed - 0.8,
                life: 1.0,
                decay: 0.72 + Math.random() * 0.55,
                size: 1.6 + Math.random() * 2.8,
                color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)]
            });
        }
        // Cap max particles to keep mobile silky
        while (sparks.length > 360) sparks.shift();
    }

    function burstSalvo() {
        const pts = [
            [sw * 0.25, sh * 0.3],
            [sw * 0.5, sh * 0.22],
            [sw * 0.75, sh * 0.32]
        ];
        pts.forEach(([x, y]) => burstSparks(x, y, 48, 1.15));
        if (navigator.vibrate && !reducedMotion) {
            try { navigator.vibrate([25, 25, 40]); } catch (e) {}
        }
    }

    function drawSparks(dt, nowSec) {
        if (!sCtx) return;
        sCtx.clearRect(0, 0, sw, sh);
        if (phase !== 'playing') return;

        // Soft glowing bokeh circles
        sCtx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < bokeh.length; i++) {
            const b = bokeh[i];
            if (!paused) {
                b.y += b.vy * dt;
                b.x += (b.vx + Math.sin(nowSec * 0.9 + b.ph) * 6) * dt;
                if (b.y < -20) {
                    b.y = sh + 20;
                    b.x = Math.random() * sw;
                }
            }
            const alpha = b.a * (0.7 + 0.3 * Math.sin(nowSec * 1.8 + b.ph));
            const grad = sCtx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 2.2);
            grad.addColorStop(0, `rgba(255, 245, 205, ${alpha})`);
            grad.addColorStop(0.45, `rgba(245, 185, 66, ${alpha * 0.45})`);
            grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
            sCtx.fillStyle = grad;
            sCtx.beginPath();
            sCtx.arc(b.x, b.y, b.r * 2.2, 0, Math.PI * 2);
            sCtx.fill();
        }

        // Interactive radial firework sparks
        for (let i = sparks.length - 1; i >= 0; i--) {
            const s = sparks[i];
            if (!paused) {
                s.x += s.vx;
                s.y += s.vy;
                s.vx *= 0.968;
                s.vy = s.vy * 0.968 + 0.09;
                s.life -= dt * s.decay;
                if (s.life <= 0) {
                    sparks.splice(i, 1);
                    continue;
                }
            }
            const a = Math.max(0, s.life);
            sCtx.globalAlpha = a;
            sCtx.fillStyle = s.color;
            sCtx.beginPath();
            sCtx.arc(s.x, s.y, s.size * (0.45 + 0.55 * a), 0, Math.PI * 2);
            sCtx.fill();
        }
        sCtx.globalAlpha = 1;
        sCtx.globalCompositeOperation = 'source-over';
    }

    /* ---------------- UI HELPERS ---------------- */
    function showToast(msg, durationSec = 2.2) {
        els.toast.textContent = msg;
        els.toast.classList.add('is-visible');
        toastTimer = durationSec;
    }

    function updateSoundIcons() {
        const pack = I18N.getCopy();
        els.iconSoundOn.hidden = muted;
        els.iconSoundOff.hidden = !muted;
        const label = muted ? pack.soundOffTitle : pack.soundOnTitle;
        els.btnSound.title = label;
        els.btnSound.setAttribute('aria-label', label);
    }

    function updateBgmIcons() {
        const pack = I18N.getCopy();
        const isVocal = bgmMode === 'vocal';
        els.iconBgmVocal.hidden = !isVocal;
        els.iconBgmInst.hidden = isVocal;
        const label = isVocal ? pack.bgmVocalTitle : pack.bgmInstTitle;
        els.btnBgm.title = label;
        els.btnBgm.setAttribute('aria-label', label);
    }

    function updatePauseIcons() {
        const pack = I18N.getCopy();
        els.iconPause.hidden = paused;
        els.iconPlay.hidden = !paused;
        const label = paused ? pack.playTitle : pack.pauseTitle;
        els.btnPause.title = label;
        els.btnPause.setAttribute('aria-label', label);
    }

    function renderBlessing() {
        const list = I18N.getCopy().blessings;
        const item = list[blessingIdx % list.length];
        els.blessingMain.textContent = item.main;
        els.blessingSub.textContent = item.sub;
    }

    function renderLetter() {
        const pack = I18N.getCopy();
        els.letterBadge.textContent = pack.letter.badge;
        els.letterHeading.textContent = pack.letter.heading;
        els.letterRecipient.textContent = I18N.formatRecipient(pack);
        els.letterParagraphs.innerHTML = '';
        pack.letter.paragraphs.forEach((txt) => {
            const p = document.createElement('p');
            p.className = 'keepsake-body';
            p.textContent = txt;
            els.letterParagraphs.appendChild(p);
        });
        els.letterSender.textContent = pack.letter.sender;
        els.letterShareBtn.textContent = pack.letter.shareBtn;
        els.letterCopyBtn.textContent = pack.letter.copyBtn;
        els.letterCloseBtn.title = pack.letter.closeBtn;
        els.letterCloseBtn.setAttribute('aria-label', pack.letter.closeBtn);
    }

    function applyCopy() {
        const pack = I18N.getCopy();
        els.gateLangLabel.textContent = pack.langLabel;
        els.gateLangBtn.title = pack.langTitle;
        els.gateLangBtn.setAttribute('aria-label', pack.langTitle);
        els.hudLangLabel.textContent = pack.langLabel;
        els.btnLang.title = pack.langTitle;
        els.btnLang.setAttribute('aria-label', pack.langTitle);

        els.gateEyebrow.textContent = pack.eyebrow;
        els.gateTitle.textContent = pack.gateTitle;
        els.gateRecipient.textContent = I18N.getRecipient() ? I18N.formatRecipient(pack) : '';
        els.gateSubtitle.textContent = pack.gateSubtitle;
        els.tapHint.textContent = pack.tapHint;

        els.gateEnterText.textContent = phase === 'preload'
            ? `${pack.loadingPrefix}...`
            : pack.loadingReady;

        [
            [els.btnSpark, pack.sparkTitle],
            [els.btnLetter, pack.letterTitle],
            [els.btnReplay, pack.replayTitle],
            [els.btnShare, pack.shareTitle]
        ].forEach(([el, label]) => {
            el.title = label;
            el.setAttribute('aria-label', label);
        });

        updateSoundIcons();
        updateBgmIcons();
        updatePauseIcons();
        renderBlessing();
        renderLetter();
    }

    function markGateReady() {
        if (phase !== 'preload') return;
        phase = 'ready';
        els.gateProgressBar.style.width = '100%';
        els.gateProgressLabel.textContent = '100%';
        els.gateProgressWrap.classList.add('is-ready');
        els.gateEnterBtn.disabled = false;
        els.gateEnterBtn.classList.add('is-ready');
        els.gateEnterText.textContent = I18N.getCopy().loadingReady;
    }

    function startExperience() {
        phase = 'playing';
        paused = false;
        blessingIdx = 0;
        blessingPhase = 'in';
        blessingTimer = 5.2;
        hintTimer = 5.5;
        currentVol = 0.0;

        els.gate.classList.add('is-hidden');
        els.hudTop.classList.remove('is-hidden');
        els.hudBottom.classList.remove('is-hidden');
        els.blessingStage.classList.remove('is-hidden');
        els.tapHint.classList.remove('is-faded');

        renderBlessing();
        els.blessingCard.classList.remove('is-out');
        els.blessingCard.classList.add('is-in');

        try {
            els.video.currentTime = 0;
            els.video.play().catch(() => {});
        } catch (e) {}

        try {
            els.bgm.currentTime = 0;
            els.bgm.volume = 0;
            els.bgm.muted = muted;
            els.bgm.play().catch(() => {});
        } catch (e) {}

        burstSalvo();
        updatePauseIcons();
    }

    function switchBgm() {
        bgmMode = bgmMode === 'vocal' ? 'inst' : 'vocal';
        const pack = I18N.getCopy();
        const wasPlaying = !paused && phase === 'playing';
        els.bgm.src = BGM_TRACKS[bgmMode];
        currentVol = 0.0;
        els.bgm.volume = 0;
        els.bgm.muted = muted;
        if (wasPlaying) {
            els.bgm.play().catch(() => {});
        }
        updateBgmIcons();
        showToast(bgmMode === 'vocal' ? pack.bgmSwitchedVocal : pack.bgmSwitchedInst);
    }

    function handleShare() {
        const pack = I18N.getCopy();
        const url = window.location.href;
        if (navigator.share) {
            navigator.share({ title: pack.share.title, text: pack.share.text, url }).catch(() => {});
            return;
        }
        copyLink();
    }

    function copyLink() {
        const pack = I18N.getCopy();
        const url = window.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url)
                .then(() => showToast(pack.share.copiedToast))
                .catch(() => showToast(pack.share.copyFailToast));
        } else {
            showToast(pack.share.copyFailToast);
        }
    }

    function initPreload() {
        const poster = new Image();
        poster.onload = () => { posterReady = true; };
        poster.onerror = () => { posterReady = true; };
        poster.src = './newyear2027_poster.webp';

        if (els.video.readyState >= 2) {
            videoReady = true;
        } else {
            els.video.addEventListener('loadeddata', () => { videoReady = true; }, { once: true });
            els.video.addEventListener('canplay', () => { videoReady = true; }, { once: true });
        }
    }

    function bindEvents() {
        els.gateEnterBtn.addEventListener('click', () => {
            if (phase !== 'ready') return;
            startExperience();
        });

        const onToggleLang = () => {
            I18N.toggleLang();
            applyCopy();
        };
        els.gateLangBtn.addEventListener('click', onToggleLang);
        els.btnLang.addEventListener('click', onToggleLang);

        els.btnBgm.addEventListener('click', switchBgm);

        els.btnSound.addEventListener('click', () => {
            muted = !muted;
            els.bgm.muted = muted;
            if (!muted && phase === 'playing' && !paused) {
                els.bgm.play().catch(() => {});
            }
            updateSoundIcons();
        });

        els.btnPause.addEventListener('click', () => {
            paused = !paused;
            if (paused) {
                els.video.pause();
                els.bgm.pause();
            } else if (phase === 'playing') {
                els.video.play().catch(() => {});
                if (!muted) els.bgm.play().catch(() => {});
            }
            updatePauseIcons();
        });

        els.btnSpark.addEventListener('click', () => {
            burstSalvo();
            showToast(I18N.getCopy().sparkToast, 1.8);
        });

        els.btnReplay.addEventListener('click', () => {
            startExperience();
        });

        els.btnLetter.addEventListener('click', () => {
            renderLetter();
            if (typeof els.letterDialog.showModal === 'function') {
                els.letterDialog.showModal();
            } else {
                els.letterDialog.setAttribute('open', '');
            }
        });

        els.letterCloseBtn.addEventListener('click', () => els.letterDialog.close());

        if (!('closedBy' in HTMLDialogElement.prototype)) {
            let pressedOutside = false;
            const outside = (e) => {
                const r = els.letterDialog.getBoundingClientRect();
                return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
            };
            els.letterDialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e); });
            els.letterDialog.addEventListener('pointerup', (e) => {
                if (pressedOutside && outside(e)) els.letterDialog.close();
            });
        }

        // Subtle 3D tilt & sheen on keepsake letter
        els.keepsakeCard.addEventListener('pointermove', (e) => {
            if (reducedMotion) return;
            const r = els.keepsakeCard.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            els.keepsakeCard.style.transform = `rotateX(${((0.5 - py) * 7).toFixed(2)}deg) rotateY(${((px - 0.5) * 7).toFixed(2)}deg)`;
            els.keepsakeCard.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
            els.keepsakeCard.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
        });
        els.keepsakeCard.addEventListener('pointerleave', () => {
            els.keepsakeCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
        });

        els.letterShareBtn.addEventListener('click', handleShare);
        els.letterCopyBtn.addEventListener('click', copyLink);
        els.btnShare.addEventListener('click', handleShare);

        // Tap / drag anywhere on stage to burst golden sparks!
        let dragging = false;
        let lastDrag = 0;
        els.sparkCanvas.addEventListener('pointerdown', (e) => {
            if (phase !== 'playing') return;
            dragging = true;
            burstSparks(e.clientX, e.clientY, 44, 1.05);
            if (navigator.vibrate && !reducedMotion) {
                try { navigator.vibrate(14); } catch (err) {}
            }
        });
        els.sparkCanvas.addEventListener('pointermove', (e) => {
            if (!dragging || phase !== 'playing') return;
            const now = performance.now();
            if (now - lastDrag > 42) {
                lastDrag = now;
                burstSparks(e.clientX, e.clientY, 8, 0.52);
            }
        });
        window.addEventListener('pointerup', () => { dragging = false; });

        // Auto pause when leaving tab/WeChat app to save battery
        document.addEventListener('visibilitychange', () => {
            if (phase !== 'playing' || paused) return;
            if (document.hidden) {
                els.video.pause();
                els.bgm.pause();
            } else {
                els.video.play().catch(() => {});
                if (!muted) els.bgm.play().catch(() => {});
                lastTick = performance.now();
            }
        });
    }

    // Single rAF simulation & timeline clock
    function tick(now) {
        requestAnimationFrame(tick);
        const dt = Math.min((now - lastTick) / 1000, 0.1);
        lastTick = now;

        if (toastTimer > 0) {
            toastTimer -= dt;
            if (toastTimer <= 0) els.toast.classList.remove('is-visible');
        }

        if (phase === 'preload') {
            const elapsed = (now - preloadStart) / 1000;
            const target = (posterReady ? 45 : 18) + (videoReady ? 45 : 14) + Math.min(10, elapsed * 10);
            preloadProgress += (Math.min(99, target) - preloadProgress) * Math.min(1, dt * 6);
            const pct = Math.round(preloadProgress);
            els.gateProgressBar.style.width = `${pct}%`;
            els.gateProgressLabel.textContent = `${pct}%`;

            // Strict 3.5s fail-safe timeout so slow cross-border connections NEVER stall
            if ((posterReady && videoReady && elapsed > 0.45) || elapsed >= 3.5) {
                markGateReady();
            }
            return;
        }

        // Smooth BGM fade-in
        if (phase === 'playing' && !paused && !muted && currentVol < targetVol) {
            currentVol = Math.min(targetVol, currentVol + dt * 0.65);
            try { els.bgm.volume = currentVol; } catch (e) {}
        }

        // Fade subtle tap hint after 5.5s so the screen stays pure cinema
        if (phase === 'playing' && !paused && hintTimer > 0) {
            hintTimer -= dt;
            if (hintTimer <= 0) els.tapHint.classList.add('is-faded');
        }

        // Smooth rotating blessings
        if (phase === 'playing' && !paused) {
            blessingTimer -= dt;
            if (blessingTimer <= 0) {
                if (blessingPhase === 'in') {
                    blessingPhase = 'out';
                    blessingTimer = 0.72;
                    els.blessingCard.classList.remove('is-in');
                    els.blessingCard.classList.add('is-out');
                } else {
                    blessingIdx = (blessingIdx + 1) % I18N.getCopy().blessings.length;
                    blessingPhase = 'in';
                    blessingTimer = 5.4;
                    renderBlessing();
                    els.blessingCard.classList.remove('is-out');
                    els.blessingCard.classList.add('is-in');
                }
            }
        }

        drawSparks(dt, now * 0.001);
    }

    function boot() {
        applyCopy();
        initPreload();
        bindEvents();
        requestAnimationFrame(tick);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
