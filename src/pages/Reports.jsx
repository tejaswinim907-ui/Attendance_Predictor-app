import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';

function Reports() {
  const [subjects, setSubjects] = useState([]);
  const [stats, setStats] = useState({ highest: null, lowest: null, average: 0 });
  const [loading, setLoading] = useState(false);

  const load = () => {
    setLoading(true);
    console.log('Reports.load: start');
    try {
      const raw = localStorage.getItem('attendance_subjects');
      console.log('Reports.load: raw from localStorage', raw);
      const subs = raw ? JSON.parse(raw) : [];
      setSubjects(subs);
      if (!subs || subs.length === 0) {
        setStats({ highest: null, lowest: null, average: 0 });
        return;
      }
      const computed = subs.map((s) => ({ ...s, pct: s.total > 0 ? (s.attended / s.total) * 100 : 0 }));
      const avg = computed.reduce((acc, s) => acc + s.pct, 0) / computed.length;
      const sorted = computed.slice().sort((a, b) => b.pct - a.pct);
      setStats({ highest: sorted[0], lowest: sorted[sorted.length - 1], average: avg });
    } catch (e) {
      console.error('Reports.load error', e);
      setSubjects([]);
      setStats({ highest: null, lowest: null, average: 0 });
    } finally {
      setLoading(false);
      console.log('Reports.load: done');
    }
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    // auto-refresh when localStorage is changed in another tab
    const onStorage = (e) => {
      if (e.key === 'attendance_subjects') {
        console.log('Reports: storage event detected, reloading');
        load();
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return (
    <div className="min-h-screen px-3 py-3 sm:px-4" style={{ background: 'var(--bg)' }}>
      <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[900px] flex-col overflow-hidden rounded-[16px] border border-surface card">
        <Header title="Reports & Analytics" />

        <motion.main
          initial={{ x: '30%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 140, damping: 20 }}
          className="flex-1 p-6"
        >
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold text-[#222244]">Reports</h1>
            <div className="flex items-center gap-3">
              <button type="button" onClick={load} disabled={loading} aria-label="Refresh reports" className="rounded-full border border-[#E6E6F0] bg-white px-4 py-2 text-sm text-[#5965B5]">{loading ? 'Refreshing…' : 'Refresh'}</button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-[#E6E6F0] bg-[#FBFBFD] p-5 shadow-sm">
              <div className="text-sm text-[#777777]">Highest Attendance</div>
              <div className="mt-2 text-2xl font-bold text-[#10B981]">{stats.highest ? `${stats.highest.name} — ${stats.highest.pct.toFixed(1)}%` : '-'}</div>
              <div className="mt-1 text-xs text-[#999999]">Top performing subject</div>
            </div>

            <div className="rounded-xl border border-[#E6E6F0] bg-[#FBFBFD] p-5 shadow-sm">
              <div className="text-sm text-[#777777]">Lowest Attendance</div>
              <div className="mt-2 text-2xl font-bold text-[#EF4444]">{stats.lowest ? `${stats.lowest.name} — ${stats.lowest.pct.toFixed(1)}%` : '-'}</div>
              <div className="mt-1 text-xs text-[#999999]">Subject needing attention</div>
            </div>

            <div className="rounded-xl border border-[#E6E6F0] bg-[#FBFBFD] p-5 shadow-sm">
              <div className="text-sm text-[#777777]">Average Attendance</div>
              <div className="mt-2 text-2xl font-bold text-[#10B981]">{stats.average ? `${stats.average.toFixed(1)}%` : '0.0%'}</div>
              <div className="mt-1 text-xs text-[#999999]">Across all subjects</div>
            </div>
          </div>

          <div className="mt-6 text-sm text-[#666666]">{subjects.length === 0 ? 'No attendance records found. Add subjects on the Subject-wise Attendance screen and refresh.' : `Showing ${subjects.length} subjects.`}</div>
        </motion.main>
      </div>
    </div>
  );
}

export default Reports;
