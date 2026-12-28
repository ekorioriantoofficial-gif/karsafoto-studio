import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Upload,
  Sparkles,
  Eye,
  Download,
  Shuffle,
  Pencil,
  Trash2,
  Loader2,
  ImagePlus,
  Eraser,
  PlusCircle,
} from 'lucide-react';
import { CATEGORIES, RATIO_OPTIONS } from '../data/features';
import { generateStudioOutputs } from '../utils/studioProcessor';

function BrushMaskCanvas({ imageSrc, onMaskChange }) {
  const canvasRef = useRef(null);
  const [drawing, setDrawing] = useState(false);
  const [brushSize, setBrushSize] = useState(26);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    onMaskChange('');
  }, [imageSrc]);

  const getPos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const paintAt = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const { x, y } = getPos(e);
    ctx.fillStyle = 'rgba(224, 109, 83, 0.55)';
    ctx.beginPath();
    ctx.arc(x, y, brushSize, 0, Math.PI * 2);
    ctx.fill();
  };

  const finishStroke = () => {
    if (!drawing) return;
    setDrawing(false);
    if (canvasRef.current) {
      onMaskChange(canvasRef.current.toDataURL('image/png'));
    }
  };

  const clearMask = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    onMaskChange('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div className="brush-toolbar">
        <span>Coret area yang ingin diubah/dihapus:</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input
            type="range"
            min={10}
            max={50}
            value={brushSize}
            onChange={(e) => setBrushSize(Number(e.target.value))}
            aria-label="Ukuran kuas"
            style={{ width: 80, accentColor: 'var(--accent)' }}
          />
          <button type="button" className="sample-fill-btn" onClick={clearMask}>
            <Eraser size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            Bersihkan
          </button>
        </div>
      </div>

      <div className="brush-canvas-wrap" style={{ position: 'relative' }}>
        <img
          src={imageSrc}
          alt="Area Kuas Ajaib"
          style={{ width: '100%', maxHeight: 260, objectFit: 'contain', display: 'block' }}
        />
        <canvas
          ref={canvasRef}
          width={600}
          height={450}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          onMouseDown={(e) => {
            setDrawing(true);
            paintAt(e);
          }}
          onMouseMove={(e) => drawing && paintAt(e)}
          onMouseUp={finishStroke}
          onMouseLeave={finishStroke}
          onTouchStart={(e) => {
            setDrawing(true);
            paintAt(e);
          }}
          onTouchMove={(e) => drawing && paintAt(e)}
          onTouchEnd={finishStroke}
        />
      </div>
    </div>
  );
}

