// Mesin Evaluasi & Koreksi Goresan Hanzi Ketat:
// 1. Validasi Jumlah Langkah (Goresan) Eksak
// 2. Validasi Urutan Langkah Demi Langkah (笔顺 Bǐshùn: Langkah ke-1 s/d ke-N)
// 3. Validasi Arah Tarikan Goresan (Kiri->Kanan, Atas->Bawah, tidak boleh terbalik)
// 4. Validasi Posisi, Panjang & Bentuk Kurva tiap Goresan (Medians HanziWriter + Fallback EDT)

const INF = 1e9;

// Konversi koordinat median makemeahanzi/hanzi-writer ([0..1024], [-124..900]) ke kanvas normalisasi [0..1]
export function convertMedianToNorm(medianPts, paddingRatio = 0.065) {
  const eff = 1 - 2 * paddingRatio;
  return medianPts.map(([mx, my]) => ({
    x: paddingRatio + eff * (mx / 1024),
    y: paddingRatio + eff * ((900 - my) / 1024)
  }));
}

// Hitung panjang polilin
function polylineLength(pts) {
  if (!pts || pts.length < 2) return 0;
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  }
  return total;
}

// Resample polilin menjadi N titik berjarak seragam untuk perbandingan vektor presisi
function resamplePolyline(pts, numPoints = 24) {
  if (!pts || pts.length === 0) {
    return Array.from({ length: numPoints }, () => ({ x: 0.5, y: 0.5 }));
  }
  if (pts.length === 1) {
    return Array.from({ length: numPoints }, () => ({ x: pts[0].x, y: pts[0].y }));
  }
  const totalLen = polylineLength(pts);
  if (totalLen < 1e-6) {
    return Array.from({ length: numPoints }, () => ({ x: pts[0].x, y: pts[0].y }));
  }

  const step = totalLen / (numPoints - 1);
  const out = [{ x: pts[0].x, y: pts[0].y }];
  let accum = 0;
  let curr = { x: pts[0].x, y: pts[0].y };
  let idx = 1;

  while (idx < pts.length && out.length < numPoints) {
    const next = pts[idx];
    const segLen = Math.hypot(next.x - curr.x, next.y - curr.y);
    if (accum + segLen >= step) {
      const t = (step - accum) / Math.max(segLen, 1e-9);
      const nx = curr.x + t * (next.x - curr.x);
      const ny = curr.y + t * (next.y - curr.y);
      out.push({ x: nx, y: ny });
      curr = { x: nx, y: ny };
      accum = 0;
    } else {
      accum += segLen;
      curr = next;
      idx++;
    }
  }
  while (out.length < numPoints) {
    out.push({ x: pts[pts.length - 1].x, y: pts[pts.length - 1].y });
  }
  return out;
}

function pointwiseAvgDist(curveA, curveB) {
  let sum = 0;
  const n = Math.min(curveA.length, curveB.length);
  for (let i = 0; i < n; i++) {
    sum += Math.hypot(curveA[i].x - curveB[i].x, curveA[i].y - curveB[i].y);
  }
  return sum / Math.max(1, n);
}

// Kemiripan arah segmen kurva (Cosine Similarity rata-rata)
function curveDirectionCosine(curveA, curveB) {
  const n = Math.min(curveA.length, curveB.length);
  let dotSum = 0;
  let validCount = 0;

  for (let i = 1; i < n; i++) {
    const ax = curveA[i].x - curveA[i - 1].x;
    const ay = curveA[i].y - curveA[i - 1].y;
    const bx = curveB[i].x - curveB[i - 1].x;
    const by = curveB[i].y - curveB[i - 1].y;
    const la = Math.hypot(ax, ay);
    const lb = Math.hypot(bx, by);
    if (la > 1e-5 && lb > 1e-5) {
      dotSum += (ax * bx + ay * by) / (la * lb);
      validCount++;
    }
  }
  if (validCount === 0) return 0;
  return dotSum / validCount;
}

