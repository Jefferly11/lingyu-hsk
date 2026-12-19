// Utilitas Audio Mandarin (TTS zh-CN), Efek Suara UI, dan Evaluasi Pelafalan & Nada Ketat (Speech Recognition)
import {
  splitSentencePinyinToChars,
  lookupCharPinyin,
  TONE_LABELS
} from './pinyinDict.js';

let cachedZhVoice = null;

function pickMandarinVoice() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null;
  if (cachedZhVoice) return cachedZhVoice;
  const voices = window.speechSynthesis.getVoices() || [];
  const preferred =
    voices.find((v) => v.lang === 'zh-CN' && /Xiaoxiao|Yunxi|Google|Natural|Huihui|Yaoyao/i.test(v.name)) ||
    voices.find((v) => v.lang === 'zh-CN') ||
    voices.find((v) => /^zh/i.test(v.lang));
  if (preferred) cachedZhVoice = preferred;
  return preferred || null;
}

if (typeof window !== 'undefined' && window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedZhVoice = null;
    pickMandarinVoice();
  };
}

export function speakMandarin(text, { slow = false, onStart, onEnd } = {}) {
  if (typeof window === 'undefined' || !window.speechSynthesis || !text) {
    onEnd?.();
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voice = pickMandarinVoice();
    if (voice) utter.voice = voice;
    utter.lang = 'zh-CN';
    utter.rate = slow ? 0.56 : 0.86;
    utter.pitch = 1.0;
    utter.onstart = () => onStart?.();
    utter.onend = () => onEnd?.();
    utter.onerror = () => onEnd?.();
    window.speechSynthesis.speak(utter);
  } catch {
    onEnd?.();
  }
}

let audioCtx = null;
function getAudioCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playSfx(type = 'tap') {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  if (type === 'tap') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.055);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);
  } else if (type === 'correct') {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.07);
      gain.gain.setValueAtTime(0.12, now + i * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.07);
      osc.stop(now + i * 0.07 + 0.24);
    });
  } else if (type === 'wrong') {
    const notes = [310, 235];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + i * 0.11);
      gain.gain.setValueAtTime(0.07, now + i * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.11 + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.11);
      osc.stop(now + i * 0.11 + 0.2);
    });
  } else if (type === 'fanfare') {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.085);
      gain.gain.setValueAtTime(0.14, now + i * 0.085);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.085 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.085);
      osc.stop(now + i * 0.085 + 0.36);
    });
  }
}

// Konversi angka/waktu dari output ASR Chrome zh-CN (misal "现在8点半" / "8:30" -> "现在八点半") lalu ambil karakter Mandarin murni
const DIGIT_TO_HANZI = {
  '0': '零', '1': '一', '2': '二', '3': '三', '4': '四',
  '5': '五', '6': '六', '7': '七', '8': '八', '9': '九'
};

export function cleanHanzi(str = '') {
  const normalized = str
    .replace(/(\d{1,2}):30/g, (_, h) => `${h}点半`)
    .replace(/(\d{1,2}):00/g, (_, h) => `${h}点`)
    .replace(/[0-9]/g, (d) => DIGIT_TO_HANZI[d] || '');
  return (normalized.match(/[\u4e00-\u9fff]/g) || []).join('');
}

function areSyllablesSimilar(baseA = '', baseB = '') {
  if (!baseA || !baseB) return false;
  if (baseA === baseB) return true;
  // Kemiripan konsonan retrofleks/aspirasi yang sering tertukar pelajar Indonesia (zh/z, ch/c, sh/s, b/p, d/t, g/k, n/l, ng/n)
  const norm = (s) =>
    s
      .replace(/^zh/, 'z')
      .replace(/^ch/, 'c')
      .replace(/^sh/, 's')
      .replace(/ng$/, 'n');
  return norm(baseA) === norm(baseB);
}

