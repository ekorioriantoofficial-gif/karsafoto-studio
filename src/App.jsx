import React, { useEffect, useMemo, useState } from 'react';
import { Menu, RefreshCw, Settings, Sun, Moon, Cpu } from 'lucide-react';
import { AI_ENGINES, CATEGORIES, INITIAL_FEATURES, SAMPLE_ASSET_MAP } from './data/features';
import Sidebar from './components/Sidebar';
import HomeHub from './components/HomeHub';
import ToolWorkspace from './components/ToolWorkspace';
import HistoryView from './components/HistoryView';
import PreviewModal from './components/PreviewModal';
import UpdateCenterModal from './components/UpdateCenterModal';
import SettingsModal from './components/SettingsModal';

const STORAGE_KEYS = {
  theme: 'karsafoto_theme',
  installedVersion: 'karsafoto_version',
  installedUpdates: 'karsafoto_installed_updates',
  customTools: 'karsafoto_custom_tools',
  history: 'karsafoto_history',
  recent: 'karsafoto_recent',
  favorites: 'karsafoto_favorites',
  apiSettings: 'karsafoto_api_settings',
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem(STORAGE_KEYS.theme) || 'light');
  const [appVersion, setAppVersion] = useState(
    () => localStorage.getItem(STORAGE_KEYS.installedVersion) || '6.2.0'
  );
  const [installedUpdates, setInstalledUpdates] = useState(() =>
    loadJson(STORAGE_KEYS.installedUpdates, [])
  );
  const [customTools, setCustomTools] = useState(() => loadJson(STORAGE_KEYS.customTools, []));
  const [historyItems, setHistoryItems] = useState(() => loadJson(STORAGE_KEYS.history, []));
  const [recentToolIds, setRecentToolIds] = useState(() =>
    loadJson(STORAGE_KEYS.recent, ['pas-foto-warna', 'photoshoot-produk', 'banner-iklan'])
  );
  const [favoriteToolIds, setFavoriteToolIds] = useState(() =>
    loadJson(STORAGE_KEYS.favorites, ['pas-foto-warna', 'studio-hijab', 'kuas-ajaib'])
  );
  const [apiSettings, setApiSettings] = useState(() =>
    loadJson(STORAGE_KEYS.apiSettings, {
      provider: 'local',
      apiKey: '',
      manifestUrl: './updates/feature-manifest.json',
    })
  );

  const [activeView, setActiveView] = useState('home'); // 'home' | 'tool' | 'history'
  const [activeToolId, setActiveToolId] = useState('pas-foto-warna');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEngineId, setSelectedEngineId] = useState('karsa-local');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [preloadedImage, setPreloadedImage] = useState('');
  const [previewState, setPreviewState] = useState(null);
  const [updatesModalOpen, setUpdatesModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);

  const [manifest, setManifest] = useState(null);
  const [isCheckingUpdate, setIsCheckingUpdate] = useState(false);
  const [lastCheckedAt, setLastCheckedAt] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    document.title = `KarsaFoto Studio v${appVersion} — Suite Foto & Video AI Terlengkap`;
  }, [appVersion]);

  const checkFeatureManifest = async (urlOverride) => {
    setIsCheckingUpdate(true);
    try {
      const targetUrl = urlOverride || apiSettings.manifestUrl || './updates/feature-manifest.json';
      const res = await fetch(`${targetUrl}?t=${Date.now()}`);
      if (res.ok) {
        const data = await res.json();
        setManifest(data);
        setLastCheckedAt(
          new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
        );
        return;
      }
    } catch {
      // Fallback below
    } finally {
      setIsCheckingUpdate(false);
    }
  };

  useEffect(() => {
    checkFeatureManifest();
  }, []);

  const allFeatures = useMemo(() => {
    const merged = [...INITIAL_FEATURES];
    [...installedUpdates, ...customTools].forEach((extra) => {
      if (!merged.some((f) => f.id === extra.id)) {
        merged.push({
          requiresUpload: true,
          uploadLabel: 'Unggah Foto *',
          bgPresets: ['Auto', 'Studio Putih', 'Studio Premium', 'Outdoor Natural'],
          styleModes: ['Realistis', 'Editorial DSLR', '3D Render'],
          sampleImage: SAMPLE_ASSET_MAP[extra.sampleImage] || extra.sampleImage || SAMPLE_ASSET_MAP['/samples/product.jpg'],
          tips: [
            'Unggah foto dengan pencahayaan jelas',
            'Tambahkan detail spesifik pada kolom keinginan bila perlu',
          ],
          ...extra,
          sampleImage: SAMPLE_ASSET_MAP[extra.sampleImage] || extra.sampleImage || SAMPLE_ASSET_MAP['/samples/product.jpg'],
        });
      }
    });
    return merged;
  }, [installedUpdates, customTools]);

  const allEngines = useMemo(() => {
    const list = [...AI_ENGINES];
    if (manifest?.newEngines && appVersion >= (manifest.latestVersion || '6.3.0')) {
      manifest.newEngines.forEach((ne) => {
        if (!list.some((e) => e.id === ne.id)) {
          list.push(ne);
        }
      });
    }
    return list;
  }, [manifest, appVersion]);

  const hasPendingUpdate = Boolean(
    manifest?.latestVersion && manifest.latestVersion !== appVersion
  );

  const handleInstallUpdates = () => {
    if (!manifest) return;
    const incoming = manifest.upcomingFeatures || [];
    setInstalledUpdates(incoming);
    setAppVersion(manifest.latestVersion);
    localStorage.setItem(STORAGE_KEYS.installedUpdates, JSON.stringify(incoming));
    localStorage.setItem(STORAGE_KEYS.installedVersion, manifest.latestVersion);
  };

  const handleSelectTool = (toolId) => {
    setActiveToolId(toolId);
    setActiveView('tool');
    setRecentToolIds((prev) => {
      const next = [toolId, ...prev.filter((id) => id !== toolId)].slice(0, 6);
      localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(next));
      return next;
    });
  };

  const handleToggleFavorite = (toolId) => {
    setFavoriteToolIds((prev) => {
      const next = prev.includes(toolId)
        ? prev.filter((id) => id !== toolId)
        : [...prev, toolId];
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(next));
      return next;
    });
  };

  const handleSaveHistory = (entry) => {
    setHistoryItems((prev) => {
      const next = [entry, ...prev].slice(0, 24);
      localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(next));
      return next;
    });
  };

  const handleClearHistory = () => {
    setHistoryItems([]);
    localStorage.removeItem(STORAGE_KEYS.history);
  };

  const handleSendToEdit = (imageDataUrl) => {
    setPreloadedImage(imageDataUrl);
    handleSelectTool('kuas-ajaib');
  };

  const handleAddCustomTool = ({ name, categoryId, description }) => {
    const id = `custom-${Date.now()}`;
    const created = {
      id,
      name,
      categoryId,
      description,
      isNew: true,
      featured: true,
      processorMode: 'product-studio',
    };
    setCustomTools((prev) => {
      const next = [created, ...prev];
      localStorage.setItem(STORAGE_KEYS.customTools, JSON.stringify(next));
      return next;
    });
  };

  const handleSaveSettings = (nextSettings) => {
    setApiSettings(nextSettings);
    localStorage.setItem(STORAGE_KEYS.apiSettings, JSON.stringify(nextSettings));
    checkFeatureManifest(nextSettings.manifestUrl);
  };

  const activeTool = useMemo(
    () => allFeatures.find((f) => f.id === activeToolId) || allFeatures[0],
    [allFeatures, activeToolId]
  );

  const activeCategoryLabel = useMemo(() => {
    if (activeView === 'home') return 'WORKSPACE BERANDA';
    if (activeView === 'history') return 'GALERI TERSIMPAN';
    return CATEGORIES.find((c) => c.id === activeTool?.categoryId)?.label || 'STUDIO AI';
  }, [activeView, activeTool]);

  const pageTitle =
    activeView === 'home'
      ? 'Beranda KarsaFoto Studio'
      : activeView === 'history'
        ? 'Riwayat Karya Anda'
        : activeTool?.name || 'Studio AI';

  const currentEngine = allEngines.find((e) => e.id === selectedEngineId) || allEngines[0];

  return (
    <div className="app-shell">
      <Sidebar
        features={allFeatures}
        activeView={activeView}
        activeToolId={activeToolId}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectHome={() => setActiveView('home')}
        onSelectHistory={() => setActiveView('history')}
        onOpenUpdates={() => setUpdatesModalOpen(true)}
        onSelectTool={handleSelectTool}
        appVersion={appVersion}
        hasPendingUpdate={hasPendingUpdate}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <main className="main-workspace">
        {/* Topbar */}
        <header className="workspace-topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Buka menu navigasi"
            >
              <Menu size={20} />
            </button>
            <div className="topbar-breadcrumb">
              <span className="topbar-kicker">{activeCategoryLabel}</span>
              <h1 className="topbar-title">{pageTitle}</h1>
            </div>
          </div>

          <div className="topbar-right">
            <button
              type="button"
              className="engine-chip-btn"
              onClick={() => setSettingsModalOpen(true)}
              title="Ubah engine atau API key"
            >
              <Cpu size={14} color="var(--accent)" />
              <span>{currentEngine?.name}</span>
            </button>

            <button
              id="topbar-updates-btn"
              type="button"
              className="icon-btn-outline"
              onClick={() => setUpdatesModalOpen(true)}
            >
              <RefreshCw size={14} />
              <span>{hasPendingUpdate ? 'Update v6.3.0!' : `v${appVersion}`}</span>
            </button>

            <button
              id="theme-toggle-btn"
              type="button"
              className="icon-btn-outline"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              aria-label="Ubah tema terang/gelap"
            >
              {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
            </button>

            <button
              id="topbar-settings-btn"
              type="button"
              className="icon-btn-outline"
              onClick={() => setSettingsModalOpen(true)}
              aria-label="Pengaturan"
            >
              <Settings size={15} />
            </button>
          </div>
        </header>

        {/* Active View */}
        {activeView === 'home' && (
          <HomeHub
            features={allFeatures}
            recentToolIds={recentToolIds}
            favoriteToolIds={favoriteToolIds}
            onToggleFavorite={handleToggleFavorite}
            onSelectTool={handleSelectTool}
            onOpenUpdates={() => setUpdatesModalOpen(true)}
            hasPendingUpdate={hasPendingUpdate}
            appVersion={appVersion}
          />
        )}

        {activeView === 'history' && (
          <HistoryView
            historyItems={historyItems}
            onClearHistory={handleClearHistory}
            onSelectTool={handleSelectTool}
          />
        )}

        {activeView === 'tool' && activeTool && (
          <ToolWorkspace
            tool={activeTool}
            engines={allEngines}
            selectedEngineId={selectedEngineId}
            onSelectEngine={setSelectedEngineId}
            apiSettings={apiSettings}
            preloadedImage={preloadedImage}
            onClearPreloadedImage={() => setPreloadedImage('')}
            onSaveHistory={handleSaveHistory}
            onOpenPreview={(item, originalSrc, toolName, bigTitle) =>
              setPreviewState({ item, originalSrc, toolName, bigTitle })
            }
            onSendToEdit={handleSendToEdit}
            onAddCustomTool={handleAddCustomTool}
          />
        )}
      </main>

      <PreviewModal
        item={previewState?.item}
        originalSrc={previewState?.originalSrc}
        toolName={previewState?.toolName || ''}
        bigTitle={previewState?.bigTitle || ''}
        onClose={() => setPreviewState(null)}
        onSendToEdit={handleSendToEdit}
      />

      <UpdateCenterModal
        isOpen={updatesModalOpen}
        onClose={() => setUpdatesModalOpen(false)}
        appVersion={appVersion}
        manifest={manifest}
        isChecking={isCheckingUpdate}
        hasPendingUpdate={hasPendingUpdate}
        onCheckUpdates={() => checkFeatureManifest()}
        onInstallUpdates={handleInstallUpdates}
        lastCheckedAt={lastCheckedAt}
      />

      <SettingsModal
        isOpen={settingsModalOpen}
        onClose={() => setSettingsModalOpen(false)}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        apiSettings={apiSettings}
        onSaveSettings={handleSaveSettings}
      />
    </div>
  );
}
