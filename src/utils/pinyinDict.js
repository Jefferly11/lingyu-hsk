// Kamus Pinyin & Detektor Nada Mandarin untuk Evaluasi Pelafalan Ketat (Nada 1-4 & Netral)

const TONE_MARK_MAP = {
  ā: ['a', 1], á: ['a', 2], ǎ: ['a', 3], à: ['a', 4],
  ē: ['e', 1], é: ['e', 2], ě: ['e', 3], è: ['e', 4],
  ī: ['i', 1], í: ['i', 2], ǐ: ['i', 3], ì: ['i', 4],
  ō: ['o', 1], ó: ['o', 2], ǒ: ['o', 3], ò: ['o', 4],
  ū: ['u', 1], ú: ['u', 2], ǔ: ['u', 3], ù: ['u', 4],
  ǖ: ['ü', 1], ǘ: ['ü', 2], ǚ: ['ü', 3], ǜ: ['ü', 4]
};

export const TONE_LABELS = {
  1: 'Nada 1 (ˉ Datar)',
  2: 'Nada 2 (ˊ Naik)',
  3: 'Nada 3 (ˇ Lengkung)',
  4: 'Nada 4 (ˋ Tegas)',
  5: 'Nada Netral'
};

// Ekstrak suku kata dasar (tanpa tanda nada) & nomor nada (1..5)
export function analyzePinyinSyllable(rawSyl = '') {
  let tone = 5;
  let base = '';
  const cleaned = rawSyl.trim().toLowerCase();
  for (const ch of cleaned) {
    if (TONE_MARK_MAP[ch]) {
      base += TONE_MARK_MAP[ch][0];
      tone = TONE_MARK_MAP[ch][1];
    } else if (/[a-züv]/.test(ch)) {
      base += ch === 'v' ? 'ü' : ch;
    } else if (/[1-5]/.test(ch)) {
      tone = Number(ch);
    }
  }
  return { display: rawSyl.trim(), base, tone };
}

// Daftar akhiran suku kata Mandarin standar (diurutkan dari terpanjang agar pemisahan kata majemuk seperti "xǐhuan" -> ["xǐ", "huan"] akurat)
const VALID_FINALS = [
  'iang', 'uang', 'iong', 'ueng',
  'ang', 'eng', 'ing', 'ong', 'iao', 'iou', 'uai', 'uei', 'ian', 'uan', 'üan', 'van', 'uen',
  'ia', 'ie', 'iu', 'ua', 'uo', 'ui', 'üe', 've',
  'ai', 'ei', 'ao', 'ou', 'an', 'en', 'in', 'un', 'ün', 'vn', 'er',
  'a', 'o', 'e', 'i', 'u', 'ü', 'v'
];

const INITIALS = [
  'zh', 'ch', 'sh',
  'b', 'p', 'm', 'f', 'd', 't', 'n', 'l',
  'g', 'k', 'h', 'j', 'q', 'x',
  'r', 'z', 'c', 's', 'y', 'w'
];

function stripToneChar(ch) {
  return TONE_MARK_MAP[ch] ? TONE_MARK_MAP[ch][0] : ch;
}

