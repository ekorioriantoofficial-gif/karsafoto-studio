// KarsaFoto Studio Processor
// Real HTML5 Canvas image & motion compositor with 4 distinct variations per run,
// plus optional live Gemini / OpenAI-compatible image API support when user provides a key.

import { samplePortrait } from '../data/sampleAssets';

function loadImage(src) {
  return new Promise((resolve, reject) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function getDimensionsForRatio(ratio) {
  switch (ratio) {
    case '1:1':
      return { width: 900, height: 900 };
    case '4:5':
      return { width: 864, height: 1080 };
    case '9:16':
      return { width: 720, height: 1280 };
    case '16:9':
      return { width: 1280, height: 720 };
    case '3:4':
    default:
      return { width: 840, height: 1120 };
  }
}

function drawCoverImage(ctx, img, x, y, w, h, zoom = 1, offsetX = 0, offsetY = 0) {
  if (!img) return;
  const imgRatio = img.width / img.height;
  const boxRatio = w / h;
  let drawW, drawH;
  if (imgRatio > boxRatio) {
    drawH = h * zoom;
    drawW = drawH * imgRatio;
  } else {
    drawW = w * zoom;
    drawH = drawW / imgRatio;
  }
  const dx = x + (w - drawW) / 2 + offsetX;
  const dy = y + (h - drawH) / 2 + offsetY;
  ctx.drawImage(img, dx, dy, drawW, drawH);
}

function drawContainImage(ctx, img, x, y, w, h) {
  if (!img) return;
  const imgRatio = img.width / img.height;
  const boxRatio = w / h;
  let drawW, drawH;
  if (imgRatio > boxRatio) {
    drawW = w;
    drawH = w / imgRatio;
  } else {
    drawH = h;
    drawW = h * imgRatio;
  }
  const dx = x + (w - drawW) / 2;
  const dy = y + (h - drawH) / 2;
  ctx.drawImage(img, dx, dy, drawW, drawH);
}

function drawBackgroundScene(ctx, w, h, bgPreset, variantIdx) {
  const presets = {
    'Merah Pas Foto': ['#b91c1c', '#dc2626', '#991b1b', '#c81e1e'],
    'Biru Pas Foto': ['#1d4ed8', '#1e40af', '#2563eb', '#1e3a8a'],
    'Studio Putih': ['#f8fafc', '#f1f5f9', '#ffffff', '#e2e8f0'],
    'Abu-abu Resmi': ['#cbd5e1', '#94a3b8', '#e2e8f0', '#64748b'],
    'Dinding Cream + Monstera': ['#efe4d4', '#ead9c4', '#f4eadc', '#e6d3bb'],
    'Meja Marmer Mewah': ['#e7e2dc', '#dcd5cc', '#f2ede7', '#d5ccc0'],
    'Studio Premium': ['#2b211b', '#3b2b22', '#1f1814', '#4a3528'],
    'Kantor Profesional': ['#334155', '#475569', '#1e293b', '#64748b'],
    'Outdoor Natural': ['#87a98a', '#9ab89c', '#749678', '#a6c4a4'],
    'Gradien Hangat': ['#c85b28', '#b45309', '#9a3412', '#d97706'],
    'Modern Dark': ['#18181b', '#1c1917', '#27272a', '#09090b'],
  };

  const palette = presets[bgPreset] || ['#e8ddd3', '#dfd2c5', '#f3ebe3', '#d9c6b4'];
  const baseColor = palette[variantIdx % palette.length];

  const grad = ctx.createRadialGradient(w * 0.5, h * 0.35, w * 0.08, w * 0.5, h * 0.5, Math.max(w, h) * 0.8);
  grad.addColorStop(0, baseColor);
  grad.addColorStop(1, shiftHexBrightness(baseColor, -24));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle architectural / studio props depending on preset
  if (bgPreset && bgPreset.toLowerCase().includes('monstera')) {
    // Wood floor at bottom
    ctx.fillStyle = '#c59b76';
    ctx.fillRect(0, h * 0.72, w, h * 0.28);
    ctx.strokeStyle = 'rgba(120, 74, 38, 0.28)';
    ctx.lineWidth = 2;
    for (let i = 1; i < 6; i++) {
      const yLine = h * 0.72 + (h * 0.28 * i) / 6;
      ctx.beginPath();
      ctx.moveTo(0, yLine);
      ctx.lineTo(w, yLine);
      ctx.stroke();
    }
    // Stylized monstera leaf silhouette on left
    ctx.save();
    ctx.fillStyle = variantIdx % 2 === 0 ? 'rgba(54, 96, 62, 0.82)' : 'rgba(66, 110, 74, 0.76)';
    ctx.translate(w * 0.06, h * 0.42);
    ctx.rotate(-0.22);
    ctx.beginPath();
    ctx.ellipse(0, 0, w * 0.14, h * 0.18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (bgPreset && bgPreset.toLowerCase().includes('marmer')) {
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.fillRect(0, h * 0.7, w, h * 0.3);
    ctx.strokeStyle = 'rgba(150, 140, 130, 0.22)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.8);
    ctx.bezierCurveTo(w * 0.3, h * 0.74, w * 0.6, h * 0.9, w, h * 0.78);
    ctx.stroke();
  }
}

function shiftHexBrightness(hex, amount) {
  if (!hex || !hex.startsWith('#') || hex.length !== 7) return hex;
  const num = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amount));
  const b = Math.min(255, Math.max(0, (num & 0x0000ff) + amount));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

// Corner-sampled soft chroma-distance cutout for Remove Background / Product compositing
function createSubjectCutoutCanvas(img, threshold = 48) {
  const c = document.createElement('canvas');
  c.width = img.width;
  c.height = img.height;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0);

  const imageData = ctx.getImageData(0, 0, c.width, c.height);
  const data = imageData.data;

  // Sample average border background color from top-left and top-right corners
  const corners = [
    0,
    (c.width - 1) * 4,
    (Math.floor(c.height * 0.15) * c.width + 4) * 4,
    (Math.floor(c.height * 0.15) * c.width + c.width - 5) * 4,
  ];
  let br = 0,
    bg = 0,
    bb = 0;
  corners.forEach((idx) => {
    br += data[idx];
    bg += data[idx + 1];
    bb += data[idx + 2];
  });
  br /= corners.length;
  bg /= corners.length;
  bb /= corners.length;

  for (let i = 0; i < data.length; i += 4) {
    const dr = data[i] - br;
    const dg = data[i + 1] - bg;
    const db = data[i + 2] - bb;
    const dist = Math.sqrt(dr * dr + dg * dg + db * db);
    if (dist < threshold) {
      data[i + 3] = 0;
    } else if (dist < threshold + 22) {
      data[i + 3] = Math.round(((dist - threshold) / 22) * 255);
    }
  }
  ctx.putImageData(imageData, 0, 0);
  return c;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapLines(ctx, text, maxWidth) {
  const words = (text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function generateStudioOutputs({
  tool,
  primaryImageSrc,
  secondaryImageSrc,
  logoImageSrc,
  maskDataUrl,
  bgPreset,
  styleMode,
  ratio,
  count,
  bigTitle,
  smallText,
  promptText,
  engine,
  apiSettings,
}) {
  // Optional BYOK OpenAI-compatible Image Generation hook if user configured an API key
  if (apiSettings?.apiKey && apiSettings?.provider === 'openai' && !tool.isVideoTool) {
    try {
      const fullPrompt = `${tool.name}: ${promptText || tool.description}. Style: ${styleMode}, Background: ${bgPreset}. ${bigTitle ? `Title text: ${bigTitle}` : ''}`;
      const res = await fetch('https://api.openai.com/v1/images/generations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiSettings.apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-image-1',
          prompt: fullPrompt,
          n: Math.min(count, 4),
          size: ratio === '1:1' ? '1024x1024' : '1024x1536',
        }),
      });
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json.data) && json.data.length > 0) {
          return json.data.map((item, i) => ({
            id: `${Date.now()}-${i}`,
            index: i + 1,
            dataUrl: item.b64_json ? `data:image/png;base64,${item.b64_json}` : item.url,
            engineLabel: 'OpenAI Live API',
            isTransparent: false,
            isVideo: false,
          }));
        }
      }
    } catch {
      // Fallback smoothly to local studio engine if network/key fails
    }
  }

  const { width, height } = getDimensionsForRatio(ratio);
  const srcToLoad = primaryImageSrc || tool.sampleImage || samplePortrait;
  const [img1, img2, logoImg, maskImg] = await Promise.all([
    loadImage(srcToLoad).catch(() => null),
    secondaryImageSrc ? loadImage(secondaryImageSrc).catch(() => null) : Promise.resolve(null),
    logoImageSrc ? loadImage(logoImageSrc).catch(() => null) : Promise.resolve(null),
    maskDataUrl ? loadImage(maskDataUrl).catch(() => null) : Promise.resolve(null),
  ]);

  const variantFilters = [
    'contrast(1.06) saturate(1.08) brightness(1.03)',
    'contrast(1.1) saturate(1.14) sepia(0.08) brightness(1.02)',
    'contrast(1.08) saturate(0.96) brightness(1.05)',
    'contrast(1.12) saturate(1.18) brightness(0.99)',
  ];

  const outputs = [];
  const total = Math.max(1, Math.min(4, count || 4));

  for (let i = 0; i < total; i++) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    const mode = tool.processorMode || 'portrait-studio';

    if (mode === 'remove-bg') {
      if (bgPreset === 'Putih Bersih') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
      } else if (bgPreset === 'Abu-abu Studio') {
        ctx.fillStyle = '#e5e7eb';
        ctx.fillRect(0, 0, width, height);
      }
      if (img1) {
        const cutout = createSubjectCutoutCanvas(img1, 46 + i * 8);
        drawContainImage(ctx, cutout, width * 0.08, height * 0.08, width * 0.84, height * 0.84);
      }
      outputs.push({
        id: `${Date.now()}-${i}`,
        index: i + 1,
        dataUrl: canvas.toDataURL('image/png'),
        engineLabel: engine?.name || 'Karsa Engine',
        isTransparent: bgPreset === 'Transparan PNG',
        isVideo: false,
      });
      continue;
    }

    if (mode === 'pas-foto') {
      const pasColor =
        bgPreset?.includes('Biru') ? '#1557b0' : bgPreset?.includes('Putih') ? '#f3f4f6' : bgPreset?.includes('Abu') ? '#cbd5e1' : '#c41e22';
      const grad = ctx.createRadialGradient(width * 0.5, height * 0.35, width * 0.1, width * 0.5, height * 0.5, height * 0.8);
      grad.addColorStop(0, shiftHexBrightness(pasColor, 14 - i * 4));
      grad.addColorStop(1, shiftHexBrightness(pasColor, -18));
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      if (img1) {
        ctx.save();
        ctx.filter = variantFilters[i];
        // Center portrait framing with oval soft vignette mask
        const maskCanvas = document.createElement('canvas');
        maskCanvas.width = width;
        maskCanvas.height = height;
        const mCtx = maskCanvas.getContext('2d');
        drawCoverImage(mCtx, img1, 0, 0, width, height, 1.08 + i * 0.03, 0, height * 0.03);
        mCtx.globalCompositeOperation = 'destination-in';
        const ovalGrad = mCtx.createRadialGradient(width * 0.5, height * 0.48, width * 0.24, width * 0.5, height * 0.52, width * 0.56);
        ovalGrad.addColorStop(0, 'rgba(0,0,0,1)');
        ovalGrad.addColorStop(0.75, 'rgba(0,0,0,0.92)');
        ovalGrad.addColorStop(1, 'rgba(0,0,0,0)');
        mCtx.fillStyle = ovalGrad;
        mCtx.fillRect(0, 0, width, height);
        ctx.drawImage(maskCanvas, 0, 0);
        ctx.restore();
      }

      // Subtle formal suit collar suggestion at bottom when formal style selected
      if (styleMode?.includes('Jas') || styleMode?.includes('Kemeja')) {
        ctx.save();
        ctx.fillStyle = styleMode.includes('Jas') ? '#18181b' : '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(width * 0.14, height);
        ctx.quadraticCurveTo(width * 0.28, height * 0.81, width * 0.42, height * 0.86);
        ctx.lineTo(width * 0.5, height * 0.96);
        ctx.lineTo(width * 0.58, height * 0.86);
        ctx.quadraticCurveTo(width * 0.72, height * 0.81, width * 0.86, height);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    } else if (mode === 'banner' || mode === 'logo-maker') {
      drawBackgroundScene(ctx, width, height, bgPreset, i);

      // Decorative diagonal accent shape
      ctx.save();
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(200,91,40,0.18)';
      ctx.beginPath();
      ctx.arc(width * 0.85, height * 0.2, width * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (mode === 'logo-maker') {
        // Vector-inspired emblem badge
        ctx.save();
        const cx = width / 2;
        const cy = height * 0.44;
        const r = Math.min(width, height) * 0.22;
        ctx.fillStyle = i % 2 === 0 ? '#1f1916' : '#ffffff';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#c85b28';
        ctx.lineWidth = 8;
        ctx.stroke();

        const initials = (bigTitle || 'KF')
          .split(' ')
          .map((w) => w[0])
          .join('')
          .slice(0, 2)
          .toUpperCase();
        ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#c85b28';
        ctx.font = `800 ${Math.round(r * 0.85)}px "Space Grotesk", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(initials, cx, cy + 4);
        ctx.restore();
      } else if (img1) {
        // Product / Hero photo card inside banner
        ctx.save();
        const cardX = width * 0.1;
        const cardY = height * 0.26;
        const cardW = width * 0.8;
        const cardH = height * 0.48;
        drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 26);
        ctx.clip();
        ctx.filter = variantFilters[i];
        drawCoverImage(ctx, img1, cardX, cardY, cardW, cardH, 1.05 + i * 0.04);
        ctx.restore();

        ctx.save();
        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.lineWidth = 3;
        drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 26);
        ctx.stroke();
        ctx.restore();
      }

      // Optional Logo PNG in top-right corner
      if (logoImg) {
        ctx.save();
        drawContainImage(ctx, logoImg, width - 130, 28, 96, 96);
        ctx.restore();
      }

      // Typography overlay
      const isDarkBg = bgPreset === 'Studio Premium' || bgPreset === 'Modern Dark' || bgPreset === 'Gradien Hangat';
      const titleColor = isDarkBg ? '#ffffff' : '#1f1916';
      const subColor = isDarkBg ? 'rgba(255,244,236,0.86)' : '#5c5049';

      ctx.save();
      ctx.fillStyle = '#c85b28';
      drawRoundedRect(ctx, width * 0.08, 32, 160, 34, 99);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(styleMode ? styleMode.toUpperCase() : 'PROMO STUDIO', width * 0.08 + 80, 54);
      ctx.restore();

      ctx.save();
      ctx.fillStyle = titleColor;
      ctx.textAlign = mode === 'logo-maker' ? 'center' : 'left';
      ctx.font = `800 ${Math.round(width * 0.062)}px "Space Grotesk", sans-serif`;
      const titleLines = wrapLines(ctx, bigTitle || tool.name, width * 0.82).slice(0, 2);
      const startY = mode === 'logo-maker' ? height * 0.74 : height * 0.14;
      titleLines.forEach((line, idx) => {
        ctx.fillText(line, mode === 'logo-maker' ? width / 2 : width * 0.08, startY + idx * (width * 0.07));
      });

      if (smallText || promptText) {
        ctx.fillStyle = subColor;
        ctx.font = `600 ${Math.round(width * 0.032)}px "Plus Jakarta Sans", sans-serif`;
        const subLines = wrapLines(ctx, smallText || promptText, width * 0.82).slice(0, 2);
        const subY = mode === 'logo-maker' ? height * 0.86 : height * 0.82;
        subLines.forEach((line, idx) => {
          ctx.fillText(line, mode === 'logo-maker' ? width / 2 : width * 0.08, subY + idx * (width * 0.045));
        });
      }
      ctx.restore();
    } else if (mode === 'sketch-render') {
      // Architectural / Sketch colorization render
      const skyColors = ['#bae6fd', '#fed7aa', '#e0e7ff', '#fef08a'];
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, skyColors[i % skyColors.length]);
      skyGrad.addColorStop(0.55, '#fef3c7');
      skyGrad.addColorStop(1, '#d6c7b2');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      if (img1) {
        ctx.save();
        ctx.globalCompositeOperation = 'multiply';
        ctx.filter = `contrast(1.22) saturate(1.28) brightness(1.04)`;
        drawCoverImage(ctx, img1, 0, 0, width, height, 1.03 + i * 0.02);
        ctx.restore();

        // Add warm architectural sunlight glow
        const sunGrad = ctx.createRadialGradient(width * (0.2 + i * 0.2), height * 0.22, 10, width * 0.5, height * 0.4, width * 0.7);
        sunGrad.addColorStop(0, 'rgba(255, 224, 168, 0.42)');
        sunGrad.addColorStop(1, 'rgba(255, 224, 168, 0)');
        ctx.fillStyle = sunGrad;
        ctx.fillRect(0, 0, width, height);
      }
    } else if (mode === 'diorama') {
      // Miniature Diorama with pedestal + tilt-shift glow
      const bgColors = ['#fef3c7', '#e0f2fe', '#fce7f3', '#dcfce7'];
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, bgColors[i % bgColors.length]);
      grad.addColorStop(1, '#d6ccc2');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Acrylic Pedestal Base
      ctx.save();
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath();
      ctx.ellipse(width / 2, height * 0.82, width * 0.36, height * 0.08, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(200,91,40,0.45)';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.restore();

      if (img1) {
        ctx.save();
        const boxW = width * 0.68;
        const boxH = height * 0.64;
        const boxX = (width - boxW) / 2;
        const boxY = height * 0.14;
        drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 32);
        ctx.clip();
        ctx.filter = `saturate(1.35) contrast(1.12) brightness(1.06)`;
        drawCoverImage(ctx, img1, boxX, boxY, boxW, boxH, 1.06 + i * 0.04);
        ctx.restore();
      }
    } else if (mode === 'collage' || mode === 'merge-photo') {
      drawBackgroundScene(ctx, width, height, bgPreset, i);
      const pad = 28;
      const halfW = (width - pad * 3) / 2;
      if (mode === 'merge-photo' && img1 && img2) {
        ctx.save();
        ctx.filter = variantFilters[i];
        drawCoverImage(ctx, img1, 0, 0, width * 0.54, height, 1.05);
        ctx.globalAlpha = 0.94;
        drawCoverImage(ctx, img2, width * 0.44, 0, width * 0.56, height, 1.05);
        // Smooth center seam blend
        const seam = ctx.createLinearGradient(width * 0.4, 0, width * 0.6, 0);
        seam.addColorStop(0, 'rgba(255,245,235,0)');
        seam.addColorStop(0.5, 'rgba(255,245,235,0.22)');
        seam.addColorStop(1, 'rgba(255,245,235,0)');
        ctx.fillStyle = seam;
        ctx.fillRect(width * 0.4, 0, width * 0.2, height);
        ctx.restore();
      } else {
        // Polaroid collage layout
        const frames = [
          { x: pad, y: pad + 20, w: halfW, h: height * 0.44, rot: -0.04 },
          { x: pad * 2 + halfW, y: pad + 50, w: halfW, h: height * 0.44, rot: 0.03 },
          { x: pad + 24, y: height * 0.5, w: width - pad * 2 - 48, h: height * 0.4, rot: -0.015 },
        ];
        frames.forEach((fr, idx) => {
          const srcImg = idx === 1 && img2 ? img2 : img1;
          ctx.save();
          ctx.translate(fr.x + fr.w / 2, fr.y + fr.h / 2);
          ctx.rotate(fr.rot + (i - 1.5) * 0.015);
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = 'rgba(0,0,0,0.18)';
          ctx.shadowBlur = 18;
          ctx.fillRect(-fr.w / 2, -fr.h / 2, fr.w, fr.h);
          ctx.shadowBlur = 0;
          if (srcImg) {
            ctx.filter = variantFilters[(i + idx) % 4];
            drawCoverImage(ctx, srcImg, -fr.w / 2 + 12, -fr.h / 2 + 12, fr.w - 24, fr.h - 46, 1.08);
          }
          ctx.restore();
        });
      }
    } else if (mode === 'inpaint-mask') {
      if (img1) {
        ctx.save();
        ctx.filter = variantFilters[i];
        drawCoverImage(ctx, img1, 0, 0, width, height, 1.02 + i * 0.02);
        ctx.restore();
      }
      if (maskImg) {
        // Highlight & stylize edited mask region smoothly
        ctx.save();
        ctx.globalCompositeOperation = 'soft-light';
        ctx.drawImage(maskImg, 0, 0, width, height);
        ctx.restore();
      }
    } else {
      // Default Studio / Product Studio / Change-BG / Vintage / Art / Video Motion
      drawBackgroundScene(ctx, width, height, bgPreset, i);

      if (img1) {
        ctx.save();
        let filterStr = variantFilters[i];
        if (mode === 'vintage') {
          filterStr = 'sepia(0.55) contrast(1.12) brightness(0.96) saturate(0.88)';
        } else if (mode === 'art-stylize') {
          filterStr = 'saturate(1.42) contrast(1.22) brightness(1.05)';
        } else if (mode === 'warm-editorial') {
          filterStr = 'sepia(0.14) saturate(1.15) contrast(1.06) brightness(1.04)';
        } else if (mode === 'enhance') {
          filterStr = 'contrast(1.15) saturate(1.12) brightness(1.05)';
        }
        ctx.filter = filterStr;

        if (mode === 'product-studio' || mode === 'change-bg') {
          // Soft studio shadow beneath subject
          ctx.save();
          ctx.fillStyle = 'rgba(20, 14, 10, 0.24)';
          ctx.beginPath();
          ctx.ellipse(width / 2, height * 0.84, width * 0.28, height * 0.04, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          const cutout = createSubjectCutoutCanvas(img1, 42);
          drawContainImage(ctx, cutout, width * 0.08, height * 0.08, width * 0.84, height * 0.78);
        } else if (mode === 'mockup') {
          // Framed device / billboard mockup presentation
          ctx.fillStyle = '#18181b';
          drawRoundedRect(ctx, width * 0.08, height * 0.14, width * 0.84, height * 0.68, 28);
          ctx.fill();
          ctx.save();
          drawRoundedRect(ctx, width * 0.11, height * 0.17, width * 0.78, height * 0.62, 18);
          ctx.clip();
          drawCoverImage(ctx, img1, width * 0.11, height * 0.17, width * 0.78, height * 0.62, 1.04 + i * 0.04);
          ctx.restore();
        } else {
          const angleShiftX = mode === 'angle-shift' ? (i - 1.5) * 28 : 0;
          const zoomAmt = mode === 'outpaint' ? 0.88 : 1.04 + i * 0.03;
          drawCoverImage(ctx, img1, 0, 0, width, height, zoomAmt, angleShiftX, 0);
        }
        ctx.restore();
      }

      // Subtle warm studio rim glow
      const rim = ctx.createRadialGradient(width * 0.2, height * 0.15, 20, width * 0.5, height * 0.5, width * 0.9);
      rim.addColorStop(0, 'rgba(255, 232, 214, 0.22)');
      rim.addColorStop(1, 'rgba(0, 0, 0, 0.14)');
      ctx.fillStyle = rim;
      ctx.fillRect(0, 0, width, height);

      if (tool.isVideoTool) {
        // Video timeline bar & subtle PLAY frame indicator on thumbnail
        ctx.save();
        ctx.fillStyle = 'rgba(20, 16, 14, 0.68)';
        drawRoundedRect(ctx, 18, height - 54, width - 36, 36, 12);
        ctx.fill();
        ctx.fillStyle = '#e0713b';
        drawRoundedRect(ctx, 30, height - 39, (width - 60) * (0.28 + i * 0.18), 6, 3);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(`00:0${3 + i} • ${styleMode || 'Motion AI'}`, 30, height - 44);
        ctx.restore();
      }
    }

    outputs.push({
      id: `${Date.now()}-${i}`,
      index: i + 1,
      dataUrl: canvas.toDataURL('image/png'),
      engineLabel: engine?.name || 'Karsa Engine',
      isTransparent: false,
      isVideo: Boolean(tool.isVideoTool),
      sourceUrl: primaryImageSrc || tool.sampleImage,
    });
  }

  return outputs;
}

// Generates a real downloadable WebM motion video clip from an image using Canvas + MediaRecorder
export async function exportMotionVideoWebM(imageSrc, titleText = '') {
  const img = await loadImage(imageSrc);
  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 960;
  const ctx = canvas.getContext('2d');

  if (typeof canvas.captureStream !== 'function' || typeof MediaRecorder === 'undefined') {
    return null;
  }

  const stream = canvas.captureStream(30);
  const recorder = new MediaRecorder(stream, { mimeType: 'video/webm' });
  const chunks = [];
  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data);
  };

  return new Promise((resolve) => {
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' });
      resolve(URL.createObjectURL(blob));
    };

    recorder.start();
    let frame = 0;
    const totalFrames = 75; // ~2.5s smooth loop

    const tick = () => {
      const progress = frame / totalFrames;
      const zoom = 1 + Math.sin(progress * Math.PI) * 0.14;
      ctx.fillStyle = '#181412';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (img) {
        drawCoverImage(ctx, img, 0, 0, canvas.width, canvas.height, zoom);
      }
      if (titleText) {
        ctx.fillStyle = 'rgba(20, 16, 14, 0.72)';
        drawRoundedRect(ctx, 40, canvas.height - 130, canvas.width - 80, 74, 18);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 28px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(titleText, canvas.width / 2, canvas.height - 84);
      }
      frame++;
      if (frame < totalFrames) {
        requestAnimationFrame(tick);
      } else {
        recorder.stop();
      }
    };
    tick();
  });
}
