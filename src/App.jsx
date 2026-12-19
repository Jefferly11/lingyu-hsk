import React, { useEffect, useMemo, useState } from 'react';
import {
  Home,
  Layers,
  BookOpen,
  User,
  Brush,
  Flame,
  Gem,
  Lock,
  Unlock,
  Check,
  Volume2,
  FastForward,
  Table2,
  Award,
  Search,
  Download
} from 'lucide-react';
import { HSK_LEVELS, DAILY_QUESTS, LEADERBOARD_SEED } from './data/hskData';
import MascotImage from './components/MascotImage';
import HanziBoard from './components/HanziBoard';
import LessonSession from './components/LessonSession';
import SkipExamModal from './components/SkipExamModal';
import PracticeHub from './components/PracticeHub';
import FlashcardDeck from './components/FlashcardDeck';
import { speakMandarin, playSfx } from './utils/speech';

const STORAGE_KEY = 'lingyu_hsk_progress_v1';

const DEFAULT_STATE = {
  unlockedLevel: 1,
  selectedLevel: 1,
  completedUnits: [],
  passedSkipExams: [],
  xp: 540,
  gems: 140,
  streak: 12,
  questProgress: {
    'q-lesson': 0,
    'q-hanzi': 1,
    'q-speak': 0,
    'q-xp': 30
  },
  claimedQuests: [],
  practiceStats: {},
  masteredWords: []
};

