/**
 * beats3d.js - Zero-CDN Music-Reactive 3D Festive Engine for New Year 2027 (v4 Polished)
 *
 * CRITICAL AUDIO SAFETY:
 *   - NEVER calls createMediaElementSource() on file:/// (opaque origin mutes audio!)
 *   - NEVER creates AudioContext outside a real user gesture (suspended context silences <audio>!)
 *   - Calls unlockAudioFromGesture() ONLY inside the Welcome Gate click handler on http:/https:.
 *   - Always falls back seamlessly to a lively 122 BPM music-synced beat clock if FFT isn't attached.
 */

window.NY2027_BEATS3D = (function () {
    const PALETTES = [
        ['#fffdf0', '#fde68a', '#f59e0b'], // Champagne Gold
        ['#fff1f2', '#fb7185', '#fbbf24'], // Festive Ruby-Gold
        ['#ecfeff', '#67e8f9', '#fde68a'], // Ice Cyan-Gold
        ['#fef3c7', '#fb923c', '#f43f5e'], // Celebration Sunset
        ['#f5f3ff', '#c4b5fd', '#fbbf24'], // Royal Lavender-Gold
        ['#ecfdf5', '#6ee7b7', '#fde68a']  // Jade Emerald-Gold
    ];

    function hexToRgb(hex) {
        const n = parseInt(hex.slice(1), 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }

    function makeSparkSprite(r, g, b, size = 32) {
        const c = document.createElement('canvas');
        c.width = size; c.height = size;
        const ctx = c.getContext('2d');
        const h = size / 2;
        const grad = ctx.createRadialGradient(h, h, 0, h, h, h);
        grad.addColorStop(0.0, 'rgba(255,255,255,1)');
        grad.addColorStop(0.28, `rgba(${r},${g},${b},0.9)`);
        grad.addColorStop(0.65, `rgba(${r},${g},${b},0.18)`);
        grad.addColorStop(1.0, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, size, size);
        return c;
    }

    function build2027Points(count) {
        const cw = 640, ch = 220;
        const c = document.createElement('canvas');
        c.width = cw; c.height = ch;
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, cw, ch);
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 4;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 176px "Iowan Old Style", "Palatino Linotype", Georgia, "Times New Roman", serif';
        ctx.strokeText('2027', cw / 2, ch / 2 + 8);

        const data = ctx.getImageData(0, 0, cw, ch).data;
        const hits = [];
        for (let y = 0; y < ch; y += 3) {
            for (let x = 0; x < cw; x += 3) {
                if (data[(y * cw + x) * 4 + 3] > 90) hits.push([x, y]);
            }
        }
        const scale = 10.6 / cw;
        const out = [];
        for (let i = 0; i < count; i++) {
            const p = hits.length ? hits[Math.floor(Math.random() * hits.length)] : [cw / 2, ch / 2];
            out.push({
                x: (p[0] - cw / 2) * scale,
                y: (ch / 2 - p[1]) * scale + 1.9,
                z: (Math.random() - 0.5) * 0.45,
                tint: i % 6 === 0 ? 2 : (i % 3 === 0 ? 0 : 1)
            });
        }
        return out;
    }

    function buildSpherePoints(count) {
        const out = [];
        const ga = Math.PI * (3 - Math.sqrt(5));
        for (let i = 0; i < count; i++) {
            if (i < count * 0.72) {
                const t = i / (count * 0.72);
                const y = 1 - t * 2;
                const r = Math.sqrt(Math.max(0, 1 - y * y));
                const ang = ga * i;
                const rad = 2.85;
                out.push({
                    x: Math.cos(ang) * r * rad,
                    y: y * rad + 1.9,
                    z: Math.sin(ang) * r * rad,
                    tint: i % 5 === 0 ? 2 : (i % 2 === 0 ? 0 : 1)
                });
            } else {
                const ang = Math.random() * Math.PI * 2;
                const rad = 4.15 + (Math.random() - 0.5) * 0.8;
                out.push({
                    x: Math.cos(ang) * rad,
                    y: 1.9 + (Math.random() - 0.5) * 0.25 + Math.sin(ang) * 0.45,
                    z: Math.sin(ang) * rad,
                    tint: 3
                });
            }
        }
        return out;
    }

    function buildCrownPoints(count) {
        const out = [];
        for (let i = 0; i < count; i++) {
            const u = (i / count) * Math.PI * 2 * 4;
            const v = (i * 11.3) % (Math.PI * 2);
            const major = 3.45 + Math.sin(u * 0.75) * 0.55;
            const minor = 0.58 + Math.cos(u * 1.5) * 0.2;
            out.push({
                x: (major + minor * Math.cos(v)) * Math.cos(u),
                y: minor * Math.sin(v) * 1.25 + Math.sin(u * 0.5) * 0.8 + 1.95,
                z: (major + minor * Math.cos(v)) * Math.sin(u),
                tint: i % 3 === 0 ? 3 : (i % 2 === 0 ? 0 : 1)
            });
        }
        return out;
    }

    function create(canvas, audioEl) {
        const ctx = canvas.getContext('2d');
        const reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '') || window.innerWidth < 768;

        const sprites = [
            makeSparkSprite(255, 250, 224, 32), // Warm Ivory
            makeSparkSprite(251, 191, 36, 32),  // Rich 24K Gold
            makeSparkSprite(251, 113, 133, 32), // Ruby Rose
            makeSparkSprite(103, 232, 249, 32)  // Starlight Cyan
        ];

        const count = reducedMotion ? 320 : (isMobile ? 480 : 680);
        const formations = [
            build2027Points(count),
            buildSpherePoints(count),
            buildCrownPoints(count)
        ];

        const particles = formations[0].map((p) => ({
            x: p.x + (Math.random() - 0.5) * 6,
            y: p.y + (Math.random() - 0.5) * 4,
            z: p.z + (Math.random() - 0.5) * 6,
            tint: p.tint,
            phase: Math.random() * Math.PI * 2
        }));

        const stars = [];
        for (let i = 0; i < (isMobile ? 85 : 140); i++) {
            stars.push({
                x: Math.random(),
                y: Math.random() * 0.68,
                r: 0.6 + Math.random() * 1.4,
                ph: Math.random() * Math.PI * 2,
                sp: 1.5 + Math.random() * 2.8,
                tint: i % 4 === 0 ? '#fde68a' : '#fffdf5'
            });
        }

        // Delicate rising golden firefly embers (crisp & tiny, zero blurry smudge blobs!)
        const embers = [];
        for (let i = 0; i < (isMobile ? 22 : 36); i++) {
            embers.push({
                x: Math.random(),
                y: Math.random() * 0.9,
                r: 1.2 + Math.random() * 2.2,
                vy: 0.025 + Math.random() * 0.045,
                ph: Math.random() * Math.PI * 2,
                tint: i % 3 === 0 ? '#fff7d6' : '#fbbf24'
            });
        }

        const sparks = [];
        const rockets = [];
        const shockwaves = [];
        const MAX_SPARKS = isMobile ? 650 : 1000;

        // Safe Web Audio FFT analyzer (ONLY attached inside user gesture on http/https!)
        let audioCtx = null;
        let analyser = null;
        let sourceNode = null;
        let freqData = null;
        let audioHooked = false;

        let bassEnergy = 0;
        let midEnergy = 0;
        let trebleEnergy = 0;
        let prevBass = 0;
        let beatPulse = 0;
        let beatCooldown = 0;
        let flashAlpha = 0;
        let flashColor = [253, 230, 138];

        let active = false;
        let paused = false;
        let formationIdx = 0;
        let width = 0, height = 0;
        let time = 0;
        let autoFireTimer = 0.25;

        const targetTilt = { x: 0, y: 0 };
        const curTilt = { x: 0, y: 0 };
        let gyroOn = false;

        function resize() {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        resize();
        window.addEventListener('resize', resize);

        /**
         * MUST be called inside a real user gesture (Welcome Gate button click).
         * Skips createMediaElementSource on file:// protocol so local preview NEVER goes silent!
         */
        function unlockAudioFromGesture() {
            if (audioHooked) {
                if (audioCtx && audioCtx.state === 'suspended') {
                    audioCtx.resume().catch(() => {});
                }
                return;
            }
            // On file:// protocol, createMediaElementSource outputs silence due to opaque origin CORS!
            const proto = window.location.protocol;
            if (proto !== 'http:' && proto !== 'https:') return;
            if (!audioEl) return;

            try {
                const AC = window.AudioContext || window.webkitAudioContext;
                if (!AC) return;
                audioCtx = new AC();
                if (audioCtx.state === 'suspended') {
                    audioCtx.resume().catch(() => {});
                }
                // Only hijack <audio> when AudioContext is healthy and will play immediately
                analyser = audioCtx.createAnalyser();
                analyser.fftSize = 256;
                analyser.smoothingTimeConstant = 0.78;
                sourceNode = audioCtx.createMediaElementSource(audioEl);
                sourceNode.connect(analyser);
                analyser.connect(audioCtx.destination);
                freqData = new Uint8Array(analyser.frequencyBinCount);
                audioHooked = true;
            } catch (e) {
                audioHooked = false;
            }
        }

        function resumeAudioContext() {
            if (audioCtx && audioCtx.state === 'suspended') {
                audioCtx.resume().catch(() => {});
            }
        }

        function onOrientation(e) {
            if (e.gamma === null || e.beta === null) return;
            gyroOn = true;
            targetTilt.x = Math.max(-1, Math.min(1, e.gamma / 30));
            targetTilt.y = Math.max(-1, Math.min(1, (e.beta - 45) / 28));
        }

        function enableGyro() {
            if (typeof DeviceOrientationEvent === 'undefined') return Promise.resolve(false);
            if (typeof DeviceOrientationEvent.requestPermission === 'function') {
                return DeviceOrientationEvent.requestPermission()
                    .then((s) => {
                        if (s === 'granted') {
                            window.addEventListener('deviceorientation', onOrientation, { passive: true });
                            return true;
                        }
                        return false;
                    })
                    .catch(() => false);
            }
            window.addEventListener('deviceorientation', onOrientation, { passive: true });
            return Promise.resolve(true);
        }

        function project(x, y, z, focal, cx, cy, camZ, yaw, pitch) {
            const cyaw = Math.cos(yaw), syaw = Math.sin(yaw);
            const rx = x * cyaw - z * syaw;
            let rz = x * syaw + z * cyaw;
            const cp = Math.cos(pitch), sp = Math.sin(pitch);
            const ry = (y - 1.5) * cp - rz * sp + 1.5;
            rz = (y - 1.5) * sp + rz * cp;

            const dz = camZ - rz;
            if (dz < 0.8) return null;
            const s = focal / dz;
            return { sx: cx + rx * s, sy: cy - (ry - 1.3) * s, s, dz };
        }

        function spawnBurst3D(x, y, z, type, power = 1.0) {
            const pal = PALETTES[Math.floor(Math.random() * PALETTES.length)];
            const types = ['chrysanthemum', 'willow', 'saturn', 'peony', 'heart'];
            const kind = type || types[Math.floor(Math.random() * types.length)];
            const n = Math.round((isMobile ? 68 : 96) * (reducedMotion ? 0.6 : 1.0));

            flashAlpha = Math.min(0.5, Math.max(flashAlpha, 0.34 * power));
            flashColor = hexToRgb(pal[1]);

            for (let i = 0; i < n; i++) {
                let vx, vy, vz, life = 1.55 + Math.random() * 0.5, grav = 2.6, drag = 0.962;
                let col = pal[i % pal.length];
                if (kind === 'heart') {
                    const t = (i / n) * Math.PI * 2;
                    const hx = 16 * Math.pow(Math.sin(t), 3);
                    const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
                    const sp = 0.25 * power;
                    vx = hx * sp; vy = hy * sp; vz = (Math.random() - 0.5) * 0.5;
                    col = i % 3 === 0 ? '#fff1f2' : '#fb7185';
                    life = 1.85; grav = 1.85;
                } else if (kind === 'saturn' && i < n * 0.45) {
                    const a = (i / (n * 0.45)) * Math.PI * 2;
                    const sp = (6.0 + Math.random() * 0.6) * power;
                    vx = Math.cos(a) * sp; vy = Math.sin(a) * 0.62 * sp; vz = Math.sin(a) * sp * 0.7;
                    col = pal[1];
                } else if (kind === 'willow') {
                    const u = Math.acos(2 * Math.random() - 1);
                    const v = Math.random() * Math.PI * 2;
                    const sp = (2.8 + Math.random() * 3.8) * power;
                    vx = Math.sin(u) * Math.cos(v) * sp;
                    vy = Math.cos(u) * sp + 0.9;
                    vz = Math.sin(u) * Math.sin(v) * sp;
                    col = i % 3 === 0 ? '#fffdf0' : '#fbbf24';
                    life = 2.1 + Math.random() * 0.5; grav = 2.95; drag = 0.948;
                } else {
                    const u = Math.acos(2 * Math.random() - 1);
                    const v = Math.random() * Math.PI * 2;
                    const sp = ((kind === 'peony' && i < n * 0.4) ? 2.6 : (4.8 + Math.random() * 2.1)) * power;
                    vx = Math.sin(u) * Math.cos(v) * sp;
                    vy = Math.cos(u) * sp;
                    vz = Math.sin(u) * Math.sin(v) * sp;
                }
                sparks.push({ x, y, z, px: x, py: y, pz: z, vx, vy, vz, life, maxLife: life, grav, drag, col });
            }
            while (sparks.length > MAX_SPARKS) sparks.shift();
        }

        function launchRocket3D(tx, ty, tz, type, power = 1.0) {
            const pal = PALETTES[Math.floor(Math.random() * PALETTES.length)];
            rockets.push({
                x: tx * 0.78, y: -2.4, z: tz,
                tx, ty, tz, t: 0, dur: 0.52 + Math.random() * 0.22,
                type, power, col: pal[1]
            });
        }

        function launchSalvo() {
            const span = width < 640 ? 4.8 : 7.8;
            const fan = [
                [-span, 5.4, -5.0, 'willow', 1.12],
                [-span * 0.48, 6.7, -4.5, 'saturn', 1.15],
                [0.0, 7.2, -4.0, 'chrysanthemum', 1.2],
                [span * 0.48, 6.7, -4.5, 'peony', 1.15],
                [span, 5.4, -5.0, 'willow', 1.12]
            ];
            fan.forEach((f, idx) => {
                rockets.push({
                    x: f[0] * 0.72, y: -2.6, z: f[2],
                    tx: f[0], ty: f[1], tz: f[2],
                    t: -idx * 0.09, dur: 0.56,
                    type: f[3], power: f[4], col: '#fde68a'
                });
            });
            shockwaves.push({ r: 1.0, life: 1.0, col: '#fde68a' });
        }

        function burstAtScreen(sx, sy) {
            const nx = (sx / Math.max(1, width)) * 2 - 1;
            const ny = 1 - (sy / Math.max(1, height)) * 2;
            const tx = nx * (width < 640 ? 5.6 : 9.2);
            const ty = Math.max(0.2, Math.min(7.8, ny * 5.0 + 2.5));
            spawnBurst3D(tx, ty, -3.5 - Math.random() * 2.0, Math.random() < 0.25 ? 'heart' : undefined, 1.08);
            shockwaves.push({ r: 0.9, life: 0.85, col: '#fbbf24' });
        }

        function trailAtScreen(sx, sy) {
            const nx = (sx / Math.max(1, width)) * 2 - 1;
            const ny = 1 - (sy / Math.max(1, height)) * 2;
            const x = nx * (width < 640 ? 5.2 : 8.8);
            const y = ny * 4.8 + 1.8;
            for (let k = 0; k < 3; k++) {
                sparks.push({
                    x, y, z: -2.5, px: x, py: y, pz: -2.5,
                    vx: (Math.random() - 0.5) * 1.1,
                    vy: 0.35 + Math.random() * 0.85,
                    vz: (Math.random() - 0.5) * 0.5,
                    life: 0.65, maxLife: 0.65, grav: 0.65, drag: 0.95,
                    col: k === 0 ? '#fffdf0' : '#fde68a'
                });
            }
        }

        function updateAudioMetrics(dt) {
            let usedLive = false;
            if (analyser && freqData && audioCtx && audioCtx.state === 'running' && audioEl && !audioEl.paused && !audioEl.muted) {
                analyser.getByteFrequencyData(freqData);
                let bSum = 0, mSum = 0, tSum = 0;
                for (let i = 0; i < 10; i++) bSum += freqData[i];
                for (let i = 10; i < 42; i++) mSum += freqData[i];
                for (let i = 42; i < 96; i++) tSum += freqData[i];
                const rawB = bSum / (10 * 255);
                const rawM = mSum / (32 * 255);
                const rawT = tSum / (54 * 255);
                if (rawB + rawM + rawT > 0.025) {
                    usedLive = true;
                    bassEnergy += (rawB - bassEnergy) * Math.min(1, dt * 16);
                    midEnergy += (rawM - midEnergy) * Math.min(1, dt * 12);
                    trebleEnergy += (rawT - trebleEnergy) * Math.min(1, dt * 14);
                }
            }

            if (!usedLive) {
                // Smooth 122 BPM celebratory clock locked to audio.currentTime when playing!
                const tRef = (audioEl && !audioEl.paused && audioEl.currentTime > 0) ? audioEl.currentTime : time;
                const beatPos = (tRef * (122 / 60)) % 1;
                const kick = Math.pow(Math.max(0, 1 - beatPos * 2.8), 2.1);
                bassEnergy = 0.24 + kick * 0.68;
                midEnergy = 0.26 + 0.22 * Math.pow(Math.sin(tRef * 3.1), 2);
                trebleEnergy = 0.2 + 0.18 * Math.abs(Math.sin(tRef * 6.2));
            }

            beatCooldown = Math.max(0, beatCooldown - dt);
            const deltaBass = bassEnergy - prevBass;
            prevBass = bassEnergy;
            if (deltaBass > 0.085 && bassEnergy > 0.56 && beatCooldown <= 0) {
                beatPulse = 1.0;
                beatCooldown = 0.42;
                if (active && !paused) {
                    shockwaves.push({ r: 1.5, life: 0.85, col: Math.random() < 0.35 ? '#fb7185' : '#fde68a' });
                    if (Math.random() < 0.72) {
                        launchRocket3D(
                            (Math.random() - 0.5) * (width < 640 ? 9.2 : 15),
                            4.5 + Math.random() * 3.5,
                            -4.5 - Math.random() * 4.5,
                            undefined,
                            0.95 + bassEnergy * 0.35
                        );
                    }
                }
            }
            beatPulse *= Math.pow(0.06, dt);
        }

        function setFormation(idx) {
            formationIdx = ((idx % formations.length) + formations.length) % formations.length;
            shockwaves.push({ r: 1.1, life: 1.0, col: formationIdx === 1 ? '#67e8f9' : '#fde68a' });
            return formationIdx;
        }

        function render(dt) {
            if (!ctx || !active) return;
            if (!paused) {
                time += dt;
                updateAudioMetrics(dt);
            }

            // 1. Rich Festive Midnight-Sapphire -> Warm Ruby-Amber Horizon Backdrop
            const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
            bgGrad.addColorStop(0.0, '#070a1c');
            bgGrad.addColorStop(0.42, '#161130');
            bgGrad.addColorStop(0.65, '#421928');
            bgGrad.addColorStop(0.71, '#6b2c20');
            bgGrad.addColorStop(0.74, '#1b0c18');
            bgGrad.addColorStop(1.0, '#09050e');
            ctx.fillStyle = bgGrad;
            ctx.fillRect(0, 0, width, height);

            const horizonY = height * 0.71;
            const pulseGlow = 0.24 + bassEnergy * 0.26 + flashAlpha * 0.48;
            const hGlow = ctx.createRadialGradient(width * 0.5, horizonY, 20, width * 0.5, horizonY, width * 0.76);
            hGlow.addColorStop(0, `rgba(${flashColor[0]},${flashColor[1]},${flashColor[2]},${pulseGlow})`);
            hGlow.addColorStop(0.45, `rgba(245,158,11,${0.12 + midEnergy * 0.14})`);
            hGlow.addColorStop(1, 'rgba(20,10,30,0)');
            ctx.fillStyle = hGlow;
            ctx.fillRect(0, 0, width, height);
            flashAlpha *= Math.pow(0.08, dt);

            // 2. Twinkling Starfield
            for (let i = 0; i < stars.length; i++) {
                const st = stars[i];
                const tw = 0.4 + 0.6 * Math.sin(time * st.sp + st.ph) + trebleEnergy * 0.25;
                ctx.globalAlpha = Math.min(1, tw * 0.85);
                ctx.fillStyle = st.tint;
                ctx.beginPath();
                ctx.arc(st.x * width, st.y * height, st.r, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;

            // Camera framing (auto-fits full "2027" width cleanly on narrow phones!)
            const aspect = width / Math.max(1, height);
            const camZ = aspect < 0.7 ? (15.5 + (0.7 - aspect) * 28) : 13.6;
            const focal = Math.min(width, height) * (aspect < 0.7 ? 1.55 : 1.05);
            const cx = width * 0.5;
            const cy = height * 0.46;

            curTilt.x += (targetTilt.x - curTilt.x) * Math.min(1, dt * 3.5);
            curTilt.y += (targetTilt.y - curTilt.y) * Math.min(1, dt * 3.5);
            const yaw = curTilt.x * 0.26 + Math.sin(time * 0.4) * (formationIdx === 0 ? 0.08 : 0.42);
            const pitch = -curTilt.y * 0.15 + 0.03;

            // 3. Delicate rising golden firefly embers (clean, never muddy!)
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            for (let i = 0; i < embers.length; i++) {
                const e = embers[i];
                if (!paused) {
                    e.y -= e.vy * dt * (1 + bassEnergy * 0.5);
                    if (e.y < -0.05) { e.y = 0.95; e.x = Math.random(); }
                }
                const ex = e.x * width + Math.sin(time * 1.4 + e.ph) * 14;
                const ey = e.y * height;
                const a = 0.35 + 0.45 * Math.abs(Math.sin(time * 2.5 + e.ph));
                ctx.globalAlpha = a;
                ctx.fillStyle = e.tint;
                ctx.beginPath();
                ctx.arc(ex, ey, e.r, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
            ctx.restore();

            // 4. Auto fireworks & Streaking Comet Tails (MUCH sharper & more realistic than plain dots!)
            if (!paused) {
                autoFireTimer -= dt;
                if (autoFireTimer <= 0) {
                    const bursts = Math.random() < 0.32 ? 2 : 1;
                    for (let k = 0; k < bursts; k++) {
                        launchRocket3D(
                            (Math.random() - 0.5) * (width < 640 ? 9.5 : 16),
                            4.5 + Math.random() * 3.8,
                            -4.5 - Math.random() * 4.5,
                            undefined,
                            0.95 + Math.random() * 0.3
                        );
                    }
                    autoFireTimer = (reducedMotion ? 2.2 : 1.0) + Math.random() * 0.85;
                }

                for (let i = rockets.length - 1; i >= 0; i--) {
                    const r = rockets[i];
                    r.t += dt;
                    if (r.t < 0) continue;
                    const p = Math.min(1, r.t / r.dur);
                    const ease = 1 - Math.pow(1 - p, 2.2);
                    const rx = r.x + (r.tx - r.x) * p;
                    const ry = -2.6 + (r.ty + 2.6) * ease;
                    sparks.push({
                        x: rx, y: ry, z: r.z,
                        px: rx - (r.tx - r.x) * 0.03, py: ry - 0.38, pz: r.z,
                        vx: 0, vy: -0.4, vz: 0,
                        life: 0.32, maxLife: 0.32, grav: 0.3, drag: 0.94, col: '#fff7d6'
                    });
                    if (p >= 1) {
                        spawnBurst3D(r.tx, r.ty, r.tz, r.type, r.power);
                        rockets.splice(i, 1);
                    }
                }
            }

            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            ctx.lineCap = 'round';
            for (let i = sparks.length - 1; i >= 0; i--) {
                const s = sparks[i];
                if (!paused) {
                    s.life -= dt;
                    if (s.life <= 0) { sparks.splice(i, 1); continue; }
                    s.px = s.x; s.py = s.y; s.pz = s.z;
                    const d = Math.pow(s.drag, dt * 60);
                    s.vx *= d;
                    s.vy = s.vy * d - s.grav * dt;
                    s.vz *= d;
                    s.x += s.vx * dt;
                    s.y += s.vy * dt;
                    s.z += s.vz * dt;
                }
                const ratio = Math.max(0, s.life / s.maxLife);
                const p1 = project(s.px, s.py, s.pz, focal, cx, cy, camZ, yaw, pitch);
                const p2 = project(s.x, s.y, s.z, focal, cx, cy, camZ, yaw, pitch);
                if (!p1 || !p2) continue;

                const alpha = Math.pow(ratio, 1.15);
                ctx.globalAlpha = alpha;
                ctx.strokeStyle = s.col;
                ctx.lineWidth = Math.max(1.2, Math.min(3.4, p2.s * 0.068 * (0.4 + ratio * 0.6)));
                ctx.beginPath();
                ctx.moveTo(p1.sx, p1.sy);
                ctx.lineTo(p2.sx, p2.sy);
                ctx.stroke();

                // Bright tip glint
                ctx.fillStyle = '#fffdf5';
                ctx.beginPath();
                ctx.arc(p2.sx, p2.sy, Math.max(0.9, ctx.lineWidth * 0.55), 0, Math.PI * 2);
                ctx.fill();

                // Subtle shimmering reflection streak on water
                const reflY = horizonY + Math.max(6, (horizonY - p2.sy) * 0.34);
                if (reflY < height && p2.sy < horizonY) {
                    ctx.globalAlpha = alpha * 0.2;
                    ctx.fillStyle = s.col;
                    ctx.fillRect(p2.sx - 6, reflY, 12, 2);
                }
            }
            ctx.globalAlpha = 1;
            ctx.restore();

            // 5. Shimmering Equalizer Bars Cleanly Along the HORIZON (NEVER cutting across "2027"!)
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            const bars = isMobile ? 36 : 56;
            const barZoneW = Math.min(width * 0.9, 900);
            const startX = (width - barZoneW) * 0.5;
            const stepX = barZoneW / bars;
            for (let b = 0; b < bars; b++) {
                const distCenter = 1 - Math.abs((b / (bars - 1)) * 2 - 1);
                const bin = (freqData && audioCtx && audioCtx.state === 'running')
                    ? (freqData[Math.floor((b / bars) * 68)] / 255)
                    : (0.18 + 0.55 * Math.abs(Math.sin(time * 4.8 + b * 0.42)) * (0.5 + bassEnergy * 0.8));
                const barH = (6 + bin * (isMobile ? 48 : 68) + beatPulse * 14) * (0.4 + 0.6 * distCenter);
                const bx = startX + b * stepX + stepX * 0.5;
                const g = ctx.createLinearGradient(0, horizonY - barH, 0, horizonY + barH * 0.48);
                g.addColorStop(0, b % 5 === 0 ? 'rgba(251, 113, 133, 0.88)' : 'rgba(255, 248, 210, 0.9)');
                g.addColorStop(0.65, 'rgba(245, 179, 44, 0.72)');
                g.addColorStop(1, 'rgba(245, 158, 11, 0.0)');
                ctx.fillStyle = g;
                const bw = Math.max(2.2, stepX * 0.44);
                ctx.fillRect(bx - bw * 0.5, horizonY - barH, bw, barH * 1.48);
            }
            ctx.restore();

            // 6. Sculptural Metallic Gold "2027" Core (crisp, luxury, NEVER fuzzy blobs!)
            const scaleBeat = 1.0 + beatPulse * 0.09 + bassEnergy * 0.04;
            if (formationIdx === 0) {
                const centerProj = project(0, 1.9, 0, focal, cx, cy, camZ, yaw, pitch);
                if (centerProj) {
                    const fontSize = Math.round(Math.max(58, Math.min(200, centerProj.s * 3.15 * scaleBeat)));
                    ctx.save();
                    ctx.translate(centerProj.sx, centerProj.sy);
                    ctx.font = `900 ${fontSize}px "Iowan Old Style", "Palatino Linotype", Georgia, "Times New Roman", serif`;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';

                    // Warm golden halo glow
                    ctx.shadowColor = `rgba(245, 158, 11, ${(0.55 + beatPulse * 0.4).toFixed(2)})`;
                    ctx.shadowBlur = 24 + beatPulse * 18;

                    const goldGrad = ctx.createLinearGradient(0, -fontSize * 0.5, 0, fontSize * 0.5);
                    goldGrad.addColorStop(0.0, '#fffdf0');
                    goldGrad.addColorStop(0.32, '#fde68a');
                    goldGrad.addColorStop(0.58, '#d99b26');
                    goldGrad.addColorStop(0.85, '#fef3c7');
                    goldGrad.addColorStop(1.0, '#b47412');
                    ctx.fillStyle = goldGrad;
                    ctx.fillText('2027', 0, 0);

                    // Crisp ivory rim highlight
                    ctx.shadowBlur = 0;
                    ctx.lineWidth = Math.max(1.2, fontSize * 0.015);
                    ctx.strokeStyle = 'rgba(255, 252, 232, 0.72)';
                    ctx.strokeText('2027', 0, 0);
                    ctx.restore();
                }
            }

            // 7. Delicate Rim Sparkle Particles (morphing between "2027" outline, Globe, and Crown!)
            const target = formations[formationIdx];
            const lerp = 1 - Math.exp(-4.4 * dt);
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            for (let i = 0; i < particles.length; i++) {
                const pt = particles[i];
                const tg = target[i];
                if (!paused) {
                    pt.x += (tg.x - pt.x) * lerp;
                    pt.y += (tg.y - pt.y) * lerp;
                    pt.z += (tg.z - pt.z) * lerp;
                }
                const px = pt.x * scaleBeat;
                const py = 1.9 + (pt.y - 1.9) * scaleBeat + Math.sin(time * 2.6 + pt.phase) * (0.03 + midEnergy * 0.08);
                const pz = pt.z * scaleBeat;
                const pr = project(px, py, pz, focal, cx, cy, camZ, yaw, pitch);
                if (!pr) continue;

                const tw = 0.5 + 0.5 * Math.sin(time * 5.2 + pt.phase + pt.x);
                const sz = formationIdx === 0
                    ? Math.max(4, Math.min(13, pr.s * 0.14 * (0.65 + tw * 0.55)))
                    : Math.max(6, Math.min(20, pr.s * 0.22 * (0.75 + beatPulse * 0.35)));
                ctx.globalAlpha = formationIdx === 0 ? (0.42 + tw * 0.5) : (0.72 + tw * 0.28);
                ctx.drawImage(sprites[pt.tint], pr.sx - sz * 0.5, pr.sy - sz * 0.5, sz, sz);
            }
            ctx.globalAlpha = 1;
            ctx.restore();

            // 8. Expanding shockwave rings
            for (let i = shockwaves.length - 1; i >= 0; i--) {
                const sw = shockwaves[i];
                if (!paused) {
                    sw.r += dt * 7.2;
                    sw.life -= dt * 1.15;
                    if (sw.life <= 0) { shockwaves.splice(i, 1); continue; }
                }
                ctx.save();
                ctx.globalAlpha = Math.max(0, sw.life * 0.42);
                ctx.strokeStyle = sw.col;
                ctx.lineWidth = 1.8;
                ctx.beginPath();
                ctx.ellipse(cx, cy - 12, sw.r * (focal * 0.075), sw.r * (focal * 0.042), 0, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
            }
        }

        return {
            unlockAudioFromGesture,
            resumeAudioContext,
            start() {
                active = true;
                resumeAudioContext();
                launchSalvo();
            },
            stop() {
                active = false;
            },
            render,
            setPaused(p) {
                paused = !!p;
            },
            setFormation,
            launchSalvo,
            burstAtScreen,
            trailAtScreen,
            enableGyro,
            setPointerTilt(nx, ny) {
                if (!gyroOn) {
                    targetTilt.x = nx;
                    targetTilt.y = ny;
                }
            },
            destroy() {
                window.removeEventListener('resize', resize);
                window.removeEventListener('deviceorientation', onOrientation);
            }
        };
    }

    return { create };
})();
