import React, { useMemo, useState } from 'react';
import {
  Shuffle,
  Volume2,
  Turtle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Flame,
  Trophy,
  Infinity as InfinityIcon,
  Layers
} from 'lucide-react';
import { HSK_LEVELS } from '../data/hskData';
import { HSK_PRACTICE_TARGETS } from '../data/hskCorpus';
import { generatePracticeBatch } from '../utils/questionEngine';
import { speakMandarin, playSfx } from '../utils/speech';
import HanziBoard from './HanziBoard';
import SpeakingPanel from './SpeakingPanel';
import MascotImage from './MascotImage';

const CATEGORIES = [
  { id: 'all', label: '🎲 Campuran Semua' },
  { id: 'vocab', label: '📖 Kosakata' },
  { id: 'listening', label: '🎧 Pendengaran' },
  { id: 'reading', label: '📝 Rumpang HSK' },
  { id: 'tone', label: '🎵 Nada & Pinyin' },
  { id: 'writing', label: '🖌️ Goresan Hanzi' },
  { id: 'speaking', label: '🎙️ Speaking' }
];

const SESSION_LENGTHS = [
  { id: 10, label: '10 Soal' },
  { id: 25, label: '25 Soal' },
  { id: 50, label: '50 Soal' },
  { id: 'marathon', label: '♾️ Maraton' }
];