// Normalisasi bentuk kurva (pusat 0,0 & skala satuan) untuk mengecek kecocokan lekukan goresan
function shapeDistanceNormalized(curveA, curveB) {
  const norm = (c) => {
    let cx = 0, cy = 0;
    c.forEach((p) => { cx += p.x; cy += p.y; });
    cx /= c.length;
    cy /= c.length;
    const len = Math.max(0.04, polylineLength(c));
    return c.map((p) => ({ x: (p.x - cx) / len, y: (p.y - cy) / len }));
  };
  return pointwiseAvgDist(norm(curveA), norm(curveB));
}

// Nama arah goresan dalam Bahasa Indonesia untuk umpan balik edukatif
function describeStrokeType(refCurve) {
  const start = refCurve[0];
  const end = refCurve[refCurve.length - 1];
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const len = polylineLength(refCurve);
  const chord = Math.hypot(dx, dy);

  if (len < 0.13) return 'titik pendek (点 diǎn)';
  if (chord < len * 0.68) return 'goresan tekuk/kait (折/钩 zhé/gōu)';
  if (Math.abs(dx) > Math.abs(dy) * 2.2 && dx > 0) return 'garis mendatar kiri ke kanan (横 héng)';
  if (Math.abs(dy) > Math.abs(dx) * 2.2 && dy > 0) return 'garis tegak atas ke bawah (竖 shù)';
  if (dx < -0.05 && dy > 0.05) return 'sapuan miring kiri bawah (撇 piě)';
  if (dx > 0.05 && dy > 0.05) return 'sapuan miring kanan bawah (捺 nà)';
  if (dx > 0.04 && dy < -0.04) return 'angkat miring kanan atas (提 tí)';
  return 'goresan karakter';
}

// Penyelarasan ringan kotak pembatas keseluruhan karakter (agar tulisan tangan yang sedikit lebih kecil/bergeser tetap dinilai adil tanpa mengubah urutan relatif antar goresan!)
function alignUserStrokesGently(userStrokes, refMediansNorm) {
  let uMinX = 1, uMinY = 1, uMaxX = 0, uMaxY = 0;
  userStrokes.forEach((s) =>
    s.forEach((p) => {
      if (p.x < uMinX) uMinX = p.x;
      if (p.y < uMinY) uMinY = p.y;
      if (p.x > uMaxX) uMaxX = p.x;
      if (p.y > uMaxY) uMaxY = p.y;
    })
  );

  let rMinX = 1, rMinY = 1, rMaxX = 0, rMaxY = 0;
  refMediansNorm.forEach((s) =>
    s.forEach((p) => {
      if (p.x < rMinX) rMinX = p.x;
      if (p.y < rMinY) rMinY = p.y;
      if (p.x > rMaxX) rMaxX = p.x;
      if (p.y > rMaxY) rMaxY = p.y;
    })
  );

  const uw = uMaxX - uMinX;
  const uh = uMaxY - uMinY;
  const rw = rMaxX - rMinX;
  const rh = rMaxY - rMinY;

  if (uw < 0.12 && uh < 0.12) return userStrokes;

  // Hanya selaraskan bila karakter memiliki lebih dari 1 goresan dan proporsinya wajar
  if (refMediansNorm.length >= 2 && uw > 0.15 && uh > 0.15) {
    const scale = Math.max(0.78, Math.min(1.28, ((rw / Math.max(0.15, uw)) + (rh / Math.max(0.15, uh))) * 0.5));
    const uCx = (uMinX + uMaxX) * 0.5;
    const uCy = (uMinY + uMaxY) * 0.5;
    const rCx = (rMinX + rMaxX) * 0.5;
    const rCy = (rMinY + rMaxY) * 0.5;
    // Campuran lembut 65% agar coretan di pojok ekstrem tetap terdeteksi salah posisi
    const targetCx = uCx * 0.35 + rCx * 0.65;
    const targetCy = uCy * 0.35 + rCy * 0.65;

    return userStrokes.map((s) =>
      s.map((p) => ({
        x: (p.x - uCx) * scale + targetCx,
        y: (p.y - uCy) * scale + targetCy
      }))
    );
  }
  return userStrokes;
}

