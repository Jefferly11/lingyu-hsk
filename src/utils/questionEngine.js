// Mesin Generator Soal Acak, Anti-Ulang & Ujian Resmi HSK 4 Bagian (Non-Kumulatif per Level HSK 1-6)
import { HSK_CORPUS } from '../data/hskCorpus';
import { HSK_LEVELS } from '../data/hskData';

// Fisher-Yates Shuffle murni (tidak bias)
export function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Buat pengecoh nada salah otomatis (misal "chá" -> ["chā", "chǎ", "chà"]) untuk soal Pinyin & Nada
const VOWEL_TONES = {
  a: ['ā', 'á', 'ǎ', 'à'],
  e: ['ē', 'é', 'ě', 'è'],
  i: ['ī', 'í', 'ǐ', 'ì'],
  o: ['ō', 'ó', 'ǒ', 'ò'],
  u: ['ū', 'ú', 'ǔ', 'ù'],
  ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ']
};

function generateToneDistractors(pinyin) {
  const variants = new Set();
  const chars = Array.from(pinyin);

  // Temukan posisi huruf vokal bertanda nada pertama
  let targetIdx = -1;
  let baseVowel = null;
  let currentToneIdx = -1;

  for (let i = 0; i < chars.length; i++) {
    const lower = chars[i].toLowerCase();
    for (const [v, list] of Object.entries(VOWEL_TONES)) {
      const tIdx = list.indexOf(lower);
      if (tIdx !== -1) {
        targetIdx = i;
        baseVowel = v;
        currentToneIdx = tIdx;
        break;
      }
    }
    if (targetIdx !== -1) break;
  }

  if (targetIdx !== -1 && baseVowel) {
    const isUpper = chars[targetIdx] !== chars[targetIdx].toLowerCase();
    VOWEL_TONES[baseVowel].forEach((tonedChar, idx) => {
      if (idx === currentToneIdx) return;
      const next = [...chars];
      next[targetIdx] = isUpper ? tonedChar.toUpperCase() : tonedChar;
      variants.add(next.join(''));
    });
  }

  return Array.from(variants);
}

// Pilih 3 pengecoh (distractors) acak dari level HSK yang sama (NON-KUMULATIF)
function pickDistractors(pool, excludeHanzi, count = 3) {
  const candidates = shuffleArray(pool.filter((item) => item.hanzi !== excludeHanzi));
  return candidates.slice(0, count);
}

