// Korpus Kosakata, Kalimat Konteks & Pola Tata Bahasa KHUSUS PER LEVEL HSK 1–6 (NON-KUMULATIF)
// Digunakan oleh Mesin Generator Bank Latihan (1.000–3.000+ variasi soal per level), Flashcard SRS, dan Ujian HSK Acak.

export const HSK_PRACTICE_TARGETS = {
  1: { targetQuestions: 1000, label: '1.000 Soal Latihan Khusus HSK 1', newWords: 500 },
  2: { targetQuestions: 1500, label: '1.500 Soal Latihan Khusus HSK 2', newWords: 772 },
  3: { targetQuestions: 2000, label: '2.000 Soal Latihan Khusus HSK 3', newWords: 973 },
  4: { targetQuestions: 2200, label: '2.200 Soal Latihan Khusus HSK 4', newWords: 1000 },
  5: { targetQuestions: 2600, label: '2.600 Soal Latihan Khusus HSK 5', newWords: 1071 },
  6: { targetQuestions: 3000, label: '3.000 Soal Latihan Khusus HSK 6', newWords: 1140 }
};

export const TONE_TRAINER_SETS = [
  {
    base: 'ma',
    title: 'Latihan Klasik "ma"',
    tones: [
      { tone: 1, char: '妈', pinyin: 'mā', meaning: 'ibu', contour: 'Datar tinggi (55)' },
      { tone: 2, char: '麻', pinyin: 'má', meaning: 'rami / kebas', contour: 'Naik tajam (35)' },
      { tone: 3, char: '马', pinyin: 'mǎ', meaning: 'kuda', contour: 'Turun lalu naik (214)' },
      { tone: 4, char: '骂', pinyin: 'mà', meaning: 'memarahi', contour: 'Turun tegas (51)' }
    ]
  },
  {
    base: 'mai',
    title: 'Beli vs Jual ("mai")',
    tones: [
      { tone: 3, char: '买', pinyin: 'mǎi', meaning: 'membeli', contour: 'Lengkung (214)' },
      { tone: 4, char: '卖', pinyin: 'mài', meaning: 'menjual', contour: 'Turun tegas (51)' }
    ]
  },
  {
    base: 'tang',
    title: 'Sup vs Gula ("tang")',
    tones: [
      { tone: 1, char: '汤', pinyin: 'tāng', meaning: 'sup', contour: 'Datar tinggi (55)' },
      { tone: 2, char: '糖', pinyin: 'táng', meaning: 'gula / permen', contour: 'Naik (35)' },
      { tone: 3, char: '躺', pinyin: 'tǎng', meaning: 'berbaring', contour: 'Lengkung (214)' },
      { tone: 4, char: '烫', pinyin: 'tàng', meaning: 'panas menyengat', contour: 'Turun tegas (51)' }
    ]
  },
  {
    base: 'wen',
    title: 'Cium vs Tanya ("wen")',
    tones: [
      { tone: 1, char: '温', pinyin: 'wēn', meaning: 'hangat / suhu', contour: 'Datar tinggi (55)' },
      { tone: 2, char: '文', pinyin: 'wén', meaning: 'tulisan / budaya', contour: 'Naik (35)' },
      { tone: 3, char: '吻', pinyin: 'wěn', meaning: 'mencium', contour: 'Lengkung (214)' },
      { tone: 4, char: '问', pinyin: 'wèn', meaning: 'bertanya', contour: 'Turun tegas (51)' }
    ]
  }
];

export const HSK_GRAMMAR_GUIDES = {
  1: [
    { pattern: 'Subjek + 喜欢 + Kata Kerja / Benda', meaning: 'Menyatakan kesukaan', example: '我喜欢喝茶。', pinyin: 'Wǒ xǐhuan hē chá.', indo: 'Saya suka minum teh.' },
    { pattern: 'Kalimat + 吗？', meaning: 'Kalimat tanya Ya/Tidak', example: '你是学生吗？', pinyin: 'Nǐ shì xuésheng ma?', indo: 'Apakah kamu seorang pelajar?' },
    { pattern: 'Subjek + 在 + Tempat + Kata Kerja', meaning: 'Melakukan sesuatu di suatu tempat', example: '我在学校学习汉语。', pinyin: 'Wǒ zài xuéxiào xuéxí Hànyǔ.', indo: 'Saya belajar Mandarin di sekolah.' }
  ],
  2: [
    { pattern: 'A + 比 + B + Kata Sifat', meaning: 'Perbandingan (A lebih ... daripada B)', example: '飞机比火车快。', pinyin: 'Fēijī bǐ huǒchē kuài.', indo: 'Pesawat lebih cepat daripada kereta api.' },
    { pattern: '因为…，所以…', meaning: 'Hubungan sebab-akibat (Karena..., maka...)', example: '因为下雨，所以我没去。', pinyin: 'Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.', indo: 'Karena hujan, maka saya tidak pergi.' },
    { pattern: '别 + Kata Kerja', meaning: 'Larangan (Jangan ...)', example: '外面下雨了，别出去。', pinyin: 'Wàimiàn xià yǔ le, bié chūqù.', indo: 'Di luar sedang hujan, jangan keluar.' }
  ],
  3: [
    { pattern: 'Subjek + 把 + Objek + Kata Kerja + Hasil', meaning: 'Menekankan perubahan/perlakuan terhadap objek', example: '请把书放在桌子上。', pinyin: 'Qǐng bǎ shū fàng zài zhuōzi shàng.', indo: 'Tolong letakkan buku di atas meja.' },
    { pattern: '虽然…，但是…', meaning: 'Pertentangan (Walaupun..., tetapi...)', example: '虽然汉语很难，但是很有意思。', pinyin: 'Suīrán Hànyǔ hěn nán, dànshì hěn yǒuyìsi.', indo: 'Walaupun Mandarin sulit, tetapi sangat menarik.' },
    { pattern: '越来越 + Kata Sifat', meaning: 'Semakin lama semakin ...', example: '天气越来越暖和了。', pinyin: 'Tiānqì yuèláiyuè nuǎnhuo le.', indo: 'Cuaca semakin lama semakin hangat.' }
  ],
  4: [
    { pattern: '不仅…，而且…', meaning: 'Tidak hanya..., tetapi juga...', example: '他不仅聪明，而且非常努力。', pinyin: 'Tā bùjǐn cōngming, érqiě fēicháng nǔlì.', indo: 'Dia tidak hanya pintar, tetapi juga sangat gigih.' },
    { pattern: '只要…，就…', meaning: 'Syarat cukup (Asalkan..., pasti...)', example: '只要坚持努力，就一定能成功。', pinyin: 'Zhǐyào jiānchí nǔlì, jiù yídìng néng chénggōng.', indo: 'Asalkan tekun berusaha, pasti bisa berhasil.' },
    { pattern: '不管…，都…', meaning: 'Tidak peduli..., tetap...', example: '不管遇到什么困难，都不能放弃。', pinyin: 'Bùguǎn yùdào shénme kùnnan, dōu bù néng fàngqì.', indo: 'Tidak peduli kesulitan apa yang dihadapi, tidak boleh menyerah.' }
  ],
  5: [
    { pattern: '随着 + Perubahan，…', meaning: 'Seiring dengan terjadinya...', example: '随着科技的发展，生活更方便了。', pinyin: 'Suízhe kējì de fāzhǎn, shēnghuó gèng fāngbiàn le.', indo: 'Seiring perkembangan teknologi, hidup makin praktis.' },
    { pattern: '与其 A，不如 B', meaning: 'Daripada A, lebih baik B', example: '与其抱怨，不如马上行动。', pinyin: 'Yǔqí bàoyuàn, bùrú mǎshàng xíngdòng.', indo: 'Daripada mengeluh, lebih baik segera bertindak.' },
    { pattern: '既…，又…', meaning: 'Baik ... maupun ... (sekaligus)', example: '这个方法既省时间又省钱。', pinyin: 'Zhège fāngfǎ jì shěng shíjiān yòu shěng qián.', indo: 'Cara ini sekaligus menghemat waktu dan uang.' }
  ],
  6: [
    { pattern: '之所以…，是因为…', meaning: 'Alasan mengapa ... adalah karena ...', example: '他之所以成功，是因为从不半途而废。', pinyin: 'Tā zhīsuǒyǐ chénggōng, shì yīnwèi cóng bù bàntú érfèi.', indo: 'Alasan ia berhasil adalah karena tidak pernah menyerah di tengah jalan.' },
    { pattern: '与其说 A，不如说 B', meaning: 'Alih-alih disebut A, lebih tepat disebut B', example: '与其说这是挑战，不如说是机遇。', pinyin: 'Yǔqí shuō zhè shì tiǎozhàn, bùrú shuō shì jīyù.', indo: 'Alih-alih disebut tantangan, ini lebih tepat disebut peluang.' },
    { pattern: '相辅相成 (Chengyu)', meaning: 'Saling melengkapi satu sama lain', example: '理论与实践相辅相成，缺一不可。', pinyin: 'Lǐlùn yǔ shíjiàn xiāngfǔ xiāngchéng, quē yī bù kě.', indo: 'Teori dan praktik saling melengkapi, tak satu pun boleh hilang.' }
  ]
};