export default function PracticeHub({
  initialLevel = 1,
  practiceStats = {},
  onRecordAnswer
}) {
  const [selectedLevel, setSelectedLevel] = useState(initialLevel);
  const [category, setCategory] = useState('all');
  const [sessionLength, setSessionLength] = useState(25);

  // State sesi latihan aktif
  const [isRunning, setIsRunning] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [qIdx, setQIdx] = useState(0);
  const [seenKeys, setSeenKeys] = useState([]);

  const [selectedOptId, setSelectedOptId] = useState(null);
  const [writingEval, setWritingEval] = useState(null);
  const [speakingEval, setSpeakingEval] = useState(null);
  const [checkedState, setCheckedState] = useState(null); // { correct, message }

  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);
  const [combo, setCombo] = useState(0);
  const [mistakes, setMistakes] = useState([]);
  const [finished, setFinished] = useState(false);

  const levelTarget = HSK_PRACTICE_TARGETS[selectedLevel] || HSK_PRACTICE_TARGETS[1];
  const lvlStats = practiceStats[selectedLevel] || { solved: 0, correct: 0 };
  const solvedPct = Math.min(100, Math.round((lvlStats.solved / levelTarget.targetQuestions) * 100));
  const accPct = lvlStats.solved > 0 ? Math.round((lvlStats.correct / lvlStats.solved) * 100) : 0;

  const currentQ = questions[qIdx];

  const startNewPractice = () => {
    playSfx('tap');
    const batchCount = sessionLength === 'marathon' ? 20 : sessionLength;
    const batch = generatePracticeBatch({
      level: selectedLevel,
      category,
      count: batchCount,
      excludeKeys: seenKeys.slice(-80)
    });
    setQuestions(batch);
    setQIdx(0);
    setSelectedOptId(null);
    setWritingEval(null);
    setSpeakingEval(null);
    setCheckedState(null);
    setSessionCorrect(0);
    setSessionTotal(0);
    setCombo(0);
    setMistakes([]);
    setFinished(false);
    setIsRunning(true);

    if (batch[0]?.type === 'listening' && batch[0]?.audioText) {
      setTimeout(() => speakMandarin(batch[0].audioText), 300);
    }
  };

  const handleCheck = () => {
    if (!currentQ || checkedState) return;
    let isCorrect = false;
    let feedbackMsg = currentQ.revealText || '';

    if (currentQ.type === 'mcq' || currentQ.type === 'listening') {
      const opt = currentQ.options.find((o) => o.id === selectedOptId);
      if (!opt) return;
      isCorrect = Boolean(opt.correct);
      if (!isCorrect) {
        const rightOpt = currentQ.options.find((o) => o.correct);
        feedbackMsg = `Jawaban benar: ${rightOpt?.text || ''} • ${currentQ.revealText || ''}`;
      }
    } else if (currentQ.type === 'writing') {
      if (!writingEval) return;
      isCorrect = Boolean(writingEval.passed);
      feedbackMsg = `Skor urutan & bentuk Hanzi ${currentQ.targetHanzi}: ${writingEval.score}%`;
    } else if (currentQ.type === 'speaking') {
      if (!speakingEval) return;
      isCorrect = Boolean(speakingEval.passed);
      feedbackMsg = `Skor pelafalan & nada: ${speakingEval.score}%`;
    }

    playSfx(isCorrect ? 'correct' : 'wrong');
    setCheckedState({ correct: isCorrect, message: feedbackMsg });
    setSessionTotal((t) => t + 1);
    setSeenKeys((prev) => [...prev.slice(-150), currentQ.key]);

    if (isCorrect) {
      setSessionCorrect((c) => c + 1);
      setCombo((cb) => cb + 1);
    } else {
      setCombo(0);
      setMistakes((prev) => [
        ...prev,
        {
          badge: currentQ.badge,
          prompt: currentQ.heroHanzi || currentQ.heroSentence || currentQ.targetHanzi || currentQ.prompt,
          reveal: feedbackMsg
        }
      ]);
    }

    onRecordAnswer?.(selectedLevel, isCorrect, currentQ.skill);
  };

  const handleNext = () => {
    playSfx('tap');
    const nextIdx = qIdx + 1;

    // Pada mode Maraton, tambah batch soal acak baru tanpa henti saat mendekati akhir batch
    if (sessionLength === 'marathon' && nextIdx >= questions.length) {
      const more = generatePracticeBatch({
        level: selectedLevel,
        category,
        count: 20,
        excludeKeys: seenKeys.slice(-80)
      });
      setQuestions((prev) => [...prev, ...more]);
      setQIdx(nextIdx);
      setSelectedOptId(null);
      setWritingEval(null);
      setSpeakingEval(null);
      setCheckedState(null);
      if (more[0]?.type === 'listening' && more[0]?.audioText) {
        setTimeout(() => speakMandarin(more[0].audioText), 250);
      }
      return;
    }

    if (nextIdx < questions.length) {
      setQIdx(nextIdx);
      setSelectedOptId(null);
      setWritingEval(null);
      setSpeakingEval(null);
      setCheckedState(null);
      const nextQ = questions[nextIdx];
      if (nextQ?.type === 'listening' && nextQ?.audioText) {
        setTimeout(() => speakMandarin(nextQ.audioText), 260);
      }
    } else {
      playSfx('fanfare');
      setFinished(true);
    }
  };

  const canCheck = useMemo(() => {
    if (!currentQ) return false;
    if (currentQ.type === 'mcq' || currentQ.type === 'listening') return Boolean(selectedOptId);
    if (currentQ.type === 'writing') return Boolean(writingEval);
    if (currentQ.type === 'speaking') return Boolean(speakingEval);
    return false;
  }, [currentQ, selectedOptId, writingEval, speakingEval]);

  // === LAYAR RINGKASAN SELESAI LATIHAN ===
  if (isRunning && finished) {
    const pct = sessionTotal > 0 ? Math.round((sessionCorrect / sessionTotal) * 100) : 0;
    return (
      <div className="practice-summary-card fade-in">
        <MascotImage
          src="./assets/dragon-cheer.jpg"
          alt="Selesai Latihan"
          className="finish-dragon-img"
        />
        <span className="finish-tag">Latihan Khusus HSK {selectedLevel} Selesai!</span>
        <h2>{pct >= 80 ? '太棒了！Hebat Sekali!' : 'Terus Berlatih, Makin Jago!'}</h2>
        <p>Kamu menyelesaikan <strong>{sessionTotal} soal acak</strong> khusus HSK {selectedLevel}.</p>

        <div className="finish-reward-grid">
          <div className="reward-card xp">
            <span className="r-label">Benar</span>
            <span className="r-val">{sessionCorrect}/{sessionTotal}</span>
          </div>
          <div className="reward-card acc">
            <span className="r-label">Akurasi</span>
            <span className="r-val">{pct}%</span>
          </div>
          <div className="reward-card gems">
            <span className="r-label">Bonus XP</span>
            <span className="r-val">+{sessionCorrect * 5} XP</span>
          </div>
        </div>

        {mistakes.length > 0 && (
          <div className="mistakes-review-box">
            <h4>📌 Catatan Review Soal yang Perlu Diulang ({mistakes.length}):</h4>
            {mistakes.slice(0, 8).map((m, i) => (
              <div key={i} className="mistake-row">
                <span className="m-tag">{m.badge}</span>
                <strong>{m.prompt}</strong>
                <p>{m.reveal}</p>
              </div>
            ))}
          </div>
        )}

        <div className="retry-btn-pair" style={{ width: '100%' }}>
          <button type="button" className="btn-3d btn-jade" onClick={startNewPractice}>
            <Shuffle size={18} /> Latihan Acak Baru
          </button>
          <button type="button" className="btn-3d btn-cream" onClick={() => setIsRunning(false)}>
            Ganti Level / Filter
          </button>
        </div>
      </div>
    );
  }

  // === LAYAR PENGERJAAN SOAL AKTIF (1 UI TERPADU UNTUK SEMUA JENIS LATIHAN) ===
  if (isRunning && currentQ) {
    const progressLabel =
      sessionLength === 'marathon'
        ? `Soal #${qIdx + 1} (Maraton)`
        : `Soal ${qIdx + 1} / ${questions.length}`;

    return (
      <div className="practice-runner-wrap fade-in">
        <div className="runner-topbar-strip">
          <button
            type="button"
            className="mini-outline-btn"
            onClick={() => {
              if (sessionTotal > 0) setFinished(true);
              else setIsRunning(false);
            }}
          >
            ← Selesai / Kembali
          </button>
          <span className="runner-counter-pill">HSK {selectedLevel} • {progressLabel}</span>
          {combo >= 2 && (
            <span className="combo-pill">
              <Flame size={14} fill="#F58426" color="#F58426" /> {combo}x
            </span>
          )}
        </div>

        <div className="practice-question-card">
          <div className="pq-badge-row">
            <span className="hanzi-badge-pill">{currentQ.badge}</span>
            <span className="pq-noncum-tag">Khusus HSK {selectedLevel}</span>
          </div>

          {/* 1. TIPE PILIHAN GANDA (KOSAKATA / TEBAK HANZI / NADA PINYIN / RUMPANG HSK) */}
          {currentQ.type === 'mcq' && (
            <div className="pq-body">
              <p className="pq-prompt">{currentQ.prompt}</p>

              {(currentQ.heroHanzi || currentQ.heroQuote || currentQ.heroSentence) && (
                <div className="pq-hero-box">
                  {currentQ.heroHanzi && (
                    <div className="pq-hero-hanzi-row">
                      <span className="pq-hero-hanzi">{currentQ.heroHanzi}</span>
                      {currentQ.audioText && (
                        <button
                          type="button"
                          className="round-speaker-btn"
                          onClick={() => speakMandarin(currentQ.audioText)}
                        >
                          <Volume2 size={19} />
                        </button>
                      )}
                    </div>
                  )}
                  {currentQ.heroQuote && <div className="pq-hero-quote">{currentQ.heroQuote}</div>}
                  {currentQ.heroSentence && <div className="pq-hero-sentence">{currentQ.heroSentence}</div>}
                  {currentQ.heroSub && <span className="pq-hero-sub">{currentQ.heroSub}</span>}
                </div>
              )}

              <div className="mcq-options-list">
                {currentQ.options.map((opt, idx) => {
                  let stateClass = '';
                  if (checkedState) {
                    if (opt.correct) stateClass = 'opt-correct';
                    else if (selectedOptId === opt.id) stateClass = 'opt-wrong';
                  } else if (selectedOptId === opt.id) {
                    stateClass = 'selected';
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={`mcq-option-3d ${stateClass}`}
                      onClick={() => {
                        if (checkedState) return;
                        playSfx('tap');
                        setSelectedOptId(opt.id);
                      }}
                    >
                      <span className="opt-letter">{String.fromCharCode(65 + idx)}</span>
                      <div className="opt-text-wrap">
                        <span className="opt-text">{opt.text}</span>
                        {opt.sub && <span className="opt-sub-pinyin">{opt.sub}</span>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. TIPE PENDENGARAN (LISTENING) */}
          {currentQ.type === 'listening' && (
            <div className="pq-body">
              <p className="pq-prompt">{currentQ.prompt}</p>
              <div className="listening-speaker-stage">
                <button
                  type="button"
                  className="giant-speaker-btn"
                  onClick={() => speakMandarin(currentQ.audioText)}
                >
                  <Volume2 size={34} />
                  <span>Putar Audio</span>
                </button>
                <button
                  type="button"
                  className="slow-turtle-btn"
                  onClick={() => speakMandarin(currentQ.audioText, { slow: true })}
                >
                  <Turtle size={20} />
                  <span>Lambat</span>
                </button>
              </div>

              <div className="mcq-options-list">
                {currentQ.options.map((opt, idx) => {
                  let stateClass = '';
                  if (checkedState) {
                    if (opt.correct) stateClass = 'opt-correct';
                    else if (selectedOptId === opt.id) stateClass = 'opt-wrong';
                  } else if (selectedOptId === opt.id) {
                    stateClass = 'selected';
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={`mcq-option-3d ${stateClass}`}
                      onClick={() => {
                        if (checkedState) return;
                        playSfx('tap');
                        setSelectedOptId(opt.id);
                      }}
                    >
                      <span className="opt-letter">{String.fromCharCode(65 + idx)}</span>
                      <span className="opt-text">{opt.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. TIPE MENULIS PAPAN HANZI */}
          {currentQ.type === 'writing' && (
            <HanziBoard
              targetHanzi={currentQ.targetHanzi}
              pinyin={currentQ.pinyin}
              meaning={currentQ.meaning}
              context={currentQ.context}
              strokesExpected={currentQ.strokesExpected}
              radical={currentQ.radical}
              examMode={false}
              onEvaluated={(res) => setWritingEval(res)}
            />
          )}

          {/* 4. TIPE BERBICARA */}
          {currentQ.type === 'speaking' && (
            <SpeakingPanel
              targetHanzi={currentQ.targetHanzi}
              pinyin={currentQ.pinyin}
              meaning={currentQ.meaning}
              instruction={currentQ.prompt}
              onEvaluated={(res) => setSpeakingEval(res)}
            />
          )}
        </div>

        {/* Tombol Periksa / Lanjut */}
        {!checkedState ? (
          <button
            type="button"
            className="btn-3d btn-jade full-width"
            disabled={!canCheck}
            onClick={handleCheck}
          >
            PERIKSA JAWABAN
          </button>
        ) : (
          <div className={`feedback-sheet ${checkedState.correct ? 'is-correct' : 'is-wrong'}`}>
            <div className="fb-sheet-row">
              {checkedState.correct ? <CheckCircle2 size={22} /> : <XCircle size={22} />}
              <div>
                <strong>{checkedState.correct ? 'Benar! +5 XP 🎉' : 'Belum Tepat — Pelajari Pembahasan:'}</strong>
                <p>{checkedState.message}</p>
              </div>
            </div>
            <button
              type="button"
              className={`btn-3d ${checkedState.correct ? 'btn-jade' : 'btn-persimmon'} full-width`}
              onClick={handleNext}
            >
              <span>SOAL BERIKUTNYA</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    );
  }

  // === LOBI UTAMA PUSAT BANK LATIHAN (1 TAMPILAN UI UNTUK SEMUA LATIHAN HSK 1-6) ===
  return (
    <div className="practice-hub-lobby fade-in">
      <div className="studio-header-card">
        <span className="cefr-pill" style={{ backgroundColor: '#1B6B50' }}>
          Non-Kumulatif • Khusus Per Level HSK
        </span>
        <h2><Layers size={20} style={{ verticalAlign: 'middle', marginRight: 6 }} /> Pusat Bank Latihan HSK 1–6</h2>
        <p>
          Satu ruang latihan terpadu berisi ribuan kombinasi soal acak (kosakata, pendengaran, rumpang HSK, nada Pinyin, papan Hanzi &amp; speaking) khusus untuk level yang Anda pilih!
        </p>
      </div>

      {/* Pemilih Level HSK 1 - 6 */}
      <div className="hsk-ribbon-scroll">
        {HSK_LEVELS.map((lvl) => (
          <button
            key={lvl.level}
            type="button"
            className={`hsk-pill-tab ${selectedLevel === lvl.level ? 'active' : 'unlocked'}`}
            onClick={() => {
              playSfx('tap');
              setSelectedLevel(lvl.level);
            }}
          >
            <span>{lvl.code}</span>
          </button>
        ))}
      </div>

      {/* Kartu Target Bank Soal Khusus Level Ini */}
      <div className="bank-progress-card">
        <div className="bp-top">
          <div>
            <span className="bp-kicker">Target Latihan Khusus HSK {selectedLevel} ({levelTarget.newWords} Kata Baru)</span>
            <h3>{levelTarget.label}</h3>
          </div>
          <span className="bp-trophy"><Trophy size={22} /></span>
        </div>

        <div className="mb-track">
          <div className="mb-fill words" style={{ width: `${Math.max(2, solvedPct)}%` }} />
        </div>
        <div className="bp-stats-row">
          <span>Dikerjakan: <strong>{lvlStats.solved.toLocaleString('id-ID')} / {levelTarget.targetQuestions.toLocaleString('id-ID')}</strong></span>
          <span>Akurasi: <strong>{accPct}%</strong></span>
        </div>
      </div>

      {/* Filter Jenis Soal */}
      <div className="practice-filter-box">
        <label className="pf-label">1. Pilih Fokus Latihan (Khusus HSK {selectedLevel}):</label>
        <div className="pf-chips-wrap">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`pf-chip ${category === c.id ? 'active' : ''}`}
              onClick={() => {
                playSfx('tap');
                setCategory(c.id);
              }}
            >
              {c.label}
            </button>
          ))}
        </div>

        <label className="pf-label" style={{ marginTop: 12 }}>2. Jumlah Soal Acak per Sesi:</label>
        <div className="pf-length-grid">
          {SESSION_LENGTHS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`pf-len-btn ${sessionLength === opt.id ? 'active' : ''}`}
              onClick={() => {
                playSfx('tap');
                setSessionLength(opt.id);
              }}
            >
              {opt.id === 'marathon' ? <InfinityIcon size={15} /> : null}
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="btn-3d btn-jade full-width"
        onClick={startNewPractice}
      >
        <Shuffle size={19} />
        <span>
          MULAI LATIHAN ACAK HSK {selectedLevel} ({sessionLength === 'marathon' ? 'Maraton' : `${sessionLength} Soal`})
        </span>
      </button>
    </div>
  );
}
