import React, { useEffect, useState } from 'react';
import { X, Volume2, Turtle, Flame, Gem, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import MascotImage from './MascotImage';
import HanziBoard from './HanziBoard';
import SpeakingPanel from './SpeakingPanel';
import { speakMandarin, playSfx } from '../utils/speech';

export default function LessonSession({
  levelInfo,
  unit,
  stats,
  onClose,
  onCompleteLesson,
  onIncrementQuest
}) {
  const questions = unit.questions || [];
  const [qIndex, setQIndex] = useState(0);
  const [selectedTileIds, setSelectedTileIds] = useState([]);
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const [writingEval, setWritingEval] = useState(null);
  const [speakingEval, setSpeakingEval] = useState(null);
  const [checkState, setCheckState] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQ = questions[qIndex];
  const progressPct = Math.round(((qIndex + (checkState ? 1 : 0.25)) / questions.length) * 100);

  useEffect(() => {
    setSelectedTileIds([]);
    setSelectedOptionId(null);
    setWritingEval(null);
    setSpeakingEval(null);
    setCheckState(null);

    if (currentQ?.audioText && (currentQ.type === 'arrange' || currentQ.type === 'listening')) {
      const timer = setTimeout(() => {
        speakMandarin(currentQ.audioText);
      }, 320);
      return () => clearTimeout(timer);
    }
  }, [qIndex, currentQ]);

  const handleToggleArrangeTile = (tile) => {
    if (checkState) return;
    playSfx('tap');
    speakMandarin(tile.hanzi);
    setSelectedTileIds((prev) =>
      prev.includes(tile.id) ? prev.filter((id) => id !== tile.id) : [...prev, tile.id]
    );
  };

  const handleCheckAnswer = () => {
    if (!currentQ || checkState) return;

    if (currentQ.type === 'arrange') {
      const chosenWords = selectedTileIds.map(
        (id) => currentQ.tiles.find((t) => t.id === id)?.hanzi
      );
      const isCorrect =
        chosenWords.length === currentQ.answer.length &&
        chosenWords.every((w, i) => w === currentQ.answer[i]);

      if (isCorrect) {
        playSfx('correct');
        setCorrectCount((c) => c + 1);
        setCheckState({
          correct: true,
          message: `Hebat sekali! "${currentQ.answer.join('')}" (${currentQ.pinyinHint})`
        });
      } else {
        playSfx('wrong');
        setCheckState({
          correct: false,
          message: `Jawaban yang tepat: ${currentQ.answer.join(' ')} (${currentQ.pinyinHint})`
        });
      }
    } else if (currentQ.type === 'listening') {
      const opt = currentQ.options.find((o) => o.id === selectedOptionId);
      if (!opt) return;
      if (opt.correct) {
        playSfx('correct');
        setCorrectCount((c) => c + 1);
        setCheckState({
          correct: true,
          message: `Tepat! Kalimat audio: ${currentQ.audioText} (${currentQ.pinyinReveal})`
        });
      } else {
        playSfx('wrong');
        const rightOpt = currentQ.options.find((o) => o.correct);
        setCheckState({
          correct: false,
          message: `Kurang tepat. Arti sebenarnya: "${rightOpt?.text}" (${currentQ.audioText})`
        });
      }
    } else if (currentQ.type === 'writing') {
      if (!writingEval) return;
      if (writingEval.passed) {
        onIncrementQuest?.('q-hanzi', 1);
        setCorrectCount((c) => c + 1);
        setCheckState({
          correct: true,
          message: `Goresan Hanzi ${currentQ.targetHanzi} (${currentQ.pinyin}) lulus dengan skor ${writingEval.score}%!`
        });
      } else {
        setCheckState({
          correct: false,
          message: `Skor goresan ${writingEval.score}%. Tidak apa-apa, terus latih karakter ${currentQ.targetHanzi}!`
        });
      }
    } else if (currentQ.type === 'speaking') {
      if (!speakingEval) return;
      onIncrementQuest?.('q-speak', 1);
      if (speakingEval.passed) {
        setCorrectCount((c) => c + 1);
        setCheckState({
          correct: true,
          message: `Pelafalan bagus sekali! Akurasi suara ${speakingEval.score}%.`
        });
      } else {
        setCheckState({
          correct: false,
          message: `Pelafalan mencapai ${speakingEval.score}%. Mari lanjut ke soal berikutnya!`
        });
      }
    }
  };

  const handleNextOrFinish = () => {
    playSfx('tap');
    if (qIndex + 1 < questions.length) {
      setQIndex((i) => i + 1);
    } else {
      playSfx('fanfare');
      setFinished(true);
    }
  };

  const handleSkipQuestion = () => {
    playSfx('tap');
    if (qIndex + 1 < questions.length) {
      setQIndex((i) => i + 1);
    } else {
      playSfx('fanfare');
      setFinished(true);
    }
  };

  if (finished) {
    const accuracy = Math.round((correctCount / Math.max(1, questions.length)) * 100);
    return (
      <div className="lesson-fullscreen">
        <div className="lesson-parchment finish-celebration">
          <MascotImage
            src="./assets/dragon-cheer.jpg"
            alt="Longlong Merayakan"
            className="finish-dragon-img"
          />
          <span className="finish-tag">{levelInfo.code} • Selesai!</span>
          <h2>太棒了！(Tài bàng le!)</h2>
          <p>Kamu telah menyelesaikan <strong>{unit.title}</strong> dengan penuh semangat!</p>

          <div className="finish-reward-grid">
            <div className="reward-card xp">
              <span className="r-label">XP Diperoleh</span>
              <span className="r-val">+{unit.xp} XP</span>
            </div>
            <div className="reward-card gems">
              <span className="r-label">Permata</span>
              <span className="r-val">+{unit.gems} 💎</span>
            </div>
            <div className="reward-card acc">
              <span className="r-label">Ketepatan</span>
              <span className="r-val">{accuracy}%</span>
            </div>
          </div>

          <button
            type="button"
            className="btn-3d btn-jade full-width"
            onClick={() => onCompleteLesson(unit, accuracy)}
          >
            AMBIL HADIAH &amp; KEMBALI KE BERANDA
          </button>
        </div>
      </div>
    );
  }

  const canCheck =
    (currentQ.type === 'arrange' && selectedTileIds.length > 0) ||
    (currentQ.type === 'listening' && Boolean(selectedOptionId)) ||
    (currentQ.type === 'writing' && Boolean(writingEval)) ||
    (currentQ.type === 'speaking' && Boolean(speakingEval));

  return (
    <div className="lesson-fullscreen">
      {/* Top Bar Hijau Giok Tanpa Sistem Nyawa */}
      <header className="lesson-topbar">
        <button type="button" className="topbar-close-btn" onClick={onClose} aria-label="Tutup">
          <X size={24} strokeWidth={2.8} />
        </button>

        <div className="topbar-progress-track">
          <div className="topbar-progress-fill" style={{ width: `${Math.min(100, progressPct)}%` }} />
          <span className="topbar-progress-text">{Math.min(100, progressPct)}%</span>
        </div>

        <div className="topbar-pills">
          <span className="stat-pill streak">
            <Flame size={15} fill="#F58426" color="#F58426" /> {stats.streak}
          </span>
          <span className="stat-pill gem">
            <Gem size={15} fill="#2DA4E8" color="#2DA4E8" /> {stats.gems}
          </span>
        </div>
      </header>

      {/* Area Kertas Perkamen Tradisional Tiongkok */}
      <main className="lesson-parchment">
        <div className="chinese-watermark top-right" aria-hidden="true" />
        <div className="chinese-watermark middle-left" aria-hidden="true" />
        <div className="chinese-watermark bottom-right" aria-hidden="true" />

        {/* === TIPE 1: SUSUN KALIMAT === */}
        {currentQ.type === 'arrange' && (
          <div className="arrange-exercise">
            <div className="tutor-bubble-card">
              <div className="tutor-avatar-ring">
                <img src="./assets/avatar-tutor.jpg" alt="Guru Mandarin" />
              </div>
              <div className="tutor-bubble-text">
                <span className="prompt-small">{currentQ.prompt}</span>
                <strong className="prompt-quote">{currentQ.indoQuote}</strong>
              </div>
            </div>

            <div className="sentence-preview-row">
              <div className="sentence-hanzi-audio">
                <div className="hanzi-big-Row">
                  <span className="hanzi-display">{currentQ.hanziHint}</span>
                  <button
                    type="button"
                    className="round-speaker-btn"
                    onClick={() => speakMandarin(currentQ.audioText)}
                    title="Putar suara Mandarin"
                  >
                    <Volume2 size={21} />
                  </button>
                </div>
                <span className="pinyin-sub">{currentQ.pinyinHint}</span>
              </div>

              <MascotImage
                src="./assets/dragon-cheer.jpg"
                alt="Naga Longlong"
                className="mascot-side-dragon"
              />
            </div>

            <div className="arrange-dropzone">
              {selectedTileIds.length === 0 ? (
                <span className="dropzone-placeholder">Ketuk kartu kata di bawah untuk menyusun kalimat...</span>
              ) : (
                selectedTileIds.map((id) => {
                  const tile = currentQ.tiles.find((t) => t.id === id);
                  if (!tile) return null;
                  return (
                    <button
                      key={tile.id}
                      type="button"
                      className={`placed-word-chip color-${tile.color}`}
                      onClick={() => handleToggleArrangeTile(tile)}
                    >
                      {tile.hanzi}
                    </button>
                  );
                })
              )}
              <span className="dropzone-dots">.........</span>
            </div>

            <div className="word-bank-grid">
              {currentQ.tiles.map((tile) => {
                const isUsed = selectedTileIds.includes(tile.id);
                if (isUsed) {
                  return <div key={tile.id} className="word-tile-slot-empty" />;
                }
                return (
                  <button
                    key={tile.id}
                    type="button"
                    className={`word-tile-3d color-${tile.color}`}
                    onClick={() => handleToggleArrangeTile(tile)}
                  >
                    <span className="tile-hanzi">{tile.hanzi}</span>
                    <span className="tile-gloss">
                      {tile.pinyin} / {tile.meaning}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* === TIPE 2: PENDENGARAN (LISTENING) === */}
        {currentQ.type === 'listening' && (
          <div className="listening-exercise">
            <div className="tutor-bubble-card">
              <div className="tutor-avatar-ring">
                <img src="./assets/avatar-tutor.jpg" alt="Guru Mandarin" />
              </div>
              <div className="tutor-bubble-text">
                <span className="prompt-small">Latihan Pendengaran (听力)</span>
                <strong className="prompt-quote">{currentQ.prompt}</strong>
              </div>
            </div>

            <div className="listening-speaker-stage">
              <button
                type="button"
                className="giant-speaker-btn"
                onClick={() => speakMandarin(currentQ.audioText)}
              >
                <Volume2 size={38} />
                <span>Putar Audio</span>
              </button>
              <button
                type="button"
                className="slow-turtle-btn"
                onClick={() => speakMandarin(currentQ.audioText, { slow: true })}
              >
                <Turtle size={22} />
                <span>Lambat</span>
              </button>
            </div>

            <div className="mcq-options-list">
              {currentQ.options.map((opt, idx) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`mcq-option-3d ${selectedOptionId === opt.id ? 'selected' : ''}`}
                  onClick={() => {
                    if (checkState) return;
                    playSfx('tap');
                    setSelectedOptionId(opt.id);
                  }}
                >
                  <span className="opt-letter">{String.fromCharCode(65 + idx)}</span>
                  <span className="opt-text">{opt.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* === TIPE 3: MENULIS GORESAN HANZI (PAPAN TULIS) === */}
        {currentQ.type === 'writing' && (
          <div className="writing-exercise">
            <HanziBoard
              targetHanzi={currentQ.targetHanzi}
              pinyin={currentQ.pinyin}
              meaning={currentQ.meaning}
              strokesExpected={currentQ.strokesExpected}
              radical={currentQ.radical}
              tip={currentQ.tip}
              examMode={false}
              onEvaluated={(res) => setWritingEval(res)}
            />
          </div>
        )}

        {/* === TIPE 4: BERBICARA (SPEAKING) === */}
        {currentQ.type === 'speaking' && (
          <div className="speaking-exercise">
            <SpeakingPanel
              targetHanzi={currentQ.targetHanzi}
              pinyin={currentQ.pinyin}
              meaning={currentQ.meaning}
              instruction={currentQ.prompt}
              onEvaluated={(res) => setSpeakingEval(res)}
            />
          </div>
        )}

        <div className="lesson-bottom-dock">
          {!checkState ? (
            <>
              <div className="mascot-cheer-row">
                <MascotImage
                  src="./assets/dragon-cheer.jpg"
                  alt="Longlong menyemangati"
                  className="dock-dragon-mini"
                />
                <div className="cheer-speech-pill">Kamu pasti bisa!</div>
              </div>

              <div className="lesson-action-row">
                <button
                  type="button"
                  className="btn-3d btn-jade flex-grow-btn"
                  disabled={!canCheck}
                  onClick={handleCheckAnswer}
                >
                  PERIKSA
                </button>
                <button
                  type="button"
                  className="btn-3d btn-cream skip-btn"
                  onClick={handleSkipQuestion}
                >
                  Skip
                </button>
              </div>
            </>
          ) : (
            <div className={`feedback-sheet ${checkState.correct ? 'is-correct' : 'is-wrong'}`}>
              <div className="fb-sheet-row">
                {checkState.correct ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
                <div>
                  <strong>{checkState.correct ? 'Jawaban Benar! 🎉' : 'Perhatikan Koreksi:'}</strong>
                  <p>{checkState.message}</p>
                </div>
              </div>
              <button
                type="button"
                className={`btn-3d ${checkState.correct ? 'btn-jade' : 'btn-persimmon'} full-width`}
                onClick={handleNextOrFinish}
              >
                <span>LANJUTKAN</span>
                <ArrowRight size={18} />
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