// Bangun gambar overlay diagnostik lengkap dengan Nomor Urutan Langkah (1, 2, 3...) & Warna Hijau/Merah per Langkah!
function buildStepOverlayCanvas({
  targetHanzi,
  charData,
  strokes,
  stepReports,
  outSize = 340
}) {
  const canvas = document.createElement('canvas');
  canvas.width = outSize;
  canvas.height = outSize;
  const ctx = canvas.getContext('2d');

  // 1. Gambar siluet ideal karakter di belakang
  if (charData && Array.isArray(charData.strokes)) {
    const pad = outSize * 0.065;
    const scale = (outSize - 2 * pad) / 1024;
    ctx.save();
    ctx.translate(pad, pad + 900 * scale);
    ctx.scale(scale, -scale);
    ctx.fillStyle = 'rgba(27, 107, 80, 0.16)';
    charData.strokes.forEach((svgPath) => {
      try {
        const p2d = new Path2D(svgPath);
        ctx.fill(p2d);
      } catch {}
    });
    ctx.restore();
  } else {
    ctx.fillStyle = 'rgba(27, 107, 80, 0.16)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${Math.round(outSize * 0.76)}px "Noto Serif SC", "KaiTi", "STKaiti", "Noto Sans SC", serif`;
    ctx.fillText(targetHanzi, outSize / 2, outSize * 0.52);
  }

  // 2. Gambar setiap goresan pengguna sesuai status kebenaran langkahnya
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(9, Math.round(outSize * 0.042));

  strokes.forEach((stroke, idx) => {
    if (!stroke || stroke.length === 0) return;
    const report = stepReports[idx];
    const isOk = report ? report.ok : false;
    const color = isOk ? '#169C60' : '#E0483E';

    ctx.strokeStyle = color;
    ctx.fillStyle = color;

    if (stroke.length === 1) {
      ctx.beginPath();
      ctx.arc(stroke[0].x * outSize, stroke[0].y * outSize, ctx.lineWidth * 0.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      stroke.forEach((pt, pIdx) => {
        if (pIdx === 0) ctx.moveTo(pt.x * outSize, pt.y * outSize);
        else ctx.lineTo(pt.x * outSize, pt.y * outSize);
      });
      ctx.stroke();
    }
  });

  // 3. Gambar lencana nomor urutan langkah (1, 2, 3...) pada titik awal tiap goresan pengguna
  strokes.forEach((stroke, idx) => {
    if (!stroke || stroke.length === 0) return;
    const report = stepReports[idx];
    const isOk = report ? report.ok : false;
    const startPt = stroke[0];
    const bx = Math.max(14, Math.min(outSize - 14, startPt.x * outSize));
    const by = Math.max(14, Math.min(outSize - 14, startPt.y * outSize));

    ctx.beginPath();
    ctx.arc(bx, by, 10.5, 0, Math.PI * 2);
    ctx.fillStyle = isOk ? '#0F7A4A' : '#C92A2A';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 11px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(idx + 1), bx, by + 0.5);
  });

  return canvas.toDataURL('image/png');
}

