/**
 * app.js - Hybrid Act I (Cinematic Video Intro) -> Act II (Music-Reactive 3D Beat Show) Controller
 * Zero external CDNs. Single requestAnimationFrame loop (zero setInterval / setTimeout!).
 */

(function () {
    const I18N = window.NY2027_I18N;
    const BEATS3D = window.NY2027_BEATS3D;
    const $ = (id) => document.getElementById(id);

    const els = {
        videoStage: $('video-stage'),
        video: $('cinema-video'),
        beatsCanvas: $('beats3d-canvas'),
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
        btnGyro: $('btn-gyro'),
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
        btnMorph: $('btn-morph'),
        btnStage: $('btn-stage'),
        iconTo3d: $('icon-to-3d'),
        iconToVideo: $('icon-to-video'),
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
        letterCopyBtn: $('letter-copy-btn'),
        shareDialog: $('share-dialog'),
        shareCloseBtn: $('share-close-btn'),
        shareBadge: $('share-badge'),
        shareHeading: $('share-heading'),
        shareNameLabel: $('share-name-label'),
        shareNameInput: $('share-name-input'),
        shareGreetingPreview: $('share-greeting-preview'),
        shareBgmLabel: $('share-bgm-label'),
        shareBgmVocal: $('share-bgm-vocal'),
        shareBgmInst: $('share-bgm-inst'),
        shareLangLabel: $('share-lang-label'),
        shareLangAuto: $('share-lang-auto'),
        shareLangZh: $('share-lang-zh'),
        shareLangEn: $('share-lang-en'),
        shareUrlPreview: $('share-url-preview'),
        shareNowBtn: $('share-now-btn'),
        shareCopyBtn: $('share-copy-btn')
    };

    const BGM_TRACKS = {
        vocal: './bgm_vocal.mp3',
        inst: './bgm_inst.mp3'
    };

    const reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const params = new URLSearchParams(window.location.search);

    let bgmMode = (params.get('bgm') || '').toLowerCase() === 'inst' ? 'inst' : 'vocal';
    let phase = 'preload'; // 'preload' | 'ready' | 'playing'
    let stage = 'video';   // 'video' (Act I Movie Intro) | '3d' (Act II Music-Reactive 3D)
    let formationIdx = 0;
    let muted = false;
    let paused = false;
    let posterReady = false;
    let videoReady = false;
    let preloadProgress = 0;
    let preloadStart = performance.now();
    let lastTick = performance.now();

    let targetVol = 0.85;
    let videoVol = 0.78;
    let currentVol = 0.0;
    let shareBgmChoice = bgmMode;
    let shareLangChoice = 'auto';
    let toastTimer = 0;
    let hintTimer = 0;
    let blessingIdx = 0;
    let blessingPhase = 'in';
    let blessingTimer = 0;

    // Initialize default soundtrack (only loads ONE track on initial page open!)
    els.bgm.src = BGM_TRACKS[bgmMode];
    els.bgm.volume = 0;

    // Initialize Act II Zero-CDN Music-Reactive 3D Engine
    const beatsCtrl = BEATS3D ? BEATS3D.create(els.beatsCanvas, els.bgm) : null;

    /* ---------------- LIGHTWEIGHT CANVAS 2D GOLDEN SPARK OVERLAY (Act I video taps) ---------------- */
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

    for (let i = 0; i < (reducedMotion ? 8 : 16); i++) {
        bokeh.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            r: 2.2 + Math.random() * 4.2,
            vy: -(10 + Math.random() * 18),
            vx: (Math.random() - 0.5) * 8,
            a: 0.14 + Math.random() * 0.25,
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
        while (sparks.length > 320) sparks.shift();
    }

    function burstSalvo() {
        if (stage === '3d' && beatsCtrl) {
            beatsCtrl.launchSalvo();
        } else {
            [[sw * 0.25, sh * 0.3], [sw * 0.5, sh * 0.22], [sw * 0.75, sh * 0.32]]
                .forEach(([x, y]) => burstSparks(x, y, 48, 1.15));
        }
        if (navigator.vibrate && !reducedMotion) {
            try { navigator.vibrate([25, 25, 40]); } catch (e) {}
        }
    }

    function drawSparks(dt, nowSec) {
        if (!sCtx) return;
        sCtx.clearRect(0, 0, sw, sh);
        if (phase !== 'playing' || stage === '3d') return;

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

        for (let i = sparks.length - 1; i >= 0; i--) {
            const s = sparks[i];
            if (!paused) {
                s.x += s.vx; s.y += s.vy;
                s.vx *= 0.968; s.vy = s.vy * 0.968 + 0.09;
                s.life -= dt * s.decay;
                if (s.life <= 0) { sparks.splice(i, 1); continue; }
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

    /* ---------------- STAGE SWITCHING: ACT I VIDEO <-> ACT II 3D BEAT SHOW ---------------- */
    function updateStageButtons() {
        const pack = I18N.getCopy();
        const in3d = stage === '3d';
        els.iconTo3d.hidden = in3d;
        els.iconToVideo.hidden = !in3d;
        els.btnMorph.hidden = !in3d;
        els.btnGyro.hidden = !in3d;
        const label = in3d ? pack.stageToVideoTitle : pack.stageTo3dTitle;
        els.btnStage.title = label;
        els.btnStage.setAttribute('aria-label', label);
    }

    function enter3DBeatShow(announce = true) {
        if (stage === '3d') return;
        stage = '3d';
        els.videoStage.classList.add('is-hidden');
        els.beatsCanvas.classList.remove('is-hidden');
        if (sCtx) sCtx.clearRect(0, 0, sw, sh);
        sparks.length = 0;
        try { els.video.pause(); } catch (e) {}
        if (beatsCtrl) {
            beatsCtrl.start();
            beatsCtrl.setPaused(paused);
        }
        updateStageButtons();
        if (announce) {
            showToast(I18N.getCopy().entering3dToast, 2.2);
        }
        els.tapHint.classList.remove('is-faded');
        hintTimer = 5.0;
    }

    function enterVideoIntro() {
        stage = 'video';
        els.beatsCanvas.classList.add('is-hidden');
        els.videoStage.classList.remove('is-hidden');
        if (beatsCtrl) beatsCtrl.stop();
        try {
            els.video.currentTime = 0;
            els.video.muted = muted;
            els.video.volume = videoVol;
            if (!paused) els.video.play().catch(() => {});
        } catch (e) {}
        updateStageButtons();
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
            [els.btnMorph, pack.morphTitle],
            [els.btnGyro, pack.gyroTitle],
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
        updateStageButtons();
        renderBlessing();
        renderLetter();
        renderShareDialog();
    }

    function sanitizeShareName(raw) {
        return String(raw || '')
            .trim()
            .replace(/[\u0000-\u001f\u007f<>]/g, '')
            .replace(/[,，。!！?？;；:：、\s]+$/g, '')
            .trim()
            .slice(0, 40);
    }

    function buildShareUrl() {
        const u = new URL(window.location.href);
        u.search = '';
        const name = sanitizeShareName(els.shareNameInput ? els.shareNameInput.value : '');
        if (name) u.searchParams.set('to', name);
        if (shareBgmChoice === 'inst') u.searchParams.set('bgm', 'inst');
        if (shareLangChoice === 'zh' || shareLangChoice === 'en') {
            u.searchParams.set('lang', shareLangChoice);
        }
        return u.toString();
    }

    function renderShareDialog() {
        if (!els.shareDialog) return;
        const pack = I18N.getCopy();
        const s = pack.share;
        els.shareBadge.textContent = s.dialogBadge;
        els.shareHeading.textContent = s.dialogHeading;
        els.shareNameLabel.textContent = s.nameLabel;
        els.shareNameInput.placeholder = s.namePlaceholder;
        els.shareBgmLabel.textContent = s.bgmLabel;
        els.shareBgmVocal.textContent = s.bgmVocalOpt;
        els.shareBgmInst.textContent = s.bgmInstOpt;
        els.shareLangLabel.textContent = s.langOptLabel;
        els.shareLangAuto.textContent = s.langAutoOpt;
        els.shareLangZh.textContent = s.langZhOpt;
        els.shareLangEn.textContent = s.langEnOpt;
        els.shareNowBtn.textContent = s.shareNowBtn;
        els.shareCopyBtn.textContent = s.copyUrlBtn;
        els.shareCloseBtn.title = pack.letter.closeBtn;
        els.shareCloseBtn.setAttribute('aria-label', pack.letter.closeBtn);

        document.querySelectorAll('[data-share-bgm]').forEach((btn) => {
            btn.classList.toggle('is-selected', btn.dataset.shareBgm === shareBgmChoice);
        });
        document.querySelectorAll('[data-share-lang]').forEach((btn) => {
            btn.classList.toggle('is-selected', btn.dataset.shareLang === shareLangChoice);
        });

        const name = sanitizeShareName(els.shareNameInput.value);
        const previewText = name
            ? pack.letter.recipientFormat.replace('{name}', name)
            : pack.letter.defaultRecipient;
        els.shareGreetingPreview.textContent = `${s.previewPrefix}${previewText}`;
        els.shareUrlPreview.textContent = buildShareUrl();
    }

    function openShareDialog() {
        shareBgmChoice = bgmMode;
        if (!els.shareNameInput.value && I18N.getRecipient()) {
            els.shareNameInput.value = I18N.getRecipient();
        }
        if (els.letterDialog.open) els.letterDialog.close();
        renderShareDialog();
        if (typeof els.shareDialog.showModal === 'function') {
            els.shareDialog.showModal();
        } else {
            els.shareDialog.setAttribute('open', '');
        }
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

    function startExperience(jumpTo3d = false) {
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
            els.bgm.currentTime = 0;
            els.bgm.volume = 0;
            els.bgm.muted = muted;
            if (beatsCtrl && beatsCtrl.unlockAudioFromGesture) {
                beatsCtrl.unlockAudioFromGesture();
            }
            els.bgm.play().catch(() => {});
        } catch (e) {}

        if (jumpTo3d || params.get('mode') === '3d') {
            enter3DBeatShow(false);
        } else {
            enterVideoIntro();
            burstSalvo();
        }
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
        if (wasPlaying) els.bgm.play().catch(() => {});
        updateBgmIcons();
        showToast(bgmMode === 'vocal' ? pack.bgmSwitchedVocal : pack.bgmSwitchedInst);
    }

    function shareGeneratedLink() {
        const pack = I18N.getCopy();
        const url = buildShareUrl();
        const name = sanitizeShareName(els.shareNameInput.value);
        const text = name
            ? pack.share.textNamed.replace('{name}', name)
            : pack.share.text;
        if (navigator.share) {
            navigator.share({ title: pack.share.title, text, url }).catch(() => {});
            return;
        }
        copyText(url);
    }

    function copyText(url) {
        const pack = I18N.getCopy();
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url)
                .then(() => showToast(pack.share.copiedToast))
                .catch(() => fallbackCopy(url));
        } else {
            fallbackCopy(url);
        }
    }

    function fallbackCopy(text) {
        const pack = I18N.getCopy();
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            const ok = document.execCommand('copy');
            document.body.removeChild(ta);
            showToast(ok ? pack.share.copiedToast : pack.share.copyFailToast);
        } catch (e) {
            showToast(pack.share.copyFailToast);
        }
    }

    function copyLink() {
        copyText(window.location.href);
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

        // KEY MAGIC: When the 14.6s movie intro finishes, crossfade seamlessly into live Music-Reactive 3D!
        els.video.addEventListener('ended', () => {
            if (phase === 'playing' && stage === 'video') {
                enter3DBeatShow(true);
            }
        });
    }

    function bindEvents() {
        els.gateEnterBtn.addEventListener('click', () => {
            if (phase !== 'ready') return;
            startExperience(false);
        });

        const onToggleLang = () => {
            I18N.toggleLang();
            applyCopy();
        };
        els.gateLangBtn.addEventListener('click', onToggleLang);
        els.btnLang.addEventListener('click', onToggleLang);

        els.btnBgm.addEventListener('click', switchBgm);

        els.btnStage.addEventListener('click', () => {
            if (stage === 'video') {
                enter3DBeatShow(true);
            } else {
                enterVideoIntro();
            }
        });

        els.btnMorph.addEventListener('click', () => {
            if (!beatsCtrl) return;
            formationIdx = (formationIdx + 1) % 3;
            beatsCtrl.setFormation(formationIdx);
            showToast(I18N.getCopy().morphNames[formationIdx], 1.8);
        });

        els.btnGyro.addEventListener('click', () => {
            if (!beatsCtrl) return;
            beatsCtrl.enableGyro().then((ok) => {
                const pack = I18N.getCopy();
                els.btnGyro.classList.toggle('is-active', ok);
                showToast(ok ? pack.gyroActiveToast : pack.gyroDeniedToast, 2.2);
            });
        });

        els.btnSound.addEventListener('click', () => {
            muted = !muted;
            els.bgm.muted = muted;
            els.video.muted = muted;
            if (!muted && phase === 'playing' && !paused) {
                els.bgm.play().catch(() => {});
                if (stage === 'video') els.video.play().catch(() => {});
            }
            updateSoundIcons();
        });

        els.btnPause.addEventListener('click', () => {
            paused = !paused;
            if (paused) {
                els.video.pause();
                els.bgm.pause();
            } else if (phase === 'playing') {
                if (stage === 'video') els.video.play().catch(() => {});
                if (!muted) els.bgm.play().catch(() => {});
            }
            if (beatsCtrl) beatsCtrl.setPaused(paused);
            updatePauseIcons();
        });

        els.btnSpark.addEventListener('click', () => {
            burstSalvo();
            showToast(I18N.getCopy().sparkToast, 1.8);
        });

        els.btnReplay.addEventListener('click', () => {
            startExperience(false);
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
            const bindOutsideClose = (dlg) => {
                let pressedOutside = false;
                const outside = (e) => {
                    const r = dlg.getBoundingClientRect();
                    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
                };
                dlg.addEventListener('pointerdown', (e) => { pressedOutside = outside(e); });
                dlg.addEventListener('pointerup', (e) => {
                    if (pressedOutside && outside(e)) dlg.close();
                });
            };
            bindOutsideClose(els.letterDialog);
            bindOutsideClose(els.shareDialog);
        }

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

        els.letterShareBtn.addEventListener('click', openShareDialog);
        els.letterCopyBtn.addEventListener('click', copyLink);
        els.btnShare.addEventListener('click', openShareDialog);

        // Personalized Share Dialog controls
        els.shareCloseBtn.addEventListener('click', () => els.shareDialog.close());
        els.shareNameInput.addEventListener('input', renderShareDialog);
        document.querySelectorAll('[data-share-bgm]').forEach((btn) => {
            btn.addEventListener('click', () => {
                shareBgmChoice = btn.dataset.shareBgm;
                renderShareDialog();
            });
        });
        document.querySelectorAll('[data-share-lang]').forEach((btn) => {
            btn.addEventListener('click', () => {
                shareLangChoice = btn.dataset.shareLang;
                renderShareDialog();
            });
        });
        els.shareNowBtn.addEventListener('click', shareGeneratedLink);
        els.shareCopyBtn.addEventListener('click', () => copyText(buildShareUrl()));

        // Tap / drag anywhere on stage -> interactive fireworks & 3D parallax!
        let dragging = false;
        let lastDrag = 0;
        els.sparkCanvas.addEventListener('pointerdown', (e) => {
            if (phase !== 'playing') return;
            dragging = true;
            if (beatsCtrl && beatsCtrl.resumeAudioContext) beatsCtrl.resumeAudioContext();
            if (stage === '3d' && beatsCtrl) {
                beatsCtrl.burstAtScreen(e.clientX, e.clientY);
            } else {
                burstSparks(e.clientX, e.clientY, 44, 1.05);
            }
            if (navigator.vibrate && !reducedMotion) {
                try { navigator.vibrate(14); } catch (err) {}
            }
        });
        window.addEventListener('pointermove', (e) => {
            if (beatsCtrl) {
                beatsCtrl.setPointerTilt(
                    (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1,
                    (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1
                );
            }
            if (!dragging || phase !== 'playing') return;
            const now = performance.now();
            if (now - lastDrag > 36) {
                lastDrag = now;
                if (stage === '3d' && beatsCtrl) {
                    beatsCtrl.trailAtScreen(e.clientX, e.clientY);
                } else {
                    burstSparks(e.clientX, e.clientY, 8, 0.52);
                }
            }
        }, { passive: true });
        window.addEventListener('pointerup', () => { dragging = false; });

        document.addEventListener('visibilitychange', () => {
            if (phase !== 'playing' || paused) return;
            if (document.hidden) {
                els.video.pause();
                els.bgm.pause();
                if (beatsCtrl) beatsCtrl.setPaused(true);
            } else {
                if (stage === 'video') els.video.play().catch(() => {});
                if (!muted) els.bgm.play().catch(() => {});
                if (beatsCtrl) beatsCtrl.setPaused(false);
                lastTick = performance.now();
            }
        });
    }

    function tick(now) {
        requestAnimationFrame(tick);
        const dt = Math.min((now - lastTick) / 1000, 0.05);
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

            if ((posterReady && videoReady && elapsed > 0.45) || elapsed >= 3.5) {
                markGateReady();
            }
            return;
        }

        if (phase === 'playing' && !paused && !muted && currentVol < targetVol) {
            currentVol = Math.min(targetVol, currentVol + dt * 0.65);
            try { els.bgm.volume = currentVol; } catch (e) {}
        }

        if (phase === 'playing' && !paused && hintTimer > 0) {
            hintTimer -= dt;
            if (hintTimer <= 0) els.tapHint.classList.add('is-faded');
        }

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

        if (stage === '3d' && beatsCtrl) {
            beatsCtrl.render(dt);
        } else {
            drawSparks(dt, now * 0.001);
        }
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
