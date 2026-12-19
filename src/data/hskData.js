// Standar Kurikulum HSK 3.0 (Level 1 - 6) sesuai tabel spesifikasi pengguna
export const HSK_LEVELS = [
  {
    level: 1,
    code: 'HSK 1',
    title: 'Dasar Percakapan Sehari-hari',
    subtitle: 'Sapaan, angka, makanan & minuman, keluarga, waktu dasar',
    badgeColor: '#22A86E',
    accentBg: '#E6F7EF',
    newWords: 500,
    totalWords: 500,
    newWordsFormatted: '500',
    totalWordsFormatted: '500',
    newHanzi: 300,
    totalHanzi: 300,
    newHanziFormatted: '300',
    totalHanziFormatted: '300',
    cefr: 'A1',
    icon: '🌱',
    units: [
      {
        id: 'hsk1-u1',
        title: 'Unit 1: Minuman & Kesukaan',
        desc: 'Menyusun kalimat kesukaan makanan & minuman sehari-hari',
        type: 'lesson',
        xp: 30,
        gems: 15,
        questions: [
          {
            id: 'h1u1q1',
            type: 'arrange',
            prompt: 'Susun kalimat ini:',
            indoQuote: '“Saya suka minum teh”',
            hanziHint: '我喜欢喝茶',
            pinyinHint: 'Wǒ xǐhuan hē chá',
            audioText: '我喜欢喝茶',
            answer: ['我', '喜欢', '喝', '茶'],
            tiles: [
              { id: 't1', hanzi: '我', pinyin: 'Wǒ', meaning: 'Saya', color: 'mint' },
              { id: 't2', hanzi: '喜欢', pinyin: 'xǐhuan', meaning: 'suka', color: 'amber' },
              { id: 't3', hanzi: '喝', pinyin: 'hē', meaning: 'minum', color: 'amber' },
              { id: 't4', hanzi: '茶', pinyin: 'chá', meaning: 'teh', color: 'persimmon' },
              { id: 't5', hanzi: '不', pinyin: 'bù', meaning: 'tidak', color: 'neutral' },
              { id: 't6', hanzi: '咖啡', pinyin: 'kāfēi', meaning: 'kopi', color: 'mint' }
            ]
          },
          {
            id: 'h1u1q2',
            type: 'listening',
            prompt: 'Dengarkan audio berikut lalu pilih arti yang tepat!',
            audioText: '我不喝咖啡，我喝水。',
            pinyinReveal: 'Wǒ bù hē kāfēi, wǒ hē shuǐ.',
            options: [
              { id: 'a', text: 'Saya tidak minum kopi, saya minum air putih.', correct: true },
              { id: 'b', text: 'Saya suka minum kopi dan teh hangat.', correct: false },
              { id: 'c', text: 'Apakah kamu mau minum jus buah?', correct: false },
              { id: 'd', text: 'Dia sedang membeli kopi di toko.', correct: false }
            ]
          },
          {
            id: 'h1u1q3',
            type: 'writing',
            prompt: 'Goreskan karakter Hanzi di papan tulis:',
            targetHanzi: '茶',
            pinyin: 'chá',
            meaning: 'teh',
            strokesExpected: 9,
            radical: '艹 (rumput/tanaman)',
            tip: 'Mulai dari radikal rumput (艹) di bagian atas, lalu atap manusia (人), dan pohon kayu (木) di bagian bawah.'
          },
          {
            id: 'h1u1q4',
            type: 'speaking',
            prompt: 'Ucapkan kalimat Mandarin ini dengan lantang:',
            targetHanzi: '我喜欢喝茶',
            pinyin: 'Wǒ xǐhuan hē chá',
            meaning: 'Saya suka minum teh',
            audioText: '我喜欢喝茶'
          }
        ]
      },
      {
        id: 'hsk1-u2',
        title: 'Unit 2: Sapaan & Perkenalan Diri',
        desc: 'Menyapa teman, menanyakan kabar, dan memperkenalkan nama',
        type: 'lesson',
        xp: 35,
        gems: 15,
        questions: [
          {
            id: 'h1u2q1',
            type: 'arrange',
            prompt: 'Susun kalimat ini:',
            indoQuote: '“Halo, nama saya Budi”',
            hanziHint: '你好我叫布迪',
            pinyinHint: 'Nǐ hǎo wǒ jiào Bùdí',
            audioText: '你好，我叫布迪',
            answer: ['你好', '我', '叫', '布迪'],
            tiles: [
              { id: 't1', hanzi: '你好', pinyin: 'Nǐ hǎo', meaning: 'Halo', color: 'mint' },
              { id: 't2', hanzi: '我', pinyin: 'wǒ', meaning: 'saya', color: 'amber' },
              { id: 't3', hanzi: '叫', pinyin: 'jiào', meaning: 'bernama', color: 'persimmon' },
              { id: 't4', hanzi: '布迪', pinyin: 'Bùdí', meaning: 'Budi', color: 'mint' },
              { id: 't5', hanzi: '是', pinyin: 'shì', meaning: 'adalah', color: 'neutral' },
              { id: 't6', hanzi: '谁', pinyin: 'shéi', meaning: 'siapa', color: 'neutral' }
            ]
          },
          {
            id: 'h1u2q2',
            type: 'writing',
            prompt: 'Latih goresan karakter dasar ini:',
            targetHanzi: '好',
            pinyin: 'hǎo',
            meaning: 'baik / bagus',
            strokesExpected: 6,
            radical: '女 (perempuan)',
            tip: 'Tulis komponen kiri 女 (3 goresan) terlebih dahulu, baru komponen kanan 子 (3 goresan) agar seimbang.'
          },
          {
            id: 'h1u2q3',
            type: 'listening',
            prompt: 'Apa yang ditanyakan oleh pembicara?',
            audioText: '你是哪国人？',
            pinyinReveal: 'Nǐ shì nǎ guó rén?',
            options: [
              { id: 'a', text: 'Kamu berasal dari negara mana?', correct: true },
              { id: 'b', text: 'Berapa umurmu tahun ini?', correct: false },
              { id: 'c', text: 'Di mana rumah keluargamu?', correct: false },
              { id: 'd', text: 'Siapa nama guru Mandarinmu?', correct: false }
            ]
          },
          {
            id: 'h1u2q4',
            type: 'speaking',
            prompt: 'Ucapkan sapaan sopan ini:',
            targetHanzi: '很高兴认识你',
            pinyin: 'Hěn gāoxìng rènshi nǐ',
            meaning: 'Senang berkenalan denganmu',
            audioText: '很高兴认识你'
          }
        ]
      },
      {
        id: 'hsk1-u3',
        title: 'Unit 3: Keluarga, Waktu & Aktivitas',
        desc: 'Menyebutkan anggota keluarga, jam, dan kegiatan harian',
        type: 'lesson',
        xp: 40,
        gems: 20,
        questions: [
          {
            id: 'h1u3q1',
            type: 'arrange',
            prompt: 'Susun kalimat ini:',
            indoQuote: '“Hari ini ayah pergi ke sekolah”',
            hanziHint: '今天爸爸去学校',
            pinyinHint: 'Jīntiān bàba qù xuéxiào',
            audioText: '今天爸爸去学校',
            answer: ['今天', '爸爸', '去', '学校'],
            tiles: [
              { id: 't1', hanzi: '今天', pinyin: 'Jīntiān', meaning: 'Hari ini', color: 'amber' },
              { id: 't2', hanzi: '爸爸', pinyin: 'bàba', meaning: 'ayah', color: 'mint' },
              { id: 't3', hanzi: '去', pinyin: 'qù', meaning: 'pergi', color: 'persimmon' },
              { id: 't4', hanzi: '学校', pinyin: 'xuéxiào', meaning: 'sekolah', color: 'mint' },
              { id: 't5', hanzi: '明天', pinyin: 'míngtiān', meaning: 'besok', color: 'neutral' },
              { id: 't6', hanzi: '医院', pinyin: 'yīyuàn', meaning: 'rumah sakit', color: 'neutral' }
            ]
          },
          {
            id: 'h1u3q2',
            type: 'writing',
            prompt: 'Goreskan karakter Hanzi untuk "besar":',
            targetHanzi: '大',
            pinyin: 'dà',
            meaning: 'besar',
            strokesExpected: 3,
            radical: '大 (besar)',
            tip: '1) Garis mendatar (横 héng), 2) Sapuan kiri dari tengah atas (撇 piě), 3) Sapuan kanan menekan (捺 nà).'
          },
          {
            id: 'h1u3q3',
            type: 'speaking',
            prompt: 'Lafalkan kalimat waktu berikut:',
            targetHanzi: '现在八点半',
            pinyin: 'Xiànzài bā diǎn bàn',
            meaning: 'Sekarang jam setengah sembilan (08:30)',
            audioText: '现在八点半'
          }
        ]
      }
    ],
    vocab: [
      { hanzi: '我', pinyin: 'wǒ', meaning: 'saya / aku', strokes: 7, radical: '戈', example: '我是学生。(Wǒ shì xuésheng.)' },
      { hanzi: '喜欢', pinyin: 'xǐhuan', meaning: 'suka / menyukai', strokes: 12, radical: '口', example: '我喜欢喝茶。(Wǒ xǐhuan hē chá.)' },
      { hanzi: '喝', pinyin: 'hē', meaning: 'minum', strokes: 12, radical: '口', example: '请喝水。(Qǐng hē shuǐ.)' },
      { hanzi: '茶', pinyin: 'chá', meaning: 'teh', strokes: 9, radical: '艹', example: '中国茶很好喝。(Zhōngguó chá hěn hǎohē.)' },
      { hanzi: '咖啡', pinyin: 'kāfēi', meaning: 'kopi', strokes: 8, radical: '口', example: '我不喝咖啡。(Wǒ bù hē kāfēi.)' },
      { hanzi: '你好', pinyin: 'nǐ hǎo', meaning: 'halo', strokes: 6, radical: '亻/女', example: '你好，老师！(Nǐ hǎo, lǎoshī!)' },
      { hanzi: '谢谢', pinyin: 'xièxie', meaning: 'terima kasih', strokes: 12, radical: '讠', example: '非常谢谢你。(Fēicháng xièxie nǐ.)' },
      { hanzi: '学校', pinyin: 'xuéxiào', meaning: 'sekolah', strokes: 8, radical: '子/木', example: '我去学校学习。(Wǒ qù xuéxiào xuéxí.)' },
      { hanzi: '朋友', pinyin: 'péngyou', meaning: 'teman', strokes: 8, radical: '月/又', example: '他是我的好朋友。(Tā shì wǒ de hǎo péngyou.)' },
      { hanzi: '水', pinyin: 'shuǐ', meaning: 'air', strokes: 4, radical: '水', example: '我想喝水。(Wǒ xiǎng hē shuǐ.)' },
      { hanzi: '大', pinyin: 'dà', meaning: 'besar', strokes: 3, radical: '大', example: '这个苹果很大。(Zhège píngguǒ hěn dà.)' },
      { hanzi: '人', pinyin: 'rén', meaning: 'orang / manusia', strokes: 2, radical: '人', example: '那里有很多人。(Nàlǐ yǒu hěn duō rén.)' }
    ],
    hanziFocus: [
      { char: '人', pinyin: 'rén', meaning: 'orang', strokes: 2, radical: '人' },
      { char: '大', pinyin: 'dà', meaning: 'besar', strokes: 3, radical: '大' },
      { char: '水', pinyin: 'shuǐ', meaning: 'air', strokes: 4, radical: '水' },
      { char: '中', pinyin: 'zhōng', meaning: 'tengah', strokes: 4, radical: '丨' },
      { char: '好', pinyin: 'hǎo', meaning: 'baik', strokes: 6, radical: '女' },
      { char: '我', pinyin: 'wǒ', meaning: 'saya', strokes: 7, radical: '戈' },
      { char: '茶', pinyin: 'chá', meaning: 'teh', strokes: 9, radical: '艹' },
      { char: '喝', pinyin: 'hē', meaning: 'minum', strokes: 12, radical: '口' }
    ],
    skipExam: {
      title: 'Ujian Penguasaan HSK 1',
      durationMinutes: 10,
      passingScore: 70,
      listening: [
        {
          id: 'e1-l1',
          audioText: '我喜欢喝中国茶，不喜欢喝咖啡。',
          pinyin: 'Wǒ xǐhuan hē Zhōngguó chá, bù xǐhuan hē kāfēi.',
          question: 'Minuman apa yang disukai pembicara?',
          options: [
            { id: 'a', text: 'Teh Tiongkok', correct: true },
            { id: 'b', text: 'Kopi hitam panas', correct: false },
            { id: 'c', text: 'Susu segar dingin', correct: false },
            { id: 'd', text: 'Jus apel manis', correct: false }
          ]
        },
        {
          id: 'e1-l2',
          audioText: '明天上午九点我去学校见老师。',
          pinyin: 'Míngtiān shàngwǔ jiǔ diǎn wǒ qù xuéxiào jiàn lǎoshī.',
          question: 'Kapan pembicara akan pergi menemui guru di sekolah?',
          options: [
            { id: 'a', text: 'Besok pagi jam 09:00', correct: true },
            { id: 'b', text: 'Hari ini sore jam 03:00', correct: false },
            { id: 'c', text: 'Kemarin pagi jam 08:00', correct: false },
            { id: 'd', text: 'Besok malam jam 09:00', correct: false }
          ]
        }
      ],
      speaking: [
        {
          id: 'e1-s1',
          instruction: 'Baca & ucapkan kalimat ini dengan pelafalan nada yang jelas:',
          targetHanzi: '我是印度尼西亚人',
          pinyin: 'Wǒ shì Yìndùníxīyà rén',
          meaning: 'Saya adalah orang Indonesia'
        },
        {
          id: 'e1-s2',
          instruction: 'Ucapkan kalimat kesukaan berikut:',
          targetHanzi: '我喜欢学习汉语',
          pinyin: 'Wǒ xǐhuan xuéxí Hànyǔ',
          meaning: 'Saya suka belajar bahasa Mandarin'
        }
      ],
      writing: [
        {
          id: 'e1-w1',
          prompt: 'Tulis karakter Hanzi untuk "air" (shuǐ):',
          targetHanzi: '水',
          pinyin: 'shuǐ',
          meaning: 'air',
          context: '我想喝___ (Wǒ xiǎng hē shuǐ)',
          strokesExpected: 4
        },
        {
          id: 'e1-w2',
          prompt: 'Tulis karakter Hanzi untuk "teh" (chá):',
          targetHanzi: '茶',
          pinyin: 'chá',
          meaning: 'teh',
          context: '我喜欢喝___ (Wǒ xǐhuan hē chá)',
          strokesExpected: 9
        }
      ]
    }
  },
  {
    level: 2,
    code: 'HSK 2',
    title: 'Komunikasi Praktis & Perjalanan',
    subtitle: 'Cuaca, belanja, transportasi, perbandingan, kesehatan',
    badgeColor: '#178F7A',
    accentBg: '#E1F5F2',
    newWords: 772,
    totalWords: 1272,
    newWordsFormatted: '772',
    totalWordsFormatted: '1.272',
    newHanzi: 300,
    totalHanzi: 600,
    newHanziFormatted: '300',
    totalHanziFormatted: '600',
    cefr: 'A2',
    icon: '🎋',
    units: [
      {
        id: 'hsk2-u1',
        title: 'Unit 1: Transportasi & Perbandingan',
        desc: 'Membandingkan moda transportasi dan menanyakan jarak',
        type: 'lesson',
        xp: 45,
        gems: 20,
        questions: [
          {
            id: 'h2u1q1',
            type: 'arrange',
            prompt: 'Susun kalimat ini:',
            indoQuote: '“Pesawat lebih cepat daripada kereta api”',
            hanziHint: '飞机比火车快',
            pinyinHint: 'Fēijī bǐ huǒchē kuài',
            audioText: '飞机比火车快',
            answer: ['飞机', '比', '火车', '快'],
            tiles: [
              { id: 't1', hanzi: '飞机', pinyin: 'Fēijī', meaning: 'Pesawat', color: 'mint' },
              { id: 't2', hanzi: '比', pinyin: 'bǐ', meaning: 'dibandingkan', color: 'persimmon' },
              { id: 't3', hanzi: '火车', pinyin: 'huǒchē', meaning: 'kereta api', color: 'amber' },
              { id: 't4', hanzi: '快', pinyin: 'kuài', meaning: 'cepat', color: 'mint' },
              { id: 't5', hanzi: '慢', pinyin: 'màn', meaning: 'lambat', color: 'neutral' },
              { id: 't6', hanzi: '公共汽车', pinyin: 'gōnggòng qìchē', meaning: 'bus', color: 'neutral' }
            ]
          },
          {
            id: 'h2u1q2',
            type: 'listening',
            prompt: 'Simak percakapan singkat berikut dan pilih jawaban yang benar!',
            audioText: '从我家到机场坐地铁要四十分钟。',
            pinyinReveal: 'Cóng wǒ jiā dào jīchǎng zuò dìtiě yào sìshí fēnzhōng.',
            options: [
              { id: 'a', text: 'Naik MRT dari rumah ke bandara butuh 40 menit.', correct: true },
              { id: 'b', text: 'Rumah saya sangat dekat dari stasiun kereta.', correct: false },
              { id: 'c', text: 'Tiket pesawat ke Beijing berharga 400 yuan.', correct: false },
              { id: 'd', text: 'Saya menunggu bus selama 14 menit.', correct: false }
            ]
          },
          {
            id: 'h2u1q3',
            type: 'writing',
            prompt: 'Goreskan karakter Hanzi untuk "perbandingan" (bǐ):',
            targetHanzi: '比',
            pinyin: 'bǐ',
            meaning: 'dibandingkan',
            strokesExpected: 4,
            radical: '比',
            tip: 'Tulis bagian kiri terlebih dahulu (mendatar pendek lalu kait vertikal), kemudian bagian kanan (sapuan pendek lalu lengkung kait).'
          },
          {
            id: 'h2u1q4',
            type: 'speaking',
            prompt: 'Ucapkan kalimat rencana perjalanan ini:',
            targetHanzi: '我们坐高铁去上海吧',
            pinyin: 'Wǒmen zuò gāotiě qù Shànghǎi ba',
            meaning: 'Mari kita naik kereta cepat ke Shanghai',
            audioText: '我们坐高铁去上海吧'
          }
        ]
      },
      {
        id: 'hsk2-u2',
        title: 'Unit 2: Kesehatan & Cuaca Musiman',
        desc: 'Menceritakan kondisi cuaca, musim, dan istirahat saat sakit',
        type: 'lesson',
        xp: 50,
        gems: 25,
        questions: [
          {
            id: 'h2u2q1',
            type: 'arrange',
            prompt: 'Susun kalimat ini:',
            indoQuote: '“Di luar sedang turun hujan, jangan keluar”',
            hanziHint: '外面下雨了别出去',
            pinyinHint: 'Wàimiàn xià yǔ le bié chūqù',
            audioText: '外面下雨了，别出去',
            answer: ['外面', '下雨了', '别', '出去'],
            tiles: [
              { id: 't1', hanzi: '外面', pinyin: 'Wàimiàn', meaning: 'Di luar', color: 'amber' },
              { id: 't2', hanzi: '下雨了', pinyin: 'xià yǔ le', meaning: 'turun hujan', color: 'mint' },
              { id: 't3', hanzi: '别', pinyin: 'bié', meaning: 'jangan', color: 'persimmon' },
              { id: 't4', hanzi: '出去', pinyin: 'chūqù', meaning: 'keluar', color: 'mint' },
              { id: 't5', hanzi: '晴天', pinyin: 'qíngtiān', meaning: 'cerah', color: 'neutral' },
              { id: 't6', hanzi: '进来', pinyin: 'jìnlái', meaning: 'masuk', color: 'neutral' }
            ]
          },
          {
            id: 'h2u2q2',
            type: 'writing',
            prompt: 'Goreskan karakter Hanzi untuk "hujan" (yǔ):',
            targetHanzi: '雨',
            pinyin: 'yǔ',
            meaning: 'hujan',
            strokesExpected: 8,
            radical: '雨',
            tip: 'Garis atap atas, bingkai luar, garis vertikal tengah, lalu empat titik tetesan hujan di kiri dan kanan.'
          },
          {
            id: 'h2u2q3',
            type: 'speaking',
            prompt: 'Ucapkan nasihat kesehatan berikut:',
            targetHanzi: '生病的时候要多喝热水',
            pinyin: 'Shēngbìng de shíhou yào duō hē rè shuǐ',
            meaning: 'Saat sakit harus banyak minum air hangat',
            audioText: '生病的时候要多喝热水'
          }
        ]
      }
    ],
    vocab: [
      { hanzi: '比', pinyin: 'bǐ', meaning: 'dibandingkan / daripada', strokes: 4, radical: '比', example: '今天比昨天冷。(Jīntiān bǐ zuótiān lěng.)' },
      { hanzi: '机场', pinyin: 'jīchǎng', meaning: 'bandara', strokes: 6, radical: '木/土', example: '我在去机场的路上。(Wǒ zài qù jīchǎng de lùshang.)' },
      { hanzi: '生病', pinyin: 'shēngbìng', meaning: 'jatuh sakit', strokes: 10, radical: '生/疒', example: '他感冒生病了。(Tā gǎnmào shēngbìng le.)' },
      { hanzi: '因为', pinyin: 'yīnwèi', meaning: 'karena', strokes: 6, radical: '囗', example: '因为下雨，所以我没去。(Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.)' },
      { hanzi: '所以', pinyin: 'suǒyǐ', meaning: 'oleh karena itu / jadi', strokes: 8, radical: '户', example: '太晚了，所以我要回家。(Tài wǎn le, suǒyǐ wǒ yào huí jiā.)' },
      { hanzi: '准备', pinyin: 'zhǔnbèi', meaning: 'mempersiapkan / bersiap', strokes: 10, radical: '冫', example: '我准备好考试了。(Wǒ zhǔnbèi hǎo kǎoshì le.)' },
      { hanzi: '运动', pinyin: 'yùndòng', meaning: 'berolahraga', strokes: 7, radical: '辶', example: '每天运动对身体好。(Měitiān yùndòng duì shēntǐ hǎo.)' },
      { hanzi: '便宜', pinyin: 'piányi', meaning: 'murah', strokes: 9, radical: '亻', example: '这件衣服很便宜。(Zhè jiàn yīfu hěn piányi.)' }
    ],
    hanziFocus: [
      { char: '比', pinyin: 'bǐ', meaning: 'dibanding', strokes: 4, radical: '比' },
      { char: '火', pinyin: 'huǒ', meaning: 'api', strokes: 4, radical: '火' },
      { char: '车', pinyin: 'chē', meaning: 'kendaraan', strokes: 4, radical: '车' },
      { char: '快', pinyin: 'kuài', meaning: 'cepat', strokes: 7, radical: '忄' },
      { char: '雨', pinyin: 'yǔ', meaning: 'hujan', strokes: 8, radical: '雨' },
      { char: '路', pinyin: 'lù', meaning: 'jalan', strokes: 13, radical: '足' }
    ],
    skipExam: {
      title: 'Ujian Lompat ke HSK 2 (Tes Kemampuan HSK)',
      durationMinutes: 12,
      passingScore: 70,
      listening: [
        {
          id: 'e2-l1',
          audioText: '因为今天下大雨，所以飞机晚点了半个小时。',
          pinyin: 'Yīnwèi jīntiān xià dà yǔ, suǒyǐ fēijī wǎndiǎn le bàn ge xiǎoshí.',
          question: 'Mengapa pesawat mengalami keterlambatan selama 30 menit?',
          options: [
            { id: 'a', text: 'Karena hari ini turun hujan deras', correct: true },
            { id: 'b', text: 'Karena penumpang datang terlambat ke bandara', correct: false },
            { id: 'c', text: 'Karena kereta menuju bandara sedang penuh', correct: false },
            { id: 'd', text: 'Karena tiket pesawat sudah habis terjual', correct: false }
          ]
        },
        {
          id: 'e2-l2',
          audioText: '这件红色的衬衫比那件白色的便宜五十块钱。',
          pinyin: 'Zhè jiàn hóngsè de chènshān bǐ nà jiàn báisè de piányi wǔshí kuài qián.',
          question: 'Manakah pernyataan yang benar mengenai kemeja tersebut?',
          options: [
            { id: 'a', text: 'Kemeja merah lebih murah 50 yuan daripada kemeja putih', correct: true },
            { id: 'b', text: 'Kemeja putih lebih murah 50 yuan daripada kemeja merah', correct: false },
            { id: 'c', text: 'Harga kemeja merah adalah tepat 50 yuan', correct: false },
            { id: 'd', text: 'Kedua kemeja memiliki harga yang sama persis', correct: false }
          ]
        }
      ],
      speaking: [
        {
          id: 'e2-s1',
          instruction: 'Lafalkan kalimat sebab-akibat HSK 2 ini dengan jelas:',
          targetHanzi: '因为下雨所以我坐地铁去上班',
          pinyin: 'Yīnwèi xià yǔ suǒyǐ wǒ zuò dìtiě qù shàngbān',
          meaning: 'Karena hujan, jadi saya naik MRT pergi bekerja'
        },
        {
          id: 'e2-s2',
          instruction: 'Ucapkan kalimat perbandingan ini:',
          targetHanzi: '今天天气比昨天暖和多了',
          pinyin: 'Jīntiān tiānqì bǐ zuótiān nuǎnhuo duō le',
          meaning: 'Cuaca hari ini jauh lebih hangat daripada kemarin'
        }
      ],
      writing: [
        {
          id: 'e2-w1',
          prompt: 'Tulis karakter Hanzi untuk "dibandingkan" (bǐ):',
          targetHanzi: '比',
          pinyin: 'bǐ',
          meaning: 'dibandingkan',
          context: '飞机___火车快 (Fēijī bǐ huǒchē kuài)',
          strokesExpected: 4
        },
        {
          id: 'e2-w2',
          prompt: 'Tulis karakter Hanzi untuk "hujan" (yǔ):',
          targetHanzi: '雨',
          pinyin: 'yǔ',
          meaning: 'hujan',
          context: '外面下___了 (Wàimiàn xià yǔ le)',
          strokesExpected: 8
        }
      ]
    }
  },
  {
    level: 3,
    code: 'HSK 3',
    title: 'Kemandirian Berbahasa & Budaya',
    subtitle: 'Pendidikan, hobi, lingkungan kantor, struktur 把 (bǎ) & 被 (bèi)',
    badgeColor: '#D9822B',
    accentBg: '#FEF3E2',
    newWords: 973,
    totalWords: 2245,
    newWordsFormatted: '973',
    totalWordsFormatted: '2.245',
    newHanzi: 300,
    totalHanzi: 900,
    newHanziFormatted: '300',
    totalHanziFormatted: '900',
    cefr: 'B1',
    icon: '🏮',
    units: [
      {
        id: 'hsk3-u1',
        title: 'Unit 1: Struktur Kalimat 把 (bǎ) & Tugas',
        desc: 'Menyatakan tindakan yang mengubah keadaan suatu objek',
        type: 'lesson',
        xp: 60,
        gems: 25,
        questions: [
          {
            id: 'h3u1q1',
            type: 'arrange',
            prompt: 'Susun kalimat ini:',
            indoQuote: '“Tolong letakkan buku di atas meja”',
            hanziHint: '请把书放在桌子上',
            pinyinHint: 'Qǐng bǎ shū fàng zài zhuōzi shàng',
            audioText: '请把书放在桌子上',
            answer: ['请', '把', '书', '放在', '桌子上'],
            tiles: [
              { id: 't1', hanzi: '请', pinyin: 'Qǐng', meaning: 'Tolong', color: 'mint' },
              { id: 't2', hanzi: '把', pinyin: 'bǎ', meaning: 'partikel objek', color: 'persimmon' },
              { id: 't3', hanzi: '书', pinyin: 'shū', meaning: 'buku', color: 'amber' },
              { id: 't4', hanzi: '放在', pinyin: 'fàng zài', meaning: 'letakkan di', color: 'mint' },
              { id: 't5', hanzi: '桌子上', pinyin: 'zhuōzi shàng', meaning: 'atas meja', color: 'amber' },
              { id: 't6', hanzi: '椅子下', pinyin: 'yǐzi xià', meaning: 'bawah kursi', color: 'neutral' }
            ]
          },
          {
            id: 'h3u1q2',
            type: 'writing',
            prompt: 'Goreskan karakter Hanzi untuk "buku" (shū):',
            targetHanzi: '书',
            pinyin: 'shū',
            meaning: 'buku',
            strokesExpected: 4,
            radical: '乙',
            tip: 'Dua tekukan bertingkat, garis vertikal panjang menembus tengah, lalu satu titik di kanan atas.'
          },
          {
            id: 'h3u1q3',
            type: 'speaking',
            prompt: 'Lafalkan kalimat HSK 3 berikut:',
            targetHanzi: '我已经把作业做完了',
            pinyin: 'Wǒ yǐjīng bǎ zuòyè zuò wán le',
            meaning: 'Saya sudah menyelesaikan pekerjaan rumah sampai tuntas',
            audioText: '我已经把作业做完了'
          }
        ]
      }
    ],
    vocab: [
      { hanzi: '把', pinyin: 'bǎ', meaning: 'partikel penanda objek tindakan', strokes: 7, radical: '扌', example: '请把门关上。(Qǐng bǎ mén guān shàng.)' },
      { hanzi: '决定', pinyin: 'juédìng', meaning: 'memutuskan / keputusan', strokes: 6, radical: '冫', example: '我决定去中国留学。(Wǒ juédìng qù Zhōngguó liúxué.)' },
      { hanzi: '环境', pinyin: 'huánjìng', meaning: 'lingkungan', strokes: 8, radical: '王/土', example: '这里的学习环境很好。(Zhèlǐ de xuéxí huánjìng hěn hǎo.)' },
      { hanzi: '习惯', pinyin: 'xíguàn', meaning: 'kebiasaan / terbiasa', strokes: 3, radical: '习/忄', example: '我已经习惯早起了。(Wǒ yǐjīng xíguàn zǎoqǐ le.)' },
      { hanzi: '参加', pinyin: 'cānjiā', meaning: 'berpartisipasi / mengikuti', strokes: 8, radical: '厶', example: '欢迎参加我们的活动。(Huānyíng cānjiā wǒmen de huódòng.)' },
      { hanzi: '认真', pinyin: 'rènzhēn', meaning: 'serius / sungguh-sungguh', strokes: 4, radical: '讠', example: '他学习非常认真。(Tā xuéxí fēicháng rènzhēn.)' }
    ],
    hanziFocus: [
      { char: '书', pinyin: 'shū', meaning: 'buku', strokes: 4, radical: '乙' },
      { char: '心', pinyin: 'xīn', meaning: 'hati', strokes: 4, radical: '心' },
      { char: '把', pinyin: 'bǎ', meaning: 'memegang/partikel', strokes: 7, radical: '扌' },
      { char: '画', pinyin: 'huà', meaning: 'lukisan/melukis', strokes: 8, radical: '田' },
      { char: '音', pinyin: 'yīn', meaning: 'suara/nada', strokes: 9, radical: '音' }
    ],
    skipExam: {
      title: 'Ujian Lompat ke HSK 3 (Menengah Awal)',
      durationMinutes: 15,
      passingScore: 70,
      listening: [
        {
          id: 'e3-l1',
          audioText: '虽然这道题看起来很容易，但是要认真检查才不会出错。',
          pinyin: 'Suīrán zhè dào tí kàn qǐlái hěn róngyì, dànshì yào rènzhēn jiǎnchá cái bú huì chūcuò.',
          question: 'Apa pesan utama dari pembicara?',
          options: [
            { id: 'a', text: 'Meski soal tampak mudah, tetap harus diperiksa dengan teliti agar tidak salah', correct: true },
            { id: 'b', text: 'Soal ujian ini terlalu sulit sehingga tidak perlu diperiksa lagi', correct: false },
            { id: 'c', text: 'Semua siswa sudah menjawab soal ini tanpa kesalahan sedikit pun', correct: false },
            { id: 'd', text: 'Guru meminta siswa mengumpulkan ujian lebih cepat', correct: false }
          ]
        },
        {
          id: 'e3-l2',
          audioText: '出门以前，请记得把空调和窗户都关好。',
          pinyin: 'Chūmén yǐqián, qǐng jìde bǎ kōngtiáo hé chuānghu dōu guān hǎo.',
          question: 'Apa yang harus dilakukan sebelum keluar rumah?',
          options: [
            { id: 'a', text: 'Mematikan AC dan menutup jendela dengan rapat', correct: true },
            { id: 'b', text: 'Membuka jendela agar udara segar masuk ke kamar', correct: false },
            { id: 'c', text: 'Membersihkan meja dan menyapu ruang tamu', correct: false },
            { id: 'd', text: 'Membawa payung dan jaket tebal di dalam tas', correct: false }
          ]
        }
      ],
      speaking: [
        {
          id: 'e3-s1',
          instruction: 'Lafalkan kalimat konjungsi 虽然…但是… (walaupun... tetapi...) berikut:',
          targetHanzi: '虽然汉语不容易但是很有意思',
          pinyin: 'Suīrán Hànyǔ bù róngyì dànshì hěn yǒuyìsi',
          meaning: 'Walaupun bahasa Mandarin tidak mudah, tetapi sangat menarik'
        },
        {
          id: 'e3-s2',
          instruction: 'Ucapkan kalimat struktur 把 (bǎ) ini:',
          targetHanzi: '请把你的护照拿出来检查',
          pinyin: 'Qǐng bǎ nǐ de hùzhào ná chūlái jiǎnchá',
          meaning: 'Tolong keluarkan paspormu untuk diperiksa'
        }
      ],
      writing: [
        {
          id: 'e3-w1',
          prompt: 'Tulis karakter Hanzi untuk "buku" (shū):',
          targetHanzi: '书',
          pinyin: 'shū',
          meaning: 'buku',
          context: '请把___放在桌子上 (Qǐng bǎ shū fàng zài zhuōzi shàng)',
          strokesExpected: 4
        },
        {
          id: 'e3-w2',
          prompt: 'Tulis karakter Hanzi untuk "hati / pikiran" (xīn):',
          targetHanzi: '心',
          pinyin: 'xīn',
          meaning: 'hati / pikiran',
          context: '请放___，没问题！(Qǐng fàngxīn, méi wèntí!)',
          strokesExpected: 4
        }
      ]
    }
  },
  {
    level: 4,
    code: 'HSK 4',
    title: 'Diskusi Lancar & Dunia Kerja',
    subtitle: 'Wawancara kerja, ekonomi dasar, opini, ekspresi formal & idiom dasar',
    badgeColor: '#E05A47',
    accentBg: '#FDECE9',
    newWords: 1000,
    totalWords: 3245,
    newWordsFormatted: '1.000',
    totalWordsFormatted: '3.245',
    newHanzi: 300,
    totalHanzi: 1200,
    newHanziFormatted: '300',
    totalHanziFormatted: '1.200',
    cefr: 'B2',
    icon: '🐉',
    units: [
      {
        id: 'hsk4-u1',
        title: 'Unit 1: Karier, Pengalaman & Kerja Sama',
        desc: 'Menyampaikan pendapat profesional dan pengalaman kerja',
        type: 'lesson',
        xp: 75,
        gems: 30,
        questions: [
          {
            id: 'h4u1q1',
            type: 'arrange',
            prompt: 'Susun kalimat ini:',
            indoQuote: '“Pengalaman kerja jauh lebih penting daripada nilai ujian”',
            hanziHint: '工作经验比考试成绩更重要',
            pinyinHint: 'Gōngzuò jīngyàn bǐ kǎoshì chéngjì gèng zhòngyào',
            audioText: '工作经验比考试成绩更重要',
            answer: ['工作经验', '比', '考试成绩', '更', '重要'],
            tiles: [
              { id: 't1', hanzi: '工作经验', pinyin: 'Gōngzuò jīngyàn', meaning: 'Pengalaman kerja', color: 'mint' },
              { id: 't2', hanzi: '比', pinyin: 'bǐ', meaning: 'dibanding', color: 'persimmon' },
              { id: 't3', hanzi: '考试成绩', pinyin: 'kǎoshì chéngjì', meaning: 'nilai ujian', color: 'amber' },
              { id: 't4', hanzi: '更', pinyin: 'gèng', meaning: 'lebih', color: 'persimmon' },
              { id: 't5', hanzi: '重要', pinyin: 'zhòngyào', meaning: 'penting', color: 'mint' },
              { id: 't6', hanzi: '简单', pinyin: 'jiǎndān', meaning: 'sederhana', color: 'neutral' }
            ]
          },
          {
            id: 'h4u1q2',
            type: 'writing',
            prompt: 'Goreskan karakter Hanzi untuk "kekuatan / tenaga" (lì):',
            targetHanzi: '力',
            pinyin: 'lì',
            meaning: 'tenaga / daya / usaha',
            strokesExpected: 2,
            radical: '力',
            tip: 'Tulis tekukan mendatar dengan kait ke kiri bawah (横折钩), lalu sapuan miring ke kiri (撇) yang memotong dari atas.'
          },
          {
            id: 'h4u1q3',
            type: 'speaking',
            prompt: 'Lafalkan ungkapan profesional HSK 4 ini:',
            targetHanzi: '只要坚持努力就一定能成功',
            pinyin: 'Zhǐyào jiānchí nǔlì jiù yídìng néng chénggōng',
            meaning: 'Selama tekun berusaha, pasti akan berhasil',
            audioText: '只要坚持努力就一定能成功'
          }
        ]
      }
    ],
    vocab: [
      { hanzi: '经验', pinyin: 'jīngyàn', meaning: 'pengalaman', strokes: 8, radical: '纟', example: '他积累了丰富的工作经验。' },
      { hanzi: '成功', pinyin: 'chénggōng', meaning: 'berhasil / sukses', strokes: 6, radical: '戈', example: '失败是成功之母。' },
      { hanzi: '坚持', pinyin: 'jiānchí', meaning: 'bertahan / konsisten', strokes: 7, radical: '土/扌', example: '每天坚持练习写汉字。' },
      { hanzi: '负责', pinyin: 'fùzé', meaning: 'bertanggung jawab', strokes: 6, radical: '贝', example: '她对工作非常负责。' },
      { hanzi: '交流', pinyin: 'jiāoliú', meaning: 'bertukar pikiran / komunikasi', strokes: 6, radical: '亠/氵', example: '文化交流非常重要。' },
      { hanzi: '发展', pinyin: 'fāzhǎn', meaning: 'perkembangan / berkembang', strokes: 5, radical: '尸', example: '科技发展得非常快。' }
    ],
    hanziFocus: [
      { char: '力', pinyin: 'lì', meaning: 'tenaga', strokes: 2, radical: '力' },
      { char: '文', pinyin: 'wén', meaning: 'sastra/bahasa', strokes: 4, radical: '文' },
      { char: '成', pinyin: 'chéng', meaning: 'menjadi/sukses', strokes: 6, radical: '戈' },
      { char: '交', pinyin: 'jiāo', meaning: 'bertukar', strokes: 6, radical: '亠' },
      { char: '重', pinyin: 'zhòng', meaning: 'berat/penting', strokes: 9, radical: '里' }
    ],
    skipExam: {
      title: 'Ujian Lompat ke HSK 4 (Menengah Atas)',
      durationMinutes: 15,
      passingScore: 70,
      listening: [
        {
          id: 'e4-l1',
          audioText: '不管是学习外语还是做生意，积累经验和坚持不懈都是成功的关键。',
          pinyin: 'Bùguǎn shì xuéxí wàiyǔ háishì zuò shēngyì, jīlěi jīngyàn hé jiānchí búxiè dōu shì chénggōng de guānjiàn.',
          question: 'Menurut pembicara, apa kunci keberhasilan baik dalam belajar bahasa maupun berbisnis?',
          options: [
            { id: 'a', text: 'Mengumpulkan pengalaman dan ketekunan pantang menyerah', correct: true },
            { id: 'b', text: 'Memiliki modal besar sejak awal memulai usaha', correct: false },
            { id: 'c', text: 'Mengikuti kursus singkat selama satu minggu', correct: false },
            { id: 'd', text: 'Menghindari semua pekerjaan yang memiliki tanggung jawab', correct: false }
          ]
        },
        {
          id: 'e4-l2',
          audioText: '那家公司不仅提供良好的培训机会，而且工作环境也十分舒适。',
          pinyin: 'Nà jiā gōngsī bùjǐn tígōng liánghǎo de péixùn jīhuì, érqiě gōngzuò huánjìng yě shífēn shūshì.',
          question: 'Keunggulan apa yang dimiliki perusahaan tersebut?',
          options: [
            { id: 'a', text: 'Memberikan peluang pelatihan yang baik serta lingkungan kerja nyaman', correct: true },
            { id: 'b', text: 'Memberikan libur tiga bulan penuh setiap tahunnya', correct: false },
            { id: 'c', text: 'Tidak mewajibkan karyawan datang ke kantor sama sekali', correct: false },
            { id: 'd', text: 'Berlokasi tepat di sebelah stasiun kereta cepat', correct: false }
          ]
        }
      ],
      speaking: [
        {
          id: 'e4-s1',
          instruction: 'Lafalkan kalimat struktur 不仅…而且… (tidak hanya... tetapi juga...) ini:',
          targetHanzi: '阅读不仅能扩大词汇量而且能开阔眼界',
          pinyin: 'Yuèdú bùjǐn néng kuòdà cíhuìliàng érqiě néng kāikuò yǎnjiè',
          meaning: 'Membaca tidak hanya memperluas kosakata tetapi juga membuka wawasan'
        },
        {
          id: 'e4-s2',
          instruction: 'Ucapkan pernyataan profesional berikut:',
          targetHanzi: '我们对这次合作的结果感到非常满意',
          pinyin: 'Wǒmen duì zhè cì hézuò de jiéguǒ gǎndào fēicháng mǎnyì',
          meaning: 'Kami merasa sangat puas terhadap hasil kerja sama kali ini'
        }
      ],
      writing: [
        {
          id: 'e4-w1',
          prompt: 'Tulis karakter Hanzi untuk "bahasa / budaya tulis" (wén):',
          targetHanzi: '文',
          pinyin: 'wén',
          meaning: 'bahasa / budaya',
          context: '中国___化历史悠久 (Zhōngguó wénhuà lìshǐ yōujiǔ)',
          strokesExpected: 4
        },
        {
          id: 'e4-w2',
          prompt: 'Tulis karakter Hanzi untuk "berhasil / menjadi" (chéng):',
          targetHanzi: '成',
          pinyin: 'chéng',
          meaning: 'berhasil / menjadi',
          context: '祝你马到___功 (Zhù nǐ mǎdào chénggōng)',
          strokesExpected: 6
        }
      ]
    }
  },
  {
    level: 5,
    code: 'HSK 5',
    title: 'Wacana Media, Sastra & Akademik',
    subtitle: 'Artikel berita, pidato formal, peribahasa Chengyu (成语), analisis sosial',
    badgeColor: '#7C4DFF',
    accentBg: '#F1ECFF',
    newWords: 1071,
    totalWords: 4316,
    newWordsFormatted: '1.071',
    totalWordsFormatted: '4.316',
    newHanzi: 300,
    totalHanzi: 1500,
    newHanziFormatted: '300',
    totalHanziFormatted: '1.500',
    cefr: 'C1',
    icon: '📜',
    units: [
      {
        id: 'hsk5-u1',
        title: 'Unit 1: Wacana Teknologi & Masyarakat',
        desc: 'Menganalisis dampak inovasi teknologi dalam kehidupan modern',
        type: 'lesson',
        xp: 90,
        gems: 35,
        questions: [
          {
            id: 'h5u1q1',
            type: 'arrange',
            prompt: 'Susun kalimat ini:',
            indoQuote: '“Kecerdasan buatan telah mengubah cara hidup manusia secara mendalam”',
            hanziHint: '人工智能深刻地改变了人类的生活方式',
            pinyinHint: 'Réngōng zhìnéng shēnkè de gǎibiàn le rénlèi de shēnghuó fāngshì',
            audioText: '人工智能深刻地改变了人类的生活方式',
            answer: ['人工智能', '深刻地', '改变了', '人类的', '生活方式'],
            tiles: [
              { id: 't1', hanzi: '人工智能', pinyin: 'Réngōng zhìnéng', meaning: 'Kecerdasan buatan', color: 'mint' },
              { id: 't2', hanzi: '深刻地', pinyin: 'shēnkè de', meaning: 'secara mendalam', color: 'amber' },
              { id: 't3', hanzi: '改变了', pinyin: 'gǎibiàn le', meaning: 'telah mengubah', color: 'persimmon' },
              { id: 't4', hanzi: '人类的', pinyin: 'rénlèi de', meaning: 'umat manusia', color: 'mint' },
              { id: 't5', hanzi: '生活方式', pinyin: 'shēnghuó fāngshì', meaning: 'cara hidup', color: 'amber' },
              { id: 't6', hanzi: '传统习惯', pinyin: 'chuántǒng xíguàn', meaning: 'kebiasaan tradisional', color: 'neutral' }
            ]
          },
          {
            id: 'h5u1q2',
            type: 'writing',
            prompt: 'Goreskan karakter Hanzi untuk "hidup / melahirkan" (shēng):',
            targetHanzi: '生',
            pinyin: 'shēng',
            meaning: 'hidup / tumbuh',
            strokesExpected: 5,
            radical: '生',
            tip: 'Sapuan pendek di kiri atas, dua garis mendatar sejajar, satu tiang vertikal tengah, lalu garis dasar mendatar panjang.'
          },
          {
            id: 'h5u1q3',
            type: 'speaking',
            prompt: 'Lafalkan opini formal tingkat HSK 5 ini:',
            targetHanzi: '保护生态环境是我们共同的责任',
            pinyin: 'Bǎohù shēngtài huánjìng shì wǒmen gòngtóng de zérèn',
            meaning: 'Melindungi lingkungan ekologis adalah tanggung jawab kita bersama',
            audioText: '保护生态环境是我们共同的责任'
          }
        ]
      }
    ],
    vocab: [
      { hanzi: '深刻', pinyin: 'shēnkè', meaning: 'mendalam', strokes: 11, radical: '氵', example: '这部电影给我留下了深刻的印象。' },
      { hanzi: '趋势', pinyin: 'qūshì', meaning: 'tren / kecenderungan', strokes: 12, radical: '走', example: '数字化是未来的发展趋势。' },
      { hanzi: '效率', pinyin: 'xiàolǜ', meaning: 'efisiensi', strokes: 10, radical: '攵', example: '新工具大大提高了工作效率。' },
      { hanzi: '面临', pinyin: 'miànlín', meaning: 'menghadapi (tantangan)', strokes: 9, radical: '面', example: '全球正面临气候变化的挑战。' },
      { hanzi: '观念', pinyin: 'guānniàn', meaning: 'konsep / pola pikir', strokes: 6, radical: '见', example: '年轻人的消费观念正在改变。' },
      { hanzi: '促进', pinyin: 'cùjìn', meaning: 'mendorong / memajukan', strokes: 9, radical: '亻', example: '贸易促进了两国经济合作。' }
    ],
    hanziFocus: [
      { char: '生', pinyin: 'shēng', meaning: 'hidup', strokes: 5, radical: '生' },
      { char: '正', pinyin: 'zhèng', meaning: 'tepat/lurus', strokes: 5, radical: '止' },
      { char: '合', pinyin: 'hé', meaning: 'gabung/cocok', strokes: 6, radical: '口' },
      { char: '知', pinyin: 'zhī', meaning: 'tahu/ilmu', strokes: 8, radical: '矢' },
      { char: '美', pinyin: 'měi', meaning: 'indah', strokes: 9, radical: '羊' }
    ],
    skipExam: {
      title: 'Ujian Lompat ke HSK 5 (Mahir Awal)',
      durationMinutes: 18,
      passingScore: 70,
      listening: [
        {
          id: 'e5-l1',
          audioText: '随着远程办公的普及，越来越多的企业开始注重员工的工作效率而非单纯的坐班时间。',
          pinyin: 'Suízhe yuǎnchéng bàngōng de pǔjí, yuèláiyuè duō de qǐyè kāishǐ zhùzhòng yuángōng de gōngzuò xiàolǜ ér fēi dānchún de zuòbān shíjiān.',
          question: 'Perubahan apa yang terjadi seiring meluasnya sistem kerja jarak jauh?',
          options: [
            { id: 'a', text: 'Perusahaan lebih menilai efisiensi hasil kerja daripada sekadar jam duduk di kantor', correct: true },
            { id: 'b', text: 'Perusahaan mewajibkan karyawan lembur setiap akhir pekan di kantor', correct: false },
            { id: 'c', text: 'Efisiensi kerja karyawan menurun drastis akibat teknologi internet', correct: false },
            { id: 'd', text: 'Semua kantor fisik ditutup secara permanen oleh pemerintah', correct: false }
          ]
        },
        {
          id: 'e5-l2',
          audioText: '面对复杂的市场变化，保持冷静思考并及时调整策略显得尤为重要。',
          pinyin: 'Miànduì fùzá de shìchǎng biànhuà, bǎochí lěngjìng sīkǎo bìng jíshí tiáozhěng cèlüè xiǎnde yóuwéi zhòngyào.',
          question: 'Sikap apa yang ditekankan saat menghadapi perubahan pasar yang rumit?',
          options: [
            { id: 'a', text: 'Tetap berpikir tenang dan menyesuaikan strategi secara tepat waktu', correct: true },
            { id: 'b', text: 'Menghentikan seluruh kegiatan produksi sampai pasar kembali stabil', correct: false },
            { id: 'c', text: 'Meniru strategi pesaing tanpa melakukan analisis terlebih dahulu', correct: false },
            { id: 'd', text: 'Menurunkan kualitas produk demi menekan biaya pemasaran', correct: false }
          ]
        }
      ],
      speaking: [
        {
          id: 'e5-s1',
          instruction: 'Lafalkan kalimat analitis HSK 5 berikut dengan intonasi alami:',
          targetHanzi: '科技创新正在不断推动社会进步',
          pinyin: 'Kējì chuàngxīn zhèngzài búduàn tuīdòng shèhuì jìnbù',
          meaning: 'Inovasi sains dan teknologi terus mendorong kemajuan masyarakat'
        },
        {
          id: 'e5-s2',
          instruction: 'Ucapkan peribahasa & kalimat wacana berikut:',
          targetHanzi: '良好的沟通能够避免许多不必要的误会',
          pinyin: 'Liánghǎo de gōutōng nénggòu bìmiǎn xǔduō bù bìyào de wùhuì',
          meaning: 'Komunikasi yang baik dapat menghindari banyak kesalahpahaman yang tidak perlu'
        }
      ],
      writing: [
        {
          id: 'e5-w1',
          prompt: 'Tulis karakter Hanzi untuk "hidup / ekologi" (shēng):',
          targetHanzi: '生',
          pinyin: 'shēng',
          meaning: 'hidup / ekologi',
          context: '保护___态环境 (Bǎohù shēngtài huánjìng)',
          strokesExpected: 5
        },
        {
          id: 'e5-w2',
          prompt: 'Tulis karakter Hanzi untuk "ilmu / mengetahui" (zhī):',
          targetHanzi: '知',
          pinyin: 'zhī',
          meaning: 'mengetahui / pengetahuan',
          context: '___识就是力量 (Zhīshi jiùshì lìliàng)',
          strokesExpected: 8
        }
      ]
    }
  },
  {
    level: 6,
    code: 'HSK 6',
    title: 'Kemahiran Penuh & Retorika Tinggi',
    subtitle: 'Filsafat, sastra klasik-modern, diplomasi, nuansa sinonim & Chengyu tingkat lanjut',
    badgeColor: '#C53030',
    accentBg: '#FFF0F0',
    newWords: 1140,
    totalWords: 5456,
    newWordsFormatted: '1.140',
    totalWordsFormatted: '5.456',
    newHanzi: 300,
    totalHanzi: 1800,
    newHanziFormatted: '300',
    totalHanziFormatted: '1.800',
    cefr: 'C2',
    icon: '👑',
    units: [
      {
        id: 'hsk6-u1',
        title: 'Unit 1: Retorika, Chengyu & Diplomasi',
        desc: 'Menyusun argumen bernuansa tinggi dan ungkapan idiomatik empat karakter',
        type: 'lesson',
        xp: 120,
        gems: 50,
        questions: [
          {
            id: 'h6u1q1',
            type: 'arrange',
            prompt: 'Susun kalimat tingkat mahir ini:',
            indoQuote: '“Pembangunan berkelanjutan menuntut keseimbangan antara ekonomi dan pelestarian alam”',
            hanziHint: '可持续发展需要在经济增长与自然保护之间取得平衡',
            pinyinHint: 'Kě chíxù fāzhǎn xūyào zài jīngjì zēngzhǎng yǔ zìrán bǎohù zhījiān qǔdé pínghéng',
            audioText: '可持续发展需要在经济增长与自然保护之间取得平衡',
            answer: ['可持续发展', '需要在', '经济增长与', '自然保护之间', '取得平衡'],
            tiles: [
              { id: 't1', hanzi: '可持续发展', pinyin: 'Kě chíxù fāzhǎn', meaning: 'Pembangunan berkelanjutan', color: 'mint' },
              { id: 't2', hanzi: '需要在', pinyin: 'xūyào zài', meaning: 'menuntut pada', color: 'persimmon' },
              { id: 't3', hanzi: '经济增长与', pinyin: 'jīngjì zēngzhǎng yǔ', meaning: 'pertumbuhan ekonomi &', color: 'amber' },
              { id: 't4', hanzi: '自然保护之间', pinyin: 'zìrán bǎohù zhījiān', meaning: 'pelestarian alam', color: 'mint' },
              { id: 't5', hanzi: '取得平衡', pinyin: 'qǔdé pínghéng', meaning: 'mencapai keseimbangan', color: 'amber' },
              { id: 't6', hanzi: '半途而废', pinyin: 'bàntú ér fèi', meaning: 'berhenti di tengah jalan', color: 'neutral' }
            ]
          },
          {
            id: 'h6u1q2',
            type: 'writing',
            prompt: 'Goreskan karakter Hanzi untuk "seimbang / rata" (píng):',
            targetHanzi: '平',
            pinyin: 'píng',
            meaning: 'seimbang / damai / rata',
            strokesExpected: 5,
            radical: '干',
            tip: 'Garis mendatar atas, titik kiri & sapuan pendek kanan, garis mendatar panjang di tengah, lalu tiang vertikal lurus tepat di poros tengah.'
          },
          {
            id: 'h6u1q3',
            type: 'speaking',
            prompt: 'Lafalkan kalimat Chengyu HSK 6 berikut dengan tegas:',
            targetHanzi: '做任何事情都不能半途而废否则将前功尽弃',
            pinyin: 'Zuò rènhé shìqing dōu bù néng bàntú érfèi fǒuzé jiāng qiángōng jìnqì',
            meaning: 'Dalam melakukan hal apa pun tidak boleh berhenti di tengah jalan, jika tidak semua jerih payah akan sia-sia',
            audioText: '做任何事情都不能半途而废，否则将前功尽弃'
          }
        ]
      }
    ],
    vocab: [
      { hanzi: '潜移默化', pinyin: 'qiányí mòhuà', meaning: 'pengaruh halus tanpa disadari', strokes: 15, radical: '氵', example: '家庭环境对孩子有着潜移默化的影响。' },
      { hanzi: '半途而废', pinyin: 'bàntú érfèi', meaning: 'menyerah di tengah jalan', strokes: 5, radical: '十', example: '学习语言贵在坚持，切忌半途而废。' },
      { hanzi: '相辅相成', pinyin: 'xiāngfǔ xiāngchéng', meaning: 'saling melengkapi satu sama lain', strokes: 9, radical: '木', example: '理论与实践是相辅相成的。' },
      { hanzi: '洞察', pinyin: 'dòngchá', meaning: 'memahami secara tajam / wawasan mendalam', strokes: 9, radical: '氵', example: '学者敏锐地洞察到了社会变迁的本质。' },
      { hanzi: '平衡', pinyin: 'pínghéng', meaning: 'keseimbangan', strokes: 5, radical: '干', example: '保持工作与生活的平衡至关重要。' },
      { hanzi: '举足轻重', pinyin: 'jǔzú qīngzhòng', meaning: 'memegang peranan sangat krusial', strokes: 9, radical: '丶', example: '他在国际学术界具有举足轻重的地位。' }
    ],
    hanziFocus: [
      { char: '平', pinyin: 'píng', meaning: 'seimbang', strokes: 5, radical: '干' },
      { char: '永', pinyin: 'yǒng', meaning: 'abadi (8 prinsip goresan)', strokes: 5, radical: '水' },
      { char: '道', pinyin: 'dào', meaning: 'jalan/prinsip', strokes: 12, radical: '辶' },
      { char: '德', pinyin: 'dé', meaning: 'kebajikan/moral', strokes: 15, radical: '彳' }
    ],
    skipExam: {
      title: 'Ujian Lompat ke HSK 6 (Kemahiran Tertinggi)',
      durationMinutes: 20,
      passingScore: 70,
      listening: [
        {
          id: 'e6-l1',
          audioText: '真正卓越的领导者不仅善于洞察行业未来的发展趋势，更懂得在危机之中凝聚团队的智慧。',
          pinyin: 'Zhēnzhèng zhuóyuè de lǐngdǎozhě bùjǐn shànyú dòngchá hángyè wèilái de fāzhǎn qūshì, gèng dǒngde zài wēijī zhīzhōng níngjù tuánduì de zhìhuì.',
          question: 'Kualitas apa yang dimiliki oleh pemimpin yang benar-benar unggul menurut wacana tersebut?',
          options: [
            { id: 'a', text: 'Tajam membaca tren masa depan industri sekaligus mampu menyatukan kebijaksanaan tim saat krisis', correct: true },
            { id: 'b', text: 'Mengambil seluruh keputusan sendiri tanpa mendengarkan masukan anggota tim', correct: false },
            { id: 'c', text: 'Menghindari segala bentuk inovasi ketika industri sedang berkembang pesat', correct: false },
            { id: 'd', text: 'Mengutamakan keuntungan jangka pendek di atas keberlanjutan perusahaan', correct: false }
          ]
        },
        {
          id: 'e6-l2',
          audioText: '艺术作品之所以能够跨越时代打动人心，往往在于它深刻揭示了人类共通的情感与追求。',
          pinyin: 'Yìshù zuòpǐn zhīsuǒyǐ nénggòu kuàyuè shídài dǎdòng rénxīn, wǎngwǎng zàiyú tā shēnkè jiēshì le rénlèi gòngtōng de qínggǎn yǔ zhuīqiú.',
          question: 'Mengapa sebuah karya seni mampu melintasi zaman dan menyentuh hati manusia?',
          options: [
            { id: 'a', text: 'Karena karya tersebut mengungkap secara mendalam emosi dan harapan universal umat manusia', correct: true },
            { id: 'b', text: 'Karena dibuat menggunakan bahan paling mahal di zamannya', correct: false },
            { id: 'c', text: 'Karena hanya dapat dipahami oleh segelintir kritikus sastra klasik', correct: false },
            { id: 'd', text: 'Karena disimpan di museum terbesar di ibu kota negara', correct: false }
          ]
        }
      ],
      speaking: [
        {
          id: 'e6-s1',
          instruction: 'Lafalkan pernyataan retoris HSK 6 berikut dengan artikulasi penuh:',
          targetHanzi: '理论与实践相辅相成缺一不可',
          pinyin: 'Lǐlùn yǔ shíjiàn xiāngfǔ xiāngchéng quē yī bù kě',
          meaning: 'Teori dan praktik saling melengkapi, tak satu pun boleh diabaikan'
        },
        {
          id: 'e6-s2',
          instruction: 'Ucapkan kalimat akademik tingkat lanjut ini:',
          targetHanzi: '跨文化交流有助于增进各国人民之间的相互理解',
          pinyin: 'Kuà wénhuà jiāoliú yǒuzhùyú zēngjìn gèguó rénmín zhījiān de xiānghù lǐjiě',
          meaning: 'Komunikasi lintas budaya membantu mempererat saling pengertian antarbangsa'
        }
      ],
      writing: [
        {
          id: 'e6-w1',
          prompt: 'Tulis karakter klasik kaligrafi "abadi" (yǒng — memuat 8 goresan dasar):',
          targetHanzi: '永',
          pinyin: 'yǒng',
          meaning: 'abadi / selamanya',
          context: '___远铭记在心 (Yǒngyuǎn míngjì zàixīn)',
          strokesExpected: 5
        },
        {
          id: 'e6-w2',
          prompt: 'Tulis karakter Hanzi untuk "seimbang" (píng):',
          targetHanzi: '平',
          pinyin: 'píng',
          meaning: 'seimbang / damai',
          context: '取得生态___衡 (Qǔdé shēngtài pínghéng)',
          strokesExpected: 5
        }
      ]
    }
  }
];

