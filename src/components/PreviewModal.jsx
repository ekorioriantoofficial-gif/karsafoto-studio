import React, { useState } from 'react';
import { X, Download, Film, Wand2, MoveHorizontal } from 'lucide-react';
import { exportMotionVideoWebM } from '../utils/studioProcessor';

export default function PreviewModal({
  item,
  originalSrc,
  toolName,
  bigTitle,
  onClose,
  onSendToEdit,
}) {
  const [sliderPos, setSliderPos] = useState(55);
  const [exportingVideo, setExportingVideo] = useState(false);

  if (!item) return null;

  const handleDownloadImage = () => {
    const a = document.createElement('a');
    a.href = item.dataUrl;
    a.download = `karsafoto-${toolName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${item.index}.png`;
    a.click();
  };

  const handleDownloadVideo = async () => {
    setExportingVideo(true);
    try {
      const videoUrl = await exportMotionVideoWebM(item.dataUrl, bigTitle || toolName);
      if (videoUrl) {
        const a = document.createElement('a');
        a.href = videoUrl;
        a.download = `karsafoto-motion-${item.index}.webm`;
        a.click();
      } else {
        handleDownloadImage();
      }
    } finally {
      setExportingVideo(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>
              Pratinjau Hasil #{item.index} — {toolName}
            </h3>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Geser pembanding untuk melihat perbedaan foto asli vs hasil studio ({item.engineLabel})
            </span>
          </div>
          <button type="button" className="icon-btn-outline" onClick={onClose} aria-label="Tutup">
            <X size={16} />
          </button>
        </div>

        {/* Before / After Comparison Slider */}
        {originalSrc ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div className="compare-container">
              <img src={item.dataUrl} alt="Hasil Studio" className="compare-img" />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                }}
              >
                <img src={originalSrc} alt="Foto Asli" className="compare-img" />
              </div>

              <div className="compare-divider" style={{ left: `${sliderPos}%` }}>
                <div className="compare-knob">
                  <MoveHorizontal size={15} />
                </div>
              </div>

              <span className="compare-badge-left">SEBELUM</span>
              <span className="compare-badge-right">SESUDAH</span>
            </div>

            <input
              type="range"
              min={5}
              max={95}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Geser perbandingan sebelum dan sesudah"
              style={{ width: '100%', accentColor: 'var(--accent)' }}
            />
          </div>
        ) : (
          <div className="compare-container">
            <img src={item.dataUrl} alt="Hasil Studio" className="compare-img" />
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="icon-btn-outline"
            onClick={() => {
              onSendToEdit(item.dataUrl);
              onClose();
            }}
          >
            <Wand2 size={15} />
            <span>Lanjut Edit di Kuas Ajaib / Perbaiki Foto</span>
          </button>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {item.isVideo && (
              <button
                type="button"
                className="icon-btn-outline"
                onClick={handleDownloadVideo}
                disabled={exportingVideo}
              >
                <Film size={15} />
                <span>{exportingVideo ? 'Merender Video...' : 'Unduh Klip Video (.webm)'}</span>
              </button>
            )}
            <button
              type="button"
              className="generate-btn"
              style={{ width: 'auto', padding: '10px 18px' }}
              onClick={handleDownloadImage}
            >
              <Download size={16} />
              <span>Unduh Hasil HD (PNG)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