// Evaluasi Pelafalan Berurutan Ketat (Urutan Suku Kata + Artikulasi + Ketepatan Nada 1-4)
export function evaluatePronunciation(
  targetHanzi,
  spokenTranscript,
  { targetPinyin = '', confidence = null } = {}
) {
  const targetClean = cleanHanzi(targetHanzi);
  const spokenClean = cleanHanzi(spokenTranscript);
  const targetChars = Array.from(targetClean);
  const targetSyllables = splitSentencePinyinToChars(targetPinyin, targetClean);

  if (!spokenClean) {
    return {
      score: 0,
      passed: false,
      spokenClean: '',
      charFeedback: targetChars.map((ch, idx) => ({
        char: ch,
        pinyin: targetSyllables[idx]?.display || '',
        tone: targetSyllables[idx]?.tone || 5,
        matched: false,
        status: 'missing',
        heardChar: null
      })),
      diagnostics: ['Tidak ada pelafalan bahasa Mandarin yang terdeteksi. Pastikan berbicara dalam bahasa Mandarin dengan jelas ke mikrofon.'],
      feedback: 'Suara Mandarin belum terdeteksi. Tekan tombol mikrofon lalu lafalkan setiap kata dan nadanya dengan jelas.'
    };
  }

  const spokenChars = Array.from(spokenClean);
  const n = targetChars.length;
  const m = spokenChars.length;

  // Penyelarasan Sekuensial Needleman-Wunsch (wajib urut dari kiri ke kanan!)
  const dp = Array.from({ length: n + 1 }, () => new Float32Array(m + 1));
  const ptr = Array.from({ length: n + 1 }, () => new Uint8Array(m + 1)); // 1: diag, 2: up (skip target), 3: left (extra spoken)
  const GAP = -4;

  for (let i = 1; i <= n; i++) {
    dp[i][0] = i * GAP;
    ptr[i][0] = 2;
  }
  for (let j = 1; j <= m; j++) {
    dp[0][j] = j * GAP;
    ptr[0][j] = 3;
  }

  const classifyPair = (tIdx, sIdx) => {
    const tCh = targetChars[tIdx];
    const sCh = spokenChars[sIdx];
    const tSyl = targetSyllables[tIdx];
    const sSyl = lookupCharPinyin(sCh);

    if (tCh === sCh) {
      return { alignGain: 12, status: 'exact', pts: 100, sSyl };
    }
    if (sSyl && tSyl?.base && sSyl.base === tSyl.base) {
      if (sSyl.tone === tSyl.tone || tSyl.tone === 5) {
        return { alignGain: 10, status: 'same_tone', pts: 92, sSyl };
      }
      return { alignGain: 4, status: 'wrong_tone', pts: 20, sSyl };
    }
    if (sSyl && tSyl?.base && areSyllablesSimilar(tSyl.base, sSyl.base)) {
      return { alignGain: 2, status: 'near_sound', pts: 15, sSyl };
    }
    return { alignGain: -5, status: 'wrong_word', pts: 0, sSyl };
  };

  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const pair = classifyPair(i - 1, j - 1);
      const scoreDiag = dp[i - 1][j - 1] + pair.alignGain;
      const scoreUp = dp[i - 1][j] + GAP;
      const scoreLeft = dp[i][j - 1] + GAP;

      if (scoreDiag >= scoreUp && scoreDiag >= scoreLeft) {
        dp[i][j] = scoreDiag;
        ptr[i][j] = 1;
      } else if (scoreUp >= scoreLeft) {
        dp[i][j] = scoreUp;
        ptr[i][j] = 2;
      } else {
        dp[i][j] = scoreLeft;
        ptr[i][j] = 3;
      }
    }
  }

  // Lacak balik penyelarasan optimal
  const alignedTarget = new Array(n).fill(null);
  let extraSpokenCount = 0;
  let ci = n;
  let cj = m;

  while (ci > 0 || cj > 0) {
    const move = ptr[ci][cj];
    if (ci > 0 && cj > 0 && move === 1) {
      const pair = classifyPair(ci - 1, cj - 1);
      alignedTarget[ci - 1] = {
        spokenChar: spokenChars[cj - 1],
        ...pair
      };
      ci--;
      cj--;
    } else if (ci > 0 && (cj === 0 || move === 2)) {
      alignedTarget[ci - 1] = null;
      ci--;
    } else {
      extraSpokenCount++;
      cj--;
    }
  }

  const diagnostics = [];
  let pointSum = 0;
  let validToneCount = 0;

  const charFeedback = targetChars.map((tCh, idx) => {
    const tSyl = targetSyllables[idx] || { display: '', base: '', tone: 5 };
    const matchInfo = alignedTarget[idx];

    if (!matchInfo || matchInfo.status === 'wrong_word') {
      const heard = matchInfo?.spokenChar;
      diagnostics.push(
        heard
          ? `❌ Karakter "${tCh}" (${tSyl.display}) salah diucapkan — terdengar seperti "${heard}".`
          : `❌ Karakter "${tCh}" (${tSyl.display}) terlewat / tidak terdengar.`
      );
      return {
        char: tCh,
        pinyin: tSyl.display,
        tone: tSyl.tone,
        matched: false,
        status: 'missing',
        heardChar: heard || null
      };
    }

    pointSum += matchInfo.pts;

    if (matchInfo.status === 'exact' || matchInfo.status === 'same_tone') {
      validToneCount++;
      return {
        char: tCh,
        pinyin: tSyl.display,
        tone: tSyl.tone,
        matched: true,
        status: matchInfo.status,
        heardChar: matchInfo.spokenChar
      };
    }

    if (matchInfo.status === 'wrong_tone') {
      const sPy = matchInfo.sSyl;
      diagnostics.push(
        `⚠️ Salah Nada pada "${tCh}": seharusnya ${tSyl.display} (${TONE_LABELS[tSyl.tone]}), tetapi terdengar "${matchInfo.spokenChar}" (${sPy?.display || ''} • ${TONE_LABELS[sPy?.tone || 5]}).`
      );
      return {
        char: tCh,
        pinyin: tSyl.display,
        tone: tSyl.tone,
        matched: false,
        status: 'wrong_tone',
        heardChar: matchInfo.spokenChar
      };
    }

    // near_sound
    diagnostics.push(
      `⚠️ Artikulasi konsonan/vokal "${tCh}" (${tSyl.display}) kurang tepat — terdengar seperti "${matchInfo.spokenChar}" (${matchInfo.sSyl?.display || ''}).`
    );
    return {
      char: tCh,
      pinyin: tSyl.display,
      tone: tSyl.tone,
      matched: false,
      status: 'near_sound',
      heardChar: matchInfo.spokenChar
    };
  });

  if (extraSpokenCount > 0) {
    diagnostics.push(`⚠️ Terdeteksi ${extraSpokenCount} suku kata tambahan di luar kalimat yang diminta.`);
  }

  let rawScore = n > 0 ? pointSum / n : 0;
  // Penalti ketat untuk kata berlebih & kejelasan akustik rendah
  rawScore -= extraSpokenCount * 12;
  if (typeof confidence === 'number' && confidence > 0 && confidence < 0.55) {
    rawScore -= 12;
    diagnostics.push('ℹ️ Suara terdengar agak samar (confidence rendah). Ucapkan lebih tegas dan dekat ke mikrofon.');
  }

  const score = Math.round(Math.max(0, Math.min(100, rawScore)));

  // SYARAT LULUS KETAT:
  // - Kalimat pendek (<= 5 karakter): 100% suku kata & nada wajib benar!
  // - Kalimat panjang (>= 6 karakter): minimal 85% suku kata & nada benar berurutan!
  const requiredRatio = n <= 5 ? 1.0 : 0.85;
  const actualRatio = n > 0 ? validToneCount / n : 0;
  const passed =
    score >= 85 &&
    actualRatio >= requiredRatio &&
    extraSpokenCount <= Math.max(1, Math.floor(n * 0.2));

  let feedback = '';
  if (passed && score >= 95) {
    feedback = 'Sempurna! Pelafalan, urutan kata, dan tinggi-rendah nada (Tone 1–4) sangat akurat!';
  } else if (passed) {
    feedback = 'Lulus! Pelafalan dan nada Mandarin kamu sudah tepat dan jelas.';
  } else if (charFeedback.some((c) => c.status === 'wrong_tone')) {
    feedback = 'Belum lulus — suku kata sudah mirip, tetapi NADA (Tone) masih keliru! Perhatikan rincian nada di bawah lalu ulangi.';
  } else if (score >= 55) {
    feedback = 'Belum lulus — sebagian kata belum tepat atau ada kata yang terlewat. Wajib mencapai minimal 85% ketepatan pelafalan & nada.';
  } else {
    feedback = 'Pelafalan belum sesuai kalimat target. Dengarkan contoh audio lambat (0.6x), perhatikan tanda nada Pinyin, lalu rekam ulang.';
  }

  return {
    score,
    passed,
    spokenClean,
    confidence: typeof confidence === 'number' ? Math.round(confidence * 100) : null,
    charFeedback,
    diagnostics: diagnostics.slice(0, 4),
    feedback
  };
}

export function isSpeechRecognitionSupported() {
  if (typeof window === 'undefined') return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}
