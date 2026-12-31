/**
 * beats3d.js - Zero-CDN Auto-Cycling 18-Formation 3D Drone Light Show + Music-Reactive Fireworks
 * Cycle: 5.0 seconds per sculpture (90s unique showcase across India, Taiwan, China & Global icons — zero political/flag/map content!)
 *
 * 18 Unmistakable Silhouettes:
 *   0: 2027 Monument        6: Heart (Beating)      12: Rocket (Liftoff)
 *   1: Taj Mahal            7: Sky Lantern          13: Butterfly (Flapping)
 *   2: Taipei 101           8: Champagne Toast      14: Hot Air Balloon
 *   3: Oriental Pearl Tower 9: Royal Crown          15: Cut Diamond
 *   4: Blooming Lotus      10: Crescent & Star      16: Music Notes
 *   5: Saturn Planet       11: 3D Five-Point Star   17: Earth Meridian Globe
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

    const CYCLE_SECONDS = 5.0;
    const CENTER_Y = 2.55;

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
        grad.addColorStop(0.28, `rgba(${r},${g},${b},0.92)`);
        grad.addColorStop(0.65, `rgba(${r},${g},${b},0.2)`);
        grad.addColorStop(1.0, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, size, size);
        return c;
    }

    function sampleCanvasShape(drawFn, count, worldW, zSpread, tintFn) {
        const cw = 560, ch = 340;
        const c = document.createElement('canvas');
        c.width = cw; c.height = ch;
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, cw, ch);
        drawFn(ctx, cw, ch);

        const data = ctx.getImageData(0, 0, cw, ch).data;
        const hits = [];
        for (let y = 0; y < ch; y += 3) {
            for (let x = 0; x < cw; x += 3) {
                if (data[(y * cw + x) * 4 + 3] > 95) hits.push([x, y]);
            }
        }
        const scale = worldW / cw;
        const out = [];
        for (let i = 0; i < count; i++) {
            const p = hits.length ? hits[Math.floor(Math.random() * hits.length)] : [cw / 2, ch / 2];
            const x = (p[0] - cw / 2) * scale;
            const y = (ch / 2 - p[1]) * scale + CENTER_Y;
            const z = (Math.random() - 0.5) * zSpread;
            out.push({ x, y, z, tint: tintFn ? tintFn(x, y, i) : (i % 6 === 0 ? 2 : (i % 3 === 0 ? 0 : 1)) });
        }
        return out;
    }

    // 0: "2027" Monument outline (backed by crisp 24K gold typography)
    function build2027(count) {
        return sampleCanvasShape((ctx, cw, ch) => {
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 4.5;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = '900 174px "Iowan Old Style", "Palatino Linotype", Georgia, serif';
            ctx.strokeText('2027', cw / 2, ch / 2 + 6);
        }, count, 10.6, 0.45);
    }

    // 1: Taj Mahal (India — iconic onion dome, central arch, twin minarets)
    function buildTajMahal(count) {
        return sampleCanvasShape((ctx, cw, ch) => {
            const cx = cw / 2, base = ch / 2 + 96;
            ctx.strokeStyle = '#fff';
            ctx.fillStyle = '#fff';
            ctx.lineWidth = 6;
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';

            // Plinth / base terrace
            ctx.beginPath();
            ctx.moveTo(cx - 190, base);
            ctx.lineTo(cx + 190, base);
            ctx.moveTo(cx - 172, base - 16);
            ctx.lineTo(cx + 172, base - 16);
            ctx.stroke();

            // Main mausoleum block
            ctx.strokeRect(cx - 86, base - 98, 172, 82);

            // Central grand pointed arch (Iwan)
            ctx.beginPath();
            ctx.moveTo(cx - 28, base - 16);
            ctx.lineTo(cx - 28, base - 58);
            ctx.quadraticCurveTo(cx - 24, base - 82, cx, base - 92);
            ctx.quadraticCurveTo(cx + 24, base - 82, cx + 28, base - 58);
            ctx.lineTo(cx + 28, base - 16);
            ctx.stroke();

            // Side niches
            [-60, 60].forEach((ox) => {
                ctx.beginPath();
                ctx.arc(cx + ox, base - 64, 10, Math.PI, 0);
                ctx.moveTo(cx + ox - 10, base - 64); ctx.lineTo(cx + ox - 10, base - 32);
                ctx.moveTo(cx + ox + 10, base - 64); ctx.lineTo(cx + ox + 10, base - 32);
                ctx.stroke();
            });

            // Iconic central onion dome + finial spire
            ctx.beginPath();
            ctx.moveTo(cx - 46, base - 98);
            ctx.bezierCurveTo(cx - 64, base - 148, cx - 28, base - 184, cx, base - 202);
            ctx.bezierCurveTo(cx + 28, base - 184, cx + 64, base - 148, cx + 46, base - 98);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(cx, base - 202);
            ctx.lineTo(cx, base - 228);
            ctx.stroke();

            // Side small chhatri domes
            [-66, 66].forEach((ox) => {
                ctx.beginPath();
                ctx.moveTo(cx + ox - 18, base - 98);
                ctx.bezierCurveTo(cx + ox - 24, base - 122, cx + ox - 10, base - 134, cx + ox, base - 142);
                ctx.bezierCurveTo(cx + ox + 10, base - 134, cx + ox + 24, base - 122, cx + ox + 18, base - 98);
                ctx.stroke();
            });

            // Outer & inner minarets
            [[-158, 134], [-116, 118], [116, 118], [158, 134]].forEach(([ox, h]) => {
                ctx.beginPath();
                ctx.moveTo(cx + ox - 6, base - 16);
                ctx.lineTo(cx + ox - 3.5, base - h);
                ctx.moveTo(cx + ox + 6, base - 16);
                ctx.lineTo(cx + ox + 3.5, base - h);
                // Minaret balcony cap
                ctx.moveTo(cx + ox - 8, base - h);
                ctx.lineTo(cx + ox + 8, base - h);
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(cx + ox, base - h - 10, 6, Math.PI, 0);
                ctx.stroke();
            });
        }, count, 9.8, 0.55, (x, y) => (y > CENTER_Y + 1.1 ? 0 : (Math.abs(x) > 2.2 ? 1 : 2)));
    }

    // 2: Taipei 101 (Taiwan — iconic stacked bamboo-box tiers & tall spire)
    function buildTaipei101(count) {
        return sampleCanvasShape((ctx, cw, ch) => {
            const cx = cw / 2, base = ch / 2 + 122;
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 5.5;
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';

            // Base trapezoid podium
            ctx.beginPath();
            ctx.moveTo(cx - 48, base);
            ctx.lineTo(cx - 32, base - 58);
            ctx.lineTo(cx + 32, base - 58);
            ctx.lineTo(cx + 48, base);
            ctx.closePath();
            ctx.stroke();

            // 6 iconic outward-flaring bamboo pagoda segments
            const tiers = 6;
            const segH = 26;
            for (let t = 0; t < tiers; t++) {
                const yBot = base - 58 - t * segH;
                const yTop = yBot - segH;
                const wBot = 28 - t * 1.1;
                const wTop = 38 - t * 1.1;
                ctx.beginPath();
                ctx.moveTo(cx - wBot, yBot);
                ctx.lineTo(cx - wTop, yTop);
                ctx.lineTo(cx + wTop, yTop);
                ctx.lineTo(cx + wBot, yBot);
                ctx.closePath();
                ctx.stroke();
            }

            // Crown collar & towering antenna spire
            const topY = base - 58 - tiers * segH;
            ctx.beginPath();
            ctx.moveTo(cx - 22, topY);
            ctx.lineTo(cx - 16, topY - 18);
            ctx.lineTo(cx + 16, topY - 18);
            ctx.lineTo(cx + 22, topY);
            ctx.stroke();
            ctx.lineWidth = 6.5;
            ctx.beginPath();
            ctx.moveTo(cx, topY - 18);
            ctx.lineTo(cx, topY - 68);
            ctx.stroke();

            // Subtle celebratory firework bursts flanking the tower
            [[-84, -82], [84, -96]].forEach(([ox, oy]) => {
                ctx.lineWidth = 3.5;
                for (let k = 0; k < 8; k++) {
                    const a = (k / 8) * Math.PI * 2;
                    ctx.beginPath();
                    ctx.moveTo(cx + ox + Math.cos(a) * 6, ch / 2 + oy + Math.sin(a) * 6);
                    ctx.lineTo(cx + ox + Math.cos(a) * 24, ch / 2 + oy + Math.sin(a) * 24);
                    ctx.stroke();
                }
            });
        }, count, 9.6, 0.5, (x, y) => (Math.abs(x) > 1.2 ? 2 : (y > CENTER_Y + 1.5 ? 0 : 3)));
    }

    // 3: Oriental Pearl Tower (China — iconic twin glowing spheres & tripod legs)
    function buildOrientalPearl(count) {
        return sampleCanvasShape((ctx, cw, ch) => {
            const cx = cw / 2, base = ch / 2 + 124;
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 6;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';

            // Ground terrace
            ctx.beginPath();
            ctx.moveTo(cx - 110, base);
            ctx.lineTo(cx + 110, base);
            ctx.stroke();

            // Slanted tripod legs
            ctx.beginPath();
            ctx.moveTo(cx - 72, base);
            ctx.lineTo(cx - 24, base - 76);
            ctx.moveTo(cx + 72, base);
            ctx.lineTo(cx + 24, base - 76);
            // Center vertical columns
            ctx.moveTo(cx - 12, base);
            ctx.lineTo(cx - 12, base - 166);
            ctx.moveTo(cx + 12, base);
            ctx.lineTo(cx + 12, base - 166);
            ctx.stroke();

            // Lower large pearl sphere
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.arc(cx, base - 72, 34, 0, Math.PI * 2);
            ctx.stroke();

            // Upper pearl sphere
            ctx.beginPath();
            ctx.arc(cx, base - 164, 24, 0, Math.PI * 2);
            ctx.stroke();

            // Top mini pearl + tall antenna spire
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(cx, base - 188);
            ctx.lineTo(cx, base - 252);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx, base - 214, 11, 0, Math.PI * 2);
            ctx.stroke();
        }, count, 9.6, 0.55, (x, y) => (y > CENTER_Y + 0.6 ? 2 : (Math.abs(x) < 0.7 ? 1 : 3)));
    }

    // 4: Blooming Lotus (universal India / Taiwan / China harmony symbol)
    function buildLotus(count) {
        return sampleCanvasShape((ctx, cw, ch) => {
            const cx = cw / 2, cy = ch / 2 + 48;
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 6.5;
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';

            function petal(angle, len, w) {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(angle);
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.quadraticCurveTo(-w, -len * 0.55, 0, -len);
                ctx.quadraticCurveTo(w, -len * 0.55, 0, 0);
                ctx.stroke();
                ctx.restore();
            }

            // Layered symmetrical bloom
            petal(0, 152, 46);
            petal(-0.46, 142, 42);
            petal(0.46, 142, 42);
            petal(-0.92, 128, 36);
            petal(0.92, 128, 36);
            petal(-1.32, 108, 28);
            petal(1.32, 108, 28);

            // Water surface cradle below
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(cx - 125, cy + 20);
            ctx.quadraticCurveTo(cx, cy + 44, cx + 125, cy + 20);
            ctx.stroke();
        }, count, 9.4, 0.5, (x, y) => (y < CENTER_Y - 0.5 ? 3 : (Math.abs(x) < 1.2 ? 0 : 2)));
    }

    // 5: Tilted 3D Ringed Saturn Planet
    function buildSaturn(count) {
        const out = [];
        const ga = Math.PI * (3 - Math.sqrt(5));
        const tilt = 0.42;
        const ct = Math.cos(tilt), st = Math.sin(tilt);
        for (let i = 0; i < count; i++) {
            if (i < count * 0.56) {
                const t = i / (count * 0.56);
                const y = 1 - t * 2;
                const r = Math.sqrt(Math.max(0, 1 - y * y));
                const ang = ga * i;
                const rad = 2.15;
                out.push({ x: Math.cos(ang) * r * rad, y: y * rad + CENTER_Y, z: Math.sin(ang) * r * rad, tint: i % 4 === 0 ? 0 : 1 });
            } else {
                const ang = (i / (count * 0.44)) * Math.PI * 2 * 3;
                const rad = 3.15 + (i % 3) * 0.52;
                const rx = Math.cos(ang) * rad;
                const rz = Math.sin(ang) * rad;
                out.push({ x: rx * ct, y: -rx * st + CENTER_Y, z: rz, tint: i % 2 === 0 ? 3 : 2 });
            }
        }
        return out;
    }

    // 6: 3D Volumetric Beating Heart
    function buildHeart(count) {
        const out = [];
        for (let i = 0; i < count; i++) {
            const t = (i / count) * Math.PI * 2;
            const ringScale = 0.88 + (i % 4 === 0 ? 0.12 : (Math.random() - 0.5) * 0.24);
            const hx = 16 * Math.pow(Math.sin(t), 3);
            const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
            const scale = 0.185 * ringScale;
            out.push({
                x: hx * scale,
                y: hy * scale + CENTER_Y + 0.15,
                z: (Math.random() - 0.5) * 1.1,
                tint: i % 3 === 0 ? 0 : 2
            });
        }
        return out;
    }

    // 7: Wishing Sky Lantern (Pingxi Taiwan / Lunar Lantern / Diwali common warmth!)
    function buildSkyLantern(count) {
        return sampleCanvasShape((ctx, cw, ch) => {
            const cx = cw / 2, cy = ch / 2 - 6;
            ctx.strokeStyle = '#fff';
            ctx.fillStyle = '#fff';
            ctx.lineWidth = 7.5;
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';

            // Iconic rounded sky lantern body
            ctx.beginPath();
            ctx.moveTo(cx - 56, cy - 88);
            ctx.quadraticCurveTo(cx, cy - 118, cx + 56, cy - 88);
            ctx.bezierCurveTo(cx + 96, cy - 30, cx + 82, cy + 38, cx + 44, cy + 78);
            ctx.lineTo(cx - 44, cy + 78);
            ctx.bezierCurveTo(cx - 82, cy + 38, cx - 96, cy - 30, cx - 56, cy - 88);
            ctx.stroke();

            // Vertical paper ribs
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(cx - 24, cy - 96);
            ctx.quadraticCurveTo(cx - 34, cy - 12, cx - 18, cy + 78);
            ctx.moveTo(cx + 24, cy - 96);
            ctx.quadraticCurveTo(cx + 34, cy - 12, cx + 18, cy + 78);
            ctx.stroke();

            // Glowing inner flame core
            ctx.beginPath();
            ctx.arc(cx, cy + 40, 15, 0, Math.PI * 2);
            ctx.fill();

            // Bottom rim & hanging tassels
            ctx.lineWidth = 5.5;
            ctx.beginPath();
            ctx.moveTo(cx - 44, cy + 78);
            ctx.lineTo(cx + 44, cy + 78);
            ctx.moveTo(cx, cy + 78);
            ctx.lineTo(cx, cy + 124);
            ctx.moveTo(cx - 24, cy + 78);
            ctx.lineTo(cx - 28, cy + 112);
            ctx.moveTo(cx + 24, cy + 78);
            ctx.lineTo(cx + 28, cy + 112);
            ctx.stroke();
        }, count, 9.0, 0.55, (x, y) => (Math.abs(x) < 0.7 && y < CENTER_Y - 0.3 && y > CENTER_Y - 1.3 ? 0 : (y < CENTER_Y - 1.0 ? 2 : 1)));
    }

    // 8: Clinking Champagne Glasses
    function buildChampagne(count) {
        return sampleCanvasShape((ctx, cw, ch) => {
            ctx.strokeStyle = '#fff';
            ctx.fillStyle = '#fff';
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';

            function glass(cx, cy, tilt) {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(tilt);
                ctx.lineWidth = 7;
                ctx.beginPath();
                ctx.moveTo(-26, -72); ctx.lineTo(26, -72);
                ctx.lineTo(20, 4); ctx.quadraticCurveTo(0, 26, -20, 4);
                ctx.closePath();
                ctx.stroke();
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(-22, -30); ctx.lineTo(22, -30);
                ctx.stroke();
                ctx.lineWidth = 6.5;
                ctx.beginPath();
                ctx.moveTo(0, 18); ctx.lineTo(0, 96);
                ctx.moveTo(-28, 96); ctx.lineTo(28, 96);
                ctx.stroke();
                ctx.restore();
            }
            glass(cw / 2 - 48, ch / 2 + 12, 0.28);
            glass(cw / 2 + 48, ch / 2 + 12, -0.28);

            ctx.lineWidth = 5;
            const sx = cw / 2, sy = ch / 2 - 64;
            for (let k = 0; k < 7; k++) {
                const a = -Math.PI + (k / 6) * Math.PI;
                ctx.beginPath();
                ctx.moveTo(sx + Math.cos(a) * 16, sy + Math.sin(a) * 16);
                ctx.lineTo(sx + Math.cos(a) * 44, sy + Math.sin(a) * 44);
                ctx.stroke();
            }
            [[0, -118, 6], [-28, -104, 5], [30, -102, 5]].forEach(([bx, by, r]) => {
                ctx.beginPath();
                ctx.arc(cw / 2 + bx, ch / 2 + by + 20, r, 0, Math.PI * 2);
                ctx.fill();
            });
        }, count, 9.0, 0.55, (x, y) => (y > CENTER_Y + 0.7 ? 0 : (x < 0 ? 1 : 2)));
    }

    // 9: Royal 5-Point Crown
    function buildCrown(count) {
        return sampleCanvasShape((ctx, cw, ch) => {
            const cx = cw / 2, cy = ch / 2 + 14;
            ctx.strokeStyle = '#fff';
            ctx.fillStyle = '#fff';
            ctx.lineWidth = 8.5;
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(cx - 135, cy + 56);
            ctx.lineTo(cx - 152, cy - 38);
            ctx.lineTo(cx - 72, cy + 6);
            ctx.lineTo(cx, cy - 92);
            ctx.lineTo(cx + 72, cy + 6);
            ctx.lineTo(cx + 152, cy - 38);
            ctx.lineTo(cx + 135, cy + 56);
            ctx.closePath();
            ctx.stroke();

            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.moveTo(cx - 135, cy + 84); ctx.lineTo(cx + 135, cy + 84);
            ctx.moveTo(cx - 135, cy + 56); ctx.lineTo(cx - 135, cy + 84);
            ctx.moveTo(cx + 135, cy + 56); ctx.lineTo(cx + 135, cy + 84);
            ctx.stroke();

            [
                [cx - 152, cy - 52, 13], [cx, cy - 108, 17], [cx + 152, cy - 52, 13],
                [cx - 60, cy + 70, 9], [cx, cy + 70, 11], [cx + 60, cy + 70, 9]
            ].forEach(([jx, jy, r]) => {
                ctx.beginPath();
                ctx.arc(jx, jy, r, 0, Math.PI * 2);
                ctx.fill();
            });
        }, count, 9.2, 0.55, (x, y) => (y > CENTER_Y + 1.2 || y < CENTER_Y - 1.2 ? 2 : 1));
    }

    // 10: Crescent Moon & Bright Star
    function buildCrescent(count) {
        return sampleCanvasShape((ctx, cw, ch) => {
            const cx = cw / 2 - 22, cy = ch / 2;
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(cx, cy, 108, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath();
            ctx.arc(cx + 42, cy - 18, 92, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalCompositeOperation = 'source-over';

            // 5-point companion star nestled inside crescent
            const sx = cw / 2 + 64, sy = ch / 2 - 28;
            ctx.beginPath();
            for (let i = 0; i < 10; i++) {
                const a = (i * Math.PI) / 5 - Math.PI / 2;
                const r = i % 2 === 0 ? 38 : 16;
                const px = sx + Math.cos(a) * r;
                const py = sy + Math.sin(a) * r;
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
        }, count, 9.2, 0.5, (x) => (x > 0.6 ? 0 : 1));
    }

    // 11: Giant 3D Five-Point Star
    function buildStar(count) {
        const out = [];
        const outerR = 3.25, innerR = 1.32, verts = [];
        for (let i = 0; i < 10; i++) {
            const ang = (i * Math.PI) / 5 + Math.PI / 2;
            const r = i % 2 === 0 ? outerR : innerR;
            verts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        for (let i = 0; i < count; i++) {
            const edge = i % 10;
            const a = verts[edge], b = verts[(edge + 1) % 10];
            if (i % 5 === 0) {
                const s = Math.random();
                out.push({ x: a[0] * s, y: a[1] * s + CENTER_Y, z: (1 - s) * (i % 10 === 0 ? 1.1 : -1.1), tint: 0 });
            } else {
                const t = Math.random();
                out.push({ x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t + CENTER_Y, z: (Math.random() - 0.5) * 0.35, tint: edge % 2 === 0 ? 1 : 3 });
            }
        }
        return out;
    }

    // 12: Space Rocket
    function buildRocket(count) {
        return sampleCanvasShape((ctx, cw, ch) => {
            const cx = cw / 2, cy = ch / 2;
            ctx.strokeStyle = '#fff';
            ctx.fillStyle = '#fff';
            ctx.lineWidth = 7.5;
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(cx, cy - 128);
            ctx.quadraticCurveTo(cx + 52, cy - 58, cx + 44, cy + 46);
            ctx.lineTo(cx - 44, cy + 46);
            ctx.quadraticCurveTo(cx - 52, cy - 58, cx, cy - 128);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx, cy - 36, 20, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(cx - 44, cy - 4); ctx.lineTo(cx - 88, cy + 56); ctx.lineTo(cx - 44, cy + 46);
            ctx.moveTo(cx + 44, cy - 4); ctx.lineTo(cx + 88, cy + 56); ctx.lineTo(cx + 44, cy + 46);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(cx - 28, cy + 56);
            ctx.quadraticCurveTo(cx, cy + 148, cx + 28, cy + 56);
            ctx.closePath();
            ctx.fill();
        }, count, 9.0, 0.55, (x, y) => (y < CENTER_Y - 1.1 ? 2 : (Math.abs(x) < 0.6 && y > CENTER_Y + 0.1 ? 3 : 0)));
    }

    // 13: Flapping Butterfly
    function buildButterfly(count) {
        const out = [];
        for (let i = 0; i < count; i++) {
            const t = (i / count) * Math.PI * 2 * 3;
            const r = Math.exp(Math.cos(t)) - 2 * Math.cos(4 * t) - Math.pow(Math.sin(t / 12), 5);
            const scale = 0.92;
            const bx = Math.sin(t) * r * scale;
            const by = Math.cos(t) * r * scale + CENTER_Y + 0.2;
            out.push({ x: bx, y: by, z: Math.abs(bx) * 0.28 + (Math.random() - 0.5) * 0.2, tint: Math.abs(bx) > 2.0 ? 3 : (i % 3 === 0 ? 2 : 1) });
        }
        return out;
    }

    // 14: Hot Air Balloon (Taitung / Global Dream Festival)
    function buildBalloon(count) {
        return sampleCanvasShape((ctx, cw, ch) => {
            const cx = cw / 2, cy = ch / 2 - 22;
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 7;
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.arc(cx, cy - 26, 86, Math.PI * 0.92, Math.PI * 0.08, false);
            ctx.quadraticCurveTo(cx + 58, cy + 64, cx + 26, cy + 88);
            ctx.lineTo(cx - 26, cy + 88);
            ctx.quadraticCurveTo(cx - 58, cy + 64, cx - 83, cy - 4);
            ctx.stroke();

            // Vertical stripes
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(cx, cy - 112); ctx.lineTo(cx, cy + 88);
            ctx.moveTo(cx - 44, cy - 98); ctx.quadraticCurveTo(cx - 38, cy, cx - 14, cy + 88);
            ctx.moveTo(cx + 44, cy - 98); ctx.quadraticCurveTo(cx + 38, cy, cx + 14, cy + 88);
            ctx.stroke();

            // Ropes & basket
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(cx - 20, cy + 88); ctx.lineTo(cx - 16, cy + 114);
            ctx.moveTo(cx + 20, cy + 88); ctx.lineTo(cx + 16, cy + 114);
            ctx.stroke();
            ctx.strokeRect(cx - 24, cy + 114, 48, 30);
        }, count, 9.0, 0.5, (x, y) => (y < CENTER_Y - 1.2 ? 1 : (Math.abs(x) < 0.7 ? 2 : 3)));
    }

    // 15: Faceted Luxury Diamond
    function buildDiamond(count) {
        return sampleCanvasShape((ctx, cw, ch) => {
            const cx = cw / 2, cy = ch / 2;
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 7;
            ctx.lineJoin = 'round';
            // Outer outline
            ctx.beginPath();
            ctx.moveTo(cx - 88, cy - 84);
            ctx.lineTo(cx + 88, cy - 84);
            ctx.lineTo(cx + 144, cy - 20);
            ctx.lineTo(cx, cy + 122);
            ctx.lineTo(cx - 144, cy - 20);
            ctx.closePath();
            ctx.stroke();
            // Internal facet grid
            ctx.lineWidth = 4.5;
            ctx.beginPath();
            ctx.moveTo(cx - 144, cy - 20); ctx.lineTo(cx + 144, cy - 20);
            ctx.moveTo(cx - 88, cy - 84); ctx.lineTo(cx - 50, cy - 20); ctx.lineTo(cx, cy + 122);
            ctx.moveTo(cx + 88, cy - 84); ctx.lineTo(cx + 50, cy - 20); ctx.lineTo(cx, cy + 122);
            ctx.moveTo(cx - 50, cy - 20); ctx.lineTo(cx, cy - 84); ctx.lineTo(cx + 50, cy - 20);
            ctx.stroke();
        }, count, 9.2, 0.55, (x, y, i) => (i % 2 === 0 ? 3 : 0));
    }

    // 16: Joyful Double Music Notes
    function buildMusicNotes(count) {
        return sampleCanvasShape((ctx, cw, ch) => {
            const cx = cw / 2, cy = ch / 2 + 8;
            ctx.fillStyle = '#fff';
            ctx.strokeStyle = '#fff';
            // Note heads
            ctx.beginPath();
            ctx.ellipse(cx - 64, cy + 68, 34, 24, -0.3, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(cx + 68, cy + 44, 34, 24, -0.3, 0, Math.PI * 2);
            ctx.fill();
            // Stems & angled top beams
            ctx.lineWidth = 14;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(cx - 34, cy + 62); ctx.lineTo(cx - 34, cy - 86);
            ctx.moveTo(cx + 98, cy + 38); ctx.lineTo(cx + 98, cy - 112);
            ctx.stroke();
            ctx.lineWidth = 22;
            ctx.beginPath();
            ctx.moveTo(cx - 34, cy - 82); ctx.lineTo(cx + 98, cy - 108);
            ctx.stroke();
            ctx.lineWidth = 14;
            ctx.beginPath();
            ctx.moveTo(cx - 34, cy - 42); ctx.lineTo(cx + 98, cy - 68);
            ctx.stroke();
        }, count, 9.0, 0.45, (x, y) => (y > CENTER_Y + 0.5 ? 2 : 1));
    }

    // 17: Crisp Meridian Earth Globe (One World, One Light)
    function buildGlobe(count) {
        const out = [];
        const R = 2.65;
        const half = Math.floor(count * 0.5);
        const latRings = 7;
        for (let i = 0; i < half; i++) {
            const ri = i % latRings;
            const lat = ((ri + 1) / (latRings + 1) - 0.5) * Math.PI * 0.88;
            const lon = (i / half) * Math.PI * 2 * latRings;
            const rr = Math.cos(lat) * R;
            out.push({ x: Math.cos(lon) * rr, y: Math.sin(lat) * R + CENTER_Y, z: Math.sin(lon) * rr, tint: ri === 3 ? 1 : 3 });
        }
        const lonLines = 8;
        for (let i = half; i < count; i++) {
            const li = i % lonLines;
            const lon = (li / lonLines) * Math.PI;
            const ang = ((i - half) / (count - half)) * Math.PI * 2 * lonLines;
            const rr = Math.cos(ang) * R;
            out.push({ x: Math.cos(lon) * rr, y: Math.sin(ang) * R + CENTER_Y, z: Math.sin(lon) * rr, tint: i % 4 === 0 ? 0 : 1 });
        }
        return out;
    }

    function create(canvas, audioEl, onFormationChange) {
        const ctx = canvas.getContext('2d');
        const reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '') || window.innerWidth < 768;

        const sprites = [
            makeSparkSprite(255, 250, 224, 32), // 0: Warm Ivory
            makeSparkSprite(251, 191, 36, 32),  // 1: 24K Gold
            makeSparkSprite(251, 113, 133, 32), // 2: Festive Ruby Rose
            makeSparkSprite(103, 232, 249, 32)  // 3: Starlight Cyan
        ];

        const count = reducedMotion ? 400 : (isMobile ? 620 : 880);
        const formations = [
            build2027(count),
            buildTajMahal(count),
            buildTaipei101(count),
            buildOrientalPearl(count),
            buildLotus(count),
            buildSaturn(count),
            buildHeart(count),
            buildSkyLantern(count),
            buildChampagne(count),
            buildCrown(count),
            buildCrescent(count),
            buildStar(count),
            buildRocket(count),
            buildButterfly(count),
            buildBalloon(count),
            buildDiamond(count),
            buildMusicNotes(count),
            buildGlobe(count)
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
        const MAX_SPARKS = isMobile ? 700 : 1050;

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
        let cycleTimer = CYCLE_SECONDS;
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

        function unlockAudioFromGesture() {
            if (audioHooked) {
                if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
                return;
            }
            const proto = window.location.protocol;
            if (proto !== 'http:' && proto !== 'https:') return;
            if (!audioEl) return;
            try {
                const AC = window.AudioContext || window.webkitAudioContext;
                if (!AC) return;
                audioCtx = new AC();
                if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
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
            if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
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
            const ry = (y - CENTER_Y) * cp - rz * sp + CENTER_Y;
            rz = (y - CENTER_Y) * sp + rz * cp;

            const dz = camZ - rz;
            if (dz < 0.8) return null;
            const s = focal / dz;
            return { sx: cx + rx * s, sy: cy - (ry - 1.55) * s, s, dz };
        }

        function spawnBurst3D(x, y, z, type, power = 1.0) {
            const pal = PALETTES[Math.floor(Math.random() * PALETTES.length)];
            const types = ['chrysanthemum', 'willow', 'saturn', 'peony', 'heart'];
            const kind = type || types[Math.floor(Math.random() * types.length)];
            const n = Math.round((isMobile ? 64 : 96) * (reducedMotion ? 0.6 : 1.0));

            flashAlpha = Math.min(0.46, Math.max(flashAlpha, 0.3 * power));
            flashColor = hexToRgb(pal[1]);

            for (let i = 0; i < n; i++) {
                let vx, vy, vz, life = 1.65 + Math.random() * 0.55, grav = 2.6, drag = 0.962;
                let col = pal[i % pal.length];
                if (kind === 'heart') {
                    const t = (i / n) * Math.PI * 2;
                    const hx = 16 * Math.pow(Math.sin(t), 3);
                    const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
                    const sp = 0.25 * power;
                    vx = hx * sp; vy = hy * sp; vz = (Math.random() - 0.5) * 0.5;
                    col = i % 3 === 0 ? '#fff1f2' : '#fb7185';
                    life = 1.9; grav = 1.85;
                } else if (kind === 'saturn' && i < n * 0.45) {
                    const a = (i / (n * 0.45)) * Math.PI * 2;
                    const sp = (6.2 + Math.random() * 0.6) * power;
                    vx = Math.cos(a) * sp; vy = Math.sin(a) * 0.62 * sp; vz = Math.sin(a) * sp * 0.7;
                    col = pal[1];
                } else if (kind === 'willow') {
                    const u = Math.acos(2 * Math.random() - 1);
                    const v = Math.random() * Math.PI * 2;
                    const sp = (3.2 + Math.random() * 4.2) * power;
                    vx = Math.sin(u) * Math.cos(v) * sp;
                    vy = Math.cos(u) * sp + 0.9;
                    vz = Math.sin(u) * Math.sin(v) * sp;
                    col = i % 3 === 0 ? '#fde68a' : '#fbbf24';
                    life = 2.2 + Math.random() * 0.5; grav = 3.0; drag = 0.95;
                } else {
                    const u = Math.acos(2 * Math.random() - 1);
                    const v = Math.random() * Math.PI * 2;
                    const sp = ((kind === 'peony' && i < n * 0.4) ? 2.9 : (5.4 + Math.random() * 2.2)) * power;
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
                x: tx * 0.8, y: -2.4, z: tz,
                tx, ty, tz, t: 0, dur: 0.48 + Math.random() * 0.2,
                type, power, col: pal[1]
            });
        }

        function launchSalvo() {
            const span = width < 640 ? 5.2 : 8.5;
            const fan = [
                [-span, 5.4, -5.0, 'willow', 1.15],
                [-span * 0.5, 6.8, -4.5, 'saturn', 1.18],
                [0.0, 7.3, -4.0, 'chrysanthemum', 1.22],
                [span * 0.5, 6.8, -4.5, 'peony', 1.18],
                [span, 5.4, -5.0, 'willow', 1.15]
            ];
            fan.forEach((f, idx) => {
                rockets.push({
                    x: f[0] * 0.72, y: -2.6, z: f[2],
                    tx: f[0], ty: f[1], tz: f[2],
                    t: -idx * 0.085, dur: 0.52,
                    type: f[3], power: f[4], col: '#fde68a'
                });
            });
            shockwaves.push({ r: 1.0, life: 1.0, col: '#fde68a' });
        }

        function burstAtScreen(sx, sy) {
            const nx = (sx / Math.max(1, width)) * 2 - 1;
            const ny = 1 - (sy / Math.max(1, height)) * 2;
            const tx = nx * (width < 640 ? 5.6 : 9.4);
            const ty = Math.max(0.6, Math.min(7.8, ny * 4.8 + 2.8));
            spawnBurst3D(tx, ty, -3.5 - Math.random() * 2.0, Math.random() < 0.25 ? 'heart' : undefined, 1.1);
            shockwaves.push({ r: 0.9, life: 0.85, col: '#fbbf24' });
        }

        function trailAtScreen(sx, sy) {
            const nx = (sx / Math.max(1, width)) * 2 - 1;
            const ny = 1 - (sy / Math.max(1, height)) * 2;
            const x = nx * (width < 640 ? 5.2 : 8.8);
            const y = ny * 4.8 + 2.2;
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
                    shockwaves.push({ r: 1.4, life: 0.85, col: Math.random() < 0.35 ? '#fb7185' : '#fde68a' });
                    if (Math.random() < 0.7) {
                        launchRocket3D(
                            (Math.random() - 0.5) * (width < 640 ? 9.4 : 16),
                            5.0 + Math.random() * 3.2,
                            -4.5 - Math.random() * 4.5,
                            undefined,
                            0.95 + bassEnergy * 0.35
                        );
                    }
                }
            }
            beatPulse *= Math.pow(0.06, dt);
        }

        function advanceFormation() {
            formationIdx = (formationIdx + 1) % formations.length;
            cycleTimer = CYCLE_SECONDS;
            shockwaves.push({ r: 1.1, life: 1.0, col: formationIdx % 2 === 0 ? '#fde68a' : '#67e8f9' });
            const side = width < 640 ? 4.4 : 7.6;
            launchRocket3D(-side, 5.8, -5.0, 'willow', 1.08);
            launchRocket3D(side, 5.8, -5.0, 'peony', 1.08);
            if (typeof onFormationChange === 'function') onFormationChange(formationIdx);
        }

        function render(dt) {
            if (!ctx || !active) return;
            if (!paused) {
                time += dt;
                updateAudioMetrics(dt);
                cycleTimer -= dt;
                if (cycleTimer <= 0) advanceFormation();
            }

            // 1. Rich Festive Midnight-Sapphire -> Warm Ruby-Gold Horizon
            const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
            bgGrad.addColorStop(0.0, '#070a1c');
            bgGrad.addColorStop(0.42, '#161130');
            bgGrad.addColorStop(0.65, '#421928');
            bgGrad.addColorStop(0.71, '#6b2c20');
            bgGrad.addColorStop(0.74, '#1b0c18');
            bgGrad.addColorStop(1.0, '#09050e');
            ctx.fillStyle = bgGrad;
            ctx.fillRect(0, 0, width, height);

            const horizonY = height * 0.72;
            const pulseGlow = 0.24 + bassEnergy * 0.26 + flashAlpha * 0.45;
            const hGlow = ctx.createRadialGradient(width * 0.5, horizonY, 20, width * 0.5, horizonY, width * 0.78);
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

            const aspect = width / Math.max(1, height);
            const camZ = aspect < 0.7 ? (15.8 + (0.7 - aspect) * 28) : 13.8;
            const focal = Math.min(width, height) * (aspect < 0.7 ? 1.55 : 1.05);
            const cx = width * 0.5;
            const cy = height * 0.45;

            curTilt.x += (targetTilt.x - curTilt.x) * Math.min(1, dt * 3.5);
            curTilt.y += (targetTilt.y - curTilt.y) * Math.min(1, dt * 3.5);
            const spinSet = formationIdx === 5 || formationIdx === 11 || formationIdx === 15 || formationIdx === 17;
            const autoSpin = spinSet ? time * 0.52 : Math.sin(time * 0.65) * 0.16;
            const yaw = curTilt.x * 0.26 + autoSpin;
            const pitch = -curTilt.y * 0.14 + 0.03;

            // 3. Delicate rising golden firefly embers
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            for (let i = 0; i < embers.length; i++) {
                const e = embers[i];
                if (!paused) {
                    e.y -= e.vy * dt * (1 + bassEnergy * 0.45);
                    if (e.y < -0.05) { e.y = 0.95; e.x = Math.random(); }
                }
                const ex = e.x * width + Math.sin(time * 1.4 + e.ph) * 14;
                const ey = e.y * height;
                ctx.globalAlpha = 0.35 + 0.45 * Math.abs(Math.sin(time * 2.5 + e.ph));
                ctx.fillStyle = e.tint;
                ctx.beginPath();
                ctx.arc(ex, ey, e.r, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
            ctx.restore();

            // 4. Auto fireworks & Streaking Comet Tails
            if (!paused) {
                autoFireTimer -= dt;
                if (autoFireTimer <= 0) {
                    const bursts = Math.random() < 0.35 ? 2 : 1;
                    for (let k = 0; k < bursts; k++) {
                        launchRocket3D(
                            (Math.random() - 0.5) * (width < 640 ? 9.5 : 16.5),
                            4.9 + Math.random() * 3.6,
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
                    const ry = -2.4 + (r.ty + 2.4) * ease;
                    sparks.push({
                        x: rx, y: ry, z: r.z,
                        px: rx - (r.tx - r.x) * 0.03, py: ry - 0.42, pz: r.z,
                        vx: 0, vy: -0.4, vz: 0,
                        life: 0.3, maxLife: 0.3, grav: 0.3, drag: 0.94, col: '#fde68a'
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

                const reflY = horizonY + Math.max(6, (horizonY - p2.sy) * 0.34);
                if (reflY < height && p2.sy < horizonY) {
                    ctx.globalAlpha = alpha * 0.2;
                    ctx.fillStyle = s.col;
                    ctx.fillRect(p2.sx - 6, reflY, 12, 2);
                }
            }
            ctx.globalAlpha = 1;
            ctx.restore();

            // 5. Panoramic Horizon Equalizer Bars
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
                const barH = (6 + bin * (isMobile ? 42 : 58) + beatPulse * 12) * (0.4 + 0.6 * distCenter);
                const bx = startX + b * stepX + stepX * 0.5;
                const g = ctx.createLinearGradient(0, horizonY - barH, 0, horizonY + barH * 0.42);
                g.addColorStop(0, b % 5 === 0 ? 'rgba(251, 113, 133, 0.85)' : 'rgba(255, 248, 210, 0.88)');
                g.addColorStop(0.65, 'rgba(245, 179, 44, 0.7)');
                g.addColorStop(1, 'rgba(245, 158, 11, 0.0)');
                ctx.fillStyle = g;
                const bw = Math.max(2.2, stepX * 0.44);
                ctx.fillRect(bx - bw * 0.5, horizonY - barH, bw, barH * 1.42);
            }
            ctx.restore();

            // 6. Sculptural 24K Metallic Gold "2027" Core on Formation 0
            const scaleBeat = 1.0 + beatPulse * (formationIdx === 6 ? 0.14 : 0.085) + bassEnergy * 0.04;
            if (formationIdx === 0) {
                const centerProj = project(0, CENTER_Y, 0, focal, cx, cy, camZ, yaw, pitch);
                if (centerProj) {
                    const fontSize = Math.round(Math.max(58, Math.min(200, centerProj.s * 3.12 * scaleBeat)));
                    ctx.save();
                    ctx.translate(centerProj.sx, centerProj.sy);
                    ctx.font = `900 ${fontSize}px "Iowan Old Style", "Palatino Linotype", Georgia, "Times New Roman", serif`;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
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
                    ctx.shadowBlur = 0;
                    ctx.lineWidth = Math.max(1.2, fontSize * 0.015);
                    ctx.strokeStyle = 'rgba(255, 252, 232, 0.72)';
                    ctx.strokeText('2027', 0, 0);
                    ctx.restore();
                }
            }

            // 7. Snappy 5-Second Auto-Morphing 18 Iconic 3D Drone Sculptures
            const target = formations[formationIdx];
            const lerp = 1 - Math.exp(-5.4 * dt);
            const isButterfly = formationIdx === 13;
            const isRocket = formationIdx === 12;
            const isBalloon = formationIdx === 14;
            const isMusic = formationIdx === 16;
            const wingFlap = isButterfly ? (0.45 + 0.55 * Math.abs(Math.sin(time * 4.5))) : 1.0;
            const bobY = (isBalloon ? Math.sin(time * 2.2) * 0.25 : 0) + (isMusic ? Math.abs(Math.sin(time * 4.8)) * 0.22 : 0);

            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            for (let i = 0; i < particles.length; i++) {
                const pt = particles[i];
                const tg = target[i];
                if (!paused) {
                    pt.x += (tg.x - pt.x) * lerp;
                    pt.y += (tg.y - pt.y) * lerp;
                    pt.z += (tg.z - pt.z) * lerp;
                    pt.tint = tg.tint;
                }
                let px = pt.x * scaleBeat;
                if (isButterfly) px *= wingFlap;
                let py = CENTER_Y + (pt.y - CENTER_Y) * scaleBeat + bobY + Math.sin(time * 2.6 + pt.phase) * (0.025 + midEnergy * 0.055);
                if (isRocket && pt.y < CENTER_Y - 1.1) {
                    py -= Math.abs(Math.sin(time * 22 + pt.phase)) * 0.38;
                }
                const pz = pt.z * scaleBeat;
                const pr = project(px, py, pz, focal, cx, cy, camZ, yaw, pitch);
                if (!pr) continue;

                const tw = 0.55 + 0.45 * Math.sin(time * 5.0 + pt.phase + pt.x);
                const sz = formationIdx === 0
                    ? Math.max(4, Math.min(12, pr.s * 0.13 * (0.65 + tw * 0.5)))
                    : Math.max(5.5, Math.min(15.5, pr.s * 0.185 * (0.72 + beatPulse * 0.32)));
                ctx.globalAlpha = formationIdx === 0 ? (0.4 + tw * 0.48) : (0.76 + tw * 0.24);
                ctx.drawImage(sprites[pt.tint], pr.sx - sz * 0.5, pr.sy - sz * 0.5, sz, sz);
            }
            ctx.globalAlpha = 1;
            ctx.restore();

            // 8. Shockwave rings
            for (let i = shockwaves.length - 1; i >= 0; i--) {
                const sw = shockwaves[i];
                if (!paused) {
                    sw.r += dt * 7.2;
                    sw.life -= dt * 1.15;
                    if (sw.life <= 0) { shockwaves.splice(i, 1); continue; }
                }
                ctx.save();
                ctx.globalAlpha = Math.max(0, sw.life * 0.38);
                ctx.strokeStyle = sw.col;
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.ellipse(cx, cy - 22, sw.r * (focal * 0.075), sw.r * (focal * 0.042), 0, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
            }
        }

        return {
            unlockAudioFromGesture,
            resumeAudioContext,
            start() {
                active = true;
                formationIdx = 0;
                cycleTimer = CYCLE_SECONDS;
                resumeAudioContext();
                launchSalvo();
                if (typeof onFormationChange === 'function') onFormationChange(0);
            },
            stop() {
                active = false;
            },
            render,
            setPaused(p) {
                paused = !!p;
            },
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

    return { create, FORMATION_COUNT: 18, CYCLE_SECONDS };
})();
