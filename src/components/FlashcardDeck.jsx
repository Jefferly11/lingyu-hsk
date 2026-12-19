import React, { useEffect, useState } from 'react';
import {
  Volume2,
  Turtle,
  Shuffle,
  RotateCcw,
  Eye,
  EyeOff,
  CheckCircle2,
  BookOpen,
  Music,
  Layers,
  Brush
} from 'lucide-react';
import { HSK_LEVELS } from '../data/hskData';
import { HSK_CORPUS, TONE_TRAINER_SETS, HSK_GRAMMAR_GUIDES } from '../data/hskCorpus';
import { shuffleArray } from '../utils/questionEngine';
import { analyzePinyinSyllable } from '../utils/pinyinDict';
import { speakMandarin, playSfx } from '../utils/speech';

// Render Pinyin berwarna sesuai 4 Nada Mandarin (Nada 1 Merah, Nada 2 Oranye, Nada 3 Hijau, Nada 4 Biru)
function ColoredPinyin({ pinyin = '' }) {
  const parts = pinyin.trim().split(/\s+/).filter(Boolean);
  return (
    <span className="colored-pinyin-wrap">
      {parts.map((part, i) => {
        const info = analyzePinyinSyllable(part);
        return (
          <span key={i} className={`tone-color-${info.tone}`}>
            {part}
            {i < parts.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </span>
  );
}

export default function FlashcardDeck({
  initialLevel = 1,
  masteredWords = [],
  onMarkMastered,
  onPracticeWriteChar
}) {
  const [subMode, setSubMode] = useState('flashcard'); // 'flashcard' | 'tones' | 'grammar'
  const [selectedLevel, setSelectedLevel] = useState(initialLevel);

  const [deck, setDeck] = useState(() => shuffleArray(HSK_CORPUS[initialLevel] || HSK_CORPUS[1]));
  const [cardIdx, setCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showFrontPinyin, setShowFrontPinyin] = useState(false);
  const [sessionReviewed, setSessionReviewed] = useState(0);

  // Mini Quiz Tebak Nada di tab Pelatih 4 Nada
  const [toneQuizItem, setToneQuizItem] = useState(null);
  const [toneQuizAnswer, setToneQuizAnswer] = useState(null);

  useEffect(() => {
    const raw = HSK_CORPUS[selectedLevel] || HSK_CORPUS[1];
    setDeck(shuffleArray(raw));
    setCardIdx(0);
    setIsFlipped(false);
    setSessionReviewed(0);
  }, [selectedLevel]);

  const currentCard = deck[cardIdx] || deck[0];
  const levelCorpus = HSK_CORPUS[selectedLevel] || [];
  const masteredInLevel = levelCorpus.filter((c) => masteredWords.includes(`${selectedLevel}:${c.hanzi}`)).length;

  const handleShuffleDeck = () => {
    playSfx('tap');
    setDeck(shuffleArray(levelCorpus));
    setCardIdx(0);
    setIsFlipped(false);
  };

  const handleRateCard = (rating) => {
    if (!currentCard) return;
    playSfx(rating === 'easy' ? 'correct' : 'tap');
    setSessionReviewed((r) => r + 1);

    if (rating === 'easy') {
      onMarkMastered?.(`${selectedLevel}:${currentCard.hanzi}`);
    }

    setDeck((prev) => {
      const next = [...prev];
      const [removed] = next.splice(cardIdx, 1);
      if (rating === 'again') {
        // Munculkan lagi 2 kartu ke depan agar cepat hafal!
        next.splice(Math.min(next.length, cardIdx + 2), 0, removed);
      } else if (rating === 'hard') {
        // Munculkan lagi 5 kartu ke depan
        next.splice(Math.min(next.length, cardIdx + 5), 0, removed);
      } else {
        // Sudah hafal -> pindahkan ke paling belakang dek
        next.push(removed);
      }
      return next;
    });

    setIsFlipped(false);
    if (cardIdx >= deck.length - 1) setCardIdx(0);
  };

  const startToneQuiz = () => {
    playSfx('tap');
    const allItems = TONE_TRAINER_SETS.flatMap((s) => s.tones);
    const chosen = allItems[Math.floor(Math.random() * allItems.length)];
    setToneQuizItem(chosen);
    setToneQuizAnswer(null);
    setTimeout(() => speakMandarin(chosen.char), 150);
  };

  const handleAnswerToneQuiz = (pickedTone) => {
    if (!toneQuizItem || toneQuizAnswer !== null) return;
    setToneQuizAnswer(pickedTone);
    playSfx(pickedTone === toneQuizItem.tone ? 'correct' : 'wrong');
  };

  return (
    <div className="flashcard-hub fade-in">
      {/* Switcher 3 Alat Bantu Paham Mandarin */}
      <div className="learn-subtabs">
        <button
          type="button"
          className={`learn-subtab-btn ${subMode === 'flashcard' ? 'active' : ''}`}
          onClick={() => { playSfx('tap'); setSubMode('flashcard'); }}
        >
          <Layers size={15} /> Flashcard 3D
        </button>
        <button
          type="button"
          className={`learn-subtab-btn ${subMode === 'tones' ? 'active' : ''}`}
          onClick={() => { playSfx('tap'); setSubMode('tones'); }}
        >
          <Music size={15} /> Pelatih 4 Nada
        </button>
        <button
          type="button"
          className={`learn-subtab-btn ${subMode === 'grammar' ? 'active' : ''}`}
          onClick={() => { playSfx('tap'); setSubMode('grammar'); }}
        >
          <BookOpen size={15} /> Tata Bahasa
        </button>
      </div>

      {/* === MODE 1: FLASHCARD 3D SRS === */}
      {subMode === 'flashcard' && (
        <>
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

          <div className="fc-status-bar">
            <span>Hafal HSK {selectedLevel}: <strong>{masteredInLevel} / {levelCorpus.length}</strong></span>
            <span>Sesi ini: <strong>{sessionReviewed} kartu</strong></span>
            <div className="fc-mini-controls">
              <button
                type="button"
                className="mini-outline-btn"
                onClick={() => setShowFrontPinyin((v) => !v)}
                title="Tampilkan/Sembunyikan Pinyin di depan"
              >
                {showFrontPinyin ? <Eye size={13} /> : <EyeOff size={13} />} Pinyin
              </button>
              <button type="button" className="mini-outline-btn" onClick={handleShuffleDeck}>
                <Shuffle size={13} /> Acak
              </button>
            </div>
          </div>

          {/* Kartu 3D Interaktif */}
          {currentCard && (
            <div className="fc-stage-3d" onClick={() => { playSfx('tap'); setIsFlipped((f) => !f); }}>
              <div className={`fc-card-3d ${isFlipped ? 'is-flipped' : ''}`}>
                {/* SISI DEPAN */}
                <div className="fc-face fc-front">
                  <div className="fc-face-top">
                    <span className="hanzi-badge-pill">HSK {selectedLevel} • {currentCard.cat}</span>
                    {masteredWords.includes(`${selectedLevel}:${currentCard.hanzi}`) && (
                      <span className="fc-mastered-tag"><CheckCircle2 size={13} /> Hafal</span>
                    )}
                  </div>

                  <div className="fc-hanzi-giant">{currentCard.hanzi}</div>
                  {showFrontPinyin && (
                    <div className="fc-pinyin-front">
                      <ColoredPinyin pinyin={currentCard.pinyin} />
                    </div>
                  )}

                  <div className="fc-audio-row" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      className="audio-pill-btn"
                      onClick={() => speakMandarin(currentCard.hanzi)}
                    >
                      <Volume2 size={16} /> Dengarkan
                    </button>
                    <button
                      type="button"
                      className="audio-pill-btn slow"
                      onClick={() => speakMandarin(currentCard.hanzi, { slow: true })}
                    >
                      <Turtle size={16} /> Lambat
                    </button>
                  </div>

                  <span className="fc-tap-hint">👆 Ketuk kartu untuk melihat arti, nada &amp; contoh kalimat</span>
                </div>

                {/* SISI BELAKANG */}
                <div className="fc-face fc-back">
                  <div className="fc-face-top">
                    <span className="hanzi-badge-pill">Radikal: {currentCard.radical} • {currentCard.strokes} Goresan</span>
                    <button
                      type="button"
                      className="write-mini-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        onPracticeWriteChar?.(selectedLevel, currentCard);
                      }}
                    >
                      <Brush size={12} /> Latih Tulis
                    </button>
                  </div>

                  <div className="fc-back-hanzi">{currentCard.hanzi}</div>
                  <div className="fc-back-pinyin">
                    <ColoredPinyin pinyin={currentCard.pinyin} />
                  </div>
                  <div className="fc-back-meaning">“{currentCard.meaning}”</div>

                  <div
                    className="fc-example-box"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakMandarin(currentCard.sentence);
                    }}
                  >
                    <div className="fce-zh">🔊 {currentCard.sentence}</div>
                    <div className="fce-py">{currentCard.sPinyin}</div>
                    <div className="fce-id">{currentCard.sIndo}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Legenda Warna 4 Nada */}
          <div className="tone-legend-bar">
            <span className="tone-color-1">● Nada 1 (ˉ)</span>
            <span className="tone-color-2">● Nada 2 (ˊ)</span>
            <span className="tone-color-3">● Nada 3 (ˇ)</span>
            <span className="tone-color-4">● Nada 4 (ˋ)</span>
          </div>

          {/* 3 Tombol Penilaian Memori SRS */}
          <div className="srs-rating-grid">
            <button type="button" className="btn-3d srs-again" onClick={() => handleRateCard('again')}>
              ❌ Ulangi Lagi
            </button>
            <button type="button" className="btn-3d srs-hard" onClick={() => handleRateCard('hard')}>
              🤔 Ragu-Ragu
            </button>
            <button type="button" className="btn-3d srs-easy" onClick={() => handleRateCard('easy')}>
              ✅ Sudah Hafal
            </button>
          </div>
        </>
      )}

      {/* === MODE 2: PELATIH 4 NADA MANDARIN (声调) === */}
      {subMode === 'tones' && (
        <div className="tone-trainer-section">
          <div className="studio-header-card">
            <h2>🎵 Pelatih 4 Nada Mandarin (声调)</h2>
            <p>Dalam Bahasa Mandarin, beda nada berarti beda arti! Ketuk tiap kartu untuk mendengar perbedaan kontur nadanya, lalu coba Mini Kuis Tebak Nada.</p>
          </div>

          {/* Mini Kuis Tebak Nada */}
          <div className="tone-quiz-card">
            <div className="tq-head">
              <strong>🎧 Mini Kuis Telinga: Tebak Nada ke Berapa?</strong>
              <button type="button" className="btn-3d btn-amber-sm" onClick={startToneQuiz}>
                {toneQuizItem ? <><RotateCcw size={14} /> Soal Baru</> : 'Mulai Tebak Nada'}
              </button>
            </div>

            {toneQuizItem && (
              <div className="tq-body">
                <button
                  type="button"
                  className="btn-3d btn-jade-sm"
                  onClick={() => speakMandarin(toneQuizItem.char)}
                >
                  <Volume2 size={16} /> Putar Suara Nada
                </button>
                <div className="tq-btns-row">
                  {[1, 2, 3, 4].map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`tq-tone-btn tone-color-${t} ${
                        toneQuizAnswer !== null && toneQuizItem.tone === t
                          ? 'is-right'
                          : toneQuizAnswer === t
                            ? 'is-wrong'
                            : ''
                      }`}
                      onClick={() => handleAnswerToneQuiz(t)}
                    >
                      Nada {t}
                    </button>
                  ))}
                </div>
                {toneQuizAnswer !== null && (
                  <div className="tq-reveal">
                    {toneQuizAnswer === toneQuizItem.tone ? '✅ Tepat! ' : '❌ Belum tepat! '}
                    Ini adalah <strong>{toneQuizItem.char} ({toneQuizItem.pinyin})</strong> = “{toneQuizItem.meaning}” — {toneQuizItem.contour}.
                  </div>
                )}
              </div>
            )}
          </div>

          {TONE_TRAINER_SETS.map((set) => (
            <div key={set.base} className="tone-set-card">
              <h4>{set.title}</h4>
              <div className="tone-cards-grid">
                {set.tones.map((t) => (
                  <button
                    key={t.char}
                    type="button"
                    className={`tone-pair-tile tone-border-${t.tone}`}
                    onClick={() => speakMandarin(t.char)}
                  >
                    <span className={`tp-badge tone-color-${t.tone}`}>Nada {t.tone}</span>
                    <strong className="tp-char">{t.char}</strong>
                    <span className={`tp-py tone-color-${t.tone}`}>{t.pinyin}</span>
                    <span className="tp-indo">{t.meaning}</span>
                    <small>{t.contour}</small>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* === MODE 3: PANDUAN POLA TATA BAHASA HSK 1–6 === */}
      {subMode === 'grammar' && (
        <div className="grammar-section">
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

          <div className="grammar-list">
            {(HSK_GRAMMAR_GUIDES[selectedLevel] || []).map((g, i) => (
              <div key={i} className="grammar-card-3d">
                <div className="gc-head">
                  <span className="hanzi-badge-pill">Pola #{i + 1} • HSK {selectedLevel}</span>
                  <button
                    type="button"
                    className="audio-mini-btn"
                    onClick={() => speakMandarin(g.example)}
                    title="Putar contoh kalimat"
                  >
                    <Volume2 size={16} />
                  </button>
                </div>
                <h4>{g.pattern}</h4>
                <p className="gc-meaning">{g.meaning}</p>
                <div className="gc-example-box" onClick={() => speakMandarin(g.example)}>
                  <strong>{g.example}</strong>
                  <span><ColoredPinyin pinyin={g.pinyin} /></span>
                  <small>“{g.indo}”</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