// Evaluasi langkah tunggal secara real-time (opsional saat menggambar maupun saat tombol Koreksi ditekan)
export function evaluateSingleStepAgainstMedians(userStrokes, stepIndex, refMediansNorm) {
  const totalExpected = refMediansNorm.length;
  if (stepIndex >= totalExpected) {
    return {
      stepNum: stepIndex + 1,
      ok: false,
      errorType: 'extra_stroke',
      score: 0,
      reason: `Langkah ke-${stepIndex + 1} berlebih! Karakter ini hanya terdiri dari ${totalExpected} langkah goresan.`
    };
  }

  const rawStroke = userStrokes[stepIndex];
  const alignedAll = alignUserStrokesGently(userStrokes, refMediansNorm);
  const alignedStroke = alignedAll[stepIndex];

  const refRaw = resamplePolyline(refMediansNorm[stepIndex], 24);
  const strokeDesc = describeStrokeType(refRaw);

  const uLen = polylineLength(rawStroke);
  const rLen = polylineLength(refRaw);

  if (uLen < 0.035) {
    return {
      stepNum: stepIndex + 1,
      ok: false,
      errorType: 'too_short',
      score: 10,
      reason: `Langkah ke-${stepIndex + 1} terlalu pendek/kecil (seharusnya ${strokeDesc}).`
    };
  }

  const uCurveRaw = resamplePolyline(rawStroke, 24);
  const uCurveAligned = resamplePolyline(alignedStroke, 24);

  // Gunakan jarak terbaik antara koordinat papan langsung vs terselaraskan ringan
  const dFwdRaw = pointwiseAvgDist(uCurveRaw, refRaw);
  const dFwdAligned = pointwiseAvgDist(uCurveAligned, refRaw) * 1.03;
  const useAligned = dFwdAligned < dFwdRaw;
  const uCurve = useAligned ? uCurveAligned : uCurveRaw;
  const dFwd = Math.min(dFwdRaw, dFwdAligned);

  // 1. Cek apakah pengguna TERTUKAR URUTAN LANGKAH (menggambar langkah lain lebih dulu!)
  let bestOtherIdx = -1;
  let bestOtherDist = INF;
  for (let j = 0; j < totalExpected; j++) {
    if (j === stepIndex) continue;
    const otherRef = resamplePolyline(refMediansNorm[j], 24);
    const dj = Math.min(
      pointwiseAvgDist(uCurveRaw, otherRef),
      pointwiseAvgDist(uCurveAligned, otherRef) * 1.03
    );
    const cosJ = curveDirectionCosine(uCurve, otherRef);
    if (cosJ > 0.35 && dj < bestOtherDist) {
      bestOtherDist = dj;
      bestOtherIdx = j;
    }
  }

  if (bestOtherIdx !== -1 && bestOtherDist < dFwd * 0.75 && dFwd > 0.085) {
    return {
      stepNum: stepIndex + 1,
      ok: false,
      errorType: 'wrong_order',
      swappedWith: bestOtherIdx + 1,
      score: 15,
      reason: `Langkah ke-${stepIndex + 1} SALAH URUTAN! Kamu menggoreskan bagian langkah ke-${bestOtherIdx + 1} terlebih dahulu (seharusnya ${strokeDesc}).`
    };
  }

  // 2. Cek apakah goresan ditarik TERBALIK (Misal kanan-ke-kiri atau bawah-ke-atas)
  const refReversed = [...refRaw].reverse();
  const dRev = pointwiseAvgDist(uCurve, refReversed);
  const dirCos = curveDirectionCosine(uCurve, refRaw);

  if ((dRev < dFwd * 0.84 && dirCos < 0.15) || dirCos < -0.18) {
    return {
      stepNum: stepIndex + 1,
      ok: false,
      errorType: 'backwards',
      score: 20,
      reason: `Langkah ke-${stepIndex + 1} SALAH ARAH (terbalik)! Seharusnya ditarik sebagai ${strokeDesc}.`
    };
  }

  // 3. Cek ketepatan titik awal, titik akhir, rasio panjang, arah & bentuk lekukan
  const startDist = Math.hypot(uCurve[0].x - refRaw[0].x, uCurve[0].y - refRaw[0].y);
  const endDist = Math.hypot(uCurve[23].x - refRaw[23].x, uCurve[23].y - refRaw[23].y);
  const lenRatio = (uLen + 0.04) / (rLen + 0.04);
  const shapeDist = shapeDistanceNormalized(uCurve, refRaw);

  const posOk = dFwd <= 0.145 && startDist <= 0.21 && endDist <= 0.22;
  const dirOk = dirCos >= 0.22;
  const lenOk = lenRatio >= 0.45 && lenRatio <= 2.15;
  const shapeOk = shapeDist <= 0.42 || (rLen < 0.14 && dFwd <= 0.13);

  if (!posOk || !dirOk || !lenOk || !shapeOk) {
    let detail = `posisi/bentuk belum pas (seharusnya ${strokeDesc})`;
    if (!dirOk) detail = `kemiringan arah goresan kurang tepat (seharusnya ${strokeDesc})`;
    else if (lenRatio < 0.45) detail = `goresan terlalu pendek dibandingkan proporsi karakter`;
    else if (lenRatio > 2.15) detail = `goresan terlalu panjang atau menggabungkan dua langkah sekaligus`;

    return {
      stepNum: stepIndex + 1,
      ok: false,
      errorType: 'off_shape',
      score: Math.round(Math.max(15, Math.min(55, (1 - dFwd / 0.28) * 60))),
      reason: `Langkah ke-${stepIndex + 1}: ${detail}.`
    };
  }

  // Goresan langkah ini tepat urutan, arah, dan posisinya!
  const rawQuality = 1 - dFwd / 0.19;
  const stepScore = Math.round(Math.max(72, Math.min(100, 72 + rawQuality * 28)));

  return {
    stepNum: stepIndex + 1,
    ok: true,
    errorType: null,
    score: stepScore,
    reason: `Langkah ke-${stepIndex + 1} tepat (${strokeDesc}).`
  };
}

