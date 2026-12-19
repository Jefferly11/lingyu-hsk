import React, { useEffect, useRef, useState } from 'react';
import { Mic, Square, Volume2, Turtle, CheckCircle2, AlertCircle, RotateCcw } from 'lucide-react';
import {
  speakMandarin,
  playSfx,
  evaluatePronunciation,
  isSpeechRecognitionSupported
} from '../utils/speech';

export default function SpeakingPanel({
  targetHanzi,
  pinyin,
  meaning,
  instruction = 'Tekan mikrofon lalu ucapkan kalimat Mandarin ini — suara akan langsung terdeteksi otomatis:',
  onEvaluated
}) {
  const [isRecording, setIsRecording] = useState(false);
  const [micStatus, setMicStatus] = useState('idle'); // 'idle' | 'listening' | 'speaking'
  const [liveTranscript, setLiveTranscript] = useState('');
  const [livePreviewEval, setLivePreviewEval] = useState(null); // Sorotan karakter hijau real-time saat bicara
  const [evalResult, setEvalResult] = useState(null);
  const [micError, setMicError] = useState('');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const recognitionRef = useRef(null);
  const finishedRef = useRef(false);
  const latestTextRef = useRef('');
  const latestConfRef = useRef(null);
  const autoFinishTimerRef = useRef(null);

  const stopSession = () => {
    if (autoFinishTimerRef.current) {
      clearTimeout(autoFinishTimerRef.current);
      autoFinishTimerRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onend = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onresult = null;
        recognitionRef.current.stop();
      } catch {}
      recognitionRef.current = null;
    }
    setIsRecording(false);
    setMicStatus('idle');
  };

  useEffect(() => {
    stopSession();
    finishedRef.current = false;
    latestTextRef.current = '';
    latestConfRef.current = null;
    setLiveTranscript('');
    setLivePreviewEval(null);
    setEvalResult(null);
    setMicError('');
    return () => stopSession();
  }, [targetHanzi]);

  const commitFinalEvaluation = (spokenText, confidence) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    stopSession();

    const cleaned = (spokenText || '').trim();
    if (!cleaned) {
      setMicError(
        'Suara Mandarin belum terdengar jelas. Tekan tombol mikrofon lalu langsung ucapkan kalimatnya dengan lantang.'
      );
      return;
    }

    const res = evaluatePronunciation(targetHanzi, cleaned, {
      targetPinyin: pinyin,
      confidence
    });
    setLivePreviewEval(null);
    setEvalResult(res);
    playSfx(res.passed ? 'correct' : 'wrong');
    onEvaluated?.(res);
  };

  // Pilih transkrip terbaik dari hingga 3 alternatif ASR tanpa duplikasi agar penyebutan benar langsung terdeteksi seketika
  const extractBestTranscript = (results) => {
    let hasFinal = false;
    const altStreams = ['', '', ''];
    const altConfs = [null, null, null];

    for (let i = 0; i < results.length; i++) {
      const resObj = results[i];
      if (resObj.isFinal) hasFinal = true;
      for (let a = 0; a < 3; a++) {
        const cand = resObj[a] || resObj[0];
        if (cand?.transcript) {
          altStreams[a] += cand.transcript;
          if (typeof cand.confidence === 'number' && cand.confidence > 0) {
            altConfs[a] = cand.confidence;
          }
        }
      }
    }

    let bestText = altStreams[0].trim();
    let bestConf = altConfs[0];
    let bestScore = -1;

    for (let a = 0; a < 3; a++) {
      const candidate = altStreams[a].trim();
      if (!candidate) continue;
      const preview = evaluatePronunciation(targetHanzi, candidate, {
        targetPinyin: pinyin,
        confidence: altConfs[a]
      });
      if (preview.score > bestScore) {
        bestScore = preview.score;
        bestText = candidate;
        bestConf = altConfs[a];
      }
    }

    return { text: bestText, confidence: bestConf, hasFinal };
  };

  const handleStartOrStop = () => {
    // Jika sedang merekam dan pengguna menekan tombol Stop manual -> langsung nilai sekarang
    if (isRecording) {
      commitFinalEvaluation(latestTextRef.current, latestConfRef.current);
      return;
    }

    // Hentikan audio TTS sebelum menyalakan mikrofon agar tidak bentrok di HP
    try {
      window.speechSynthesis?.cancel();
      setIsPlayingAudio(false);
    } catch {}

    if (!isSpeechRecognitionSupported()) {
      setMicError(
        'Browser ini belum mendukung deteksi suara Mandarin (Web Speech API). Gunakan Google Chrome atau Microsoft Edge.'
      );
      return;
    }

    setMicError('');
    setEvalResult(null);
    setLivePreviewEval(null);
    setLiveTranscript('');
    latestTextRef.current = '';
    latestConfRef.current = null;
    finishedRef.current = false;

    try {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      const rec = new SpeechRec();
      rec.lang = 'zh-CN';
      // continuous = false adalah mode paling stabil di Chrome Android, iOS & Desktop: langsung mendeteksi 1 kalimat utuh tanpa duplikasi!
      rec.continuous = false;
      rec.interimResults = true;
      rec.maxAlternatives = 3;

      rec.onstart = () => {
        setIsRecording(true);
        setMicStatus('listening');
      };

      rec.onspeechstart = () => {
        setMicStatus('speaking');
      };

      rec.onresult = (event) => {
        if (finishedRef.current) return;
        setMicStatus('speaking');

        const { text, confidence, hasFinal } = extractBestTranscript(event.results);
        if (!text) return;

        latestTextRef.current = text;
        if (confidence !== null) latestConfRef.current = confidence;
        setLiveTranscript(text);

        // Evaluasi real-time untuk langsung menyorot karakter hijau saat pengguna sedang berbicara!
        const liveEval = evaluatePronunciation(targetHanzi, text, {
          targetPinyin: pinyin,
          confidence
        });
        setLivePreviewEval(liveEval);

        // Jika sudah cocok penuh (LULUS), langsung selesai & tampilkan hasil seketika!
        if (liveEval.passed) {
          commitFinalEvaluation(text, confidence);
          return;
        }

        // Jika mesin suara sudah menandai akhir kalimat (isFinal), langsung nilai!
        if (hasFinal) {
          commitFinalEvaluation(text, confidence);
          return;
        }

        // Pengaman bila interim berhenti berbicara selama 1.4 detik -> langsung nilai otomatis
        if (autoFinishTimerRef.current) clearTimeout(autoFinishTimerRef.current);
        autoFinishTimerRef.current = setTimeout(() => {
          if (!finishedRef.current && latestTextRef.current) {
            commitFinalEvaluation(latestTextRef.current, latestConfRef.current);
          }
        }, 1400);
      };

      rec.onerror = (err) => {
        if (finishedRef.current) return;
        stopSession();
        if (err.error === 'not-allowed' || err.error === 'service-not-allowed') {
          setMicError(
            'Izin mikrofon ditolak browser. Ketuk ikon gembok/setelan di bilah alamat, izinkan Mikrofon, lalu coba lagi.'
          );
        } else if (err.error === 'no-speech') {
          setMicError(
            'Tidak terdengar suara. Ketuk tombol mikrofon lalu langsung ucapkan kalimat Mandarinnya tanpa menunggu lama.'
          );
        } else if (err.error === 'audio-capture') {
          setMicError('Mikrofon tidak terdeteksi atau sedang digunakan aplikasi lain.');
        } else if (err.error === 'network') {
          setMicError('Deteksi suara Mandarin membutuhkan koneksi internet aktif.');
        } else {
          setMicError(`Gagal menangkap suara (${err.error}). Silakan coba lagi.`);
        }
      };

      rec.onend = () => {
        if (!finishedRef.current) {
          commitFinalEvaluation(latestTextRef.current, latestConfRef.current);
        }
      };

      recognitionRef.current = rec;
      rec.start();
    } catch {
      stopSession();
      setMicError('Gagal membuka mikrofon. Pastikan izin mikrofon aktif di browser.');
    }
  };

  const handlePlaySample = (slow = false) => {
    if (isRecording) stopSession();
    setIsPlayingAudio(true);
    speakMandarin(targetHanzi, {
      slow,
      onEnd: () => setIsPlayingAudio(false)
    });
  };

  const activeFeedbackCards = evalResult?.charFeedback || livePreviewEval?.charFeedback || null;

  return (
    <div className="speaking-panel">
      <div className="speaking-prompt-card">
        <div className="speaking-head-badges">
          <span className="speaking-tag">🎙️ Deteksi Pelafalan &amp; Nada Otomatis (口语)</span>
          <span className="strict-pass-badge">Minimal Akurasi 85%</span>
        </div>
        <p className="speaking-instruction">{instruction}</p>

        <div className="speaking-target-box">
          {activeFeedbackCards ? (
            <div className="char-tone-cards-row">
              {activeFeedbackCards.map((item, idx) => (
                <div
                  key={idx}
                  className={`char-tone-box status-${isRecording && !item.matched ? 'pending' : item.status}`}
                >
                  <span className="ct-hanzi">{item.char}</span>
                  <span className="ct-pinyin">{item.pinyin}</span>
                  <span className="ct-badge">
                    {item.matched
                      ? '✓ Tepat'
                      : isRecording
                        ? '...'
                        : item.status === 'wrong_tone'
                          ? '✗ Nada'
                          : '✗ Salah'}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="speaking-hanzi-line">{targetHanzi}</div>
              <div className="speaking-pinyin-line">{pinyin}</div>
            </>
          )}

          <div className="speaking-meaning-line">“{meaning}”</div>

          <div className="speaking-audio-row">
            <button
              type="button"
              className={`audio-pill-btn ${isPlayingAudio ? 'playing' : ''}`}
              onClick={() => handlePlaySample(false)}
            >
              <Volume2 size={17} /> Contoh Standar
            </button>
            <button
              type="button"
              className="audio-pill-btn slow"
              onClick={() => handlePlaySample(true)}
            >
              <Turtle size={17} /> Lambat (0.6x)
            </button>
          </div>
        </div>
      </div>

      <div className="mic-stage">
        {isRecording && (
          <div className={`mic-live-status ${micStatus === 'speaking' ? 'detecting' : ''}`}>
            <div className="css-wave-bars" aria-hidden="true">
              <span /><span /><span /><span /><span /><span />
            </div>
            <span className="mic-status-text">
              {micStatus === 'speaking'
                ? '🗣️ Suara terdeteksi langsung! Selesaikan kalimatnya...'
                : '🎤 Silakan langsung bicara sekarang...'}
            </span>
          </div>
        )}

        <button
          type="button"
          className={`mic-3d-btn ${isRecording ? 'recording' : ''}`}
          onClick={handleStartOrStop}
        >
          {isRecording ? <Square size={24} /> : <Mic size={26} />}
          <span>
            {isRecording
              ? 'Mendengarkan... (Ketuk untuk Stop)'
              : evalResult
                ? 'Ucapkan Ulang'
                : 'Tekan & Langsung Bicara'}
          </span>
        </button>

        {liveTranscript && (
          <div className="live-transcript-pill">
            Terdeteksi: <strong>“{liveTranscript}”</strong>
          </div>
        )}
      </div>

      {micError && (
        <div className="mic-warning-box">
          <AlertCircle size={18} />
          <div>
            <p>{micError}</p>
          </div>
        </div>
      )}

      {evalResult && (
        <div className={`speaking-eval-banner ${evalResult.passed ? 'pass' : 'retry'}`}>
          <div className="sp-eval-top">
            <span className="sp-verdict">
              {evalResult.passed ? (
                <>
                  <CheckCircle2 size={18} /> Pelafalan &amp; Nada Lulus!
                </>
              ) : (
                <>
                  <AlertCircle size={18} /> Pelafalan / Nada Belum Sesuai
                </>
              )}
            </span>
            <span className="sp-score">Skor: {evalResult.score}%</span>
          </div>
          <p>{evalResult.feedback}</p>

          {evalResult.diagnostics && evalResult.diagnostics.length > 0 && (
            <ul className="sp-diagnostics-list">
              {evalResult.diagnostics.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          )}

          {!evalResult.passed && (
            <button
              type="button"
              className="mini-outline-btn"
              style={{ marginTop: 8 }}
              onClick={handleStartOrStop}
            >
              <RotateCcw size={14} /> Coba Ucapkan Lagi
            </button>
          )}
        </div>
      )}
    </div>
  );
}
