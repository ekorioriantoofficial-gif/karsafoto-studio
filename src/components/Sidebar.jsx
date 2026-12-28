import React, { useMemo, useState } from 'react';
import {
  Camera,
  Sparkles,
  Megaphone,
  Wand2,
  Shirt,
  SlidersHorizontal,
  Clapperboard,
  Search,
  X,
  Home,
  ChevronDown,
  ChevronRight,
  History,
  RefreshCw,
} from 'lucide-react';
import { CATEGORIES } from '../data/features';

const ICON_MAP = {
  Camera,
  Sparkles,
  Megaphone,
  Wand2,
  Shirt,
  SlidersHorizontal,
  Clapperboard,
};

export default function Sidebar({
  features,
  activeView,
  activeToolId,
  searchQuery,
  onSearchChange,
  onSelectHome,
  onSelectHistory,
  onOpenUpdates,
  onSelectTool,
  appVersion,
  hasPendingUpdate,
  mobileOpen,
  onCloseMobile,
}) {
  const [openCategories, setOpenCategories] = useState(() => {
    const initial = {};
    CATEGORIES.forEach((cat) => {
      initial[cat.id] = true;
    });
    return initial;
  });

  const toggleCategory = (catId) => {
    setOpenCategories((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const groupedFeatures = useMemo(() => {
    return CATEGORIES.map((cat) => {
      const items = features.filter((f) => {
        if (f.categoryId !== cat.id) return false;
        if (!normalizedQuery) return true;
        return (
          f.name.toLowerCase().includes(normalizedQuery) ||
          f.description.toLowerCase().includes(normalizedQuery)
        );
      });
      return { ...cat, items };
    }).filter((cat) => (normalizedQuery ? cat.items.length > 0 : true));
  }, [features, normalizedQuery]);

  return (
    <>
      {mobileOpen && <div className="sidebar-overlay" onClick={onCloseMobile} />}
      <aside className={`studio-sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Navigasi Fitur KarsaFoto">
        {/* Brand Header inspired by mantrafoto PRO */}
        <div className="brand-header">
          <div className="brand-lockup">
            <div className="brand-lens-icon" aria-hidden="true">
              <Camera size={15} color="#ffffff" />
            </div>
            <span className="brand-wordmark">karsafoto</span>
            <div className="brand-badges">
              <span className="badge-studio">STUDIO</span>
              <span className="brand-version">v{appVersion}</span>
            </div>
          </div>
          {mobileOpen && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="sidebar-search-clear"
              aria-label="Tutup menu"
              style={{ position: 'static' }}
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Search Bar */}
        <div className="sidebar-search-box">
          <Search size={15} className="sidebar-search-icon" />
          <input
            id="sidebar-search-input"
            type="text"
            className="sidebar-search-input"
            placeholder="Cari fitur..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="sidebar-search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Hapus pencarian"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Beranda + Quick Pills */}
        <div className="sidebar-quick-actions">
          <button
            id="nav-beranda-btn"
            type="button"
            className={`sidebar-home-btn ${activeView === 'home' ? 'active' : ''}`}
            onClick={() => {
              onSelectHome();
              onCloseMobile();
            }}
          >
            <span className="sidebar-home-left">
              <Home size={16} />
              <span>Beranda</span>
            </span>
          </button>

          <div className="sidebar-sub-pills">
            <button
              id="nav-riwayat-btn"
              type="button"
              className={`sidebar-mini-btn ${activeView === 'history' ? 'active' : ''}`}
              onClick={() => {
                onSelectHistory();
                onCloseMobile();
              }}
            >
              <History size={13} />
              <span>Riwayat</span>
            </button>
            <button
              id="nav-update-btn"
              type="button"
              className="sidebar-mini-btn"
              onClick={() => {
                onOpenUpdates();
                onCloseMobile();
              }}
            >
              <RefreshCw size={13} />
              <span>{hasPendingUpdate ? 'Update!' : 'Terbaru'}</span>
            </button>
          </div>
        </div>

        {/* NAVIGASI + Live Count Badge */}
        <div className="sidebar-nav-header">
          <span>NAVIGASI</span>
          <span className="nav-count-badge" title="Total fitur aktif">
            {features.length}
          </span>
        </div>

        {/* Collapsible Category Accordions */}
        <div className="sidebar-scroll">
          {groupedFeatures.length === 0 ? (
            <div style={{ padding: '16px 8px', fontSize: '0.8rem', opacity: 0.85, textAlign: 'center' }}>
              Fitur &ldquo;{searchQuery}&rdquo; tidak ditemukan.
            </div>
          ) : (
            groupedFeatures.map((cat) => {
              const IconComp = ICON_MAP[cat.icon] || Sparkles;
              const isOpen = normalizedQuery ? true : openCategories[cat.id];
              return (
                <div className="cat-group" key={cat.id}>
                  <button
                    type="button"
                    className="cat-trigger"
                    onClick={() => toggleCategory(cat.id)}
                    aria-expanded={isOpen}
                  >
                    <span className="cat-trigger-left">
                      <IconComp size={13} />
                      <span>{cat.label}</span>
                      {cat.isNewCategory && <span className="pill-new-mini">BARU</span>}
                    </span>
                    {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  </button>

                  {isOpen && (
                    <div className="cat-items">
                      {cat.items.map((tool) => {
                        const isActive = activeView === 'tool' && activeToolId === tool.id;
                        return (
                          <button
                            key={tool.id}
                            id={`nav-tool-${tool.id}`}
                            type="button"
                            className={`tool-nav-item ${isActive ? 'active' : ''}`}
                            onClick={() => {
                              onSelectTool(tool.id);
                              onCloseMobile();
                            }}
                          >
                            <span className="tool-nav-label">
                              {tool.featured && <span className="tool-diamond">◆</span>}
                              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                {tool.name}
                              </span>
                            </span>
                            {tool.isNew && <span className="pill-new-mini">NEW</span>}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer Live Update Indicator */}
        <div className="sidebar-footer">
          <button
            type="button"
            className="update-status-pill"
            onClick={onOpenUpdates}
            title="Cek pembaruan fitur otomatis"
          >
            <span className="status-dot-live" />
            <span>
              {hasPendingUpdate ? 'Pembaruan v6.3.0 tersedia' : `Fitur v${appVersion} Aktif`}
            </span>
          </button>
        </div>
      </aside>
    </>
  );
}
