import React from 'react';
import { X, RefreshCw, CheckCircle2, Sparkles, DownloadCloud } from 'lucide-react';

export default function UpdateCenterModal({
  isOpen,
  onClose,
  appVersion,
  manifest,
  isChecking,
  hasPendingUpdate,
  onCheckUpdates,
  onInstallUpdates,
  lastCheckedAt,
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
              Pusat Pembaruan Fitur &amp; Engine AI
            </h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Versi terpasang: <strong>v{appVersion}</strong> • Terakhir cek:{' '}
              {lastCheckedAt || 'Baru saja'}
            </span>
          </div>
          <button type="button" className="icon-btn-outline" onClick={onClose} aria-label="Tutup">
            <X size={16} />
          </button>
        </div>

        {/* Live Update Banner */}
        <div
          style={{
            padding: '16px 18px',
            borderRadius: '14px',
            background: hasPendingUpdate ? 'var(--accent-soft)' : 'var(--surface-subtle)',
            border: '1px solid var(--border-soft)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {hasPendingUpdate ? (
              <DownloadCloud size={24} color="var(--accent)" />
            ) : (
              <CheckCircle2 size={24} color="#16a34a" />
            )}
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>
                {hasPendingUpdate
                  ? `Pembaruan Fitur v${manifest?.latestVersion} Tersedia!`
                  : 'Semua Fitur & Engine Sudah Paling Baru'}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {hasPendingUpdate
                  ? `${manifest?.upcomingFeatures?.length || 4} fitur baru + engine ${manifest?.newEngines?.[0]?.name || 'terbaru'} siap dipasang ke navigasi.`
                  : 'Sinkronisasi manifest aktif. Fitur baru akan muncul otomatis saat rilis tersedia.'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="icon-btn-outline"
              onClick={onCheckUpdates}
              disabled={isChecking}
            >
              <RefreshCw size={14} className={isChecking ? 'spin' : ''} />
              <span>{isChecking ? 'Memeriksa...' : 'Cek Ulang'}</span>
            </button>
            {hasPendingUpdate && (
              <button
                id="install-updates-btn"
                type="button"
                className="generate-btn"
                style={{ width: 'auto', padding: '9px 16px', fontSize: '0.84rem' }}
                onClick={onInstallUpdates}
              >
                <Sparkles size={15} />
                <span>Pasang Update Sekarang</span>
              </button>
            )}
          </div>
        </div>

        {/* Preview of New Installable Tools */}
        {hasPendingUpdate && manifest?.upcomingFeatures?.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700 }}>
              Fitur yang Akan Ditambahkan di v{manifest.latestVersion}:
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: 8,
              }}
            >
              {manifest.upcomingFeatures.map((uf) => (
                <div key={uf.id} className="changelog-item" style={{ padding: '10px 12px' }}>
                  <strong style={{ fontSize: '0.84rem' }}>{uf.name}</strong>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {uf.description}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Release History Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h4 style={{ margin: 0, fontSize: '0.9rem', fontWeight: 700 }}>
            Riwayat Pembaruan Fitur (Changelog)
          </h4>
          {(manifest?.changelog || []).map((entry) => (
            <div className="changelog-item" key={entry.version}>
              <div className="changelog-top">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="version-tag">v{entry.version}</span>
                  <strong style={{ fontSize: '0.88rem' }}>{entry.title}</strong>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{entry.date}</span>
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {entry.highlights.map((h, i) => (
                  <li key={i} style={{ marginBottom: 3 }}>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
