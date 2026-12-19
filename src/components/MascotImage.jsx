import React, { useEffect, useState } from 'react';

const processedCache = new Map();

function removeOuterWhiteBackground(srcUrl, cropPadding = 8) {
  if (processedCache.has(srcUrl)) {
    return Promise.resolve(processedCache.get(srcUrl));
  }
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const maxDim = 420;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);

        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;
        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let head = 0;
        let tail = 0;

        const push = (idx) => {
          if (!visited[idx]) {
            visited[idx] = 1;
            queue[tail++] = idx;
          }
        };

        for (let x = 0; x < w; x++) {
          push(x);
          push((h - 1) * w + x);
        }
        for (let y = 1; y < h - 1; y++) {
          push(y * w);
          push(y * w + (w - 1));
        }

        const threshold = 220;
        while (head < tail) {
          const idx = queue[head++];
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];

          if (r >= threshold && g >= threshold && b >= threshold) {
            data[p + 3] = 0;
            const py = (idx / w) | 0;
            const px = idx - py * w;
            if (px > 0) push(idx - 1);
            if (px < w - 1) push(idx + 1);
            if (py > 0) push(idx - w);
            if (py < h - 1) push(idx + w);
          }
        }

        // Haluskan tepi anti-aliasing di perbatasan transparan
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            const idx = y * w + x;
            const p = idx * 4;
            if (data[p + 3] > 0) {
              const r = data[p];
              const g = data[p + 1];
              const b = data[p + 2];
              if (r > 200 && g > 200 && b > 200) {
                const adjTransparent =
                  data[(idx - 1) * 4 + 3] === 0 ||
                  data[(idx + 1) * 4 + 3] === 0 ||
                  data[(idx - w) * 4 + 3] === 0 ||
                  data[(idx + w) * 4 + 3] === 0;
                if (adjTransparent) {
                  const lum = (r + g + b) / 3;
                  data[p + 3] = Math.max(0, Math.min(255, Math.round((255 - lum) * 4.2)));
                }
              }
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);

        // Auto-crop area kosong
        let minX = w, minY = h, maxX = 0, maxY = 0;
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            if (data[(y * w + x) * 4 + 3] > 15) {
              if (x < minX) minX = x;
              if (y < minY) minY = y;
              if (x > maxX) maxX = x;
              if (y > maxY) maxY = y;
            }
          }
        }

        if (maxX <= minX || maxY <= minY) {
          processedCache.set(srcUrl, srcUrl);
          resolve(srcUrl);
          return;
        }

        minX = Math.max(0, minX - cropPadding);
        minY = Math.max(0, minY - cropPadding);
        maxX = Math.min(w - 1, maxX + cropPadding);
        maxY = Math.min(h - 1, maxY + cropPadding);

        const cw = maxX - minX + 1;
        const ch = maxY - minY + 1;
        const out = document.createElement('canvas');
        out.width = cw;
        out.height = ch;
        out.getContext('2d').drawImage(canvas, minX, minY, cw, ch, 0, 0, cw, ch);

        const dataUrl = out.toDataURL('image/png');
        processedCache.set(srcUrl, dataUrl);
        resolve(dataUrl);
      } catch {
        resolve(srcUrl);
      }
    };
    img.onerror = () => resolve(srcUrl);
    img.src = srcUrl;
  });
}

export default function MascotImage({ src, alt, className = '', style = {}, circular = false }) {
  const [cleanSrc, setCleanSrc] = useState(() => (circular ? src : processedCache.get(src) || null));

  useEffect(() => {
    let active = true;
    if (circular) {
      setCleanSrc(src);
      return;
    }
    if (processedCache.has(src)) {
      setCleanSrc(processedCache.get(src));
      return;
    }
    removeOuterWhiteBackground(src).then((res) => {
      if (active) setCleanSrc(res);
    });
    return () => {
      active = false;
    };
  }, [src, circular]);

  return (
    <img
      src={cleanSrc || src}
      alt={alt}
      className={className}
      style={{
        ...style,
        opacity: cleanSrc ? 1 : 0,
        transition: 'opacity 0.15s ease'
      }}
      draggable={false}
    />
  );
}
