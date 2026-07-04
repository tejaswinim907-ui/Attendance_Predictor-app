import { useEffect, useState } from 'react';
import Header from '../components/Header';

function Settings() {
  const [theme, setTheme] = useState(localStorage.getItem('app_theme') || 'light');
  const [developer, setDeveloper] = useState(localStorage.getItem('developer_name') || 'Malladi Tejaswini');
  const [animations, setAnimations] = useState(localStorage.getItem('enable_animations') !== 'false');

  useEffect(() => {
    localStorage.setItem('app_theme', theme);
    document.body.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('developer_name', developer);
  }, [developer]);

  useEffect(() => {
    localStorage.setItem('enable_animations', animations ? 'true' : 'false');
  }, [animations]);

  const handleExport = () => {
    try {
      const raw = localStorage.getItem('attendance_subjects') || '[]';
      const blob = new Blob([raw], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'attendance-subjects.json';
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error('Export failed', e);
      alert('Export failed');
    }
  };

  const handleReset = () => {
    if (!confirm('Clear all subjects and reports? This cannot be undone.')) return;
    localStorage.removeItem('attendance_subjects');
    // small notification
    alert('All attendance data cleared. Go to Subjects to add new entries.');
    // trigger storage event in same tab for components that listen
    window.dispatchEvent(new StorageEvent('storage', { key: 'attendance_subjects', newValue: null }));
  };

  return (
    <div className="min-h-screen px-3 py-3 sm:px-4" style={{ background: 'var(--bg)' }}>
      <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[900px] flex-col overflow-hidden rounded-[16px] border border-surface card">
        <Header title="Settings" />

        <main className="flex-1 p-6">
          <h1 className="text-2xl font-semibold text-[#222244]">Settings</h1>
          <p className="mt-2 text-sm text-[#666666]">Configure theme, developer info and app behaviours.</p>

          <section className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#E6E6F0] bg-[#FBFBFD] p-4 shadow-sm">
              <div className="text-sm text-[#777777]">Theme</div>
              <div className="mt-3 flex gap-3">
                <button onClick={() => setTheme('light')} className={`px-3 py-2 rounded-md border ${theme === 'light' ? 'border-[#5965B5] bg-white text-[#5965B5]' : 'bg-white'}`}>Light</button>
                <button onClick={() => setTheme('dark')} className={`px-3 py-2 rounded-md border ${theme === 'dark' ? 'border-[#5965B5] bg-[#111827] text-white' : 'bg-white'}`}>Dark</button>
                <button onClick={() => setTheme('system')} className={`px-3 py-2 rounded-md border ${theme === 'system' ? 'border-[#5965B5] bg-white text-[#5965B5]' : 'bg-white'}`}>System</button>
              </div>
            </div>

            <div className="rounded-xl border border-[#E6E6F0] bg-[#FBFBFD] p-4 shadow-sm">
              <div className="text-sm text-[#777777]">Developer</div>
              <div className="mt-3 flex items-center gap-3">
                <input value={developer} onChange={(e) => setDeveloper(e.target.value)} className="w-full rounded-md border border-[#E6E6F0] px-3 py-2 text-[#111827]" />
                <div className="text-sm text-[#666666]">Displayed in About</div>
              </div>
            </div>

            <div className="rounded-xl border border-[#E6E6F0] bg-[#FBFBFD] p-4 shadow-sm flex items-center justify-between">
              <div>
                <div className="text-sm text-[#777777]">Animations</div>
                <div className="mt-1 text-xs text-[#999999]">Toggle motion and entrance animations</div>
              </div>
              <div>
                <label className="inline-flex items-center">
                  <input type="checkbox" checked={animations} onChange={(e) => setAnimations(e.target.checked)} className="mr-2" />
                  <span className="text-sm text-[#333333]">Enabled</span>
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button onClick={handleExport} className="w-full rounded-md bg-[#EFF6FF] px-4 py-3 text-sm text-[#0B5E7E] border border-[#D1E9FF]">Export subjects (JSON)</button>
              <button onClick={handleReset} className="w-full rounded-md bg-[#FEF3F2] px-4 py-3 text-sm text-[#7F1D1D] border border-[#FECACA]">Reset all attendance data</button>
            </div>

            <div className="mt-4 rounded-xl border border-[#E6E6F0] bg-[#FAFAFB] p-4 text-sm text-[#666666]">
              <div><strong>App</strong>: Attendance Predictor</div>
              <div className="mt-1">Version: 1.0.0</div>
              <div className="mt-1">Developer: {developer}</div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default Settings;