export const DAILY_QUESTS = [
  { id: 'q-lesson', title: 'Selesaikan 1 Pelajaran HSK', target: 1, rewardGems: 25, rewardXp: 30, icon: '📖' },
  { id: 'q-hanzi', title: 'Latih Goresan 3 Karakter Hanzi', target: 3, rewardGems: 35, rewardXp: 40, icon: '🖌️' },
  { id: 'q-speak', title: 'Latihan Speaking Mandarin 2 Kali', target: 2, rewardGems: 30, rewardXp: 35, icon: '🎙️' },
  { id: 'q-xp', title: 'Kumpulkan 80 XP Hari Ini', target: 80, rewardGems: 50, rewardXp: 50, icon: '🔥' }
];

export const LEADERBOARD_SEED = [
  { id: 'u1', name: 'Meilin Tan', avatar: '🐼', xp: 1480, hskLevel: 5, streak: 42 },
  { id: 'u2', name: 'Rizky Pratama', avatar: '🐯', xp: 1290, hskLevel: 4, streak: 29 },
  { id: 'u3', name: 'Nadia Kusuma', avatar: '🌸', xp: 980, hskLevel: 3, streak: 19 },
  { id: 'u4', name: 'Kevin Wijaya', avatar: '🐉', xp: 760, hskLevel: 3, streak: 15 },
  { id: 'user', name: 'Kamu (Pelajar)', avatar: '🐲', xp: 540, hskLevel: 1, streak: 12, isUser: true },
  { id: 'u5', name: 'Siti Rahma', avatar: '🎋', xp: 490, hskLevel: 2, streak: 9 },
  { id: 'u6', name: 'Dimas Arya', avatar: '🏮', xp: 340, hskLevel: 1, streak: 6 }
];