// Bangun 1 soal berdasarkan item korpus & jenis template
export function buildQuestionFromItem(item, pool, templateType, uidPrefix = 'q') {
  const key = `${templateType}::${item.hanzi}`;
  const id = `${uidPrefix}-${templateType}-${item.hanzi}-${Math.random().toString(36).slice(2, 7)}`;

  if (templateType === 'hanzi_to_meaning') {
    const distractors = pickDistractors(pool, item.hanzi, 3);
    const options = shuffleArray([
      { id: 'c', text: item.meaning, correct: true },
      ...distractors.map((d, i) => ({ id: `d${i}`, text: d.meaning, correct: false }))
    ]);
    return {
      id,
      key,
      type: 'mcq',
      skill: 'reading',
      badge: '📖 Kosakata & Arti',
      prompt: 'Apa arti dari kata Mandarin berikut?',
      heroHanzi: item.hanzi,
      heroSub: item.cat,
      audioText: item.hanzi,
      revealText: `${item.hanzi} (${item.pinyin}) = ${item.meaning}`,
      options
    };
  }

  if (templateType === 'meaning_to_hanzi') {
    const distractors = pickDistractors(pool, item.hanzi, 3);
    const options = shuffleArray([
      { id: 'c', text: `${item.hanzi}`, sub: item.pinyin, correct: true },
      ...distractors.map((d, i) => ({ id: `d${i}`, text: `${d.hanzi}`, sub: d.pinyin, correct: false }))
    ]);
    return {
      id,
      key,
      type: 'mcq',
      skill: 'reading',
      badge: '🧩 Tebak Hanzi',
      prompt: `Pilih karakter Hanzi yang tepat untuk arti: “${item.meaning}”`,
      heroQuote: `“${item.meaning}”`,
      revealText: `${item.hanzi} (${item.pinyin}) — Contoh: ${item.sentence}`,
      options
    };
  }

  if (templateType === 'pinyin_tone') {
    const toneFakes = generateToneDistractors(item.pinyin);
    const otherFakes = pickDistractors(pool, item.hanzi, 3).map((d) => d.pinyin);
    const fakePool = shuffleArray(Array.from(new Set([...toneFakes, ...otherFakes])).filter((p) => p !== item.pinyin)).slice(0, 3);
    const options = shuffleArray([
      { id: 'c', text: item.pinyin, correct: true },
      ...fakePool.map((p, i) => ({ id: `d${i}`, text: p, correct: false }))
    ]);
    return {
      id,
      key,
      type: 'mcq',
      skill: 'tone',
      badge: '🎵 Pinyin & Nada (声调)',
      prompt: 'Pilih pelafalan Pinyin dan tanda nada (Tone 1–4) yang tepat!',
      heroHanzi: item.hanzi,
      heroSub: `Arti: ${item.meaning}`,
      revealText: `${item.hanzi} dibaca ${item.pinyin} (${item.meaning})`,
      options
    };
  }

  if (templateType === 'listening_meaning') {
    const distractors = pickDistractors(pool, item.hanzi, 3);
    const useSentence = Boolean(item.sentence && item.sIndo);
    const options = shuffleArray([
      { id: 'c', text: useSentence ? item.sIndo : item.meaning, correct: true },
      ...distractors.map((d, i) => ({
        id: `d${i}`,
        text: useSentence ? d.sIndo || d.meaning : d.meaning,
        correct: false
      }))
    ]);
    return {
      id,
      key,
      type: 'listening',
      skill: 'listening',
      badge: '🎧 听力 • Pendengaran',
      prompt: useSentence
        ? 'Dengarkan kalimat Mandarin berikut lalu pilih arti yang tepat!'
        : 'Dengarkan kata Mandarin berikut lalu pilih artinya!',
      audioText: useSentence ? item.sentence : item.hanzi,
      revealText: useSentence
        ? `${item.sentence} (${item.sPinyin}) — ${item.sIndo}`
        : `${item.hanzi} (${item.pinyin}) — ${item.meaning}`,
      options
    };
  }

  if (templateType === 'listening_hanzi') {
    const distractors = pickDistractors(pool, item.hanzi, 3);
    const options = shuffleArray([
      { id: 'c', text: `${item.hanzi} (${item.meaning})`, correct: true },
      ...distractors.map((d, i) => ({ id: `d${i}`, text: `${d.hanzi} (${d.meaning})`, correct: false }))
    ]);
    return {
      id,
      key,
      type: 'listening',
      skill: 'listening',
      badge: '🎧 听力 • Dengar & Pilih Hanzi',
      prompt: 'Dengarkan pelafalan berikut, manakah Hanzi yang diucapkan?',
      audioText: item.hanzi,
      revealText: `${item.hanzi} (${item.pinyin}) = ${item.meaning}`,
      options
    };
  }

  if (templateType === 'fill_blank') {
    const cleanWord = item.hanzi.replace(/\s+/g, '');
    const sentenceWithBlank = item.sentence && item.sentence.includes(cleanWord)
      ? item.sentence.replace(cleanWord, '（ _____ ）')
      : `（ _____ ） — ${item.sIndo || item.meaning}`;
    const distractors = pickDistractors(pool, item.hanzi, 3);
    const options = shuffleArray([
      { id: 'c', text: item.hanzi, sub: item.pinyin, correct: true },
      ...distractors.map((d, i) => ({ id: `d${i}`, text: d.hanzi, sub: d.pinyin, correct: false }))
    ]);
    return {
      id,
      key,
      type: 'mcq',
      skill: 'reading',
      badge: '📝 阅读 • Lengkapi Kalimat HSK',
      prompt: 'Pilih kata yang tepat untuk melengkapi kalimat berikut:',
      heroSentence: sentenceWithBlank,
      heroSub: `Terjemahan: “${item.sIndo}”`,
      audioText: item.sentence,
      revealText: `${item.sentence} (${item.sPinyin})`,
      options
    };
  }

  if (templateType === 'writing') {
    const firstChar = Array.from(item.hanzi.replace(/\s+/g, ''))[0];
    return {
      id,
      key: `writing::${firstChar}`,
      type: 'writing',
      skill: 'writing',
      badge: '🖌️ 书写 • Papan Gores Hanzi',
      prompt: `Tuliskan karakter Hanzi untuk “${item.meaning}” (${item.pinyin}):`,
      targetHanzi: firstChar,
      pinyin: item.pinyin,
      meaning: item.meaning,
      context: item.sentence ? item.sentence.replace(firstChar, '___') : '',
      strokesExpected: item.strokes || null,
      radical: item.radical || ''
    };
  }

  // Speaking
  return {
    id,
    key: `speaking::${item.hanzi}`,
    type: 'speaking',
    skill: 'speaking',
    badge: '🎙️ 口语 • Pelafalan & Nada',
    prompt: 'Lafalkan kalimat Mandarin berikut dengan pelafalan & nada (1–4) yang tepat:',
    targetHanzi: (item.sentence || item.hanzi).replace(/[。！？，、,.!?]/g, ''),
    pinyin: item.sPinyin || item.pinyin,
    meaning: item.sIndo || item.meaning
  };
}