export default function App() {
  const [userState, setUserState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...DEFAULT_STATE, ...JSON.parse(saved) };
    } catch {}
    return DEFAULT_STATE;
  });

  const [activeTab, setActiveTab] = useState('beranda');
  const [profileSubTab, setProfileSubTab] = useState('ringkasan'); // 'ringkasan' | 'misi' | 'peringkat'
  const [activeLesson, setActiveLesson] = useState(null);
  const [skipExamTarget, setSkipExamTarget] = useState(null);
  const [showHskTableModal, setShowHskTableModal] = useState(false);
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState(null);
  const [isInstalledPwa, setIsInstalledPwa] = useState(false);
  const [showInstallGuide, setShowInstallGuide] = useState(false);

  useEffect(() => {
    const checkStandalone =
      window.matchMedia?.('(display-mode: standalone)')?.matches || window.navigator.standalone === true;
    if (checkStandalone) setIsInstalledPwa(true);

    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredInstallPrompt(e);
    };
    const onAppInstalled = () => {
      setIsInstalledPwa(true);
      setDeferredInstallPrompt(null);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const handleInstallPwaClick = async () => {
    playSfx('tap');
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      try {
        const choice = await deferredInstallPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          setIsInstalledPwa(true);
        }
      } catch {}
      setDeferredInstallPrompt(null);
    } else {
      setShowInstallGuide(true);
    }
  };

  const [studioLevelFilter, setStudioLevelFilter] = useState(1);
  const [studioCharObj, setStudioCharObj] = useState({
    char: '茶',
    pinyin: 'chá',
    meaning: 'teh',
    strokes: 9,
    radical: '艹'
  });
  const [customHanziInput, setCustomHanziInput] = useState('');
  const [vocabSearch, setVocabSearch] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
    } catch {}
  }, [userState]);

  const currentLevelInfo = useMemo(
    () => HSK_LEVELS.find((l) => l.level === userState.selectedLevel) || HSK_LEVELS[0],
    [userState.selectedLevel]
  );

  const isSelectedLevelUnlocked = currentLevelInfo.level <= userState.unlockedLevel;

  const incrementQuest = (questId, amount = 1) => {
    setUserState((prev) => ({
      ...prev,
      questProgress: {
        ...prev.questProgress,
        [questId]: (prev.questProgress[questId] || 0) + amount
      }
    }));
  };

  const handleCompleteLesson = (unit) => {
    setUserState((prev) => {
      const alreadyDone = prev.completedUnits.includes(unit.id);
      const nextCompleted = alreadyDone ? prev.completedUnits : [...prev.completedUnits, unit.id];

      const lvl = HSK_LEVELS.find((l) => l.units.some((u) => u.id === unit.id));
      let nextUnlocked = prev.unlockedLevel;
      if (lvl && lvl.units.every((u) => nextCompleted.includes(u.id))) {
        nextUnlocked = Math.max(nextUnlocked, Math.min(6, lvl.level + 1));
      }

      return {
        ...prev,
        unlockedLevel: nextUnlocked,
        completedUnits: nextCompleted,
        xp: prev.xp + unit.xp,
        gems: prev.gems + unit.gems,
        questProgress: {
          ...prev.questProgress,
          'q-lesson': (prev.questProgress['q-lesson'] || 0) + 1,
          'q-xp': (prev.questProgress['q-xp'] || 0) + unit.xp
        }
      };
    });
    setActiveLesson(null);
  };

  const handlePassSkipExam = (targetLevel) => {
    setUserState((prev) => ({
      ...prev,
      unlockedLevel: Math.max(prev.unlockedLevel, targetLevel),
      selectedLevel: targetLevel,
      passedSkipExams: Array.from(new Set([...prev.passedSkipExams, targetLevel])),
      xp: prev.xp + 100,
      gems: prev.gems + 45,
      questProgress: {
        ...prev.questProgress,
        'q-xp': (prev.questProgress['q-xp'] || 0) + 100,
        'q-hanzi': (prev.questProgress['q-hanzi'] || 0) + 2,
        'q-speak': (prev.questProgress['q-speak'] || 0) + 2
      }
    }));
    setSkipExamTarget(null);
  };

  const handleClaimQuest = (quest) => {
    if (userState.claimedQuests.includes(quest.id)) return;
    playSfx('fanfare');
    setUserState((prev) => ({
      ...prev,
      gems: prev.gems + quest.rewardGems,
      xp: prev.xp + quest.rewardXp,
      claimedQuests: [...prev.claimedQuests, quest.id]
    }));
  };

  const handleRecordPracticeAnswer = (level, isCorrect, skill) => {
    setUserState((prev) => {
      const prevLvl = prev.practiceStats?.[level] || { solved: 0, correct: 0 };
      const nextXp = isCorrect ? prev.xp + 5 : prev.xp;
      const nextQuests = { ...prev.questProgress };
      if (isCorrect) nextQuests['q-xp'] = (nextQuests['q-xp'] || 0) + 5;
      if (skill === 'writing' && isCorrect) nextQuests['q-hanzi'] = (nextQuests['q-hanzi'] || 0) + 1;
      if (skill === 'speaking') nextQuests['q-speak'] = (nextQuests['q-speak'] || 0) + 1;

      return {
        ...prev,
        xp: nextXp,
        questProgress: nextQuests,
        practiceStats: {
          ...(prev.practiceStats || {}),
          [level]: {
            solved: prevLvl.solved + 1,
            correct: prevLvl.correct + (isCorrect ? 1 : 0)
          }
        }
      };
    });
  };

  const handleMarkFlashcardMastered = (wordKey) => {
    setUserState((prev) => {
      const current = prev.masteredWords || [];
      if (current.includes(wordKey)) return prev;
      return {
        ...prev,
        xp: prev.xp + 3,
        masteredWords: [...current, wordKey]
      };
    });
  };

  const handleJumpToWriteFromFlashcard = (lvl, card) => {
    const firstCh = Array.from((card.hanzi || '').replace(/\s+/g, ''))[0];
    setStudioLevelFilter(lvl);
    setStudioCharObj({
      char: firstCh || '茶',
      pinyin: card.pinyin,
      meaning: card.meaning,
      strokes: card.strokes || null,
      radical: card.radical || ''
    });
    setActiveTab('hanzi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCustomHanziSubmit = (e) => {
    e.preventDefault();
    const trimmed = customHanziInput.trim();
    if (!trimmed) return;
    const firstChar = Array.from(trimmed)[0];
    if (!/[\u4e00-\u9fff]/.test(firstChar)) return;
    playSfx('tap');
    setStudioCharObj({
      char: firstChar,
      pinyin: 'Karakter Kustom',
      meaning: 'Latihan Goresan Bebas',
      strokes: null,
      radical: '汉字'
    });
    setCustomHanziInput('');
  };

  const sortedLeaderboard = useMemo(() => {
    return LEADERBOARD_SEED.map((entry) =>
      entry.isUser
        ? { ...entry, xp: userState.xp, hskLevel: userState.unlockedLevel, streak: userState.streak }
        : entry
    ).sort((a, b) => b.xp - a.xp);
  }, [userState.xp, userState.unlockedLevel, userState.streak]);

  const highestUnlockedInfo = HSK_LEVELS.find((l) => l.level === userState.unlockedLevel) || HSK_LEVELS[0];

  const studioLevelData = HSK_LEVELS.find((l) => l.level === studioLevelFilter) || HSK_LEVELS[0];
  const filteredVocab = useMemo(() => {
    const q = vocabSearch.trim().toLowerCase();
    if (!q) return studioLevelData.vocab;
    return studioLevelData.vocab.filter(
      (v) =>
        v.hanzi.includes(q) ||
        v.pinyin.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q)
    );
  }, [studioLevelData, vocabSearch]);

  if (activeLesson) {
    return (
      <div className="app-shell">
        <LessonSession
          levelInfo={activeLesson.levelInfo}
          unit={activeLesson.unit}
          stats={{
            streak: userState.streak,
            gems: userState.gems
          }}
          onClose={() => setActiveLesson(null)}
          onCompleteLesson={handleCompleteLesson}
          onIncrementQuest={incrementQuest}
        />
      </div>
    );
  }

  return (
    <div className="app-shell">
      {/* === HEADER UTAMA HIJAU GIOK TANPA SISTEM NYAWA === */}
      <header className="main-topbar">
        <div className="brand-lockup">
          <div className="brand-logo-badge logo-img-badge">
            <img src="./icons/icon-192.png" alt="Logo LingYu HSK" />
          </div>
          <div>
            <h1>LingYu HSK</h1>
            <span className="brand-sub">Kurikulum HSK 1–6 • 5.456 Kata</span>
          </div>
        </div>

        <div className="topbar-pills">
          {!isInstalledPwa && (
            <button
              type="button"
              className="stat-pill install-pill-btn"
              onClick={handleInstallPwaClick}
              title="Install ke Layar Utama HP (seperti APK)"
            >
              <Download size={14} /> <span>Install</span>
            </button>
          )}
          <span className="stat-pill streak" title="Rekor Hari Beruntun">
            <Flame size={15} fill="#F58426" color="#F58426" /> {userState.streak}
          </span>
          <span className="stat-pill gem" title="Permata Giok">
            <Gem size={15} fill="#2DA4E8" color="#2DA4E8" /> {userState.gems}
          </span>
        </div>
      </header>

      {/* === AREA KONTEN BERGULIR === */}
      <main className="main-parchment-content">
        <div className="chinese-watermark top-right" aria-hidden="true" />
        <div className="chinese-watermark bottom-right" aria-hidden="true" />

        {/* TAB 1: BERANDA */}
        {activeTab === 'beranda' && (
          <div className="tab-view fade-in">
            <div className="hsk-ribbon-scroll">
              {HSK_LEVELS.map((lvl) => {
                const unlocked = lvl.level <= userState.unlockedLevel;
                const active = lvl.level === userState.selectedLevel;
                return (
                  <button
                    key={lvl.level}
                    type="button"
                    className={`hsk-pill-tab ${active ? 'active' : ''} ${unlocked ? 'unlocked' : 'locked'}`}
                    onClick={() => {
                      playSfx('tap');
                      setUserState((prev) => ({ ...prev, selectedLevel: lvl.level }));
                    }}
                  >
                    {unlocked ? <Unlock size={13} /> : <Lock size={13} />}
                    <span>{lvl.code}</span>
                  </button>
                );
              })}
            </div>

            <section className="hsk-hero-card">
              <div className="hsk-hero-top">
                <div>
                  <div className="hero-badges-row">
                    <span className="cefr-pill" style={{ backgroundColor: currentLevelInfo.badgeColor }}>
                      {currentLevelInfo.code} • Setara {currentLevelInfo.cefr}
                    </span>
                    <button
                      type="button"
                      className="table-peek-btn"
                      onClick={() => {
                        playSfx('tap');
                        setShowHskTableModal(true);
                      }}
                    >
                      <Table2 size={14} /> Tabel HSK 1–6
                    </button>
                  </div>
                  <h2>{currentLevelInfo.icon} {currentLevelInfo.title}</h2>
                  <p>{currentLevelInfo.subtitle}</p>
                </div>

                <MascotImage
                  src="./assets/dragon-cheer.jpg"
                  alt="Maskot Longlong"
                  className="hero-dragon-img"
                />
              </div>

              <div className="hsk-metrics-four">
                <div className="hsk-stat-tile mint">
                  <span className="st-label">Kata Baru</span>
                  <strong className="st-num">+{currentLevelInfo.newWordsFormatted}</strong>
                </div>
                <div className="hsk-stat-tile amber">
                  <span className="st-label">Total Kata</span>
                  <strong className="st-num">{currentLevelInfo.totalWordsFormatted}</strong>
                </div>
                <div className="hsk-stat-tile mint">
                  <span className="st-label">Hanzi Baru</span>
                  <strong className="st-num">+{currentLevelInfo.newHanziFormatted}</strong>
                </div>
                <div className="hsk-stat-tile persimmon">
                  <span className="st-label">Total Hanzi</span>
                  <strong className="st-num">{currentLevelInfo.totalHanziFormatted}</strong>
                </div>
              </div>

              {!isSelectedLevelUnlocked ? (
                <div className="skip-callout-banner locked-callout">
                  <div className="skip-callout-info">
                    <strong>🔒 {currentLevelInfo.code} Masih Terkunci — Mau Lompat Level?</strong>
                    <p>
                      Ikuti <em>Tes Lompat Level ala Aplikasi HSK</em> (Pendengaran 听力, Speaking 口语, &amp; Goresan Papan Hanzi 书写) untuk langsung membuka {currentLevelInfo.code}!
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-3d btn-persimmon"
                    onClick={() => {
                      playSfx('tap');
                      setSkipExamTarget(currentLevelInfo);
                    }}
                  >
                    <FastForward size={18} />
                    <span>Tes Lompat ke {currentLevelInfo.code}</span>
                  </button>
                </div>
              ) : (
                <div className="skip-callout-banner unlocked-callout">
                  <div className="skip-callout-info">
                    <strong>✅ {currentLevelInfo.code} Aktif Dipelajari (Bebas Latihan Tanpa Batas)</strong>
                    <p>Pilih unit pelajaran di bawah atau langsung uji kemampuanmu di Simulasi Ujian HSK.</p>
                  </div>
                  <div className="hero-quick-btns">
                    {currentLevelInfo.level < 6 && userState.unlockedLevel <= currentLevelInfo.level && (
                      <button
                        type="button"
                        className="btn-3d btn-amber-sm"
                        onClick={() => {
                          playSfx('tap');
                          const nextLvl = HSK_LEVELS.find((l) => l.level === currentLevelInfo.level + 1);
                          if (nextLvl) setSkipExamTarget(nextLvl);
                        }}
                      >
                        <FastForward size={16} /> Lompat ke HSK {currentLevelInfo.level + 1}
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn-3d btn-cream-sm"
                      onClick={() => {
                        playSfx('tap');
                        setSkipExamTarget(currentLevelInfo);
                      }}
                    >
                      <Award size={16} /> Simulasi Tes {currentLevelInfo.code}
                    </button>
                  </div>
                </div>
              )}
            </section>

            <div className="quick-board-strip">
              <div className="qb-left">
                <span className="qb-icon">🖌️</span>
                <div>
                  <strong>Papan Tulis Kaligrafi Hanzi</strong>
                  <span>Goreskan karakter &amp; dikoreksi langsung oleh Longlong!</span>
                </div>
              </div>
              <button
                type="button"
                className="btn-3d btn-jade-sm"
                onClick={() => {
                  playSfx('tap');
                  setStudioLevelFilter(currentLevelInfo.level);
                  if (currentLevelInfo.hanziFocus?.[0]) {
                    setStudioCharObj(currentLevelInfo.hanziFocus[0]);
                  }
                  setActiveTab('hanzi');
                }}
              >
                Buka Papan
              </button>
            </div>

            <section className="learning-path-section">
              <h3 className="section-heading">Jalur Pelajaran {currentLevelInfo.code}</h3>

              <div className="units-timeline">
                {currentLevelInfo.units.map((unit, idx) => {
                  const done = userState.completedUnits.includes(unit.id);
                  return (
                    <div
                      key={unit.id}
                      className={`unit-path-card ${done ? 'done' : ''} ${!isSelectedLevelUnlocked ? 'disabled-card' : ''}`}
                    >
                      <div className="unit-node-circle">
                        {done ? <Check size={24} strokeWidth={3} /> : <span>{idx + 1}</span>}
                      </div>

                      <div className="unit-card-body">
                        <div className="unit-meta-tags">
                          <span className="xp-chip">+{unit.xp} XP</span>
                          <span className="gem-chip">+{unit.gems} 💎</span>
                          <span className="qcount-chip">{unit.questions.length} Latihan</span>
                        </div>
                        <h4>{unit.title}</h4>
                        <p>{unit.desc}</p>
                        <div className="unit-skill-chips">
                          <span>🧩 Susun Kata</span>
                          <span>🎧 Listening</span>
                          <span>🖌️ Papan Hanzi</span>
                          <span>🎙️ Speaking</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        className={`btn-3d ${done ? 'btn-cream' : 'btn-jade'} unit-start-btn`}
                        disabled={!isSelectedLevelUnlocked}
                        onClick={() => {
                          playSfx('tap');
                          setActiveLesson({ levelInfo: currentLevelInfo, unit });
                        }}
                      >
                        {done ? 'Ulangi' : 'Mulai'}
                      </button>
                    </div>
                  );
                })}

                <div className="unit-path-card exam-gate-card">
                  <div className="unit-node-circle exam-node">🏆</div>
                  <div className="unit-card-body">
                    <span className="exam-gate-kicker">Ujian Resmi 3 Kemampuan</span>
                    <h4>
                      {currentLevelInfo.level < 6
                        ? `Gerbang Ujian Lompat ke HSK ${currentLevelInfo.level + 1}`
                        : 'Ujian Puncak Kemahiran HSK 6'}
                    </h4>
                    <p>Diuji Pendengaran (听力), Berbicara (口语), &amp; Menulis Papan Hanzi (书写).</p>
                  </div>
                  <button
                    type="button"
                    className="btn-3d btn-persimmon unit-start-btn"
                    onClick={() => {
                      playSfx('tap');
                      const target =
                        currentLevelInfo.level < 6 && isSelectedLevelUnlocked
                          ? HSK_LEVELS.find((l) => l.level === currentLevelInfo.level + 1)
                          : currentLevelInfo;
                      setSkipExamTarget(target);
                    }}
                  >
                    Ikuti Tes
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: STUDIO PAPAN HANZI & KAMUS KOSAKATA HSK 1–6 */}
        {activeTab === 'hanzi' && (
          <div className="tab-view fade-in">
            <div className="studio-header-card">
              <div>
                <span className="cefr-pill" style={{ backgroundColor: '#1B6B50' }}>
                  1.800 Total Hanzi • 5.456 Total Kata
                </span>
                <h2>🖌️ Papan Gores Hanzi &amp; Kamus HSK</h2>
                <p>Pilih karakter dari HSK 1–6 atau ketik Hanzi apa saja untuk berlatih goresan dan dikoreksi otomatis!</p>
              </div>
            </div>

            <div className="hsk-ribbon-scroll">
              {HSK_LEVELS.map((lvl) => (
                <button
                  key={lvl.level}
                  type="button"
                  className={`hsk-pill-tab ${studioLevelFilter === lvl.level ? 'active' : 'unlocked'}`}
                  onClick={() => {
                    playSfx('tap');
                    setStudioLevelFilter(lvl.level);
                    if (lvl.hanziFocus?.[0]) setStudioCharObj(lvl.hanziFocus[0]);
                  }}
                >
                  <span>{lvl.code} ({lvl.totalHanziFormatted} Hanzi)</span>
                </button>
              ))}
            </div>

            <div className="char-picker-card">
              <div className="char-picker-row">
                {studioLevelData.hanziFocus.map((item) => (
                  <button
                    key={item.char}
                    type="button"
                    className={`char-select-tile ${studioCharObj.char === item.char ? 'selected' : ''}`}
                    onClick={() => {
                      playSfx('tap');
                      setStudioCharObj(item);
                      speakMandarin(item.char);
                    }}
                  >
                    <span className="cs-char">{item.char}</span>
                    <span className="cs-py">{item.pinyin}</span>
                  </button>
                ))}
              </div>

              <form className="custom-hanzi-form" onSubmit={handleCustomHanziSubmit}>
                <input
                  type="text"
                  value={customHanziInput}
                  onChange={(e) => setCustomHanziInput(e.target.value)}
                  placeholder="Ketik/tempel 1 karakter Hanzi bebas (misal: 龙, 爱, 福)..."
                  maxLength={4}
                />
                <button type="submit" className="btn-3d btn-jade-sm">
                  Latih Hanzi Ini
                </button>
              </form>
            </div>

            <HanziBoard
              targetHanzi={studioCharObj.char}
              pinyin={studioCharObj.pinyin}
              meaning={studioCharObj.meaning}
              strokesExpected={studioCharObj.strokes}
              radical={studioCharObj.radical}
              examMode={false}
              onEvaluated={(res) => {
                if (res.passed) incrementQuest('q-hanzi', 1);
              }}
            />

            <section className="vocab-bank-section">
              <div className="vocab-header-row">
                <h3>📖 Kosakata Pilihan {studioLevelData.code} ({studioLevelData.newWordsFormatted} Kata Baru)</h3>
                <div className="vocab-search-box">
                  <Search size={15} />
                  <input
                    type="text"
                    placeholder="Cari kata / pinyin / arti..."
                    value={vocabSearch}
                    onChange={(e) => setVocabSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="vocab-cards-grid">
                {filteredVocab.map((v, i) => (
                  <div key={i} className="vocab-item-card">
                    <div className="vi-top">
                      <div>
                        <strong className="vi-hanzi">{v.hanzi}</strong>
                        <span className="vi-pinyin">{v.pinyin}</span>
                      </div>
                      <div className="vi-btns">
                        <button
                          type="button"
                          className="audio-mini-btn"
                          onClick={() => speakMandarin(v.hanzi)}
                          title="Dengarkan kata"
                        >
                          <Volume2 size={16} />
                        </button>
                        <button
                          type="button"
                          className="write-mini-btn"
                          onClick={() => {
                            playSfx('tap');
                            const firstCh = Array.from(v.hanzi)[0];
                            setStudioCharObj({
                              char: firstCh,
                              pinyin: v.pinyin,
                              meaning: v.meaning,
                              strokes: v.strokes,
                              radical: v.radical
                            });
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          title="Goreskan di papan tulis"
                        >
                          🖌️ Tulis
                        </button>
                      </div>
                    </div>
                    <div className="vi-meaning">{v.meaning}</div>
                    <div className="vi-example" onClick={() => speakMandarin(v.example.split('(')[0])}>
                      🔊 {v.example}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAB: PUSAT BANK LATIHAN SOAL (1.000–3.000+ VARIASI PER HSK NON-KUMULATIF) */}
        {activeTab === 'latihan' && (
          <div className="tab-view fade-in">
            <PracticeHub
              initialLevel={userState.selectedLevel}
              practiceStats={userState.practiceStats}
              onRecordAnswer={handleRecordPracticeAnswer}
            />
          </div>
        )}

        {/* TAB: FLASHCARD 3D SRS, PELATIH 4 NADA & TATA BAHASA */}
        {activeTab === 'flashcard' && (
          <div className="tab-view fade-in">
            <FlashcardDeck
              initialLevel={userState.selectedLevel}
              masteredWords={userState.masteredWords || []}
              onMarkMastered={handleMarkFlashcardMastered}
              onPracticeWriteChar={handleJumpToWriteFromFlashcard}
            />
          </div>
        )}

        {/* TAB: PROFIL, MISI HARIAN & PAPAN PERINGKAT */}
        {activeTab === 'profil' && (
          <div className="tab-view fade-in">
            <div className="learn-subtabs">
              <button
                type="button"
                className={`learn-subtab-btn ${profileSubTab === 'ringkasan' ? 'active' : ''}`}
                onClick={() => { playSfx('tap'); setProfileSubTab('ringkasan'); }}
              >
                👤 Profil
              </button>
              <button
                type="button"
                className={`learn-subtab-btn ${profileSubTab === 'misi' ? 'active' : ''}`}
                onClick={() => { playSfx('tap'); setProfileSubTab('misi'); }}
              >
                🎯 Misi &amp; Tabel HSK
              </button>
              <button
                type="button"
                className={`learn-subtab-btn ${profileSubTab === 'peringkat' ? 'active' : ''}`}
                onClick={() => { playSfx('tap'); setProfileSubTab('peringkat'); }}
              >
                🏆 Peringkat
              </button>
            </div>

            {profileSubTab === 'ringkasan' && (
              <>
                <section className="profile-hero-card">
                  <div className="profile-avatar-wrap">
                    <img src="./assets/avatar-tutor.jpg" alt="Profil Pelajar" />
                    <span className="profile-lvl-chip">HSK {userState.unlockedLevel}</span>
                  </div>
                  <div className="profile-main-info">
                    <h2>Pelajar Mandarin</h2>
                    <p>Target Aktif: Menguasai HSK {userState.unlockedLevel} ({highestUnlockedInfo.totalWordsFormatted} Kata &amp; {highestUnlockedInfo.totalHanziFormatted} Hanzi)</p>
                    <div className="profile-badges-inline">
                      <span>⭐ {userState.xp} Total XP</span>
                      <span>🔥 {userState.streak} Hari</span>
                      <span>💎 {userState.gems} Permata</span>
                    </div>
                  </div>
                </section>

                <section className="mastery-progress-card">
                  <h3>📈 Cakupan Level HSK Terbuka terhadap Total HSK 6</h3>
                  <div className="mastery-bar-item">
                    <div className="mb-head">
                      <span>Target Kosakata Terbuka (HSK {userState.unlockedLevel})</span>
                      <strong>{highestUnlockedInfo.totalWordsFormatted} / 5.456 Kata</strong>
                    </div>
                    <div className="mb-track">
                      <div
                        className="mb-fill words"
                        style={{ width: `${Math.round((highestUnlockedInfo.totalWords / 5456) * 100)}%` }}
                      />
                    </div>
                  </div>

                  <div className="mastery-bar-item">
                    <div className="mb-head">
                      <span>Target Karakter Hanzi Terbuka (HSK {userState.unlockedLevel})</span>
                      <strong>{highestUnlockedInfo.totalHanziFormatted} / 1.800 Hanzi</strong>
                    </div>
                    <div className="mb-track">
                      <div
                        className="mb-fill hanzi"
                        style={{ width: `${Math.round((highestUnlockedInfo.totalHanzi / 1800) * 100)}%` }}
                      />
                    </div>
                  </div>
                </section>

                <section className="profile-actions-grid">
                  <div className="badges-showcase-card">
                    <h4>🏅 Lencana Tingkatan HSK</h4>
                    <div className="hsk-medals-grid">
                      {HSK_LEVELS.map((l) => {
                        const earned = l.level <= userState.unlockedLevel;
                        return (
                          <div key={l.level} className={`medal-tile ${earned ? 'earned' : 'locked'}`}>
                            <span className="medal-emoji">{earned ? l.icon : '🔒'}</span>
                            <strong>{l.code}</strong>
                            <small>{l.totalWordsFormatted} Kata</small>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </section>
              </>
            )}

            {profileSubTab === 'misi' && (
              <>
                <section className="quests-section">
                  <div className="quests-banner">
                    <MascotImage
                      src="./assets/dragon-cheer.jpg"
                      alt="Misi Longlong"
                      className="quest-dragon-img"
                    />
                    <div>
                      <span className="cefr-pill" style={{ backgroundColor: '#D9822B' }}>Target Harian</span>
                      <h2>🎯 Misi Belajar Mandarin</h2>
                      <p>Selesaikan misi harian untuk mengumpulkan Permata Giok dan XP tambahan!</p>
                    </div>
                  </div>

                  <div className="quests-list">
                    {DAILY_QUESTS.map((q) => {
                      const curr = Math.min(q.target, userState.questProgress[q.id] || 0);
                      const pct = Math.round((curr / q.target) * 100);
                      const completed = curr >= q.target;
                      const claimed = userState.claimedQuests.includes(q.id);

                      return (
                        <div key={q.id} className={`quest-card-3d ${completed ? 'ready' : ''}`}>
                          <div className="quest-icon-box">{q.icon}</div>
                          <div className="quest-mid">
                            <div className="quest-title-row">
                              <strong>{q.title}</strong>
                              <span className="quest-reward-tag">+{q.rewardGems} 💎</span>
                            </div>
                            <div className="quest-prog-track">
                              <div className="quest-prog-fill" style={{ width: `${pct}%` }} />
                            </div>
                            <span className="quest-count-label">
                              {curr} / {q.target} Selesai
                            </span>
                          </div>

                          <button
                            type="button"
                            className={`btn-3d ${claimed ? 'btn-cream-sm' : completed ? 'btn-jade-sm' : 'btn-cream-sm'}`}
                            disabled={!completed || claimed}
                            onClick={() => handleClaimQuest(q)}
                          >
                            {claimed ? 'Diklaim ✓' : completed ? 'Klaim!' : 'Proses'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>

                <section className="hsk-full-table-section">
                  <h3>📊 Tabel Target Penguasaan Kata &amp; Hanzi HSK 1–6</h3>
                  <div className="hsk-table-wrap">
                    <table className="hsk-spec-table">
                      <thead>
                        <tr>
                          <th>Level</th>
                          <th>Kata Baru</th>
                          <th>Total Kata (Kumulatif)</th>
                          <th>Hanzi Baru</th>
                          <th>Total Hanzi (Kumulatif)</th>
                          <th>Status / Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {HSK_LEVELS.map((lvl) => {
                          const unlocked = lvl.level <= userState.unlockedLevel;
                          return (
                            <tr key={lvl.level} className={unlocked ? 'row-unlocked' : ''}>
                              <td><strong>{lvl.code}</strong></td>
                              <td>{lvl.newWordsFormatted}</td>
                              <td><strong>{lvl.totalWordsFormatted}</strong></td>
                              <td>{lvl.newHanziFormatted}</td>
                              <td><strong>{lvl.totalHanziFormatted}</strong></td>
                              <td>
                                {unlocked ? (
                                  <span className="tbl-status open">Terbuka ✓</span>
                                ) : (
                                  <button
                                    type="button"
                                    className="tbl-skip-btn"
                                    onClick={() => setSkipExamTarget(lvl)}
                                  >
                                    Tes Lompat
                                  </button>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </section>
              </>
            )}

            {profileSubTab === 'peringkat' && (
              <>
                <div className="leaderboard-hero">
                  <span className="trophy-big">🏆</span>
                  <h2>Liga Naga Giok</h2>
                  <p>Kumpulkan XP dari Bank Latihan, Flashcard, Papan Hanzi, dan Ujian HSK!</p>
                </div>

                <div className="leaderboard-list">
                  {sortedLeaderboard.map((item, idx) => (
                    <div
                      key={item.id}
                      className={`lb-row-card ${item.isUser ? 'is-me' : ''} ${idx < 3 ? `top-${idx + 1}` : ''}`}
                    >
                      <div className="lb-rank">
                        {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
                      </div>
                      <div className="lb-avatar">{item.avatar}</div>
                      <div className="lb-info">
                        <strong>{item.name}</strong>
                        <span>HSK {item.hskLevel} • 🔥 {item.streak} hari</span>
                      </div>
                      <div className="lb-xp">{item.xp} XP</div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </main>

      {showHskTableModal && (
        <div className="exam-modal-backdrop" onClick={() => setShowHskTableModal(false)}>
          <div className="exam-modal-sheet table-modal-sheet" onClick={(e) => e.stopPropagation()}>
            <header className="exam-header">
              <div className="exam-header-left">
                <span className="exam-chip">HSK 1–6</span>
                <h3>Standar Kosakata &amp; Karakter Hanzi</h3>
              </div>
              <button type="button" className="exam-close-btn" onClick={() => setShowHskTableModal(false)}>
                ✕
              </button>
            </header>
            <div className="table-modal-body">
              <div className="hsk-table-wrap">
                <table className="hsk-spec-table">
                  <thead>
                    <tr>
                      <th>Level</th>
                      <th>Kata Baru</th>
                      <th>Total Kata (Kumulatif)</th>
                      <th>Hanzi Baru</th>
                      <th>Total Hanzi (Kumulatif)</th>
                      <th>Lompat Level</th>
                    </tr>
                  </thead>
                  <tbody>
                    {HSK_LEVELS.map((lvl) => {
                      const unlocked = lvl.level <= userState.unlockedLevel;
                      return (
                        <tr key={lvl.level} className={unlocked ? 'row-unlocked' : ''}>
                          <td><strong>{lvl.code}</strong></td>
                          <td>{lvl.newWordsFormatted}</td>
                          <td><strong>{lvl.totalWordsFormatted}</strong></td>
                          <td>{lvl.newHanziFormatted}</td>
                          <td><strong>{lvl.totalHanziFormatted}</strong></td>
                          <td>
                            {unlocked ? (
                              <span className="tbl-status open">Terbuka ✓</span>
                            ) : (
                              <button
                                type="button"
                                className="tbl-skip-btn"
                                onClick={() => {
                                  setShowHskTableModal(false);
                                  setSkipExamTarget(lvl);
                                }}
                              >
                                Tes Lompat
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {skipExamTarget && (
        <SkipExamModal
          targetLevelInfo={skipExamTarget}
          onClose={() => setSkipExamTarget(null)}
          onPassExam={handlePassSkipExam}
        />
      )}

      {showInstallGuide && (
        <div className="exam-modal-backdrop" onClick={() => setShowInstallGuide(false)}>
          <div className="exam-modal-sheet table-modal-sheet" onClick={(e) => e.stopPropagation()}>
            <header className="exam-header">
              <div className="exam-header-left">
                <span className="exam-chip">PWA / APK</span>
                <h3>Install LingYu HSK di HP Anda</h3>
              </div>
              <button type="button" className="exam-close-btn" onClick={() => setShowInstallGuide(false)}>
                ✕
              </button>
            </header>
            <div className="table-modal-body">
              <div className="install-guide-box">
                <img src="./icons/icon-192.png" alt="Ikon LingYu HSK" className="install-preview-icon" />
                <div>
                  <strong>Pasang ke Layar Utama (Tanpa Play Store)</strong>
                  <p>Setelah dipasang, LingYu HSK akan tampil penuh tanpa bilah browser persis seperti aplikasi APK!</p>
                </div>
              </div>
              <div className="install-steps-cards">
                <div className="install-step-item">
                  <strong>🤖 Android (Chrome / Edge):</strong>
                  <p>Ketuk ikon <strong>⋮ (Titik Tiga)</strong> di pojok kanan atas browser → pilih <strong>“Tambahkan ke layar utama”</strong> atau <strong>“Install aplikasi”</strong>.</p>
                </div>
                <div className="install-step-item">
                  <strong>🍎 iPhone / iPad (Safari):</strong>
                  <p>Ketuk ikon <strong>Bagikan (Share ⬆️)</strong> di bagian bawah layar → gulir dan pilih <strong>“Tambahkan ke Layar Utama”</strong>.</p>
                </div>
              </div>
              <button
                type="button"
                className="btn-3d btn-jade full-width"
                onClick={() => setShowInstallGuide(false)}
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}

      <nav className="bottom-navbar">
        <button
          type="button"
          className={`bnav-item ${activeTab === 'beranda' ? 'active' : ''}`}
          onClick={() => {
            playSfx('tap');
            setActiveTab('beranda');
          }}
        >
          <Home size={22} />
          <span>Beranda</span>
        </button>

        <button
          type="button"
          className={`bnav-item ${activeTab === 'latihan' ? 'active' : ''}`}
          onClick={() => {
            playSfx('tap');
            setActiveTab('latihan');
          }}
        >
          <Layers size={22} />
          <span>Latihan</span>
        </button>

        <button
          type="button"
          className={`bnav-item ${activeTab === 'flashcard' ? 'active' : ''}`}
          onClick={() => {
            playSfx('tap');
            setActiveTab('flashcard');
          }}
        >
          <BookOpen size={22} />
          <span>Flashcard</span>
        </button>

        <button
          type="button"
          className={`bnav-item ${activeTab === 'hanzi' ? 'active' : ''}`}
          onClick={() => {
            playSfx('tap');
            setActiveTab('hanzi');
          }}
        >
          <Brush size={22} />
          <span>Hanzi</span>
        </button>

        <button
          type="button"
          className={`bnav-item ${activeTab === 'profil' ? 'active' : ''}`}
          onClick={() => {
            playSfx('tap');
            setActiveTab('profil');
          }}
        >
          <User size={22} />
          <span>Profil</span>
        </button>
      </nav>
    </div>
  );
}