// Pisahkan satu kata Pinyin gabungan (misal "xǐhuan", "gāoxìng", "Yìndùníxīyà") menjadi array suku kata tunggal
function splitJoinedPinyinWord(word) {
  const cleanWord = word.replace(/[^A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/g, '');
  if (!cleanWord) return [];

  const lowerPlain = Array.from(cleanWord)
    .map((c) => stripToneChar(c.toLowerCase()))
    .join('');

  const memo = new Map();

  function solve(pos) {
    if (pos === lowerPlain.length) return [];
    if (memo.has(pos)) return memo.get(pos);

    const candidates = [];
    // Coba dengan konsonan awal + akhiran, maupun vokal langsung
    const possibleInitials = [...INITIALS.filter((ini) => lowerPlain.startsWith(ini, pos)), ''];

    for (const ini of possibleInitials) {
      const afterIni = pos + ini.length;
      for (const fin of VALID_FINALS) {
        if (lowerPlain.startsWith(fin, afterIni)) {
          const endPos = afterIni + fin.length;
          // Hindari memotong 'n' atau 'ng' secara salah bila huruf berikutnya adalah vokal yang butuh konsonan awal 'n'/'g'
          const rest = solve(endPos);
          if (rest !== null) {
            candidates.push([cleanWord.slice(pos, endPos), ...rest]);
          }
        }
      }
    }

    if (candidates.length === 0) {
      memo.set(pos, null);
      return null;
    }
    // Pilih pemisahan dengan jumlah suku kata paling wajar (suku kata terpanjang lebih diprioritaskan)
    candidates.sort((a, b) => a.length - b.length);
    memo.set(pos, candidates[0]);
    return candidates[0];
  }

  const split = solve(0);
  return split || [cleanWord];
}

// Selaraskan string Pinyin kalimat dengan jumlah karakter Hanzi secara 1-ke-1
export function splitSentencePinyinToChars(pinyinSentence = '', targetHanziClean = '') {
  const rawTokens = pinyinSentence
    .replace(/[，。！？、,.!?""“”']/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const syllables = [];
  for (const tok of rawTokens) {
    const parts = splitJoinedPinyinWord(tok);
    parts.forEach((p) => syllables.push(analyzePinyinSyllable(p)));
  }

  // Pastikan panjangnya selaras dengan targetHanziClean
  return Array.from(targetHanziClean).map((ch, idx) => {
    if (syllables[idx]) return syllables[idx];
    const fromDict = lookupCharPinyin(ch);
    return fromDict || { display: ch, base: '', tone: 5 };
  });
}

// Kamus karakter Mandarin -> [displayPinyin, base, tone]
// Mencakup kosakata HSK 1-6 di aplikasi serta ratusan homofon beda-nada yang sering muncul di SpeechRecognition saat pengguna salah nada!
const RAW_CHAR_DICT = {
  // Kata ganti & umum + homofon beda nada
  我: 'wǒ', 卧: 'wò', 握: 'wò', 窝: 'wō', 沃: 'wò',
  你: 'nǐ', 您: 'nín', 泥: 'ní', 逆: 'nì', 拟: 'nǐ',
  他: 'tā', 她: 'tā', 它: 'tā', 塔: 'tǎ', 踏: 'tà', 塌: 'tā',
  们: 'men', 门: 'mén', 闷: 'mèn',
  是: 'shì', 十: 'shí', 时: 'shí', 事: 'shì', 市: 'shì', 试: 'shì', 师: 'shī', 诗: 'shī', 使: 'shǐ', 史: 'shǐ', 识: 'shi', 实: 'shí',
  不: 'bù', 步: 'bù', 布: 'bù', 部: 'bù', 补: 'bǔ',
  的: 'de', 得: 'de', 地: 'dì', 低: 'dī', 底: 'dǐ', 弟: 'dì',
  了: 'le', 乐: 'lè',
  在: 'zài', 再: 'zài', 载: 'zǎi', 灾: 'zāi',
  有: 'yǒu', 又: 'yòu', 右: 'yòu', 友: 'yǒu', 由: 'yóu', 油: 'yóu', 游: 'yóu', 优: 'yōu',

  // Minuman, makanan & kesukaan + homofon beda nada
  喜: 'xǐ', 西: 'xī', 洗: 'xǐ', 系: 'xì', 细: 'xì', 吸: 'xī', 习: 'xí', 席: 'xí', 戏: 'xì',
  欢: 'huan', 换: 'huàn', 环: 'huán', 还: 'huán', 缓: 'huǎn',
  喝: 'hē', 河: 'hé', 和: 'hé', 合: 'hé', 盒: 'hé', 贺: 'hè', 何: 'hé',
  茶: 'chá', 叉: 'chā', 插: 'chā', 查: 'chá', 察: 'chá', 差: 'chà', 刹: 'chà',
  咖: 'kā', 卡: 'kǎ',
  啡: 'fēi', 飞: 'fēi', 肥: 'féi', 匪: 'fěi', 费: 'fèi', 非: 'fēi',
  水: 'shuǐ', 谁: 'shéi', 睡: 'shuì', 税: 'shuì', 吹: 'chuī',
  热: 'rè', 多: 'duō', 夺: 'duó', 朵: 'duǒ',

  // Sapaan, negara, keluarga & waktu
  好: 'hǎo', 号: 'hào', 毫: 'háo', 耗: 'hào',
  叫: 'jiào', 教: 'jiāo', 交: 'jiāo', 角: 'jiǎo', 脚: 'jiǎo', 觉: 'jué',
  迪: 'dí', 敌: 'dí', 笛: 'dí',
  很: 'hěn', 恨: 'hèn', 痕: 'hén',
  高: 'gāo', 搞: 'gǎo', 告: 'gào', 糕: 'gāo',
  兴: 'xìng', 星: 'xīng', 行: 'xíng', 型: 'xíng', 醒: 'xǐng', 姓: 'xìng',
  认: 'rèn', 人: 'rén', 忍: 'rěn', 任: 'rèn',
  印: 'yìn', 因: 'yīn', 音: 'yīn', 银: 'yín', 引: 'yǐn',
  度: 'dù', 读: 'dú', 毒: 'dú', 肚: 'dù', 堵: 'dǔ', 都: 'dōu',
  尼: 'ní',
  亚: 'yà', 牙: 'yá', 雅: 'yǎ', 压: 'yā',
  学: 'xué', 雪: 'xuě', 血: 'xuè',
  汉: 'hàn', 汗: 'hàn', 寒: 'hán', 喊: 'hǎn', 含: 'hán',
  语: 'yǔ', 雨: 'yǔ', 鱼: 'yú', 玉: 'yù', 遇: 'yù', 育: 'yù', 与: 'yǔ',
  今: 'jīn', 金: 'jīn', 仅: 'jǐn', 紧: 'jǐn', 进: 'jìn', 近: 'jìn', 尽: 'jìn',
  天: 'tiān', 田: 'tián', 甜: 'tián', 填: 'tián',
  爸: 'bà', 把: 'bǎ', 八: 'bā', 吧: 'ba', 拔: 'bá', 靶: 'bǎ',
  去: 'qù', 区: 'qū', 取: 'qǔ', 娶: 'qǔ', 趣: 'qù',
  校: 'xiào', 笑: 'xiào', 效: 'xiào', 小: 'xiǎo', 少: 'shǎo',
  现: 'xiàn', 先: 'xiān', 闲: 'xián', 显: 'xiǎn', 线: 'xiàn',
  点: 'diǎn', 电: 'diàn', 店: 'diàn', 典: 'diǎn',
  半: 'bàn', 班: 'bān', 搬: 'bān', 板: 'bǎn', 办: 'bàn',

  // HSK 2 - Transportasi, cuaca, perbandingan
  机: 'jī', 鸡: 'jī', 极: 'jí', 急: 'jí', 几: 'jǐ', 记: 'jì', 计: 'jì', 际: 'jì',
  比: 'bǐ', 笔: 'bǐ', 必: 'bì', 毕: 'bì', 鼻: 'bí', 逼: 'bī',
  火: 'huǒ', 活: 'huó', 或: 'huò', 货: 'huò',
  车: 'chē', 扯: 'chě', 彻: 'chè',
  快: 'kuài', 块: 'kuài', 筷: 'kuài',
  坐: 'zuò', 做: 'zuò', 作: 'zuò', 座: 'zuò', 左: 'zuǒ', 昨: 'zuó',
  铁: 'tiě', 贴: 'tiē',
  上: 'shàng', 商: 'shāng', 伤: 'shāng', 赏: 'shǎng', 尚: 'shàng',
  海: 'hǎi', 害: 'hài', 孩: 'hái',
  外: 'wài', 歪: 'wāi',
  面: 'miàn', 棉: 'mián', 免: 'miǎn',
  下: 'xià', 夏: 'xià', 吓: 'xià', 瞎: 'xiā', 匣: 'xiá',
  别: 'bié', 憋: 'biē', 瘪: 'biě',
  出: 'chū', 初: 'chū', 除: 'chú', 厨: 'chú', 楚: 'chǔ', 处: 'chù',
  生: 'shēng', 声: 'shēng', 升: 'shēng', 绳: 'shéng', 省: 'shěng', 胜: 'shèng', 剩: 'shèng',
  病: 'bìng', 冰: 'bīng', 兵: 'bīng', 饼: 'bǐng', 并: 'bìng',
  候: 'hou', 后: 'hòu', 厚: 'hòu', 猴: 'hóu',
  要: 'yào', 药: 'yào', 腰: 'yāo', 摇: 'yáo', 咬: 'yǎo',
  为: 'wèi', 位: 'wèi', 未: 'wèi', 味: 'wèi', 围: 'wéi', 伟: 'wěi', 威: 'wēi',
  所: 'suǒ', 索: 'suǒ', 锁: 'suǒ',
  以: 'yǐ', 已: 'yǐ', 椅: 'yǐ', 一: 'yī', 医: 'yī', 衣: 'yī', 姨: 'yí', 疑: 'yí', 意: 'yì', 义: 'yì', 易: 'yì',
  气: 'qì', 七: 'qī', 期: 'qī', 齐: 'qí', 骑: 'qí', 起: 'qǐ',
  暖: 'nuǎn',

  // HSK 3 & 4
  请: 'qǐng', 清: 'qīng', 轻: 'qīng', 情: 'qíng', 晴: 'qíng', 庆: 'qìng',
  书: 'shū', 输: 'shū', 叔: 'shū', 熟: 'shú', 数: 'shǔ', 树: 'shù',
  放: 'fàng', 方: 'fāng', 房: 'fáng', 防: 'fáng', 访: 'fǎng',
  桌: 'zhuō', 捉: 'zhuō',
  子: 'zi', 字: 'zì', 自: 'zì', 紫: 'zǐ',
  经: 'jīng', 京: 'jīng', 精: 'jīng', 景: 'jǐng', 静: 'jìng', 境: 'jìng',
  业: 'yè', 夜: 'yè', 页: 'yè', 叶: 'yè', 爷: 'yé', 野: 'yě', 也: 'yě',
  完: 'wán', 玩: 'wán', 碗: 'wǎn', 晚: 'wǎn', 万: 'wàn',
  虽: 'suī', 随: 'suí', 岁: 'suì', 碎: 'suì',
  然: 'rán', 染: 'rǎn',
  容: 'róng', 荣: 'róng',
  但: 'dàn', 单: 'dān', 担: 'dān', 胆: 'dǎn', 蛋: 'dàn',
  思: 'si', 司: 'sī', 私: 'sī', 死: 'sǐ', 四: 'sì', 似: 'sì',
  护: 'hù', 湖: 'hú', 虎: 'hǔ', 户: 'hù', 互: 'hù',
  照: 'zhào', 找: 'zhǎo', 早: 'zǎo', 造: 'zào',
  拿: 'ná', 那: 'nà', 哪: 'nǎ',
  来: 'lái', 赖: 'lài',
  检: 'jiǎn', 简: 'jiǎn', 见: 'jiàn', 件: 'jiàn', 健: 'jiàn', 建: 'jiàn',
  工: 'gōng', 公: 'gōng', 功: 'gōng', 共: 'gòng', 贡: 'gòng',
  验: 'yàn', 眼: 'yǎn', 演: 'yǎn', 严: 'yán', 言: 'yán',
  考: 'kǎo', 靠: 'kào', 烤: 'kǎo',
  成: 'chéng', 城: 'chéng', 程: 'chéng', 乘: 'chéng', 称: 'chēng',
  绩: 'jì', 积: 'jī', 基: 'jī', 级: 'jí',
  更: 'gèng', 耕: 'gēng',
  重: 'zhòng', 中: 'zhōng', 钟: 'zhōng', 种: 'zhǒng', 众: 'zhòng',
  只: 'zhǐ', 知: 'zhī', 支: 'zhī', 直: 'zhí', 值: 'zhí', 职: 'zhí', 止: 'zhǐ', 至: 'zhì', 制: 'zhì', 智: 'zhì',
  坚: 'jiān', 间: 'jiān', 肩: 'jiān',
  持: 'chí', 迟: 'chí', 尺: 'chǐ', 齿: 'chǐ',
  努: 'nǔ', 怒: 'nù',
  力: 'lì', 立: 'lì', 利: 'lì', 历: 'lì', 离: 'lí', 梨: 'lí', 里: 'lǐ', 理: 'lǐ', 礼: 'lǐ',
  就: 'jiù', 九: 'jiǔ', 久: 'jiǔ', 酒: 'jiǔ', 旧: 'jiù', 救: 'jiù',
  定: 'dìng', 顶: 'dǐng', 订: 'dìng',
  能: 'néng',
  阅: 'yuè', 月: 'yuè', 越: 'yuè', 约: 'yuē',
  扩: 'kuò', 阔: 'kuò',
  大: 'dà', 打: 'dǎ', 达: 'dá', 答: 'dá',
  词: 'cí', 次: 'cì', 此: 'cǐ',
  汇: 'huì', 会: 'huì', 回: 'huí', 毁: 'huǐ',
  量: 'liàng', 两: 'liǎng', 良: 'liáng', 凉: 'liáng', 亮: 'liàng',
  而: 'ér', 二: 'èr', 耳: 'ěr', 儿: 'ér',
  且: 'qiě', 切: 'qiē',
  开: 'kāi', 凯: 'kǎi',
  界: 'jiè', 借: 'jiè', 姐: 'jiě', 解: 'jiě', 接: 'jiē', 街: 'jiē', 结: 'jié', 节: 'jié',
  对: 'duì', 队: 'duì', 堆: 'duī',
  这: 'zhè', 着: 'zhe', 者: 'zhě',
  合: 'hé',
  果: 'guǒ', 国: 'guó', 过: 'guò', 锅: 'guō',
  感: 'gǎn', 敢: 'gǎn', 干: 'gān', 赶: 'gǎn',
  到: 'dào', 道: 'dào', 导: 'dǎo', 岛: 'dǎo', 倒: 'dǎo', 刀: 'dāo',
  常: 'cháng', 长: 'cháng', 场: 'chǎng', 厂: 'chǎng', 唱: 'chàng',
  满: 'mǎn', 慢: 'màn', 忙: 'máng',

  // HSK 5 & 6
  保: 'bǎo', 包: 'bāo', 报: 'bào', 抱: 'bào', 饱: 'bǎo',
  态: 'tài', 太: 'tài', 台: 'tái', 抬: 'tái',
  同: 'tóng', 通: 'tōng', 痛: 'tòng', 统: 'tǒng',
  责: 'zé', 则: 'zé', 择: 'zé',
  科: 'kē', 棵: 'kē', 壳: 'ké', 可: 'kě', 渴: 'kě', 课: 'kè', 客: 'kè', 刻: 'kè',
  技: 'jì',
  创: 'chuàng', 窗: 'chuāng', 床: 'chuáng', 闯: 'chuǎng',
  新: 'xīn', 心: 'xīn', 信: 'xìn',
  正: 'zhèng', 争: 'zhēng', 整: 'zhěng', 证: 'zhèng', 政: 'zhèng',
  断: 'duàn', 段: 'duàn', 短: 'duǎn',
  推: 'tuī', 腿: 'tuǐ', 退: 'tuì',
  动: 'dòng', 东: 'dōng', 冬: 'dōng', 懂: 'dǒng',
  社: 'shè', 设: 'shè', 蛇: 'shé', 舍: 'shě',
  沟: 'gōu', 够: 'gòu', 狗: 'gǒu',
  避: 'bì',
  许: 'xǔ', 需: 'xū', 须: 'xū', 续: 'xù', 序: 'xù',
  误: 'wù', 无: 'wú', 五: 'wǔ', 午: 'wǔ', 舞: 'wǔ', 物: 'wù', 务: 'wù',
  何: 'hé',
  情: 'qíng',
  半: 'bàn',
  途: 'tú', 图: 'tú', 土: 'tǔ', 兔: 'tù', 突: 'tū',
  废: 'fèi',
  否: 'fǒu',
  将: 'jiāng', 讲: 'jiǎng', 降: 'jiàng',
  前: 'qián', 钱: 'qián', 千: 'qiān', 浅: 'qiǎn', 欠: 'qiàn',
  弃: 'qì',
  论: 'lùn', 轮: 'lún',
  践: 'jiàn',
  相: 'xiāng', 香: 'xiāng', 乡: 'xiāng', 想: 'xiǎng', 响: 'xiǎng', 向: 'xiàng', 像: 'xiàng',
  辅: 'fǔ', 父: 'fù', 负: 'fù', 富: 'fù', 复: 'fù', 服: 'fú', 福: 'fú',
  缺: 'quē', 却: 'què', 确: 'què',
  跨: 'kuà', 夸: 'kuā',
  文: 'wén', 闻: 'wén', 问: 'wèn', 稳: 'wěn', 温: 'wēn',
  化: 'huà', 花: 'huā', 华: 'huá', 画: 'huà', 话: 'huà',
  流: 'liú', 留: 'liú', 六: 'liù',
  助: 'zhù', 住: 'zhù', 注: 'zhù', 祝: 'zhù', 主: 'zhǔ', 猪: 'zhū',
  于: 'yú',
  增: 'zēng',
  各: 'gè', 个: 'gè', 哥: 'gē', 歌: 'gē',
  民: 'mín', 敏: 'mǐn',
  之: 'zhī',
  平: 'píng', 瓶: 'píng', 苹: 'píng', 评: 'píng',
  衡: 'héng',
  永: 'yǒng', 勇: 'yǒng', 用: 'yòng'
};

export function lookupCharPinyin(char) {
  const py = RAW_CHAR_DICT[char];
  if (!py) return null;
  return analyzePinyinSyllable(py);
}
