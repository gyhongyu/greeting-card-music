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
                { main: '泰姬瑪哈 · 永恆之美', sub: '願新歲時光如大理石穹頂般溫潤典雅' },
                { main: '臺北 101 · 層峰躍升', sub: '步步高升、直衝雲霄，迎向璀璨新高峰' },
                { main: '東方明珠 · 萬家燈火', sub: '城市璀璨、前程似錦，照亮每段新航程' },
                { main: '盛開蓮華 · 平安喜樂', sub: '願身心澄明、花開富貴、萬事祥和' },
                { main: '星海漫遊 · 遠見啟程', sub: '在無垠星軌間，遇見更寬廣的世界' },
                { main: '愛與溫暖 · 常伴身旁', sub: '願每一份真心與善意，都被溫柔以待' },
                { main: '祈願天燈 · 心願升空', sub: '所有美好的祝福，都順著暖光奔赴而來' },
                { main: '舉杯歡慶 · 豐盈順遂', sub: '敬過去的精彩，更敬 2027 的無限可能' },
                { main: '榮耀加冕 · 耀眼綻放', sub: '願你的努力與才華，在今年熠熠生輝' },
                { main: '明月星辰 · 溫柔相伴', sub: '願每個夜晚都安寧舒心、美夢成真' },
                { main: '閃耀如星 · 希望長明', sub: '每一個夢想，都值得被整片夜空看見' },
                { main: '乘勢起飛 · 破雲致遠', sub: '2027 一路向前，直衝全新高度' },
                { main: '破繭蝶舞 · 自由喜樂', sub: '迎接嶄新蛻變，活出最絢爛的季節' },
                { main: '夢想升空 · 奔向遠方', sub: '乘著希望之風，開啟最精彩的新旅程' },
                { main: '璀璨如鑽 · 恒久閃耀', sub: '願珍貴的友誼與成就，歷久彌新' },
                { main: '樂聲飛揚 · 歡笑不斷', sub: '讓每一天都像今晚般輕快、充滿節奏' },
                { main: '環抱世界 · 四海同慶', sub: '跨越山海與時區，共祝 2027 平安豐盛' }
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
                { main: 'TAJ MAHAL · TIMELESS GRACE', sub: 'Wishing you enduring beauty, harmony, and peace' },
                { main: 'TAIPEI 101 · RISE HIGHER', sub: 'May 2027 lift you gracefully to dazzling new heights' },
                { main: 'ORIENTAL PEARL · BRIGHT HORIZONS', sub: 'Vibrant city lights and bold opportunities ahead' },
                { main: 'BLOOMING LOTUS · SERENE JOY', sub: 'Pure peace, warm blessings, and flourishing days' },
                { main: 'BEYOND NEW HORIZONS', sub: 'Explore vast orbits and bold new worlds in 2027' },
                { main: 'LOVE, WARMTH & GRACE', sub: 'May kindness and laughter surround everyone you cherish' },
                { main: 'RISING WISH LANTERNS', sub: 'Sending bright hopes soaring warmly into the night sky' },
                { main: 'CHEERS TO 2027', sub: 'Here is to unforgettable nights and triumphant days ahead' },
                { main: 'CROWNED IN BRILLIANCE', sub: 'May every dream you chase shine with timeless pride' },
                { main: 'MOONLIGHT & STARDUST', sub: 'Wishing you calm nights and bright inspiring mornings' },
                { main: 'SHINE LIKE A STAR', sub: 'Your brightest moments are rising across the midnight sky' },
                { main: 'READY FOR LIFTOFF', sub: 'Soar higher, dream bigger, and make 2027 extraordinary' },
                { main: 'SPREAD YOUR WINGS', sub: 'Embrace fresh beginnings and joyful transformation' },
                { main: 'DRIFT INTO WONDER', sub: 'May adventure and curiosity carry you far this year' },
                { main: 'DIAMOND BRILLIANCE', sub: 'Timeless friendships and sparkling success all year long' },
                { main: 'DANCE TO THE RHYTHM', sub: 'May every day play like a joyful celebration song' },
                { main: 'ONE WORLD · ONE LIGHT', sub: 'Warmest New Year wishes across every mile and timezone' }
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
