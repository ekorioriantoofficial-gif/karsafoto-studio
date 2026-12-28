import React, { useState } from 'react';
import { X, KeyRound, Globe, Sun, Moon } from 'lucide-react';

export default function SettingsModal({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  apiSettings,
  onSaveSettings,
}) {
  const [provider, setProvider] = useState(apiSettings?.provider || 'local');
  const [apiKey, setApiKey] = useState(apiSettings?.apiKey || '');
  const [manifestUrl, setManifestUrl] = useState(
    apiSettings?.manifestUrl || './updates/feature-manifest.json'
  );
  const [savedNotice, setSavedNotice] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    onSaveSettings({
      provider,
      apiKey: apiKey.trim(),
      manifestUrl: manifestUrl.trim() || './updates/feature-manifest.json',
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" style={{ maxWidth: 540 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>
              Pengaturan Engine &amp; Auto-Update
            </h3>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Atur tema tampilan, koneksi API opsional, dan sumber manifest fitur terbaru
            </span>
          </div>
          <button type="button" className="icon-btn-outline" onClick={onClose} aria-label="Tutup">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
          <div className="form-block">
            <label className="form-label">Tema Tampilan Studio</label>
            <div className="pill-group">
              <button
                type="button"
                className={`studio-pill ${theme === 'light' ? 'active' : ''}`}
                onClick={() => theme !== 'light' && onToggleTheme()}
              >
                <Sun size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                Terang Studio
              </button>
              <button
                type="button"
                className={`studio-pill ${theme === 'dark' ? 'active' : ''}`}
                onClick={() => theme !== 'dark' && onToggleTheme()}
              >
                <Moon size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                Gelap Studio
              </button>
            </div>
          </div>

          <div className="form-block">
            <label className="form-label" htmlFor="provider-select">
              <KeyRound size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              Mode Pemrosesan Gambar
            </label>
            <select
              id="provider-select"
              className="studio-select"
              value={provider}
              onChange={(e) => setProvider(e.target.value)}
            >
              <option value="local">Karsa Studio Engine (Lokal Instan &amp; Gratis)</option>
              <option value="openai">OpenAI Image API (BYOK - Pakai API Key Sendiri)</option>
            </select>
          </div>

          {provider === 'openai' && (
            <div className="form-block">
              <label className="form-label" htmlFor="api-key-input">
                API Key (Disimpan lokal di browser Anda)
              </label>
              <input
                id="api-key-input"
                type="password"
                className="studio-input"
                placeholder="sk-..."
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
              />
            </div>
          )}

          <div className="form-block">
            <label className="form-label" htmlFor="manifest-url-input">
              <Globe size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              URL Feed Pembaruan Fitur (JSON Manifest)
            </label>
            <input
              id="manifest-url-input"
              type="text"
              className="studio-input"
              value={manifestUrl}
              onChange={(e) => setManifestUrl(e.target.value)}
            />
            <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Aplikasi otomatis membaca file JSON ini untuk menarik fitur &amp; model AI terbaru.
            </span>
          </div>

          {savedNotice && (
            <div
              style={{
                padding: '9px 12px',
                borderRadius: 9,
                background: '#dcfce7',
                color: '#166534',
                fontSize: '0.82rem',
                fontWeight: 600,
              }}
            >
              Pengaturan tersimpan!
            </div>
          )}

          <button type="submit" className="generate-btn">
            Simpan Pengaturan
          </button>
        </form>
      </div>
    </div>
  );
}