// Generator Batch Latihan Soal Khusus PER LEVEL (NON-KUMULATIF)
export function generatePracticeBatch({
  level = 1,
  category = 'all', // 'all' | 'vocab' | 'listening' | 'reading' | 'tone' | 'writing' | 'speaking'
  count = 15,
  excludeKeys = []
}) {
  const pool = HSK_CORPUS[level] || HSK_CORPUS[1];
  const excludeSet = new Set(excludeKeys);

  const templateMap = {
    all: ['hanzi_to_meaning', 'meaning_to_hanzi', 'pinyin_tone', 'listening_meaning', 'listening_hanzi', 'fill_blank', 'writing', 'speaking'],
    vocab: ['hanzi_to_meaning', 'meaning_to_hanzi'],
    listening: ['listening_meaning', 'listening_hanzi'],
    reading: ['fill_blank', 'hanzi_to_meaning', 'meaning_to_hanzi'],
    tone: ['pinyin_tone'],
    writing: ['writing'],
    speaking: ['speaking']
  };

  const allowedTemplates = templateMap[category] || templateMap.all;

  // Bangun seluruh kombinasi unik (item × template) khusus level ini lalu acak!
  const allCandidates = [];
  pool.forEach((item) => {
    allowedTemplates.forEach((tpl) => {
      allCandidates.push({ item, tpl, key: `${tpl}::${item.hanzi}` });
    });
  });

  // Prioritaskan soal yang BELUM pernah muncul pada sesi sebelumnya (anti-ulang!)
  const fresh = shuffleArray(allCandidates.filter((c) => !excludeSet.has(c.key)));
  const seen = shuffleArray(allCandidates.filter((c) => excludeSet.has(c.key)));
  const ordered = [...fresh, ...seen];

  const picked = [];
  for (let i = 0; i < count; i++) {
    const choice = ordered[i % ordered.length];
    picked.push(buildQuestionFromItem(choice.item, pool, choice.tpl, `p${level}`));
  }

  return picked;
}

