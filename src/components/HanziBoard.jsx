import React, { useEffect, useRef, useState, useCallback } from 'react';
import HanziWriter from 'hanzi-writer';
import { Undo2, Trash2, Eye, EyeOff, Play, Volume2, Sparkles, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { evaluateHanziDrawing, evaluateSingleStepAgainstMedians, convertMedianToNorm } from '../utils/hanziGrader';
import { speakMandarin, playSfx } from '../utils/speech';
import MascotImage from './MascotImage';

const charDataCache = new Map();

export default function HanziBoard({
  targetHanzi = '茶',
  pinyin = 'chá',
  meaning = 'teh',
  strokesExpected = null,
  radical = '',
  tip = '',
  context = '',
  examMode = false,
  onEvaluated = null,
  compact = false
}) {
  const canvasRef = useRef(null);
  const animContainerRef = useRef(null);
  const writerInstanceRef = useRef(null);

  const [strokes, setStrokes] = useState([]);
  const currentStrokeRef = useRef(null);
  const isDrawingRef = useRef(false);

  const [charData, setCharData] = useState(() => charDataCache.get(targetHanzi) || null);
  const [showGhost, setShowGhost] = useState(!examMode);
  const [usedHintEver, setUsedHintEver] = useState(false);
  const [isAnimatingDemo, setIsAnimatingDemo] = useState(false);
  const [detectedStrokeCount, setDetectedStrokeCount] = useState(strokesExpected);
  const [liveStepHint, setLiveStepHint] = useState(null); // Umpan balik instan tiap selesai 1 tarikan
  const [evaluation, setEvaluation] = useState(null);
  const [showOverlay, setShowOverlay] = useState(true);

  useEffect(() => {
    setStrokes([]);
    currentStrokeRef.current = null;
    isDrawingRef.current = false;
    setEvaluation(null);
    setLiveStepHint(null);
    setShowOverlay(true);
    setShowGhost(!examMode);
    setUsedHintEver(false);
    setIsAnimatingDemo(false);
    setDetectedStrokeCount(strokesExpected);

    let active = true;
    if (charDataCache.has(targetHanzi)) {
      const cached = charDataCache.get(targetHanzi);
      setCharData(cached);
      if (cached?.strokes) setDetectedStrokeCount(cached.strokes.length);
    } else {
      setCharData(null);
      HanziWriter.loadCharacterData(targetHanzi)
        .then((loaded) => {
          if (!active || !loaded) return;
          charDataCache.set(targetHanzi, loaded);
          setCharData(loaded);
          if (Array.isArray(loaded.strokes)) {
            setDetectedStrokeCount(loaded.strokes.length);
          }
        })
        .catch(() => {});
    }

    return () => {
      active = false;
    };
  }, [targetHanzi, examMode, strokesExpected]);

  const redrawCanvas = useCallback(
    (allStrokes, activeStroke = null) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const dpr = window.devicePixelRatio || 1;
      const cssSize = canvas.clientWidth || 280;

      if (canvas.width !== Math.round(cssSize * dpr) || canvas.height !== Math.round(cssSize * dpr)) {
        canvas.width = Math.round(cssSize * dpr);
        canvas.height = Math.round(cssSize * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, cssSize, cssSize);

      // Gambar bayangan tipis dengan Path2D resmi HanziWriter (agar 100% presisi dengan urutan langkah!)
      if (showGhost && !(evaluation && showOverlay)) {
        if (charData && Array.isArray(charData.strokes)) {
          const pad = cssSize * 0.065;
          const scale = (cssSize - 2 * pad) / 1024;
          ctx.save();
          ctx.translate(pad, pad + 900 * scale);
          ctx.scale(scale, -scale);
          ctx.fillStyle = 'rgba(25, 78, 62, 0.14)';
          charData.strokes.forEach((svgPath) => {
            try {
              const p2d = new Path2D(svgPath);
              ctx.fill(p2d);
            } catch {}
          });
          ctx.restore();
        } else {
          ctx.save();
          ctx.fillStyle = 'rgba(25, 78, 62, 0.13)';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = `700 ${Math.round(cssSize * 0.76)}px "Noto Serif SC", "KaiTi", "STKaiti", "Noto Sans SC", serif`;
          ctx.fillText(targetHanzi, cssSize / 2, cssSize * 0.52);
          ctx.restore();
        }
      }

      if (evaluation && showOverlay) {
        ctx.restore();
        return;
      }

      const drawSingleStroke = (pts, isCurrent = false) => {
        if (!pts || pts.length === 0) return;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (pts.length === 1) {
          ctx.fillStyle = '#142923';
          ctx.beginPath();
          ctx.arc(pts[0].x * cssSize, pts[0].y * cssSize, cssSize * 0.025, 0, Math.PI * 2);
          ctx.fill();
          return;
        }

        for (let i = 1; i < pts.length; i++) {
          const p0 = pts[i - 1];
          const p1 = pts[i];
          const dist = Math.hypot(p1.x - p0.x, p1.y - p0.y);
          const taper = i > pts.length - 4 ? 0.82 : 1;
          const speedFactor = Math.max(0.72, Math.min(1.18, 1.12 - dist * 4.5));
          ctx.lineWidth = Math.max(7, cssSize * 0.048 * speedFactor * taper);
          ctx.strokeStyle = isCurrent ? '#0F3D2E' : '#142923';

          ctx.beginPath();
          ctx.moveTo(p0.x * cssSize, p0.y * cssSize);
          ctx.lineTo(p1.x * cssSize, p1.y * cssSize);
          ctx.stroke();
        }
      };

      allStrokes.forEach((s) => drawSingleStroke(s, false));
      if (activeStroke) drawSingleStroke(activeStroke, true);

      // Tampilkan nomor kecil urutan langkah pada awal tiap goresan pengguna
      allStrokes.forEach((s, idx) => {
        if (!s || s.length === 0) return;
        const bx = Math.max(12, Math.min(cssSize - 12, s[0].x * cssSize));
        const by = Math.max(12, Math.min(cssSize - 12, s[0].y * cssSize));
        ctx.beginPath();
        ctx.arc(bx, by, 9, 0, Math.PI * 2);
        ctx.fillStyle = '#1B6B50';
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = '#FFFDF7';
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '800 10px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(idx + 1), bx, by + 0.5);
      });

      ctx.restore();
    },
    [showGhost, targetHanzi, charData, evaluation, showOverlay]
  );

  useEffect(() => {
    redrawCanvas(strokes, null);
  }, [strokes, redrawCanvas]);

  useEffect(() => {
    const onResize = () => redrawCanvas(strokes, null);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [strokes, redrawCanvas]);

  const getNormalizedPoint = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0.5, y: 0.5 };
    const rect = canvas.getBoundingClientRect();
    const clientX = e.clientX ?? (e.touches && e.touches[0]?.clientX) ?? 0;
    const clientY = e.clientY ?? (e.touches && e.touches[0]?.clientY) ?? 0;
    return {
      x: Math.max(0.01, Math.min(0.99, (clientX - rect.left) / rect.width)),
      y: Math.max(0.01, Math.min(0.99, (clientY - rect.top) / rect.height))
    };
  };

  const handlePointerDown = (e) => {
    if (isAnimatingDemo) return;
    if (evaluation && showOverlay) {
      setShowOverlay(false);
    }
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    isDrawingRef.current = true;
    const pt = getNormalizedPoint(e);
    currentStrokeRef.current = [pt];
    redrawCanvas(strokes, currentStrokeRef.current);
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || !currentStrokeRef.current) return;
    e.preventDefault();
    const pt = getNormalizedPoint(e);
    const prev = currentStrokeRef.current[currentStrokeRef.current.length - 1];
    if (Math.hypot(pt.x - prev.x, pt.y - prev.y) > 0.006) {
      currentStrokeRef.current.push(pt);
      redrawCanvas(strokes, currentStrokeRef.current);
    }
  };

  const handlePointerUp = (e) => {
    if (!isDrawingRef.current) return;
    e.preventDefault();
    isDrawingRef.current = false;
    const finished = currentStrokeRef.current;
    currentStrokeRef.current = null;
    if (finished && finished.length > 0) {
      const nextStrokes = [...strokes, finished];
      setStrokes(nextStrokes);
      if (evaluation) setEvaluation(null);

      // Cek langkah real-time pada mode latihan agar pengguna langsung tahu bila langkahnya salah urutan/arah!
      if (!examMode && charData?.medians) {
        const refNorm = charData.medians.map((m) => convertMedianToNorm(m, 0.065));
        const stepCheck = evaluateSingleStepAgainstMedians(nextStrokes, nextStrokes.length - 1, refNorm);
        setLiveStepHint(stepCheck);
        playSfx(stepCheck.ok ? 'tap' : 'wrong');
      } else {
        playSfx('tap');
      }
    }
  };

  const handleUndo = () => {
    if (strokes.length === 0) return;
    playSfx('tap');
    setEvaluation(null);
    setLiveStepHint(null);
    setStrokes((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    playSfx('tap');
    setEvaluation(null);
    setLiveStepHint(null);
    setStrokes([]);
  };

  const handleToggleGhost = () => {
    playSfx('tap');
    if (!showGhost && examMode) {
      setUsedHintEver(true);
    }
    setShowGhost((prev) => !prev);
  };

  const handlePlayStrokeDemo = () => {
    if (!animContainerRef.current) return;
    playSfx('tap');
    setIsAnimatingDemo(true);
    animContainerRef.current.innerHTML = '';
    const size = animContainerRef.current.clientWidth || 260;

    try {
      const writer = HanziWriter.create(animContainerRef.current, targetHanzi, {
        width: size,
        height: size,
        padding: Math.round(size * 0.065),
        strokeAnimationSpeed: 1.05,
        delayBetweenStrokes: 260,
        strokeColor: '#167956',
        radicalColor: '#E06526',
        outlineColor: 'rgba(22, 121, 86, 0.16)',
        showOutline: true
      });
      writerInstanceRef.current = writer;
      writer.animateCharacter({
        onComplete: () => {
          setTimeout(() => {
            setIsAnimatingDemo(false);
          }, 900);
        }
      });
    } catch {
      setIsAnimatingDemo(false);
    }
  };

  const handleGradeDrawing = async () => {
    let activeCharData = charData;
    if (!activeCharData) {
      try {
        activeCharData = await HanziWriter.loadCharacterData(targetHanzi);
        if (activeCharData) {
          charDataCache.set(targetHanzi, activeCharData);
          setCharData(activeCharData);
        }
      } catch {}
    }

    const result = evaluateHanziDrawing({
      targetHanzi,
      strokes,
      charData: activeCharData,
      expectedStrokes: detectedStrokeCount,
      usedHint: examMode && usedHintEver
    });
    setEvaluation(result);
    setLiveStepHint(null);
    setShowOverlay(true);
    playSfx(result.passed ? 'correct' : 'wrong');
    onEvaluated?.(result);
  };

  return (
    <div className={`hanzi-board-wrapper ${compact ? 'compact' : ''}`}>
      <div className="hanzi-board-info">
        <div className="hanzi-target-meta">
          <div className="hanzi-badge-pill">
            {examMode ? '📝 Ujian Urutan & Goresan Hanzi' : '🖌️ Papan Gores & Urutan Langkah (笔顺)'}
          </div>
          <div className="hanzi-meaning-row">
            <span className="hanzi-pinyin-big">{pinyin}</span>
            <span className="hanzi-dot">•</span>
            <span className="hanzi-indo-big">“{meaning}”</span>
            <button
              type="button"
              className="audio-mini-btn"
              onClick={() => speakMandarin(targetHanzi)}
              title="Dengarkan pelafalan"
            >
              <Volume2 size={17} />
            </button>
          </div>
          {context && <div className="hanzi-context-chip">Konteks: {context}</div>}
          {!examMode && (
            <div className="hanzi-radical-chip">
              {radical ? <>Radikal: <strong>{radical}</strong> • </> : null}
              Wajib tepat <strong>{detectedStrokeCount || '?'} langkah berurutan</strong>
            </div>
          )}
        </div>

        {!examMode && (
          <div className="hanzi-sample-card" title="Karakter Referensi">
            <span className="hanzi-sample-glyph">{targetHanzi}</span>
            <span className="hanzi-sample-caption">Contoh</span>
          </div>
        )}
      </div>

      <div className="mizige-stage">
        <div className="mizige-frame">
          <svg className="mizige-grid-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
            <rect x="1.5" y="1.5" width="97" height="97" rx="4" fill="none" stroke="#D97C6C" strokeWidth="1.2" strokeOpacity="0.5" />
            <line x1="50" y1="0" x2="50" y2="100" stroke="#D97C6C" strokeWidth="0.8" strokeDasharray="3,3" strokeOpacity="0.55" />
            <line x1="0" y1="50" x2="100" y2="50" stroke="#D97C6C" strokeWidth="0.8" strokeDasharray="3,3" strokeOpacity="0.55" />
            <line x1="0" y1="0" x2="100" y2="100" stroke="#D97C6C" strokeWidth="0.65" strokeDasharray="3,4" strokeOpacity="0.38" />
            <line x1="100" y1="0" x2="0" y2="100" stroke="#D97C6C" strokeWidth="0.65" strokeDasharray="3,4" strokeOpacity="0.38" />
          </svg>

          <canvas
            ref={canvasRef}
            className="mizige-canvas"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          />

          {evaluation && showOverlay && evaluation.overlayDataUrl && (
            <div className="mizige-overlay-layer" onClick={() => setShowOverlay(false)} title="Klik untuk memperbaiki goresan">
              <img src={evaluation.overlayDataUrl} alt="Hasil koreksi langkah goresan" />
              <div className="overlay-legend">
                <span className="legend-dot green" /> Langkah Tepat
                <span className="legend-dot red" /> Salah Urutan/Arah
              </div>
            </div>
          )}

          <div
            ref={animContainerRef}
            className={`mizige-anim-layer ${isAnimatingDemo ? 'visible' : ''}`}
            onClick={() => setIsAnimatingDemo(false)}
          />

          <div className="stroke-counter-pill">
            Langkah: <strong>{strokes.length}</strong>
            {detectedStrokeCount ? ` / ${detectedStrokeCount}` : ''}
          </div>

          {strokes.length === 0 && !isAnimatingDemo && (
            <div className="mizige-placeholder-hint">
              Goreskan sesuai urutan langkah 1 → {detectedStrokeCount || '...'} ✍️
            </div>
          )}
        </div>

        {/* Notifikasi Instan Langkah Terakhir (Mode Latihan) */}
        {!examMode && liveStepHint && !evaluation && (
          <div className={`live-step-toast ${liveStepHint.ok ? 'step-ok' : 'step-bad'}`}>
            <span>{liveStepHint.ok ? '✅' : '⚠️'} {liveStepHint.reason}</span>
            {!liveStepHint.ok && (
              <button type="button" className="step-undo-inline" onClick={handleUndo}>
                Undo Langkah #{liveStepHint.stepNum}
              </button>
            )}
          </div>
        )}

        <div className="mizige-toolbar">
          <button
            type="button"
            className="board-tool-btn"
            onClick={handleUndo}
            disabled={strokes.length === 0 || isAnimatingDemo}
          >
            <Undo2 size={16} />
            <span>Undo</span>
          </button>

          <button
            type="button"
            className="board-tool-btn"
            onClick={handleClear}
            disabled={strokes.length === 0 || isAnimatingDemo}
          >
            <Trash2 size={16} />
            <span>Bersihkan</span>
          </button>

          <button
            type="button"
            className={`board-tool-btn ${showGhost ? 'active' : ''}`}
            onClick={handleToggleGhost}
          >
            {showGhost ? <Eye size={16} /> : <EyeOff size={16} />}
            <span>{examMode ? 'Bayangan (-8%)' : 'Bayangan'}</span>
          </button>

          {!examMode && (
            <button
              type="button"
              className={`board-tool-btn accent ${isAnimatingDemo ? 'active' : ''}`}
              onClick={handlePlayStrokeDemo}
            >
              <Play size={16} />
              <span>Urutan Goresan</span>
            </button>
          )}
        </div>
      </div>

      {!examMode && tip && !evaluation && !liveStepHint && (
        <div className="hanzi-tip-banner">
          <span>💡 <strong>Aturan Langkah:</strong> {tip}</span>
        </div>
      )}

      <div className="hanzi-grade-actions">
        <button
          type="button"
          className="btn-3d btn-jade full-width"
          onClick={handleGradeDrawing}
        >
          <Sparkles size={19} />
          <span>KOREKSI LANGKAH &amp; BENTUK</span>
        </button>
      </div>

      {evaluation && (
        <div className={`hanzi-eval-card ${evaluation.passed ? 'passed' : 'failed'}`}>
          <div className="eval-header">
            <MascotImage
              src="./assets/dragon-brush.jpg"
              alt="Longlong Kaligrafer"
              className="eval-mascot-img"
            />
            <div className="eval-title-group">
              <div className="eval-badge-row">
                {evaluation.passed ? (
                  <span className="verdict-pill pass">
                    <CheckCircle2 size={15} /> BENAR • LULUS
                  </span>
                ) : (
                  <span className="verdict-pill fail">
                    <XCircle size={15} /> SALAH • ULANGI LANGKAH
                  </span>
                )}
                <span className="score-pill">Skor: {evaluation.score}%</span>
              </div>
              <h4>{evaluation.verdictTitle}</h4>
              <p>{evaluation.feedback}</p>
            </div>
          </div>

          <div className="eval-metrics-grid three-cols">
            <div className="eval-metric-box">
              <span className="m-label">Urutan Langkah</span>
              <div className="m-bar-track">
                <div className="m-bar-fill" style={{ width: `${evaluation.orderPct ?? 0}%` }} />
              </div>
              <span className="m-val">{evaluation.orderPct ?? 0}%</span>
            </div>
            <div className="eval-metric-box">
              <span className="m-label">Ketepatan Arah</span>
              <div className="m-bar-track">
                <div className="m-bar-fill" style={{ width: `${evaluation.precisionPct}%` }} />
              </div>
              <span className="m-val">{evaluation.precisionPct}%</span>
            </div>
            <div className="eval-metric-box">
              <span className="m-label">Jumlah Langkah</span>
              <div className="m-bar-track">
                <div className="m-bar-fill" style={{ width: `${evaluation.recallPct}%` }} />
              </div>
              <span className="m-val">
                {evaluation.strokeCountUser}/{evaluation.expectedStrokes || '?'}
              </span>
            </div>
          </div>

          {evaluation.tips && evaluation.tips.length > 0 && (
            <ul className="eval-tips-list">
              {evaluation.tips.map((t, idx) => (
                <li key={idx}>{t}</li>
              ))}
            </ul>
          )}

          <div className="eval-footer-btns">
            <button type="button" className="mini-outline-btn" onClick={handleClear}>
              <RotateCcw size={14} /> Tulis Ulang dari Langkah 1
            </button>
            {!examMode && (
              <button type="button" className="mini-outline-btn" onClick={handlePlayStrokeDemo}>
                <Play size={14} /> Lihat Contoh Urutan Resmi
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
