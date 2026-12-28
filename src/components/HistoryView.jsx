import React from 'react';
import { Trash2, ArrowRight, History } from 'lucide-react';

export default function HistoryView({ historyItems, onClearHistory, onSelectTool }) {
  return (
    <div className="workspace-content-card">
      <div className="results-header">
        <div>
          <h3 className="results-heading">
            <History size={18} color="var(--accent)" />
            <span>Riwayat Karya Studio ({historyItems.length})</span>
          </h3>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Disimpan otomatis di browser Anda untuk akses cepat
          </span>
        </div>
        {historyItems.length > 0 && (
          <button type="button" className="icon-btn-outline" onClick={onClearHistory}>
            <Trash2 size={14} />
            <span>Bersihkan Riwayat</span>
          </button>
        )}
      </div>

      {historyItems.length === 0 ? (
        <div className="results-empty-state">
          <History size={28} color="var(--accent)" />
          <h4 style={{ margin: 0 }}>Belum Ada Riwayat Karya</h4>
          <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            Setiap karya yang Anda generate akan tercatat di sini secara otomatis.
          </p>
        </div>
      ) : (
        <div className="home-tools-grid">
          {historyItems.map((item) => (
            <div key={item.id} className="home-tool-card" onClick={() => onSelectTool(item.toolId)}>
              {item.thumbnail && (
                <img
                  src={item.thumbnail}
                  alt={item.toolName}
                  style={{
                    width: '100%',
                    height: 150,
                    objectFit: 'cover',
                    borderRadius: 9,
                  }}
                />
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '0.86rem' }}>{item.toolName}</strong>
                <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  {item.createdAt}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.76rem',
                  color: 'var(--accent)',
                  fontWeight: 700,
                }}
              >
                <span>{item.count} variasi dibuat</span>
                <ArrowRight size={13} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
