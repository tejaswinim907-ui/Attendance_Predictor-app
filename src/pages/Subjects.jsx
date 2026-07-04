import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import AddSubjectModal from '../components/AddSubjectModal';

function Subjects() {
  const [target] = useState(75);
  const [subjects, setSubjects] = useState([]);
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('attendance_subjects');
      if (raw) setSubjects(JSON.parse(raw));
    } catch (e) {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('attendance_subjects', JSON.stringify(subjects));
    } catch (e) {
      // ignore
    }
  }, [subjects]);

  const average = subjects.length
    ? subjects.reduce((s, sub) => s + (sub.total > 0 ? (sub.attended / sub.total) * 100 : 0), 0) / subjects.length
    : 0;

  const onTrack = subjects.filter((s) => (s.total > 0 ? (s.attended / s.total) * 100 : 0) >= target).length;

  return (
    <div className="min-h-screen px-3 py-3 sm:px-4" style={{ background: 'var(--bg)' }}>
      <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[900px] flex-col overflow-hidden rounded-[16px] border border-surface card">
        <Header title="Subject-wise Attendance" />

        <motion.main
          initial={{ x: '30%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 140, damping: 20 }}
          className="flex-1 p-6"
        >
          <h1 className="text-2xl font-semibold text-[#222244]">Subject-wise Attendance</h1>
          <p className="mt-2 text-sm text-[#777777]">Track each subject, calculate percentages, and stay above the {target}% target.</p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-[#E6E6F0] bg-[#FBFBFD] p-5 shadow-sm">
              <div className="text-sm text-[#777777]">Target</div>
              <div className="mt-2 text-2xl font-bold text-[#5965B5]">{target}%</div>
              <div className="mt-1 text-xs text-[#999999]">Minimum attendance goal</div>
            </div>

            <div className="rounded-xl border border-[#E6E6F0] bg-[#FBFBFD] p-5 shadow-sm">
              <div className="text-sm text-[#777777]">Average</div>
              <div className="mt-2 text-2xl font-bold text-[#10B981]">{average.toFixed(1)}%</div>
              <div className="mt-1 text-xs text-[#999999]">No subjects yet</div>
            </div>

            <div className="rounded-xl border border-[#E6E6F0] bg-[#FBFBFD] p-5 shadow-sm">
              <div className="text-sm text-[#777777]">On Track</div>
              <div className="mt-2 text-2xl font-bold text-[#10B981]">{onTrack}</div>
              <div className="mt-1 text-xs text-[#999999]">Subjects above {target}%</div>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-[#E6E6F0] bg-[#FBFAFD] px-6 py-4 shadow-inner">
            <div className="mb-4 grid grid-cols-5 gap-4 px-2 text-sm font-medium text-[#666666]">
              <div>Subject</div>
              <div>Attended</div>
              <div>Total</div>
              <div>%</div>
              <div>Remove</div>
            </div>

            {subjects.length === 0 ? (
              <div className="h-56 w-full rounded-lg bg-transparent flex items-center justify-center text-sm text-[#999999]">No subjects added yet.</div>
            ) : (
              <div className="space-y-3">
                {subjects.map((sub) => {
                  const pct = sub.total > 0 ? ((sub.attended / sub.total) * 100).toFixed(1) : '0.0';
                  return (
                    <div key={sub.id} className="grid grid-cols-5 items-center gap-4 rounded-md bg-white px-2 py-3">
                      <div className="truncate text-sm font-medium text-[#111827]">{sub.name}</div>
                      <div className="text-sm font-medium text-[#5965B5]">{sub.attended}</div>
                      <div className="text-sm font-medium text-[#5965B5]">{sub.total}</div>
                      <div className="text-sm font-medium text-[#111827]">{pct}%</div>
                      <div>
                        <button
                          onClick={() => setSubjects((s) => s.filter((x) => x.id !== sub.id))}
                          className="text-sm text-red-500"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="mt-6 flex justify-center">
            <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 rounded-full border border-[#E6E6F0] bg-white px-6 py-3 text-sm text-[#5965B5] shadow-sm">+ Add Subject</button>
          </div>

          <AddSubjectModal
            open={showAdd}
            onClose={() => setShowAdd(false)}
            onAdd={(sub) => {
              console.log('Subjects.onAdd ->', sub);
              setSubjects((s) => [sub, ...s]);
            }}
          />
        </motion.main>
      </div>
    </div>
  );
}

export default Subjects;
