import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  X,
  Headphones,
  BookOpen,
  Mic,
  PenTool,
  Clock,
  Volume2,
  Turtle,
  ArrowRight,
  RotateCcw,
  ShieldCheck,
  Shuffle
} from 'lucide-react';
import HanziBoard from './HanziBoard';
import SpeakingPanel from './SpeakingPanel';
import MascotImage from './MascotImage';
import { generateAuthenticHskExam } from '../utils/questionEngine';
import { speakMandarin, playSfx } from '../utils/speech';

const EXAM_HISTORY_KEY = 'lingyu_hsk_last_exam_keys_v1';

function loadLastExamKeys(level) {
  try {
    const raw = JSON.parse(localStorage.getItem(EXAM_HISTORY_KEY) || '{}');
    return Array.isArray(raw[level]) ? raw[level] : [];
  } catch {
    return [];
  }
}

function saveLastExamKeys(level, keys) {
  try {
    const raw = JSON.parse(localStorage.getItem(EXAM_HISTORY_KEY) || '{}');
    raw[level] = keys.slice(-40);
    localStorage.setItem(EXAM_HISTORY_KEY, JSON.stringify(raw));
  } catch {}
}

export default function SkipExamModal({ targetLevelInfo, onClose, onPassExam }) {
  const [examMode, setExamMode] = useState('standard'); // 'standard' (20 soal) | 'full' (30 soal)
  const [examSession, setExamSession] = useState(() =>
    generateAuthenticHskExam(targetLevelInfo.level, {
      mode: 'standard',
      previousKeys: loadLastExamKeys(targetLevelInfo.level)
    })
  );

  const [phase, setPhase] = useState('intro'); // 'intro' | 'running' | 'result'
  const [stepIdx, setStepIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(examSession.durationMinutes * 60);
  const [attemptNum, setAttemptNum] = useState(1);

  const [selectedOptId, setSelectedOptId] = useState(null);
  const [replaysLeft, setReplaysLeft] = useState(3);
  const [speakingRes, setSpeakingRes] = useState(null);
  const [writingRes, setWritingRes] = useState(null);
  const [stepScores, setStepScores] = useState([]);

  const examSteps = examSession.steps || [];
  const currentStep = examSteps[stepIdx];

  // Regenerate paket ujian saat mode Standar (20) / Penuh (30) diganti di halaman intro
  const handleSelectMode = (nextMode) => {
    playSfx('tap');
    setExamMode(nextMode);
    const fresh = generateAuthenticHskExam(targetLevelInfo.level, {
      mode: nextMode,
      previousKeys: loadLastExamKeys(targetLevelInfo.level)
    });
    setExamSession(fresh);
    setSecondsLeft(fresh.durationMinutes * 60);
  };

  useEffect(() => {
    if (phase !== 'running') return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(id);
          setPhase('result');
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'running' || !currentStep) return;
    setSelectedOptId(null);
    setReplaysLeft(3);
    setSpeakingRes(null);
    setWritingRes(null);

    if (currentStep.section === 'listening' && currentStep.data?.audioText) {
      const t = setTimeout(() => {
        speakMandarin(currentStep.data.audioText);
      }, 320);
      return () => clearTimeout(t);
    }
  }, [phase, stepIdx, currentStep]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleReplayListening = (slow = false) => {
    if (replaysLeft <= 0 || !currentStep?.data?.audioText) return;
    setReplaysLeft((r) => r - 1);
    speakMandarin(currentStep.data.audioText, { slow });
  };

  const handleStartExam = () => {
    playSfx('tap');
    saveLastExamKeys(targetLevelInfo.level, examSession.questionKeys);
    setSecondsLeft(examSession.durationMinutes * 60);
    setPhase('running');
  };

  const handleAdvanceStep = () => {
    if (!currentStep) return;
    let earnedScore = 0;
    let summary = '';

    if (currentStep.section === 'listening' || currentStep.section === 'reading') {
      const chosen = currentStep.data.options.find((o) => o.id === selectedOptId);
      earnedScore = chosen?.correct ? 100 : 0;
      summary = `${currentStep.data.badge} — ${chosen?.correct ? 'Benar ✓' : 'Salah ✗'}`;
    } else if (currentStep.section === 'speaking') {
      earnedScore = speakingRes ? speakingRes.score : 0;
      summary = `Speaking "${currentStep.data.targetHanzi}" — ${earnedScore}%`;
    } else if (currentStep.section === 'writing') {
      earnedScore = writingRes ? writingRes.score : 0;
      summary = `Hanzi ${currentStep.data.targetHanzi} — ${earnedScore}%`;
    }

    const nextScores = [
      ...stepScores,
      { section: currentStep.section, score: earnedScore, summary }
    ];
    setStepScores(nextScores);
    playSfx('tap');

    if (stepIdx + 1 < examSteps.length) {
      setStepIdx((i) => i + 1);
    } else {
      const avg =
        nextScores.reduce((acc, s) => acc + s.score, 0) / Math.max(1, nextScores.length);
      if (avg >= (examSession.passingScore || 70)) {
        playSfx('fanfare');
        try {
          confetti({ particleCount: 95, spread: 78, origin: { y: 0.6 } });
        } catch {}
      } else {
        playSfx('wrong');
      }
      setPhase('result');
    }
  };

  // Ulangi ujian dengan SOAL & URUTAN BARU YANG DIACAK + ANTI-ULANG!
  const handleRestartExamFresh = () => {
    playSfx('tap');
    const prevKeys = Array.from(
      new Set([...loadLastExamKeys(targetLevelInfo.level), ...examSession.questionKeys])
    );
    const freshExam = generateAuthenticHskExam(targetLevelInfo.level, {
      mode: examMode,
      previousKeys: prevKeys
    });
    saveLastExamKeys(targetLevelInfo.level, freshExam.questionKeys);
    setExamSession(freshExam);
    setAttemptNum((a) => a + 1);
    setStepIdx(0);
    setStepScores([]);
    setSecondsLeft(freshExam.durationMinutes * 60);
    setPhase('running');
  };

  const calcReport = () => {
    const avgSection = (sec) => {
      const list = stepScores.filter((s) => s.section === sec);
      if (list.length === 0) return 0;
      return Math.round(list.reduce((a, b) => a + b.score, 0) / list.length);
    };
    const listenPct = avgSection('listening');
    const readPct = avgSection('reading');
    const speakPct = avgSection('speaking');
    const writePct = avgSection('writing');

    // Skala resmi HSK 300 poin (4 bagian x 75 poin = 300)
    const total300 = Math.round((listenPct + readPct + speakPct + writePct) * 0.75);
    const pct = Math.round((listenPct + readPct + speakPct + writePct) / 4);
    const passed = pct >= (examSession.passingScore || 70);
    return { listenPct, readPct, speakPct, writePct, total300, pct, passed };
  };

  return (
    <div className="exam-modal-backdrop">
      <div className="exam-modal-sheet">
        <header className="exam-header">
          <div className="exam-header-left">
            <span className="exam-chip">{targetLevelInfo.code}</span>
            <h3>{examSession.title}</h3>
          </div>

          <div className="exam-header-right">
            {phase === 'running' && (
              <span className={`exam-timer-pill ${secondsLeft < 90 ? 'urgent' : ''}`}>
                <Clock size={15} /> {formatTime(secondsLeft)}
              </span>
            )}
            <button type="button" className="exam-close-btn" onClick={onClose} aria-label="Tutup ujian">
              <X size={21} />
            </button>
          </div>
        </header>

        {/* === FASE 1: BRIEFING UJIAN RESMI HSK === */}
        {phase === 'intro' && (
          <div className="exam-intro-body">
            <div className="exam-hero-banner">
              <MascotImage
                src="./assets/dragon-brush.jpg"
                alt="Penguji Naga Longlong"
                className="exam-intro-dragon"
              />
              <div>
                <span className="intro-kicker">Format Tes HSK Resmi • Soal Selalu Acak</span>
                <h4>Ujian Kelulusan {targetLevelInfo.code}</h4>
                <p>
                  Setiap percobaan mengacak soal &amp; urutan baru khusus materi <strong>{targetLevelInfo.code}</strong>. Jika mengulang, paket soal otomatis berbeda!
                </p>
              </div>
            </div>

            {/* Pilihan Panjang Ujian */}
            <div className="exam-mode-toggle">
              <button
                type="button"
                className={`exam-mode-btn ${examMode === 'standard' ? 'active' : ''}`}
                onClick={() => handleSelectMode('standard')}
              >
                <strong>Standar HSK (20 Soal)</strong>
                <span>18 Menit • 4 Bagian Lengkap</span>
              </button>
              <button
                type="button"
                className={`exam-mode-btn ${examMode === 'full' ? 'active' : ''}`}
                onClick={() => handleSelectMode('full')}
              >
                <strong>Simulasi Penuh (30 Soal)</strong>
                <span>25 Menit • Ujian Intensif</span>
              </button>
            </div>

            <div className="exam-sections-preview">
              <div className="exam-sec-card">
                <div className="sec-icon listen"><Headphones size={20} /></div>
                <div>
                  <strong>1. 听力 • Pendengaran ({examSession.counts.listening} Soal Acak)</strong>
                  <span>Audio Mandarin murni tanpa teks Hanzi</span>
                </div>
              </div>
              <div className="exam-sec-card">
                <div className="sec-icon read"><BookOpen size={20} /></div>
                <div>
                  <strong>2. 阅读 • Membaca, Rumpang &amp; Nada ({examSession.counts.reading} Soal Acak)</strong>
                  <span>Kalimat rumpang HSK, kosakata &amp; tanda nada Pinyin</span>
                </div>
              </div>
              <div className="exam-sec-card">
                <div className="sec-icon speak"><Mic size={20} /></div>
                <div>
                  <strong>3. 口语 • Berbicara ({examSession.counts.speaking} Soal Acak)</strong>
                  <span>Deteksi langsung pelafalan &amp; nada 1–4</span>
                </div>
              </div>
              <div className="exam-sec-card">
                <div className="sec-icon write"><PenTool size={20} /></div>
                <div>
                  <strong>4. 书写 • Papan Gores Hanzi ({examSession.counts.writing} Soal Acak)</strong>
                  <span>Koreksi urutan langkah (笔顺) &amp; bentuk karakter</span>
                </div>
              </div>
            </div>

            <div className="exam-rules-strip">
              <span>🎲 Paket Soal: <strong>Acak #1</strong></span>
              <span>🎯 Syarat Lulus: <strong>Minimal 210 / 300 ({examSession.passingScore}%)</strong></span>
            </div>

            <button
              type="button"
              className="btn-3d btn-jade full-width"
              onClick={handleStartExam}
            >
              MULAI UJIAN {targetLevelInfo.code} SEKARANG
            </button>
          </div>
        )}

        {/* === FASE 2: PENGERJAAN 4 BAGIAN UJIAN HSK === */}
        {phase === 'running' && currentStep && (
          <div className="exam-running-body">
            <div className="exam-stepper-bar four-steps">
              <div className={`step-tab ${currentStep.section === 'listening' ? 'active' : ''}`}>
                <Headphones size={13} /> 1. 听力
              </div>
              <div className={`step-tab ${currentStep.section === 'reading' ? 'active' : ''}`}>
                <BookOpen size={13} /> 2. 阅读
              </div>
              <div className={`step-tab ${currentStep.section === 'speaking' ? 'active' : ''}`}>
                <Mic size={13} /> 3. 口语
              </div>
              <div className={`step-tab ${currentStep.section === 'writing' ? 'active' : ''}`}>
                <PenTool size={13} /> 4. 书写
              </div>
            </div>

            <div className="exam-progress-sub">
              <span><strong>{currentStep.sectionLabel}</strong> (Paket Acak #{attemptNum})</span>
              <span>Soal {stepIdx + 1} / {examSteps.length}</span>
            </div>

            {/* BAGIAN 1: PENDENGARAN */}
            {currentStep.section === 'listening' && (
              <div className="exam-question-box">
                <div className="hsk-audio-player-card">
                  <div className="audio-Controls-row">
                    <button
                      type="button"
                      className="btn-3d btn-jade"
                      disabled={replaysLeft <= 0}
                      onClick={() => handleReplayListening(false)}
                    >
                      <Volume2 size={20} /> Putar Audio ({replaysLeft}x)
                    </button>
                    <button
                      type="button"
                      className="btn-3d btn-cream"
                      disabled={replaysLeft <= 0}
                      onClick={() => handleReplayListening(true)}
                    >
                      <Turtle size={19} /> Lambat
                    </button>
                  </div>
                  <span className="audio-blind-note">
                    🔒 Transkrip Hanzi disembunyikan selama soal 听力 sesuai tes resmi HSK.
                  </span>
                </div>

                <h4 className="exam-q-title">{currentStep.data.prompt}</h4>

                <div className="mcq-options-list">
                  {currentStep.data.options.map((opt, idx) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`mcq-option-3d ${selectedOptId === opt.id ? 'selected' : ''}`}
                      onClick={() => {
                        playSfx('tap');
                        setSelectedOptId(opt.id);
                      }}
                    >
                      <span className="opt-letter">{String.fromCharCode(65 + idx)}</span>
                      <span className="opt-text">{opt.text}</span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className="btn-3d btn-jade full-width exam-next-btn"
                  disabled={!selectedOptId}
                  onClick={handleAdvanceStep}
                >
                  <span>SIMPAN &amp; SOAL BERIKUTNYA</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            )}

            {/* BAGIAN 2: MEMBACA, RUMPANG & NADA PINYIN (阅读) */}
            {currentStep.section === 'reading' && (
              <div className="exam-question-box">
                <span className="hanzi-badge-pill" style={{ alignSelf: 'flex-start' }}>
                  {currentStep.data.badge}
                </span>
                <h4 className="exam-q-title">{currentStep.data.prompt}</h4>

                {(currentStep.data.heroHanzi || currentStep.data.heroQuote || currentStep.data.heroSentence) && (
                  <div className="pq-hero-box">
                    {currentStep.data.heroHanzi && (
                      <div className="pq-hero-hanzi">{currentStep.data.heroHanzi}</div>
                    )}
                    {currentStep.data.heroQuote && (
                      <div className="pq-hero-quote">{currentStep.data.heroQuote}</div>
                    )}
                    {currentStep.data.heroSentence && (
                      <div className="pq-hero-sentence">{currentStep.data.heroSentence}</div>
                    )}
                    {currentStep.data.heroSub && (
                      <span className="pq-hero-sub">{currentStep.data.heroSub}</span>
                    )}
                  </div>
                )}

                <div className="mcq-options-list">
                  {currentStep.data.options.map((opt, idx) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`mcq-option-3d ${selectedOptId === opt.id ? 'selected' : ''}`}
                      onClick={() => {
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
                  ))}
                </div>

                <button
                  type="button"
                  className="btn-3d btn-jade full-width exam-next-btn"
                  disabled={!selectedOptId}
                  onClick={handleAdvanceStep}
                >
                  <span>SIMPAN &amp; SOAL BERIKUTNYA</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            )}

            {/* BAGIAN 3: SPEAKING (口语) */}
            {currentStep.section === 'speaking' && (
              <div className="exam-question-box">
                <SpeakingPanel
                  targetHanzi={currentStep.data.targetHanzi}
                  pinyin={currentStep.data.pinyin}
                  meaning={currentStep.data.meaning}
                  instruction={currentStep.data.prompt}
                  onEvaluated={(res) => setSpeakingRes(res)}
                />

                <button
                  type="button"
                  className="btn-3d btn-jade full-width exam-next-btn"
                  disabled={!speakingRes}
                  onClick={handleAdvanceStep}
                >
                  <span>SIMPAN NILAI SPEAKING &amp; LANJUT</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            )}

            {/* BAGIAN 4: WRITING HANZI (书写) */}
            {currentStep.section === 'writing' && (
              <div className="exam-question-box">
                <p className="exam-writing-lead">{currentStep.data.prompt}</p>
                <HanziBoard
                  targetHanzi={currentStep.data.targetHanzi}
                  pinyin={currentStep.data.pinyin}
                  meaning={currentStep.data.meaning}
                  context={currentStep.data.context}
                  strokesExpected={currentStep.data.strokesExpected}
                  examMode={true}
                  onEvaluated={(res) => setWritingRes(res)}
                />

                <button
                  type="button"
                  className="btn-3d btn-jade full-width exam-next-btn"
                  disabled={!writingRes}
                  onClick={handleAdvanceStep}
                >
                  <span>
                    {stepIdx + 1 === examSteps.length
                      ? 'SELESAIKAN UJIAN & LIHAT SERTIFIKAT'
                      : 'SIMPAN GORESAN & SOAL BERIKUTNYA'}
                  </span>
                  <ArrowRight size={18} />
                </button>
              </div>
            )}
          </div>
        )}

        {/* === FASE 3: LAPORAN SKOR HSK 4 BAGIAN === */}
        {phase === 'result' && (() => {
          const report = calcReport();
          return (
            <div className="exam-result-body">
              <div className={`exam-certificate-card ${report.passed ? 'passed' : 'failed'}`}>
                <MascotImage
                  src={report.passed ? './assets/dragon-cheer.jpg' : './assets/dragon-brush.jpg'}
                  alt="Hasil Ujian"
                  className="result-dragon-img"
                />
                <span className="cert-badge">
                  {report.passed ? '🎉 LULUS UJIAN RESMI HSK!' : '📚 BELUM MENCAPAI BATAS LULUS'}
                </span>
                <h2>{report.total300} <small>/ 300 Poin HSK</small></h2>
                <p>
                  {report.passed
                    ? `Selamat! Kamu lulus ${targetLevelInfo.code} (${report.pct}%) dan berhak membuka materi level ini!`
                    : `Skor rata-ratamu ${report.pct}% (syarat lulus ${examSession.passingScore}%). Klik "Ulangi Tes Acak Baru" untuk mendapat paket soal & urutan baru!`}
                </p>

                <div className="hsk-score-pillars four-pillars">
                  <div className="pillar-box">
                    <span>🎧 听力</span>
                    <strong>{report.listenPct}%</strong>
                  </div>
                  <div className="pillar-box">
                    <span>📖 阅读</span>
                    <strong>{report.readPct}%</strong>
                  </div>
                  <div className="pillar-box">
                    <span>🎙️ 口语</span>
                    <strong>{report.speakPct}%</strong>
                  </div>
                  <div className="pillar-box">
                    <span>🖌️ 书写</span>
                    <strong>{report.writePct}%</strong>
                  </div>
                </div>
              </div>

              <div className="exam-summary-list">
                <h4>Rincian {stepScores.length} Soal (Paket Acak #{attemptNum}):</h4>
                {stepScores.map((s, i) => (
                  <div key={i} className="summary-row-item">
                    <span>#{i + 1}</span>
                    <strong>{s.summary}</strong>
                  </div>
                ))}
              </div>

              <div className="exam-result-actions">
                {report.passed ? (
                  <button
                    type="button"
                    className="btn-3d btn-jade full-width"
                    onClick={() => onPassExam(targetLevelInfo.level, report)}
                  >
                    <ShieldCheck size={20} />
                    <span>BUKA {targetLevelInfo.code} &amp; KLAIM +150 XP</span>
                  </button>
                ) : (
                  <div className="retry-btn-pair">
                    <button type="button" className="btn-3d btn-jade" onClick={handleRestartExamFresh}>
                      <Shuffle size={17} /> Ulangi Tes (Soal Acak Baru)
                    </button>
                    <button type="button" className="btn-3d btn-cream" onClick={onClose}>
                      <RotateCcw size={16} /> Latihan Dulu
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