// Bank Kosakata Khusus PER LEVEL (NON-KUMULATIF) dengan kalimat contoh + rumpang (blank)
export const HSK_CORPUS = {
  1: [
    { hanzi: '我', pinyin: 'wǒ', meaning: 'saya / aku', cat: 'Kata Ganti', radical: '戈', strokes: 7, sentence: '我是印度尼西亚人。', sPinyin: 'Wǒ shì Yìndùníxīyà rén.', sIndo: 'Saya adalah orang Indonesia.' },
    { hanzi: '你', pinyin: 'nǐ', meaning: 'kamu', cat: 'Kata Ganti', radical: '亻', strokes: 7, sentence: '你今天怎么样？', sPinyin: 'Nǐ jīntiān zěnmeyàng?', sIndo: 'Bagaimana kabarmu hari ini?' },
    { hanzi: '喜欢', pinyin: 'xǐhuan', meaning: 'suka / menyukai', cat: 'Kata Kerja', radical: '口', strokes: 12, sentence: '我喜欢喝中国茶。', sPinyin: 'Wǒ xǐhuan hē Zhōngguó chá.', sIndo: 'Saya suka minum teh Tiongkok.' },
    { hanzi: '喝', pinyin: 'hē', meaning: 'minum', cat: 'Kata Kerja', radical: '口', strokes: 12, sentence: '妈妈每天早上喝水。', sPinyin: 'Māma měitiān zǎoshang hē shuǐ.', sIndo: 'Ibu minum air setiap pagi.' },
    { hanzi: '茶', pinyin: 'chá', meaning: 'teh', cat: 'Minuman', radical: '艹', strokes: 9, sentence: '这杯茶很好喝。', sPinyin: 'Zhè bēi chá hěn hǎohē.', sIndo: 'Secangkir teh ini sangat enak.' },
    { hanzi: '咖啡', pinyin: 'kāfēi', meaning: 'kopi', cat: 'Minuman', radical: '口', strokes: 8, sentence: '我不喝咖啡，我喝水。', sPinyin: 'Wǒ bù hē kāfēi, wǒ hē shuǐ.', sIndo: 'Saya tidak minum kopi, saya minum air.' },
    { hanzi: '水', pinyin: 'shuǐ', meaning: 'air', cat: 'Minuman', radical: '水', strokes: 4, sentence: '请给我一杯水。', sPinyin: 'Qǐng gěi wǒ yì bēi shuǐ.', sIndo: 'Tolong beri saya segelas air.' },
    { hanzi: '吃', pinyin: 'chī', meaning: 'makan', cat: 'Kata Kerja', radical: '口', strokes: 6, sentence: '中午我们一起吃饭。', sPinyin: 'Zhōngwǔ wǒmen yìqǐ chīfàn.', sIndo: 'Siang ini kita makan bersama.' },
    { hanzi: '苹果', pinyin: 'píngguǒ', meaning: 'apel', cat: 'Makanan', radical: '艹', strokes: 8, sentence: '这个苹果又大又甜。', sPinyin: 'Zhège píngguǒ yòu dà yòu tián.', sIndo: 'Apel ini besar dan manis.' },
    { hanzi: '米饭', pinyin: 'mǐfàn', meaning: 'nasi putih', cat: 'Makanan', radical: '米', strokes: 6, sentence: '我很喜欢吃米饭。', sPinyin: 'Wǒ hěn xǐhuan chī mǐfàn.', sIndo: 'Saya sangat suka makan nasi.' },
    { hanzi: '老师', pinyin: 'lǎoshī', meaning: 'guru', cat: 'Profesi', radical: '耂', strokes: 6, sentence: '王老师教我们汉语。', sPinyin: 'Wáng lǎoshī jiāo wǒmen Hànyǔ.', sIndo: 'Guru Wang mengajari kami bahasa Mandarin.' },
    { hanzi: '学生', pinyin: 'xuésheng', meaning: 'pelajar / siswa', cat: 'Profesi', radical: '子', strokes: 8, sentence: '教室里有很多学生。', sPinyin: 'Jiàoshì lǐ yǒu hěn duō xuésheng.', sIndo: 'Di dalam kelas ada banyak siswa.' },
    { hanzi: '学校', pinyin: 'xuéxiào', meaning: 'sekolah', cat: 'Tempat', radical: '子', strokes: 8, sentence: '我早上八点去学校。', sPinyin: 'Wǒ zǎoshang bā diǎn qù xuéxiào.', sIndo: 'Saya pergi ke sekolah jam 8 pagi.' },
    { hanzi: '医院', pinyin: 'yīyuàn', meaning: 'rumah sakit', cat: 'Tempat', radical: '匚', strokes: 7, sentence: '姐姐在医院工作。', sPinyin: 'Jiějie zài yīyuàn gōngzuò.', sIndo: 'Kakak perempuan bekerja di rumah sakit.' },
    { hanzi: '朋友', pinyin: 'péngyou', meaning: 'teman', cat: 'Orang', radical: '月', strokes: 8, sentence: '他是我的好朋友。', sPinyin: 'Tā shì wǒ de hǎo péngyou.', sIndo: 'Dia adalah teman baik saya.' },
    { hanzi: '谢谢', pinyin: 'xièxie', meaning: 'terima kasih', cat: 'Ungkapan', radical: '讠', strokes: 12, sentence: '非常谢谢你的帮助。', sPinyin: 'Fēicháng xièxie nǐ de bāngzhù.', sIndo: 'Terima kasih banyak atas bantuanmu.' },
    { hanzi: '今天', pinyin: 'jīntiān', meaning: 'hari ini', cat: 'Waktu', radical: '人', strokes: 4, sentence: '今天天气非常好。', sPinyin: 'Jīntiān tiānqì fēicháng hǎo.', sIndo: 'Cuaca hari ini sangat bagus.' },
    { hanzi: '明天', pinyin: 'míngtiān', meaning: 'besok', cat: 'Waktu', radical: '日', strokes: 8, sentence: '明天上午我有汉语课。', sPinyin: 'Míngtiān shàngwǔ wǒ yǒu Hànyǔ kè.', sIndo: 'Besok pagi saya ada kelas Mandarin.' },
    { hanzi: '现在', pinyin: 'xiànzài', meaning: 'sekarang', cat: 'Waktu', radical: '王', strokes: 8, sentence: '现在已经八点半了。', sPinyin: 'Xiànzài yǐjīng bā diǎn bàn le.', sIndo: 'Sekarang sudah jam setengah sembilan.' },
    { hanzi: '学习', pinyin: 'xuéxí', meaning: 'belajar', cat: 'Kata Kerja', radical: '子', strokes: 8, sentence: '我每天晚上学习汉字。', sPinyin: 'Wǒ měitiān wǎnshang xuéxí Hànzì.', sIndo: 'Saya belajar huruf Hanzi setiap malam.' },
    { hanzi: '认识', pinyin: 'rènshi', meaning: 'mengenal / berkenalan', cat: 'Kata Kerja', radical: '讠', strokes: 4, sentence: '很高兴认识你。', sPinyin: 'Hěn gāoxìng rènshi nǐ.', sIndo: 'Senang berkenalan denganmu.' },
    { hanzi: '高兴', pinyin: 'gāoxìng', meaning: 'senang / gembira', cat: 'Kata Sifat', radical: '高', strokes: 10, sentence: '见到你我非常高兴。', sPinyin: 'Jiàndào nǐ wǒ fēicháng gāoxìng.', sIndo: 'Saya sangat senang bertemu denganmu.' },
    { hanzi: '大', pinyin: 'dà', meaning: 'besar', cat: 'Kata Sifat', radical: '大', strokes: 3, sentence: '这个房间很大很干净。', sPinyin: 'Zhège fángjiān hěn dà hěn gānjìng.', sIndo: 'Kamar ini sangat besar dan bersih.' },
    { hanzi: '好', pinyin: 'hǎo', meaning: 'baik / bagus', cat: 'Kata Sifat', radical: '女', strokes: 6, sentence: '这个主意非常好。', sPinyin: 'Zhège zhǔyi fēicháng hǎo.', sIndo: 'Ide ini sangat bagus.' },
    { hanzi: '人', pinyin: 'rén', meaning: 'orang / manusia', cat: 'Orang', radical: '人', strokes: 2, sentence: '公园里有很多人。', sPinyin: 'Gōngyuán lǐ yǒu hěn duō rén.', sIndo: 'Di dalam taman ada banyak orang.' },
    { hanzi: '买', pinyin: 'mǎi', meaning: 'membeli', cat: 'Kata Kerja', radical: '乙', strokes: 6, sentence: '妈妈去商店买水果。', sPinyin: 'Māma qù shāngdiàn mǎi shuǐguǒ.', sIndo: 'Ibu pergi ke toko membeli buah.' },
    { hanzi: '书', pinyin: 'shū', meaning: 'buku', cat: 'Benda', radical: '乙', strokes: 4, sentence: '我买了两本中文书。', sPinyin: 'Wǒ mǎi le liǎng běn Zhōngwén shū.', sIndo: 'Saya membeli dua buah buku bahasa Mandarin.' },
    { hanzi: '电脑', pinyin: 'diànnǎo', meaning: 'komputer', cat: 'Benda', radical: '田', strokes: 5, sentence: '哥哥在用电脑工作。', sPinyin: 'Gēge zài yòng diànnǎo gōngzuò.', sIndo: 'Kakak laki-laki sedang memakai komputer untuk bekerja.' },
    { hanzi: '电话', pinyin: 'diànhuà', meaning: 'telepon', cat: 'Benda', radical: '田', strokes: 5, sentence: '晚上我给你打电话。', sPinyin: 'Wǎnshang wǒ gěi nǐ dǎ diànhuà.', sIndo: 'Malam ini saya akan meneleponmu.' },
    { hanzi: '天气', pinyin: 'tiānqì', meaning: 'cuaca', cat: 'Alam', radical: '大', strokes: 4, sentence: '北京秋天的天气很舒服。', sPinyin: 'Běijīng qiūtiān de tiānqì hěn shūfu.', sIndo: 'Cuaca musim gugur di Beijing sangat nyaman.' }
  ],
  2: [
    { hanzi: '比', pinyin: 'bǐ', meaning: 'dibandingkan / daripada', cat: 'Tata Bahasa', radical: '比', strokes: 4, sentence: '飞机比火车快得多。', sPinyin: 'Fēijī bǐ huǒchē kuài de duō.', sIndo: 'Pesawat jauh lebih cepat daripada kereta api.' },
    { hanzi: '飞机', pinyin: 'fēijī', meaning: 'pesawat terbang', cat: 'Transportasi', radical: '飞', strokes: 3, sentence: '我们坐飞机去上海。', sPinyin: 'Wǒmen zuò fēijī qù Shànghǎi.', sIndo: 'Kami naik pesawat pergi ke Shanghai.' },
    { hanzi: '火车', pinyin: 'huǒchē', meaning: 'kereta api', cat: 'Transportasi', radical: '火', strokes: 4, sentence: '火车站离我家不远。', sPinyin: 'Huǒchēzhàn lí wǒ jiā bù yuǎn.', sIndo: 'Stasiun kereta api tidak jauh dari rumah saya.' },
    { hanzi: '机场', pinyin: 'jīchǎng', meaning: 'bandara', cat: 'Tempat', radical: '木', strokes: 6, sentence: '从这里到机场要四十分钟。', sPinyin: 'Cóng zhèlǐ dào jīchǎng yào sìshí fēnzhōng.', sIndo: 'Dari sini ke bandara membutuhkan 40 menit.' },
    { hanzi: '地铁', pinyin: 'dìtiě', meaning: 'kereta bawah tanah / MRT', cat: 'Transportasi', radical: '土', strokes: 6, sentence: '上班高峰坐地铁最方便。', sPinyin: 'Shàngbān gāofēng zuò dìtiě zuì fāngbiàn.', sIndo: 'Saat jam sibuk kerja, naik MRT paling praktis.' },
    { hanzi: '因为', pinyin: 'yīnwèi', meaning: 'karena', cat: 'Konjungsi', radical: '囗', strokes: 6, sentence: '因为下大雨，比赛取消了。', sPinyin: 'Yīnwèi xià dà yǔ, bǐsài qǔxiāo le.', sIndo: 'Karena turun hujan deras, pertandingan dibatalkan.' },
    { hanzi: '所以', pinyin: 'suǒyǐ', meaning: 'oleh karena itu / jadi', cat: 'Konjungsi', radical: '户', strokes: 8, sentence: '路很滑，所以要慢慢走。', sPinyin: 'Lù hěn huá, suǒyǐ yào mànman zǒu.', sIndo: 'Jalannya sangat licin, jadi harus berjalan pelan-pelan.' },
    { hanzi: '生病', pinyin: 'shēngbìng', meaning: 'jatuh sakit', cat: 'Kesehatan', radical: '生', strokes: 5, sentence: '生病的时候要多休息。', sPinyin: 'Shēngbìng de shíhou yào duō xiūxi.', sIndo: 'Saat jatuh sakit harus banyak beristirahat.' },
    { hanzi: '休息', pinyin: 'xiūxi', meaning: 'beristirahat', cat: 'Aktivitas', radical: '亻', strokes: 6, sentence: '你累了，先休息一会儿吧。', sPinyin: 'Nǐ lèi le, xiān xiūxi yíhuìr ba.', sIndo: 'Kamu lelah, istirahatlah sebentar dulu.' },
    { hanzi: '准备', pinyin: 'zhǔnbèi', meaning: 'mempersiapkan / bersiap', cat: 'Kata Kerja', radical: '冫', strokes: 10, sentence: '我已经准备好考试了。', sPinyin: 'Wǒ yǐjīng zhǔnbèi hǎo kǎoshì le.', sIndo: 'Saya sudah bersiap menghadapi ujian.' },
    { hanzi: '运动', pinyin: 'yùndòng', meaning: 'berolahraga', cat: 'Aktivitas', radical: '辶', strokes: 7, sentence: '每天坚持运动对身体很好。', sPinyin: 'Měitiān jiānchí yùndòng duì shēntǐ hěn hǎo.', sIndo: 'Rutin berolahraga setiap hari sangat baik bagi tubuh.' },
    { hanzi: '便宜', pinyin: 'piányi', meaning: 'murah', cat: 'Kata Sifat', radical: '亻', strokes: 9, sentence: '这家店的水果既新鲜又便宜。', sPinyin: 'Zhè jiā diàn de shuǐguǒ jì xīnxiān yòu piányi.', sIndo: 'Buah di toko ini segar sekaligus murah.' },
    { hanzi: '贵', pinyin: 'guì', meaning: 'mahal', cat: 'Kata Sifat', radical: '贝', strokes: 9, sentence: '这件外套太贵了。', sPinyin: 'Zhè jiàn wàitào tài guì le.', sIndo: 'Jaket ini terlalu mahal.' },
    { hanzi: '下雨', pinyin: 'xià yǔ', meaning: 'turun hujan', cat: 'Cuaca', radical: '雨', strokes: 8, sentence: '外面下雨了，记得带伞。', sPinyin: 'Wàimiàn xià yǔ le, jìde dài sǎn.', sIndo: 'Di luar turun hujan, ingat bawa payung.' },
    { hanzi: '快', pinyin: 'kuài', meaning: 'cepat', cat: 'Kata Sifat', radical: '忄', strokes: 7, sentence: '时间过得真快啊！', sPinyin: 'Shíjiān guò de zhēn kuài a!', sIndo: 'Waktu berlalu sungguh cepat!' },
    { hanzi: '慢', pinyin: 'màn', meaning: 'lambat', cat: 'Kata Sifat', radical: '忄', strokes: 14, sentence: '请说慢一点儿，我没听清。', sPinyin: 'Qǐng shuō màn yìdiǎnr, wǒ méi tīngqīng.', sIndo: 'Tolong bicara lebih pelan, saya kurang jelas mendengar.' },
    { hanzi: '帮助', pinyin: 'bāngzhù', meaning: 'membantu / bantuan', cat: 'Kata Kerja', radical: '巾', strokes: 9, sentence: '同学们互相帮助学习。', sPinyin: 'Tóngxuémen hùxiāng bāngzhù xuéxí.', sIndo: 'Teman-teman sekelas saling membantu belajar.' },
    { hanzi: '希望', pinyin: 'xīwàng', meaning: 'berharap / harapan', cat: 'Kata Kerja', radical: '巾', strokes: 7, sentence: '我希望明年能去中国旅游。', sPinyin: 'Wǒ xīwàng míngnián néng qù Zhōngguó lǚyóu.', sIndo: 'Saya berharap tahun depan bisa berwisata ke Tiongkok.' },
    { hanzi: '问题', pinyin: 'wèntí', meaning: 'pertanyaan / masalah', cat: 'Benda', radical: '门', strokes: 6, sentence: '你还有什么问题吗？', sPinyin: 'Nǐ hái yǒu shénme wèntí ma?', sIndo: 'Apakah kamu masih ada pertanyaan?' },
    { hanzi: '旅游', pinyin: 'lǚyóu', meaning: 'berwisata / jalan-jalan', cat: 'Aktivitas', radical: '方', strokes: 10, sentence: '暑假我们全家去海边旅游。', sPinyin: 'Shǔjià wǒmen quánjiā qù hǎibiān lǚyóu.', sIndo: 'Libur musim panas sekeluarga kami berwisata ke pantai.' },
    { hanzi: '已经', pinyin: 'yǐjīng', meaning: 'sudah / telah', cat: 'Keterangan', radical: '己', strokes: 3, sentence: '电影已经开始十分钟了。', sPinyin: 'Diànyǐng yǐjīng kāishǐ shí fēnzhōng le.', sIndo: 'Filmnya sudah dimulai sejak 10 menit lalu.' },
    { hanzi: '正在', pinyin: 'zhèngzài', meaning: 'sedang berlangsung', cat: 'Keterangan', radical: '止', strokes: 5, sentence: '妹妹正在客厅看书。', sPinyin: 'Mèimei zhèngzài kètīng kànshū.', sIndo: 'Adik perempuan sedang membaca buku di ruang tamu.' },
    { hanzi: '介绍', pinyin: 'jièshào', meaning: 'memperkenalkan', cat: 'Kata Kerja', radical: '人', strokes: 4, sentence: '请先介绍一下你自己。', sPinyin: 'Qǐng xiān jièshào yíxià nǐ zìjǐ.', sIndo: 'Silakan perkenalkan dirimu terlebih dahulu.' },
    { hanzi: '颜色', pinyin: 'yánsè', meaning: 'warna', cat: 'Benda', radical: '页', strokes: 15, sentence: '你最喜欢什么颜色？', sPinyin: 'Nǐ zuì xǐhuan shénme yánsè?', sIndo: 'Warna apa yang paling kamu sukai?' }
  ],
  3: [
    { hanzi: '把', pinyin: 'bǎ', meaning: 'partikel objek tindakan', cat: 'Tata Bahasa', radical: '扌', strokes: 7, sentence: '出门前请把灯关上。', sPinyin: 'Chūmén qián qǐng bǎ dēng guān shàng.', sIndo: 'Sebelum keluar rumah tolong matikan lampu.' },
    { hanzi: '决定', pinyin: 'juédìng', meaning: 'memutuskan / keputusan', cat: 'Kata Kerja', radical: '冫', strokes: 6, sentence: '我决定申请中国大学奖学金。', sPinyin: 'Wǒ juédìng shēnqǐng Zhōngguó dàxué jiǎngxuéjīn.', sIndo: 'Saya memutuskan mendaftar beasiswa universitas di Tiongkok.' },
    { hanzi: '环境', pinyin: 'huánjìng', meaning: 'lingkungan', cat: 'Benda', radical: '王', strokes: 8, sentence: '图书馆的学习环境非常安静。', sPinyin: 'Túshūguǎn de xuéxí huánjìng fēicháng ānjìng.', sIndo: 'Lingkungan belajar di perpustakaan sangat tenang.' },
    { hanzi: '习惯', pinyin: 'xíguàn', meaning: 'kebiasaan / terbiasa', cat: 'Kata Kerja', radical: '习', strokes: 3, sentence: '我已经习惯每天早起了。', sPinyin: 'Wǒ yǐjīng xíguàn měitiān zǎoqǐ le.', sIndo: 'Saya sudah terbiasa bangun pagi setiap hari.' },
    { hanzi: '参加', pinyin: 'cānjiā', meaning: 'berpartisipasi / mengikuti', cat: 'Kata Kerja', radical: '厶', strokes: 8, sentence: '欢迎参加我们的汉语角活动。', sPinyin: 'Huānyíng cānjiā wǒmen de Hànyǔjiǎo huódòng.', sIndo: 'Selamat bergabung dalam kegiatan Pojok Mandarin kami.' },
    { hanzi: '认真', pinyin: 'rènzhēn', meaning: 'serius / teliti', cat: 'Kata Sifat', radical: '讠', strokes: 4, sentence: '考试时一定要认真检查答案。', sPinyin: 'Kǎoshì shí yídìng yào rènzhēn jiǎnchá dá’àn.', sIndo: 'Saat ujian harus memeriksa jawaban dengan teliti.' },
    { hanzi: '虽然', pinyin: 'suīrán', meaning: 'walaupun / meskipun', cat: 'Konjungsi', radical: '虫', strokes: 9, sentence: '虽然路很远，但是风景很美。', sPinyin: 'Suīrán lù hěn yuǎn, dànshì fēngjǐng hěn měi.', sIndo: 'Walaupun jalannya jauh, tetapi pemandangannya indah.' },
    { hanzi: '但是', pinyin: 'dànshì', meaning: 'tetapi / namun', cat: 'Konjungsi', radical: '亻', strokes: 7, sentence: '我想去，但是今天太忙了。', sPinyin: 'Wǒ xiǎng qù, dànshì jīntiān tài máng le.', sIndo: 'Saya ingin pergi, tetapi hari ini terlalu sibuk.' },
    { hanzi: '担心', pinyin: 'dānxīn', meaning: 'khawatir / cemas', cat: 'Perasaan', radical: '扌', strokes: 8, sentence: '别担心，一切都会好起来的。', sPinyin: 'Bié dānxīn, yíqiè dōu huì hǎo qǐlái de.', sIndo: 'Jangan khawatir, semuanya akan membaik.' },
    { hanzi: '放心', pinyin: 'fàngxīn', meaning: 'tenang / lega', cat: 'Perasaan', radical: '攵', strokes: 8, sentence: '请放心，我会按时完成任务。', sPinyin: 'Qǐng fàngxīn, wǒ huì ànshí wánchéng rènwu.', sIndo: 'Tenang saja, saya akan menyelesaikan tugas tepat waktu.' },
    { hanzi: '容易', pinyin: 'róngyì', meaning: 'mudah', cat: 'Kata Sifat', radical: '宀', strokes: 10, sentence: '这道听力题并不容易。', sPinyin: 'Zhè dào tīnglì tí bìng bù róngyì.', sIndo: 'Soal pendengaran ini tidaklah mudah.' },
    { hanzi: '检查', pinyin: 'jiǎnchá', meaning: 'memeriksa', cat: 'Kata Kerja', radical: '木', strokes: 11, sentence: '请把护照拿出来检查。', sPinyin: 'Qǐng bǎ hùzhào ná chūlái jiǎnchá.', sIndo: 'Tolong keluarkan paspor untuk diperiksa.' },
    { hanzi: '影响', pinyin: 'yǐngxiǎng', meaning: 'memengaruhi / pengaruh', cat: 'Kata Kerja', radical: '彡', strokes: 15, sentence: '熬夜会严重影响身体健康。', sPinyin: 'Áoyè huì yánzhòng yǐngxiǎng shēntǐ jiànkāng.', sIndo: 'Begadang akan berdampak serius pada kesehatan tubuh.' },
    { hanzi: '文化', pinyin: 'wénhuà', meaning: 'budaya / kebudayaan', cat: 'Benda', radical: '文', strokes: 4, sentence: '我对中国传统文化很感兴趣。', sPinyin: 'Wǒ duì Zhōngguó chuántǒng wénhuà hěn gǎn xìngqù.', sIndo: 'Saya sangat tertarik dengan budaya tradisional Tiongkok.' },
    { hanzi: '注意', pinyin: 'zhùyì', meaning: 'memperhatikan', cat: 'Kata Kerja', radical: '氵', strokes: 8, sentence: '写汉字时要注意笔画顺序。', sPinyin: 'Xiě Hànzì shí yào zhùyì bǐhuà shùnxù.', sIndo: 'Saat menulis Hanzi harus memperhatikan urutan goresan.' },
    { hanzi: '解决', pinyin: 'jiějué', meaning: 'menyelesaikan (masalah)', cat: 'Kata Kerja', radical: '角', strokes: 13, sentence: '我们一起想办法解决这个问题。', sPinyin: 'Wǒmen yìqǐ xiǎng bànfǎ jiějué zhège wèntí.', sIndo: 'Mari bersama-sama mencari cara menyelesaikan masalah ini.' },
    { hanzi: '提高', pinyin: 'tígāo', meaning: 'meningkatkan', cat: 'Kata Kerja', radical: '扌', strokes: 12, sentence: '多听多说能快速提高口语水平。', sPinyin: 'Duō tīng duō shuō néng kuàisù tígāo kǒuyǔ shuǐpíng.', sIndo: 'Banyak mendengar dan berbicara cepat meningkatkan kemampuan Speaking.' },
    { hanzi: '选择', pinyin: 'xuǎnzé', meaning: 'memilih / pilihan', cat: 'Kata Kerja', radical: '辶', strokes: 9, sentence: '人生中有很多重要的选择。', sPinyin: 'Rénshēng zhōng yǒu hěn duō zhòngyào de xuǎnzé.', sIndo: 'Dalam hidup ada banyak pilihan penting.' },
    { hanzi: '比较', pinyin: 'bǐjiào', meaning: 'relatif / membandingkan', cat: 'Keterangan', radical: '比', strokes: 4, sentence: '这家餐厅的菜比较清淡。', sPinyin: 'Zhè jiā cāntīng de cài bǐjiào qīngdàn.', sIndo: 'Masakan restoran ini rasanya relatif ringan.' },
    { hanzi: '声音', pinyin: 'shēngyīn', meaning: 'suara / bunyi', cat: 'Benda', radical: '士', strokes: 7, sentence: '请把录音的声音调大一点。', sPinyin: 'Qǐng bǎ lùyīn de shēngyīn tiáodà yìdiǎn.', sIndo: 'Tolong besarkan sedikit suara rekamannya.' }
  ],
  4: [
    { hanzi: '经验', pinyin: 'jīngyàn', meaning: 'pengalaman', cat: 'Karier', radical: '纟', strokes: 8, sentence: '工作经验比考试成绩更重要。', sPinyin: 'Gōngzuò jīngyàn bǐ kǎoshì chéngjì gèng zhòngyào.', sIndo: 'Pengalaman kerja lebih penting daripada nilai ujian.' },
    { hanzi: '成功', pinyin: 'chénggōng', meaning: 'berhasil / sukses', cat: 'Kata Kerja', radical: '戈', strokes: 6, sentence: '只要坚持努力就一定能成功。', sPinyin: 'Zhǐyào jiānchí nǔlì jiù yídìng néng chénggōng.', sIndo: 'Asalkan tekun berusaha pasti bisa berhasil.' },
    { hanzi: '坚持', pinyin: 'jiānchí', meaning: 'bertahan / konsisten', cat: 'Kata Kerja', radical: '土', strokes: 7, sentence: '每天坚持复习卡片效果最好。', sPinyin: 'Měitiān jiānchí fùxí kǎpiàn xiàoguǒ zuì hǎo.', sIndo: 'Konsisten mengulas flashcard setiap hari hasilnya paling baik.' },
    { hanzi: '负责', pinyin: 'fùzé', meaning: 'bertanggung jawab', cat: 'Karier', radical: '贝', strokes: 6, sentence: '她对每一个项目都非常负责。', sPinyin: 'Tā duì měi yí gè xiàngmù dōu fēicháng fùzé.', sIndo: 'Dia sangat bertanggung jawab terhadap setiap proyek.' },
    { hanzi: '交流', pinyin: 'jiāoliú', meaning: 'bertukar pikiran / komunikasi', cat: 'Sosial', radical: '亠', strokes: 6, sentence: '跨文化交流能开阔我们的眼界。', sPinyin: 'Kuà wénhuà jiāoliú néng kāikuò wǒmen de yǎnjiè.', sIndo: 'Pertukaran lintas budaya dapat membuka wawasan kita.' },
    { hanzi: '发展', pinyin: 'fāzhǎn', meaning: 'perkembangan / berkembang', cat: 'Ekonomi', radical: '又', strokes: 5, sentence: '数字经济发展得十分迅速。', sPinyin: 'Shùzì jīngjì fāzhǎn de shífēn xùnsù.', sIndo: 'Ekonomi digital berkembang sangat pesat.' },
    { hanzi: '满意', pinyin: 'mǎnyì', meaning: 'puas', cat: 'Perasaan', radical: '氵', strokes: 13, sentence: '大家对这次合作结果非常满意。', sPinyin: 'Dàjiā duì zhè cì hézuò jiéguǒ fēicháng mǎnyì.', sIndo: 'Semua orang sangat puas dengan hasil kerja sama ini.' },
    { hanzi: '不仅', pinyin: 'bùjǐn', meaning: 'tidak hanya', cat: 'Konjungsi', radical: '亻', strokes: 4, sentence: '阅读不仅扩大词汇量，而且增长见识。', sPinyin: 'Yuèdú bùjǐn kuòdà cíhuìliàng, érqiě zēngzhǎng jiànshi.', sIndo: 'Membaca tidak hanya memperluas kosakata, tetapi juga menambah wawasan.' },
    { hanzi: '而且', pinyin: 'érqiě', meaning: 'tetapi juga / lagipula', cat: 'Konjungsi', radical: '而', strokes: 6, sentence: '这个软件免费，而且非常好用。', sPinyin: 'Zhège ruǎnjiàn miǎnfèi, érqiě fēicháng hǎoyòng.', sIndo: 'Aplikasi ini gratis, dan juga sangat mudah dipakai.' },
    { hanzi: '放弃', pinyin: 'fàngqì', meaning: 'menyerah / melepaskan', cat: 'Kata Kerja', radical: '攵', strokes: 8, sentence: '遇到困难千万不要轻易放弃。', sPinyin: 'Yùdào kùnnan qiānwàn búyào qīngyì fàngqì.', sIndo: 'Saat menghadapi kesulitan jangan pernah mudah menyerah.' },
    { hanzi: '鼓励', pinyin: 'gǔlì', meaning: 'menyemangati / dorongan', cat: 'Kata Kerja', radical: '鼓', strokes: 13, sentence: '老师的鼓励让我更有信心。', sPinyin: 'Lǎoshī de gǔlì ràng wǒ gèng yǒu xìnxīn.', sIndo: 'Dorongan dari guru membuat saya lebih percaya diri.' },
    { hanzi: '印象', pinyin: 'yìnxiàng', meaning: 'kesan', cat: 'Benda', radical: '卩', strokes: 5, sentence: '他的真诚给我留下了深刻印象。', sPinyin: 'Tā de zhēnchéng gěi wǒ liúxià le shēnkè yìnxiàng.', sIndo: 'Ketulusannya meninggalkan kesan mendalam bagi saya.' },
    { hanzi: '尊重', pinyin: 'zūnzhòng', meaning: 'menghormati', cat: 'Sosial', radical: '寸', strokes: 12, sentence: '我们应该尊重不同的风俗习惯。', sPinyin: 'Wǒmen yīnggāi zūnzhòng bùtóng de fēngsú xíguàn.', sIndo: 'Kita harus menghormati adat kebiasaan yang berbeda.' },
    { hanzi: '获得', pinyin: 'huòdé', meaning: 'memperoleh / meraih', cat: 'Kata Kerja', radical: '艹', strokes: 10, sentence: '他通过努力获得了最高奖学金。', sPinyin: 'Tā tōngguò nǔlì huòdé le zuìgāo jiǎngxuéjīn.', sIndo: 'Ia meraih beasiswa tertinggi berkat kerja keras.' },
    { hanzi: '竞争', pinyin: 'jìngzhēng', meaning: 'persaingan / berkompetisi', cat: 'Karier', radical: '立', strokes: 10, sentence: '如今职场上的竞争非常激烈。', sPinyin: 'Rújīn zhíchǎng shàng de jìngzhēng fēicháng jīliè.', sIndo: 'Persaingan di dunia kerja saat ini sangat ketat.' },
    { hanzi: '冷静', pinyin: 'lěngjìng', meaning: 'tenang / berkepala dingin', cat: 'Kata Sifat', radical: '冫', strokes: 7, sentence: '遇到突发情况要保持冷静。', sPinyin: 'Yùdào tūfā qíngkuàng yào bǎochí lěngjìng.', sIndo: 'Menghadapi situasi mendadak harus tetap tenang.' },
    { hanzi: '适应', pinyin: 'shìyìng', meaning: 'beradaptasi / menyesuaikan diri', cat: 'Kata Kerja', radical: '辶', strokes: 9, sentence: '她很快适应了新城市的节奏。', sPinyin: 'Tā hěn kuài shìyìng le xīn chéngshì de jiézòu.', sIndo: 'Ia cepat beradaptasi dengan ritme kota baru.' },
    { hanzi: '积累', pinyin: 'jīlěi', meaning: 'mengumpulkan / akumulasi', cat: 'Kata Kerja', radical: '禾', strokes: 10, sentence: '语言能力需要日积月累地积累。', sPinyin: 'Yǔyán nénglì xūyào rìjīyuèlěi de jīlěi.', sIndo: 'Kemampuan bahasa perlu dikumpulkan sedikit demi sedikit setiap hari.' }
  ],
  5: [
    { hanzi: '深刻', pinyin: 'shēnkè', meaning: 'mendalam', cat: 'Kata Sifat', radical: '氵', strokes: 11, sentence: '人工智能深刻地改变了生活方式。', sPinyin: 'Réngōng zhìnéng shēnkè de gǎibiàn le shēnghuó fāngshì.', sIndo: 'Kecerdasan buatan mengubah cara hidup secara mendalam.' },
    { hanzi: '趋势', pinyin: 'qūshì', meaning: 'tren / kecenderungan', cat: 'Analisis', radical: '走', strokes: 12, sentence: '绿色能源是未来的必然趋势。', sPinyin: 'Lǜsè néngyuán shì wèilái de bìrán qūshì.', sIndo: 'Energi hijau adalah tren yang tak terelakkan di masa depan.' },
    { hanzi: '效率', pinyin: 'xiàolǜ', meaning: 'efisiensi', cat: 'Manajemen', radical: '攵', strokes: 10, sentence: '合理规划能大幅提高工作效率。', sPinyin: 'Hélǐ guīhuà néng dàfú tígāo gōngzuò xiàolǜ.', sIndo: 'Perencanaan tepat dapat meningkatkan efisiensi kerja secara signifikan.' },
    { hanzi: '面临', pinyin: 'miànlín', meaning: 'menghadapi (tantangan)', cat: 'Kata Kerja', radical: '面', strokes: 9, sentence: '全球正面临气候变化的严峻挑战。', sPinyin: 'Quánqiú zhèng miànlín qìhòu biànhuà de yánjùn tiǎozhàn.', sIndo: 'Dunia sedang menghadapi tantangan serius perubahan iklim.' },
    { hanzi: '观念', pinyin: 'guānniàn', meaning: 'konsep / pola pikir', cat: 'Sosial', radical: '见', strokes: 6, sentence: '年轻人的消费观念正在转变。', sPinyin: 'Niánqīngrén de xiāofèi guānniàn zhèngzài zhuǎnbiàn.', sIndo: 'Pola pikir konsumsi anak muda sedang berubah.' },
    { hanzi: '促进', pinyin: 'cùjìn', meaning: 'mendorong / memajukan', cat: 'Kata Kerja', radical: '亻', strokes: 9, sentence: '开放贸易促进了区域经济繁荣。', sPinyin: 'Kāifàng màoyì cùjìn le qūyù jīngjì fánróng.', sIndo: 'Perdagangan terbuka mendorong kemakmuran ekonomi regional.' },
    { hanzi: '责任', pinyin: 'zérèn', meaning: 'tanggung jawab', cat: 'Sosial', radical: '贝', strokes: 8, sentence: '保护生态环境是我们共同的责任。', sPinyin: 'Bǎohù shēngtài huánjìng shì wǒmen gòngtóng de zérèn.', sIndo: 'Melindungi lingkungan ekologis adalah tanggung jawab kita bersama.' },
    { hanzi: '创新', pinyin: 'chuàngxīn', meaning: 'inovasi / berinovasi', cat: 'Teknologi', radical: '刂', strokes: 6, sentence: '科技创新不断推动社会进步。', sPinyin: 'Kējì chuàngxīn búduàn tuīdòng shèhuì jìnbù.', sIndo: 'Inovasi sains dan teknologi terus mendorong kemajuan masyarakat.' },
    { hanzi: '沟通', pinyin: 'gōutōng', meaning: 'berkomunikasi / dialog', cat: 'Sosial', radical: '氵', strokes: 7, sentence: '坦诚的沟通能避免很多误会。', sPinyin: 'Tǎnchéng de gōutōng néng bìmiǎn hěn duō wùhuì.', sIndo: 'Komunikasi yang jujur dapat menghindari banyak kesalahpahaman.' },
    { hanzi: '避免', pinyin: 'bìmiǎn', meaning: 'menghindari', cat: 'Kata Kerja', radical: '辶', strokes: 16, sentence: '提前核对数据可以避免失误。', sPinyin: 'Tíqián héduì shùjù kěyǐ bìmiǎn shīwù.', sIndo: 'Memeriksa data lebih awal dapat menghindari kesalahan.' },
    { hanzi: '普及', pinyin: 'pǔjí', meaning: 'meluas / mempopulerkan', cat: 'Sosial', radical: '日', strokes: 12, sentence: '随着移动支付的普及，出门无需现金。', sPinyin: 'Suízhe yídòng zhīfù de pǔjí, chūmén wúxū xiànjīn.', sIndo: 'Seiring meluasnya pembayaran digital, bepergian tak perlu uang tunai.' },
    { hanzi: '调整', pinyin: 'tiáozhěng', meaning: 'menyesuaikan / mengatur ulang', cat: 'Manajemen', radical: '讠', strokes: 10, sentence: '我们需要根据反馈及时调整方案。', sPinyin: 'Wǒmen xūyào gēnjù fǎnkuì jíshí tiáozhěng fāng’àn.', sIndo: 'Kita perlu menyesuaikan rencana tepat waktu sesuai umpan balik.' },
    { hanzi: '启发', pinyin: 'qǐfā', meaning: 'menginspirasi / pencerahan', cat: 'Akademik', radical: '口', strokes: 7, sentence: '这场演讲给了听众很大的启发。', sPinyin: 'Zhè chǎng yǎnjiǎng gěi le tīngzhòng hěn dà de qǐfā.', sIndo: 'Pidato ini memberikan inspirasi besar bagi para pendengar.' },
    { hanzi: '资源', pinyin: 'zīyuán', meaning: 'sumber daya', cat: 'Ekonomi', radical: '贝', strokes: 10, sentence: '节约水资源是每个人的义务。', sPinyin: 'Jiéyuē shuǐ zīyuán shì měi gè rén de yìwù.', sIndo: 'Menghemat sumber daya air adalah kewajiban setiap orang.' },
    { hanzi: '独立', pinyin: 'dúlì', meaning: 'mandiri / independen', cat: 'Kata Sifat', radical: '犭', strokes: 9, sentence: '大学生活培养了我独立思考的能力。', sPinyin: 'Dàxué shēnghuó péiyǎng le wǒ dúlì sīkǎo de nénglì.', sIndo: 'Kehidupan kuliah melatih kemampuan berpikir mandiri saya.' },
    { hanzi: '珍惜', pinyin: 'zhēnxī', meaning: 'menghargai / menyayangi', cat: 'Kata Kerja', radical: '王', strokes: 9, sentence: '我们应当珍惜眼前的每一次机会。', sPinyin: 'Wǒmen yīngdāng zhēnxī yǎnqián de měi yí cì jīhuì.', sIndo: 'Kita seharusnya menghargai setiap kesempatan di depan mata.' }
  ],
  6: [
    { hanzi: '相辅相成', pinyin: 'xiāngfǔ xiāngchéng', meaning: 'saling melengkapi satu sama lain', cat: 'Chengyu', radical: '木', strokes: 9, sentence: '理论与实践相辅相成，缺一不可。', sPinyin: 'Lǐlùn yǔ shíjiàn xiāngfǔ xiāngchéng, quē yī bù kě.', sIndo: 'Teori dan praktik saling melengkapi, tak satu pun boleh diabaikan.' },
    { hanzi: '半途而废', pinyin: 'bàntú érfèi', meaning: 'menyerah di tengah jalan', cat: 'Chengyu', radical: '十', strokes: 5, sentence: '学习语言贵在坚持，切忌半途而废。', sPinyin: 'Xuéxí yǔyán guì zài jiānchí, qièjì bàntú érfèi.', sIndo: 'Belajar bahasa kuncinya ketekunan, pantang berhenti di tengah jalan.' },
    { hanzi: '潜移默化', pinyin: 'qiányí mòhuà', meaning: 'pengaruh halus tanpa disadari', cat: 'Chengyu', radical: '氵', strokes: 15, sentence: '家庭氛围对孩子有着潜移默化的影响。', sPinyin: 'Jiātíng fēnwéi duì háizi yǒuzhe qiányí mòhuà de yǐngxiǎng.', sIndo: 'Suasana keluarga memberi pengaruh halus bagi anak tanpa disadari.' },
    { hanzi: '洞察', pinyin: 'dòngchá', meaning: 'memahami secara tajam / berwawasan', cat: 'Akademik', radical: '氵', strokes: 9, sentence: '优秀的领袖善于洞察行业变局。', sPinyin: 'Yōuxiù de lǐngxiù shànyú dòngchá hángyè biànjú.', sIndo: 'Pemimpin unggul pandai membaca perubahan industri secara tajam.' },
    { hanzi: '平衡', pinyin: 'pínghéng', meaning: 'keseimbangan', cat: 'Filsafat', radical: '干', strokes: 5, sentence: '在发展与环保之间必须取得平衡。', sPinyin: 'Zài fāzhǎn yǔ huánbǎo zhījiān bìxū qǔdé pínghéng.', sIndo: 'Antara pembangunan dan pelestarian harus tercapai keseimbangan.' },
    { hanzi: '举足轻重', pinyin: 'jǔzú qīngzhòng', meaning: 'berperan sangat krusial', cat: 'Chengyu', radical: '丶', strokes: 9, sentence: '他在国际学术界具有举足轻重的地位。', sPinyin: 'Tā zài guójì xuéshùjiè jùyǒu jǔzú qīngzhòng de dìwèi.', sIndo: 'Ia memiliki kedudukan sangat krusial di dunia akademik internasional.' },
    { hanzi: '凝聚', pinyin: 'níngjù', meaning: 'menyatukan / menghimpun kekuatan', cat: 'Kepemimpinan', radical: '冫', strokes: 16, sentence: '危机时刻更需要凝聚团队的智慧。', sPinyin: 'Wēijī shíkè gèng xūyào níngjù tuánduì de zhìhuì.', sIndo: 'Di saat krisis justru makin perlu menyatukan kebijaksanaan tim.' },
    { hanzi: '揭示', pinyin: 'jiēshì', meaning: 'mengungkapkan (hakikat/fakta)', cat: 'Akademik', radical: '扌', strokes: 12, sentence: '这部名著深刻揭示了人性的复杂。', sPinyin: 'Zhè bù míngzhù shēnkè jiēshì le rénxìng de fùzá.', sIndo: 'Karya sastra ini mengungkap kompleksitas sifat manusia secara mendalam.' },
    { hanzi: '卓越', pinyin: 'zhuóyuè', meaning: 'unggul / luar biasa', cat: 'Kata Sifat', radical: '卜', strokes: 8, sentence: '她凭借卓越的才能赢得了广泛赞誉。', sPinyin: 'Tā píngjiè zhuóyuè de cáinéng yíngdé le guǎngfàn zànyù.', sIndo: 'Ia meraih pujian luas berkat bakatnya yang luar biasa.' },
    { hanzi: '跨越', pinyin: 'kuàyuè', meaning: 'melintasi / melampaui', cat: 'Kata Kerja', radical: '足', strokes: 13, sentence: '伟大的艺术能够跨越时代的界限。', sPinyin: 'Wěidà de yìshù nénggòu kuàyuè shídài de jièxiàn.', sIndo: 'Seni agung mampu melampaui batas-batas zaman.' },
    { hanzi: '精益求精', pinyin: 'jīngyì qiújīng', meaning: 'terus menyempurnakan kualitas', cat: 'Chengyu', radical: '米', strokes: 14, sentence: '工匠们对待每一件作品都精益求精。', sPinyin: 'Gōngjiàngmen duìdài měi yí jiàn zuòpǐn dōu jīngyì qiújīng.', sIndo: 'Para perajin selalu menyempurnakan setiap karya tanpa henti.' },
    { hanzi: '循序渐进', pinyin: 'xúnxù jiànjìn', meaning: 'bertahap dan teratur', cat: 'Chengyu', radical: '彳', strokes: 12, sentence: '掌握外语应当遵循循序渐进的原则。', sPinyin: 'Zhǎngwò wàiyǔ yīngdāng zūnxún xúnxù jiànjìn de yuánzé.', sIndo: 'Menguasai bahasa asing hendaknya mengikuti prinsip bertahap dan teratur.' },
    { hanzi: '统筹', pinyin: 'tǒngchóu', meaning: 'mengkoordinasikan secara menyeluruh', cat: 'Manajemen', radical: '纟', strokes: 9, sentence: '大型项目离不开科学的统筹规划。', sPinyin: 'Dàxíng xiàngmù líbukāi kēxué de tǒngchóu guīhuà.', sIndo: 'Proyek besar tak lepas dari perencanaan menyeluruh yang ilmiah.' },
    { hanzi: '可持续', pinyin: 'kě chíxù', meaning: 'berkelanjutan (sustainable)', cat: 'Ekonomi', radical: '口', strokes: 5, sentence: '各国正在推动绿色可持续发展。', sPinyin: 'Gèguó zhèngzài tuīdòng lǜsè kě chíxù fāzhǎn.', sIndo: 'Berbagai negara mendorong pembangunan hijau yang berkelanjutan.' },
    { hanzi: '增进', pinyin: 'zēngjìn', meaning: 'mempererat / meningkatkan', cat: 'Diplomasi', radical: '土', strokes: 15, sentence: '坦诚对话有助于增进各国相互理解。', sPinyin: 'Tǎnchéng duìhuà yǒuzhùyú zēngjìn gèguó xiānghù lǐjiě.', sIndo: 'Dialog jujur membantu mempererat saling pengertian antarnegara.' },
    { hanzi: '永', pinyin: 'yǒng', meaning: 'abadi / selamanya', cat: 'Kaligrafi', radical: '水', strokes: 5, sentence: '这份珍贵的友谊将永远铭记在心。', sPinyin: 'Zhè fèn zhēnguì de yǒuyì jiāng yǒngyuǎn míngjì zàixīn.', sIndo: 'Persahabatan berharga ini akan selalu terukir di hati.' }
  ]
};