// Generator UJIAN LULUS / LOMPAT LEVEL HSK ASLI (4 Bagian: 听力 + 阅读 + 口语 + 书写)
// Selalu ACAK & ANTI-ULANG setiap kali mengulang ujian!
export function generateAuthenticHskExam(level = 1, { mode = 'standard', previousKeys = [] } = {}) {
  const pool = HSK_CORPUS[level] || HSK_CORPUS[1];
  const levelMeta = HSK_LEVELS.find((l) => l.level === level) || HSK_LEVELS[0];
  const prevSet = new Set(previousKeys);

  // Standar: 20 soal (6 Listening, 8 Reading/Grammar, 3 Speaking, 3 Writing)
  // Penuh: 30 soal (10 Listening, 12 Reading/Grammar, 4 Speaking, 4 Writing)
  const counts =
    mode === 'full'
      ? { listening: 10, reading: 12, speaking: 4, writing: 4, durationMinutes: 25 }
      : { listening: 6, reading: 8, speaking: 3, writing: 3, durationMinutes: 18 };

  const pickSection = (templates, targetCount, sectionId, sectionLabel) => {
    const candidates = [];
    pool.forEach((item) => {
      templates.forEach((tpl) => {
        candidates.push({ item, tpl, key: `${tpl}::${item.hanzi}` });
      });
    });

    // Pisahkan soal yang belum keluar di percobaan ujian terakhir vs yang sudah
    const fresh = shuffleArray(candidates.filter((c) => !prevSet.has(c.key)));
    const fallback = shuffleArray(candidates.filter((c) => prevSet.has(c.key)));
    const combined = [...fresh, ...fallback];

    const usedHanziInSection = new Set();
    const chosen = [];

    for (const cand of combined) {
      if (chosen.length >= targetCount) break;
      if (usedHanziInSection.has(cand.item.hanzi) && combined.length > targetCount) continue;
      usedHanziInSection.add(cand.item.hanzi);
      const q = buildQuestionFromItem(cand.item, pool, cand.tpl, `ex${level}`);
      chosen.push({
        section: sectionId,
        sectionLabel,
        idxInSection: chosen.length + 1,
        data: q
      });
    }

    // Jika korpus lebih kecil dari targetCount, lengkapi dengan variasi acak berbeda
    let idx = 0;
    while (chosen.length < targetCount && combined.length > 0) {
      const cand = combined[idx % combined.length];
      const q = buildQuestionFromItem(cand.item, pool, cand.tpl, `ex${level}b`);
      chosen.push({
        section: sectionId,
        sectionLabel,
        idxInSection: chosen.length + 1,
        data: q
      });
      idx++;
    }

    return chosen;
  };

  const listeningSteps = pickSection(
    ['listening_meaning', 'listening_hanzi'],
    counts.listening,
    'listening',
    '听力 • Pendengaran'
  );

  const readingSteps = pickSection(
    ['fill_blank', 'hanzi_to_meaning', 'pinyin_tone', 'meaning_to_hanzi'],
    counts.reading,
    'reading',
    '阅读 • Membaca & Nada'
  );

  const speakingSteps = pickSection(
    ['speaking'],
    counts.speaking,
    'speaking',
    '口语 • Berbicara'
  );

  const writingSteps = pickSection(
    ['writing'],
    counts.writing,
    'writing',
    '书写 • Menulis Hanzi'
  );

  const allSteps = [...listeningSteps, ...readingSteps, ...speakingSteps, ...writingSteps];

  return {
    title: `Ujian Resmi ${levelMeta.code} (${mode === 'full' ? '30 Soal Penuh' : '20 Soal Standar'})`,
    durationMinutes: counts.durationMinutes,
    passingScore: 70, // 210 / 300 poin (standar kelulusan penguasaan HSK)
    counts,
    steps: allSteps,
    questionKeys: allSteps.map((s) => s.data.key)
  };
}
