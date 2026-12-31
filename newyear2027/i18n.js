/**
 * i18n.js - Adaptive Browser Language Engine for New Year 2027
 * Strict rule:
 *   - Any Chinese locale (zh, zh-TW, zh-HK, zh-MO, zh-CN, zh-SG, zh-Hant, zh-Hans) -> Traditional Chinese ('zh-Hant')
 *   - All non-Chinese locales -> English ('en')
 * Supports ?lang=zh / ?lang=en override, ?to=<name>, and live toggle button.
 */

window.NY2027_I18N = (function () {
    const COPY = {
        'zh-Hant': {
            docTitle: '2027 萬象輝耀 · 新年獨立賀卡 | CardForge',
            htmlLang: 'zh-Hant',
            langLabel: 'EN',
            langTitle: '切換為 English',
            eyebrow: 'HAPPY NEW YEAR 2027',
            gateTitle: '萬象輝耀 · 迎接 2027',
            gateSubtitle: '點亮璀璨煙火與歡慶樂章，開啟你的專屬新年祝福',
            loadingPrefix: '正在載入新年盛典',
            loadingReady: '點按開啟 2027 盛典',
            tapHint: '輕點綻放煙火 · 滑動繪製星塵 · 搖晃手機體驗 3D 節拍',
            bgmVocalTitle: '目前：歡唱版（點按切換純樂）',
            bgmInstTitle: '目前：純樂版（點按切換歡唱）',
            bgmSwitchedVocal: '已切換為：歡唱派對版',
            bgmSwitchedInst: '已切換為：純樂交響版',
            soundOnTitle: '靜音',
            soundOffTitle: '開啟音樂',
            pauseTitle: '暫停',
            playTitle: '繼續播放',
            sparkTitle: '齊放煙火盛典',
            stageTo3dTitle: '切換至 3D 節拍燈光秀',
            stageToVideoTitle: '重播電影煙火開場',
            morphTitle: '切換 3D 舞動形態',
            morphNames: ['3D 2027 紀元', '脈動音樂星環', '絢爛極光光冕'],
            gyroTitle: '啟用手機陀螺儀 3D 視角',
            gyroActiveToast: '已啟用手機陀螺儀 3D 視角',
            gyroDeniedToast: '未取得感測器權限，滑動也能轉動視角',
            entering3dToast: '進入 3D 音樂節拍盛典 ✨',
            letterTitle: '閱讀新年賀詞',
            replayTitle: '重播開場',
            shareTitle: '分享賀卡',
            blessings: [
                { main: '新年快樂 · 2027', sub: '願璀璨煙火點亮你新一年的每一天' },
                { main: '健康平安 · 笑口常開', sub: '願你與家人日日順心，常被幸福包圍' },
                { main: '財運亨通 · 好運爆棚', sub: '新的一年機會不斷，收穫比預期更精彩' },
                { main: '萬事順遂 · 心想事成', sub: '每一份努力與期待，都在今年溫柔開花' },
                { main: '貴人相助 · 步步高升', sub: '事業一路開掛，站上更耀眼的新高度' },
                { main: '愛與溫暖 · 常伴身旁', sub: '願所有真心與善意，都被世界溫柔以待' },
                { main: '福氣滿滿 · 歲歲無憂', sub: '煩惱通通清零，快樂與好運天天加倍' },
                { main: '所願皆得 · 好事發生', sub: '抬頭有星光，低頭有驚喜，處處皆風景' },
                { main: '舉杯慶祝 · 精彩開場', sub: '敬過去的堅持，更敬 2027 的無限可能' },
                { main: '閃耀自信 · 自帶光芒', sub: '走進屬於你的主場，自信發光每一天' },
                { main: '安穩舒心 · 歲月靜好', sub: '願忙碌中有餘裕，平凡裡處處有甘甜' },
                { main: '勇闖遠方 · 滿載而歸', sub: '想去的風景都抵達，想見的人都在身邊' },
                { main: '火力全開 · 全面起飛', sub: '把目標變成里程碑，把夢想寫進現實' },
                { main: '煥然一新 · 自由舒展', sub: '告別所有負擔，擁抱最輕盈亮麗的自己' },
                { main: '鴻圖大展 · 豐盛富足', sub: '財源與靈感雙豐收，一整年富足又從容' },
                { main: '友誼長存 · 情誼深厚', sub: '感恩相遇與相伴，願我們一路並肩同行' },
                { main: '歡笑不斷 · 活力滿格', sub: '把每一天都過成值得舉杯慶祝的好日子' },
                { main: '四海皆喜 · 順風順水', sub: '願 2027 的每一公里，都有好運一路相隨' }
            ],
            letter: {
                badge: '2027 新年典藏賀詞',
                heading: '新年快樂 · 2027',
                defaultRecipient: '親愛的朋友與夥伴：',
                recipientFormat: '致 {name}：',
                paragraphs: [
                    '當 2026 的鐘聲化作漫天煙火，嶄新的 2027 正帶著滿滿的希望與喜悅奔赴而來。',
                    '感謝您在過去一年裡的所有陪伴、支持與並肩前行。每一個攜手創造的瞬間，都讓這段旅程格外珍貴。',
                    '新的一年，祝您與家人身體健康、笑口常開、靈感豐盈、心想事成——願 2027 的每一天都如今晚的星空般明亮燦爛！'
                ],
                sender: 'CardForge Studio\n敬祝 2027 新年快樂 · 萬象輝耀',
                shareBtn: '分享這份祝福',
                copyBtn: '複製連結',
                closeBtn: '關閉'
            },
            share: {
                title: 'Happy New Year 2027 · 萬象輝耀',
                text: '送你一張專屬 2027 新年煙火音樂賀卡，點開一起慶祝跨年！',
                textNamed: '{name}，送你一張專屬 2027 新年煙火音樂賀卡，點開一起慶祝跨年！',
                dialogBadge: '專屬分享連結',
                dialogHeading: '製作專屬祝福連結',
                nameLabel: '收件人姓名或稱謂（選填）',
                namePlaceholder: '例如：王總、陳老師、Alex',
                previewPrefix: '開場問候預覽：',
                bgmLabel: '預設配樂',
                bgmVocalOpt: '歡唱派對',
                bgmInstOpt: '商務純樂',
                langOptLabel: '開啟語言',
                langAutoOpt: '自動判斷',
                langZhOpt: '繁體中文',
                langEnOpt: 'English',
                shareNowBtn: '立即分享',
                copyUrlBtn: '複製連結',
                copiedToast: '已複製專屬賀卡連結',
                copyFailToast: '請手動複製上方連結'
            },
            sparkToast: '新年快樂！火花齊放 ✨'
        },
        en: {
            docTitle: 'Happy New Year 2027 · Celestial Luminance | CardForge',
            htmlLang: 'en',
            langLabel: '繁',
            langTitle: 'Switch to Traditional Chinese',
            eyebrow: 'CELESTIAL LUMINANCE',
            gateTitle: 'Welcome to 2027',
            gateSubtitle: 'Tap to ignite the fireworks and celebrate a radiant new year',
            loadingPrefix: 'Loading celebration',
            loadingReady: 'TAP TO CELEBRATE 2027',
            tapHint: 'Tap for fireworks · Drag for stardust · Tilt phone for 3D',
            bgmVocalTitle: 'Vocal track (tap for Instrumental)',
            bgmInstTitle: 'Instrumental track (tap for Vocal)',
            bgmSwitchedVocal: 'Now playing: Vocal Celebration',
            bgmSwitchedInst: 'Now playing: Orchestral Instrumental',
            soundOnTitle: 'Mute Music',
            soundOffTitle: 'Unmute Music',
            pauseTitle: 'Pause',
            playTitle: 'Play',
            sparkTitle: 'Grand Fireworks Salvo',
            stageTo3dTitle: 'Switch to 3D Beat Show',
            stageToVideoTitle: 'Replay Movie Intro',
            morphTitle: 'Switch 3D Formation',
            morphNames: ['3D 2027 Monument', 'Pulsing Music Globe', 'Aurora Crown'],
            gyroTitle: 'Enable Gyroscope 3D',
            gyroActiveToast: 'Gyroscope 3D parallax enabled',
            gyroDeniedToast: 'Motion access declined — drag to orbit',
            entering3dToast: 'Entering 3D Beat Show ✨',
            letterTitle: 'Read New Year Note',
            replayTitle: 'Replay Intro',
            shareTitle: 'Share Card',
            blessings: [
                { main: 'HAPPY NEW YEAR 2027', sub: 'May every rising spark fill your year with joy and light' },
                { main: 'HEALTH & HAPPINESS', sub: 'Wishing you and your loved ones endless smiles every day' },
                { main: 'PROSPERITY & GOOD LUCK', sub: 'May great opportunities and sweet surprises flow your way' },
                { main: 'WISHES COME TRUE', sub: 'Everything you hope and work for blooms bright this year' },
                { main: 'RISE TO NEW HEIGHTS', sub: 'Bigger wins, bolder strides, and proudest milestones ahead' },
                { main: 'LOVE & WARMTH', sub: 'May kindness and laughter surround everyone you cherish' },
                { main: 'PURE GOOD VIBES', sub: 'Leave every worry behind and double your joy in 2027' },
                { main: 'BRIGHT DAYS AHEAD', sub: 'Starlight above, good news ahead, happiness all around' },
                { main: 'CHEERS TO 2027', sub: 'Here is to unforgettable nights and triumphant days ahead' },
                { main: 'SHINE YOUR BRIGHTEST', sub: 'Step into your best year yet with pride and confidence' },
                { main: 'PEACE & SWEET MOMENTS', sub: 'Calm hearts, cozy nights, and joyful mornings all year' },
                { main: 'BEST ADVENTURES YET', sub: 'Dream destinations reached and treasured people close by' },
                { main: 'UNSTOPPABLE MOMENTUM', sub: 'Turning ambitious goals into your proudest realities' },
                { main: 'FRESH & BRILLIANT', sub: 'A lighter, happier, more vibrant version of you begins now' },
                { main: 'ABUNDANT SUCCESS', sub: 'Overflowing creativity, wealth, and calm confidence' },
                { main: 'FOREVER GRATEFUL', sub: 'Cheers to true friendships and memories that last forever' },
                { main: 'LAUGH EVERY DAY', sub: 'Live each day like your favorite celebration song' },
                { main: 'SMOOTH SAILING 2027', sub: 'Good fortune and warm wishes wherever the year takes you' }
            ],
            letter: {
                badge: '2027 NEW YEAR EDITION',
                heading: 'Happy New Year 2027',
                defaultRecipient: 'Dear Friends, Partners & Loved Ones,',
                recipientFormat: 'Dear {name},',
                paragraphs: [
                    'As the final countdown fades into a sky full of golden fireworks, 2027 arrives brimming with hope, warmth, and possibility.',
                    'Thank you for every shared laugh, milestone, and moment of trust throughout the past year. You made it truly unforgettable.',
                    'Wishing you vibrant health, joyful adventures, and radiant success — may every day of 2027 sparkle as brightly as tonight!'
                ],
                sender: 'CardForge Studio\nWith Joy & Warmest Wishes for 2027',
                shareBtn: 'Share This Card',
                copyBtn: 'Copy Link',
                closeBtn: 'Close'
            },
            share: {
                title: 'Happy New Year 2027 · Celestial Luminance',
                text: 'Open your festive New Year 2027 fireworks & music card — let’s celebrate together!',
                textNamed: '{name}, open your personal New Year 2027 fireworks & music card — let’s celebrate together!',
                dialogBadge: 'PERSONALIZED SHARE',
                dialogHeading: 'Create Personal Link',
                nameLabel: 'Recipient name or title (optional)',
                namePlaceholder: 'e.g. Alex, Sarah, Mr. Chen',
                previewPrefix: 'Greeting preview: ',
                bgmLabel: 'Default soundtrack',
                bgmVocalOpt: 'Vocal Party',
                bgmInstOpt: 'Instrumental',
                langOptLabel: 'Language',
                langAutoOpt: 'Auto',
                langZhOpt: '繁體中文',
                langEnOpt: 'English',
                shareNowBtn: 'Share Now',
                copyUrlBtn: 'Copy Link',
                copiedToast: 'Personal card link copied!',
                copyFailToast: 'Please copy the link above manually'
            },
            sparkToast: 'Happy New Year 2027! ✨'
        }
    };

    function sanitizeRecipient(raw) {
        if (!raw) return '';
        let clean = String(raw).trim();
        clean = clean.replace(/[\u0000-\u001f\u007f<>]/g, '');
        clean = clean.replace(/[,，。!！?？;；:：、\s]+$/g, '').trim();
        return clean.slice(0, 40);
    }

    function detectLang() {
        const params = new URLSearchParams(window.location.search);
        const override = (params.get('lang') || '').toLowerCase().trim();
        if (['zh', 'zh-hant', 'zh-tw', 'zh-cn', 'tc'].includes(override)) return 'zh-Hant';
        if (override === 'en') return 'en';

        const list = [];
        if (Array.isArray(navigator.languages)) list.push(...navigator.languages);
        if (navigator.language) list.push(navigator.language);
        if (navigator.userLanguage) list.push(navigator.userLanguage);

        const primary = (list[0] || 'en').toLowerCase();
        if (/^zh\b/.test(primary) || primary.startsWith('zh-') || primary.startsWith('zh_')) {
            return 'zh-Hant';
        }
        return 'en';
    }

    function getRecipient() {
        const params = new URLSearchParams(window.location.search);
        return sanitizeRecipient(params.get('to') || params.get('name') || '');
    }

    let currentLang = detectLang();
    const recipient = getRecipient();

    function getPack(lang) {
        return COPY[lang || currentLang] || COPY.en;
    }

    function setLang(lang) {
        currentLang = COPY[lang] ? lang : (lang && /^zh/i.test(lang) ? 'zh-Hant' : 'en');
        const pack = getPack(currentLang);
        document.documentElement.lang = pack.htmlLang;
        document.title = pack.docTitle;
        return currentLang;
    }

    function toggleLang() {
        return setLang(currentLang === 'zh-Hant' ? 'en' : 'zh-Hant');
    }

    function formatRecipient(pack) {
        if (!recipient) return pack.letter.defaultRecipient;
        return pack.letter.recipientFormat.replace('{name}', recipient);
    }

    setLang(currentLang);

    return {
        getLang: () => currentLang,
        getCopy: () => getPack(currentLang),
        setLang,
        toggleLang,
        getRecipient: () => recipient,
        formatRecipient
    };
})();
