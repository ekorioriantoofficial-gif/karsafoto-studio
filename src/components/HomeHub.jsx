import React, { useMemo, useState } from 'react';
import {
  Sparkles,
  RefreshCw,
  ArrowRight,
  Star,
  Clapperboard,
  Camera,
  Wand2,
  Megaphone,
  Shirt,
  SlidersHorizontal,
  PlusCircle,
} from 'lucide-react';
import { CATEGORIES } from '../data/features';

const CAT_ICONS = {
  'foto-studio': Camera,
  'kenangan-kreatif': Sparkles,
  'produk-marketing': Megaphone,
  'ai-generator': Wand2,
  'super-produk': Shirt,
  'edit-manipulasi': SlidersHorizontal,
  'video-motion': Clapperboard,
};

export default function HomeHub({
  features,
  recentToolIds,
  favoriteToolIds,
  onToggleFavorite,
  onSelectTool,
  onOpenUpdates,
  hasPendingUpdate,
  appVersion,
}) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const newestTools = useMemo(() => features.filter((f) => f.isNew).slice(0, 8), [features]);

  const filteredTools = useMemo(() => {
    if (selectedCategory === 'all') return features;
    if (selectedCategory === 'favorites') {
      return features.filter((f) => favoriteToolIds.includes(f.id));
    }
    return features.filter((f) => f.categoryId === selectedCategory);
  }, [features, selectedCategory, favoriteToolIds]);

  const recentTools = useMemo(
    () => recentToolIds.map((id) => features.find((f) => f.id === id)).filter(Boolean),
    [recentToolIds, features]
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Hero Banner */}
      <section className="hero-banner">
        <div>
          <h2 className="hero-title">Studio Foto &amp; Video AI Lengkap dalam Satu Workspace</h2>
          <p className="hero-subtitle">
            Terinspirasi dari workflow studio serba cepat: buat Pas Foto, Headshot, Foto Produk,
            Banner Iklan, Sketsa ke Gambar, hingga Video TikTok/Reels — dilengkapi{' '}
            <strong>{features.length} fitur aktif</strong>, slider Before/After, dan pembaruan
            fitur otomatis.
          </p>
        </div>
        <div className="hero-cta-group">
          <button
            id="hero-pasfoto-btn"
            type="button"
            className="hero-btn-primary"
            onClick={() => onSelectTool('pas-foto-warna')}
          >
            <Camera size={16} />
            <span>Mulai Pas Foto</span>
          </button>
          <button
            id="hero-update-btn"
            type="button"
            className="hero-btn-secondary"
            onClick={onOpenUpdates}
          >
            <RefreshCw size={15} />
            <span>
              {hasPendingUpdate ? 'Pasang Update v6.3.0' : `Versi v${appVersion} Terbaru`}
            </span>
          </button>
        </div>
      </section>

      {/* Terakhir Dipakai */}
      {recentTools.length > 0 && (
        <section className="workspace-content-card" style={{ padding: '18px 20px', gap: '12px' }}>
          <div className="results-header">
            <h3 className="results-heading">Terakhir Digunakan</h3>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Akses cepat proyek Anda
            </span>
          </div>
          <div className="pill-group">
            {recentTools.map((tool) => (
              <button
                key={tool.id}
                type="button"
                className="studio-pill"
                onClick={() => onSelectTool(tool.id)}
              >
                {tool.name}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Sorotan Fitur Terbaru */}
      <section className="workspace-content-card" style={{ padding: '18px 20px', gap: '14px' }}>
        <div className="results-header">
          <h3 className="results-heading">
            <Sparkles size={17} color="var(--accent)" />
            <span>Sorotan Fitur Terbaru (v{appVersion})</span>
          </h3>
          <button
            type="button"
            className="sample-fill-btn"
            onClick={() => onSelectTool('custom-tool-builder')}
          >
            <PlusCircle size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            Tambah Fitur Kustom
          </button>
        </div>

        <div className="home-tools-grid">
          {newestTools.map((tool) => {
            const IconComp = CAT_ICONS[tool.categoryId] || Sparkles;
            return (
              <button
                key={tool.id}
                type="button"
                className="home-tool-card"
                onClick={() => onSelectTool(tool.id)}
              >
                <div className="home-tool-top">
                  <span className="home-tool-icon">
                    <IconComp size={17} />
                  </span>
                  <span
                    style={{
                      fontSize: '0.67rem',
                      fontWeight: 800,
                      color: '#15803d',
                      background: '#dcfce7',
                      padding: '2px 7px',
                      borderRadius: '999px',
                    }}
                  >
                    TERBARU
                  </span>
                </div>
                <h4 className="home-tool-name">{tool.name}</h4>
                <p className="home-tool-desc">{tool.description}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Katalog Semua Fitur dengan Filter Kategori */}
      <section className="workspace-content-card" style={{ padding: '18px 20px', gap: '16px' }}>
        <div className="results-header" style={{ flexWrap: 'wrap' }}>
          <h3 className="results-heading">Semua Fitur Studio ({filteredTools.length})</h3>
          <div className="pill-group">
            <button
              type="button"
              className={`studio-pill ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              Semua ({features.length})
            </button>
            <button
              type="button"
              className={`studio-pill ${selectedCategory === 'favorites' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('favorites')}
            >
              Favorit ({favoriteToolIds.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`studio-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="home-tools-grid">
          {filteredTools.map((tool) => {
            const IconComp = CAT_ICONS[tool.categoryId] || Sparkles;
            const isFav = favoriteToolIds.includes(tool.id);
            return (
              <div
                key={tool.id}
                className="home-tool-card"
                role="button"
                tabIndex={0}
                onClick={() => onSelectTool(tool.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onSelectTool(tool.id);
                }}
              >
                <div className="home-tool-top">
                  <span className="home-tool-icon">
                    <IconComp size={17} />
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {tool.isNew && (
                      <span
                        style={{
                          fontSize: '0.64rem',
                          fontWeight: 800,
                          color: 'var(--accent)',
                          background: 'var(--accent-soft)',
                          padding: '2px 7px',
                          borderRadius: '999px',
                        }}
                      >
                        NEW
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(tool.id);
                      }}
                      aria-label={isFav ? 'Hapus dari favorit' : 'Simpan ke favorit'}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: isFav ? '#d97706' : 'var(--text-muted)',
                        padding: 2,
                      }}
                    >
                      <Star size={15} fill={isFav ? '#d97706' : 'none'} />
                    </button>
                  </div>
                </div>
                <h4 className="home-tool-name">{tool.name}</h4>
                <p className="home-tool-desc">{tool.description}</p>
                <div
                  style={{
                    marginTop: 'auto',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--accent)',
                  }}
                >
                  <span>Buka Studio</span>
                  <ArrowRight size={13} />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