export function evaluateHanziDrawing({
  targetHanzi,
  strokes,
  charData = null,
  expectedStrokes = null,
  usedHint = false
}) {
  if (!strokes || strokes.length === 0) {
    return {
      passed: false,
      score: 0,
      precisionPct: 0,
      recallPct: 0,
      orderPct: 0,
      strokeCountUser: 0,
      expectedStrokes,
      stepReports: [],
      verdictTitle: 'Papan Masih Kosong',
      feedback: 'Silakan goreskan kuas pada papan tulis kotak 米字格 sesuai urutan langkah.',
      tips: [],
      overlayDataUrl: null
    };
  }

  // === JALUR UTAMA: EVALUASI KETAT BERBASIS MEDIAN URUTAN GORESAN RESMI (笔顺) ===
  if (charData && Array.isArray(charData.medians) && charData.medians.length > 0) {
    const refMediansNorm = charData.medians.map((m) => convertMedianToNorm(m, 0.065));
    const totalExpected = refMediansNorm.length;
    const userCount = strokes.length;

    const stepReports = strokes.map((_, idx) =>
      evaluateSingleStepAgainstMedians(strokes, idx, refMediansNorm)
    );

    const correctSteps = stepReports.filter((r) => r.ok && r.stepNum <= totalExpected).length;
    const wrongSteps = stepReports.filter((r) => !r.ok);
    const hasWrongOrder = wrongSteps.some((r) => r.errorType === 'wrong_order');
    const hasBackwards = wrongSteps.some((r) => r.errorType === 'backwards');
    const countMatches = userCount === totalExpected;

    // Ketepatan garis rata-rata dari langkah yang digambar
    const avgStepScore =
      stepReports.reduce((acc, r) => acc + r.score, 0) / Math.max(1, Math.max(userCount, totalExpected));
    const completenessPct = Math.round((Math.min(userCount, totalExpected) / totalExpected) * 100);
    const orderAccuracyPct = Math.round((correctSteps / totalExpected) * 100);

    let finalScore = Math.round(avgStepScore * 0.5 + orderAccuracyPct * 0.5);
    if (usedHint) finalScore = Math.max(0, finalScore - 8);

    // ATURAN KETAT SESUAI PERMINTAAN PENGGUNA:
    // Bila jumlah langkah salah, ATAU ada langkah yang salah urutan / salah arah / melenceng -> WAJIB SALAH (passed = false)!
    const allStepsValid = countMatches && wrongSteps.length === 0 && correctSteps === totalExpected;
    const passed = allStepsValid && finalScore >= 70;

    if (!passed) {
      // Batasi skor maksimal 55% jika ada kesalahan urutan/jumlah langkah agar jelas berstatus SALAH
      finalScore = Math.min(finalScore, 55);
    }

    const tips = [];
    // Masukkan rincian langkah yang salah (maksimal 4 poin paling krusial agar mudah dibaca)
    wrongSteps.slice(0, 4).forEach((w) => {
      tips.push(`❌ ${w.reason}`);
    });

    if (userCount < totalExpected) {
      tips.push(
        `⚠️ Baru ${userCount} dari ${totalExpected} langkah yang ditulis (${totalExpected - userCount} langkah lagi belum digoreskan).`
      );
    } else if (userCount > totalExpected) {
      tips.push(
        `⚠️ Kelebihan jumlah goresan: kamu membuat ${userCount} goresan, padahal karakter ${targetHanzi} harus ditulis tepat ${totalExpected} langkah.`
      );
    }

    if (allStepsValid) {
      tips.push(`✅ Seluruh ${totalExpected} langkah urutan goresan (笔顺) dan arah tarikan sudah tepat!`);
    }
    if (usedHint) {
      tips.push('ℹ️ Mode bayangan aktif (-8% poin bantuan).');
    }

    let verdictTitle = '';
    let feedback = '';

    if (passed) {
      verdictTitle = finalScore >= 88 ? 'Sempurna! Urutan & Bentuk Tepat' : 'Benar! Langkah Goresan Sesuai';
      feedback = `Hebat! Kamu menulis karakter ${targetHanzi} dengan tepat ${totalExpected} langkah berurutan dan arah yang benar.`;
    } else if (hasWrongOrder) {
      verdictTitle = 'Salah Urutan Langkah Goresan!';
      feedback = `Meskipun bentuk akhirnya mirip, urutan langkah (笔顺) penulisan ${targetHanzi} tidak sesuai standar. Periksa nomor merah pada papan!`;
    } else if (hasBackwards) {
      verdictTitle = 'Salah Arah Tarikan Goresan!';
      feedback = `Ada goresan pada karakter ${targetHanzi} yang ditarik terbalik arahnya. Perhatikan petunjuk perbaikan di bawah.`;
    } else if (!countMatches) {
      verdictTitle = `Jumlah Langkah Tidak Sesuai (${userCount}/${totalExpected})`;
      feedback = `Karakter ${targetHanzi} wajib ditulis tepat dalam ${totalExpected} langkah goresan, sedangkan kamu membuat ${userCount} goresan.`;
    } else {
      verdictTitle = 'Langkah Goresan Belum Tepat';
      feedback = `Terdapat langkah pada karakter ${targetHanzi} yang posisi atau bentuknya melenceng. Klik "Urutan Goresan" untuk melihat langkah yang benar.`;
    }

    const overlayDataUrl = buildStepOverlayCanvas({
      targetHanzi,
      charData,
      strokes,
      stepReports
    });

    return {
      passed,
      score: finalScore,
      precisionPct: Math.round(avgStepScore),
      recallPct: completenessPct,
      orderPct: orderAccuracyPct,
      strokeCountUser: userCount,
      expectedStrokes: totalExpected,
      stepReports,
      verdictTitle,
      feedback,
      tips,
      overlayDataUrl
    };
  }

  // === FALLBACK LURING (apabila data median HanziWriter belum termuat) ===
  const strictCountOk = !expectedStrokes || strokes.length === expectedStrokes;
  let reverseCount = 0;
  strokes.forEach((s) => {
    if (s.length >= 2) {
      const dx = s[s.length - 1].x - s[0].x;
      const dy = s[s.length - 1].y - s[0].y;
      if ((Math.abs(dx) > Math.abs(dy) * 2 && dx < -0.1) || (Math.abs(dy) > Math.abs(dx) * 2 && dy < -0.1)) {
        reverseCount++;
      }
    }
  });

  const passed = strictCountOk && reverseCount === 0 && strokes.length > 0;
  const fallbackReports = strokes.map((_, i) => ({
    stepNum: i + 1,
    ok: passed,
    reason: passed ? `Langkah ke-${i + 1} tercatat.` : `Periksa urutan & jumlah langkah.`
  }));

  return {
    passed: false,
    score: 40,
    precisionPct: 50,
    recallPct: 50,
    orderPct: strictCountOk ? 60 : 20,
    strokeCountUser: strokes.length,
    expectedStrokes,
    stepReports: fallbackReports,
    verdictTitle: 'Data Urutan Goresan Sedang Dimuat',
    feedback: 'Pastikan koneksi aktif sejenak agar data urutan langkah resmi karakter ini selesai dimuat, lalu klik Koreksi kembali.',
    tips: !strictCountOk
      ? [`Jumlah goresanmu ${strokes.length}, seharusnya ${expectedStrokes} langkah.`]
      : ['Periksa arah tarikan dari kiri ke kanan dan atas ke bawah.'],
    overlayDataUrl: buildStepOverlayCanvas({
      targetHanzi,
      charData: null,
      strokes,
      stepReports: fallbackReports
    })
  };
}