export default function ToolWorkspace({
  tool,
  engines,
  selectedEngineId,
  onSelectEngine,
  apiSettings,
  preloadedImage,
  onClearPreloadedImage,
  onSaveHistory,
  onOpenPreview,
  onSendToEdit,
  onAddCustomTool,
}) {
  const [primaryImage, setPrimaryImage] = useState('');
  const [secondaryImage, setSecondaryImage] = useState('');
  const [logoImage, setLogoImage] = useState('');
  const [maskDataUrl, setMaskDataUrl] = useState('');
  const [bgPreset, setBgPreset] = useState(tool.bgPresets?.[0] || 'Auto');
  const [styleMode, setStyleMode] = useState(tool.styleModes?.[0] || 'Realistis');
  const [ratio, setRatio] = useState('3:4');
  const [count, setCount] = useState(4);
  const [bigTitle, setBigTitle] = useState('');
  const [smallText, setSmallText] = useState('');
  const [customBgText, setCustomBgText] = useState('');
  const [promptText, setPromptText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState([]);
  const [dragging, setDragging] = useState(false);

  // Custom Tool Builder fields
  const [newToolName, setNewToolName] = useState('');
  const [newToolCategory, setNewToolCategory] = useState('produk-marketing');
  const [newToolPrompt, setNewToolPrompt] = useState('');
  const [builderFeedback, setBuilderFeedback] = useState('');

  useEffect(() => {
    setBgPreset(tool.bgPresets?.[0] || 'Auto');
    setStyleMode(tool.styleModes?.[0] || 'Realistis');
    setResults([]);
    setMaskDataUrl('');
    setSecondaryImage('');
    setLogoImage('');
    setBuilderFeedback('');
    if (preloadedImage) {
      setPrimaryImage(preloadedImage);
      onClearPreloadedImage();
    } else {
      setPrimaryImage('');
    }
  }, [tool.id]);

  const readFileAsDataUrl = (file, setter) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setter(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  const handleUseSample = () => {
    setPrimaryImage(tool.sampleImage || '/samples/portrait.jpg');
    if (tool.hasTitleInputs && !bigTitle) {
      setBigTitle(tool.id === 'banner-iklan' ? 'Kopi Susu Gula Aren Premium' : 'Promo Spesial Akhir Tahun');
      setSmallText('Diskon 30% • Tersedia Pengiriman Instan Hari Ini');
    }
  };

  const handleGenerate = async (e) => {
    e?.preventDefault();
    setIsGenerating(true);
    try {
      const engine = engines.find((eng) => eng.id === selectedEngineId) || engines[0];
      const generated = await generateStudioOutputs({
        tool,
        primaryImageSrc: primaryImage || tool.sampleImage,
        secondaryImageSrc: secondaryImage,
        logoImageSrc: logoImage,
        maskDataUrl,
        bgPreset: customBgText.trim() || bgPreset,
        styleMode,
        ratio,
        count,
        bigTitle,
        smallText,
        promptText,
        engine,
        apiSettings,
      });
      setResults(generated);
      onSaveHistory({
        id: `hist-${Date.now()}`,
        toolId: tool.id,
        toolName: tool.name,
        createdAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        thumbnail: generated[0]?.dataUrl,
        count: generated.length,
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerateSlot = async (slotIndex) => {
    const engine = engines.find((eng) => eng.id === selectedEngineId) || engines[0];
    const single = await generateStudioOutputs({
      tool,
      primaryImageSrc: primaryImage || tool.sampleImage,
      secondaryImageSrc: secondaryImage,
      logoImageSrc: logoImage,
      maskDataUrl,
      bgPreset: customBgText.trim() || bgPreset,
      styleMode,
      ratio,
      count: 1,
      bigTitle,
      smallText,
      promptText: `${promptText} variasi-${Date.now()}`,
      engine,
      apiSettings,
    });
    if (single[0]) {
      setResults((prev) =>
        prev.map((item, idx) =>
          idx === slotIndex ? { ...single[0], index: item.index } : item
        )
      );
    }
  };

  const handleDownloadDirect = (item) => {
    const a = document.createElement('a');
    a.href = item.dataUrl;
    a.download = `karsafoto-${tool.id}-${item.index}.png`;
    a.click();
  };

  const handleCreateCustomTool = (e) => {
    e.preventDefault();
    if (!newToolName.trim()) return;
    onAddCustomTool({
      name: newToolName.trim(),
      categoryId: newToolCategory,
      description: newToolPrompt.trim() || `Fitur AI kustom untuk ${newToolName.trim()}`,
    });
    setBuilderFeedback(`Fitur "${newToolName.trim()}" berhasil ditambahkan ke navigasi sidebar!`);
    setNewToolName('');
    setNewToolPrompt('');
  };

  if (tool.isBuilder) {
    return (
      <div className="workspace-content-card">
        <div className="tips-strip">
          {tool.tips.map((tip, idx) => (
            <div className="tip-row" key={idx}>
              <span className="tip-check-circle">
                <Check size={12} strokeWidth={3} />
              </span>
              <span>{tip}</span>
            </div>
          ))}
        </div>

        <form onSubmit={handleCreateCustomTool} style={{ maxWidth: 580, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="form-block">
            <label className="form-label" htmlFor="custom-tool-name">
              Nama Fitur Baru <span className="required-star">*</span>
            </label>
            <input
              id="custom-tool-name"
              type="text"
              className="studio-input"
              placeholder="Contoh: Foto Katalog Sepatu Running"
              value={newToolName}
              onChange={(e) => setNewToolName(e.target.value)}
              required
            />
          </div>

          <div className="form-block">
            <label className="form-label" htmlFor="custom-tool-category">
              Pilih Kategori Sidebar
            </label>
            <select
              id="custom-tool-category"
              className="studio-select"
              value={newToolCategory}
              onChange={(e) => setNewToolCategory(e.target.value)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-block">
            <label className="form-label" htmlFor="custom-tool-prompt">
              Instruksi / Template Gaya Otomatis
            </label>
            <textarea
              id="custom-tool-prompt"
              className="studio-textarea"
              placeholder="Jelaskan hasil visual, pencahayaan, atau suasana latar default..."
              value={newToolPrompt}
              onChange={(e) => setNewToolPrompt(e.target.value)}
            />
          </div>

          {builderFeedback && (
            <div
              style={{
                padding: '10px 14px',
                borderRadius: 10,
                background: '#dcfce7',
                color: '#166534',
                fontSize: '0.84rem',
                fontWeight: 600,
              }}
            >
              {builderFeedback}
            </div>
          )}

          <button type="submit" className="generate-btn">
            <PlusCircle size={18} />
            <span>Simpan &amp; Tambahkan ke Navigasi</span>
          </button>
        </form>
      </div>
    );
  }

  const ratioClass =
    ratio === '1:1'
      ? 'ratio-1-1'
      : ratio === '16:9'
        ? 'ratio-16-9'
        : ratio === '9:16'
          ? 'ratio-9-16'
          : '';

  return (
    <div className="workspace-content-card">
      {/* Top Tips Checklist */}
      <div className="tips-strip">
        {(tool.tips || []).map((tip, idx) => (
          <div className="tip-row" key={idx}>
            <span className="tip-check-circle">
              <Check size={12} strokeWidth={3} />
            </span>
            <span>{tip}</span>
          </div>
        ))}
      </div>

      <div className="studio-split">
        {/* Left Form Column */}
        <form className="studio-form-col" onSubmit={handleGenerate}>
          {/* Primary Dashed Coral Dropzone */}
          <div className="form-block">
            <div className="form-label-row">
              <label className="form-label">
                {(tool.uploadLabel || 'Unggah Foto').replace(/\s*\*$/, '')}{' '}
                {tool.requiresUpload && <span className="required-star">*</span>}
              </label>
              <button
                id="use-sample-photo-btn"
                type="button"
                className="sample-fill-btn"
                onClick={handleUseSample}
              >
                Pakai Foto Contoh
              </button>
            </div>

            {primaryImage && tool.hasBrushMask ? (
              <BrushMaskCanvas imageSrc={primaryImage} onMaskChange={setMaskDataUrl} />
            ) : primaryImage ? (
              <div className="uploaded-preview-wrap">
                <img src={primaryImage} alt="Foto yang diunggah" className="uploaded-preview-img" />
                <button
                  type="button"
                  className="uploaded-remove-btn"
                  onClick={() => setPrimaryImage('')}
                >
                  <Trash2 size={12} />
                  <span>Ganti</span>
                </button>
              </div>
            ) : (
              <label
                className={`coral-dropzone ${dragging ? 'dragging' : ''}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  const f = e.dataTransfer.files?.[0];
                  readFileAsDataUrl(f, setPrimaryImage);
                }}
              >
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={(e) => readFileAsDataUrl(e.target.files?.[0], setPrimaryImage)}
                />
                <div className="dropzone-icon-wrap">
                  <Upload size={20} />
                </div>
                <span className="dropzone-title">Klik atau seret gambar ke sini</span>
                <span className="dropzone-hint">JPG, PNG, WEBP • Maks. 15 MB</span>
              </label>
            )}
          </div>

          {/* Optional Second Upload (Gabung Foto / Prewedding / Face Swap) */}
          {tool.hasSecondUpload && (
            <div className="form-block">
              <label className="form-label">{tool.upload2Label || 'Unggah Foto Kedua'}</label>
              {secondaryImage ? (
                <div className="uploaded-preview-wrap">
                  <img src={secondaryImage} alt="Foto kedua" className="uploaded-preview-img" />
                  <button
                    type="button"
                    className="uploaded-remove-btn"
                    onClick={() => setSecondaryImage('')}
                  >
                    <Trash2 size={12} />
                    <span>Hapus</span>
                  </button>
                </div>
              ) : (
                <label className="coral-dropzone" style={{ minHeight: 100, padding: 14 }}>
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(e) => readFileAsDataUrl(e.target.files?.[0], setSecondaryImage)}
                  />
                  <ImagePlus size={18} color="var(--accent)" />
                  <span className="dropzone-hint">Tambahkan foto kedua / wajah referensi</span>
                </label>
              )}
            </div>
          )}

          {/* Optional Logo PNG Upload (Banner Iklan) */}
          {tool.hasLogoUpload && (
            <div className="form-block">
              <label className="form-label">Logo PNG (Opsional)</label>
              {logoImage ? (
                <div className="uploaded-preview-wrap" style={{ padding: 10 }}>
                  <img
                    src={logoImage}
                    alt="Logo brand"
                    style={{ maxHeight: 70, objectFit: 'contain', display: 'block', margin: '0 auto' }}
                  />
                  <button
                    type="button"
                    className="uploaded-remove-btn"
                    onClick={() => setLogoImage('')}
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ) : (
                <label className="coral-dropzone" style={{ minHeight: 84, padding: 12 }}>
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(e) => readFileAsDataUrl(e.target.files?.[0], setLogoImage)}
                  />
                  <span className="dropzone-hint">Klik untuk tempel Logo PNG ke sudut poster</span>
                </label>
              )}
            </div>
          )}

          {/* Banner / Title Inputs */}
          {tool.hasTitleInputs && (
            <>
              <div className="form-block">
                <label className="form-label" htmlFor="input-big-title">
                  Judul Besar <span className="required-star">*</span>
                </label>
                <input
                  id="input-big-title"
                  type="text"
                  className="studio-input"
                  placeholder="Contoh: Open Jahit untuk Berbagai Acara Mu"
                  value={bigTitle}
                  onChange={(e) => setBigTitle(e.target.value)}
                />
              </div>
              <div className="form-block">
                <label className="form-label" htmlFor="input-small-text">
                  Teks Kecil (Opsional)
                </label>
                <input
                  id="input-small-text"
                  type="text"
                  className="studio-input"
                  placeholder="Contoh: Jahit rapi, konsultasi gratis, kirim seluruh Indonesia"
                  value={smallText}
                  onChange={(e) => setSmallText(e.target.value)}
                />
              </div>
            </>
          )}

          {/* Pilih Background Pills */}
          <div className="form-block">
            <label className="form-label">Pilih Background</label>
            <div className="pill-group">
              {(tool.bgPresets || []).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={`studio-pill ${bgPreset === preset ? 'active' : ''}`}
                  onClick={() => setBgPreset(preset)}
                >
                  {preset}
                </button>
              ))}
            </div>
            <input
              type="text"
              className="studio-input"
              placeholder="Background yang Kamu Mau (Opsional, misal: dinding cream, daun monstera)"
              value={customBgText}
              onChange={(e) => setCustomBgText(e.target.value)}
            />
          </div>

          {/* Tujuan / Gaya Pills */}
          <div className="form-block">
            <label className="form-label">Tujuan &amp; Gaya Visual</label>
            <div className="pill-group">
              {(tool.styleModes || []).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  className={`studio-pill ${styleMode === mode ? 'active' : ''}`}
                  onClick={() => setStyleMode(mode)}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Rasio & Jumlah */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 12 }}>
            <div className="form-block">
              <label className="form-label">Rasio Foto</label>
              <div className="pill-group">
                {RATIO_OPTIONS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`studio-pill ${ratio === r ? 'active' : ''}`}
                    onClick={() => setRatio(r)}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-block">
              <label className="form-label">Jumlah</label>
              <div className="pill-group">
                {[1, 2, 4].map((num) => (
                  <button
                    key={num}
                    type="button"
                    className={`studio-pill ${count === num ? 'active' : ''}`}
                    onClick={() => setCount(num)}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Keinginan / Prompt Opsional */}
          <div className="form-block">
            <label className="form-label" htmlFor="input-prompt-extra">
              Keinginan / Detail Tambahan (Opsional)
            </label>
            <textarea
              id="input-prompt-extra"
              className="studio-textarea"
              placeholder="Deskripsikan pencahayaan, warna pakaian, ekspresi, atau suasana khusus..."
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
            />
          </div>

          {/* Model AI Selector */}
          <div className="form-block">
            <label className="form-label" htmlFor="engine-select">
              Model / Engine AI
            </label>
            <select
              id="engine-select"
              className="studio-select"
              value={selectedEngineId}
              onChange={(e) => onSelectEngine(e.target.value)}
            >
              {engines.map((eng) => (
                <option key={eng.id} value={eng.id}>
                  {eng.name} ({eng.badge})
                </option>
              ))}
            </select>
          </div>

          <button id="generate-submit-btn" type="submit" className="generate-btn" disabled={isGenerating}>
            {isGenerating ? (
              <>
                <Loader2 size={18} className="spin" />
                <span>Sedang Memproses Studio AI...</span>
              </>
            ) : (
              <>
                <Sparkles size={18} />
                <span>Generate {count} Variasi Karya</span>
              </>
            )}
          </button>
        </form>

        {/* Right Results Column - Iconic 2x2 Grid */}
        <div className="studio-results-col">
          <div className="results-header">
            <h3 className="results-heading">
              Hasil Studio ({results.length > 0 ? `${results.length} Variasi Siap` : 'Belum Digenerate'})
            </h3>
            {results.length > 0 && (
              <span style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                Klik ikon mata untuk geser Before/After
              </span>
            )}
          </div>

          {results.length === 0 ? (
            <div className="results-empty-state">
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 16,
                  background: 'var(--accent-soft)',
                  color: 'var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Sparkles size={24} />
              </div>
              <h4 style={{ margin: 0, fontSize: '0.98rem' }}>Siap Membuat {tool.name}</h4>
              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)', maxWidth: 360 }}>
                Unggah foto Anda atau klik <strong>Pakai Foto Contoh</strong> di sebelah kiri, lalu
                tekan tombol Generate untuk melihat 4 hasil variasi #1 sampai #4.
              </p>
            </div>
          ) : (
            <div className="results-grid-2x2">
              {results.map((item, idx) => (
                <div key={item.id} className={`result-card ${ratioClass}`}>
                  <img
                    src={item.dataUrl}
                    alt={`${tool.name} hasil #${item.index}`}
                    className="result-media"
                    style={
                      item.isTransparent
                        ? {
                            backgroundImage:
                              'linear-gradient(45deg, #e5e7eb 25%, transparent 25%), linear-gradient(-45deg, #e5e7eb 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e5e7eb 75%), linear-gradient(-45deg, transparent 75%, #e5e7eb 75%)',
                            backgroundSize: '20px 20px',
                            backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
                          }
                        : undefined
                    }
                  />
                  <span className="result-index-badge">#{item.index}</span>
                  <span className="result-engine-tag">{item.engineLabel}</span>

                  {/* Circular Dark-Charcoal Orange-Bordered Action Buttons */}
                  <div className="result-action-bar">
                    <button
                      type="button"
                      className="result-circle-btn"
                      title="Lihat & Bandingkan Before/After"
                      aria-label={`Lihat hasil #${item.index}`}
                      onClick={() =>
                        onOpenPreview(item, primaryImage || tool.sampleImage, tool.name, bigTitle)
                      }
                    >
                      <Eye size={15} />
                    </button>
                    <button
                      type="button"
                      className="result-circle-btn"
                      title="Unduh Gambar HD"
                      aria-label={`Unduh hasil #${item.index}`}
                      onClick={() => handleDownloadDirect(item)}
                    >
                      <Download size={15} />
                    </button>
                    <button
                      type="button"
                      className="result-circle-btn"
                      title="Buat Variasi Baru"
                      aria-label={`Variasi ulang #${item.index}`}
                      onClick={() => handleRegenerateSlot(idx)}
                    >
                      <Shuffle size={14} />
                    </button>
                    <button
                      type="button"
                      className="result-circle-btn"
                      title="Edit Lanjutan"
                      aria-label={`Edit lanjutan #${item.index}`}
                      onClick={() => onSendToEdit(item.dataUrl)}
                    >
                      <Pencil size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
