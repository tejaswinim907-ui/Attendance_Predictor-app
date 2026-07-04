import { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';

function Predictor() {
  const [attended, setAttended] = useState('');
  const [total, setTotal] = useState('');
  const [target, setTarget] = useState('75');
  const [result, setResult] = useState(null);

  const handlePredict = (e) => {
    e?.preventDefault();
    const a = Number(attended || 0);
    const t = Number(total || 0);
    const tgt = Number(target || 0);
    if (!t || t <= 0) {
      setResult({ error: 'Enter total classes' });
      return;
    }
    const pct = t > 0 ? ((a / t) * 100).toFixed(1) : '0.0';

    if (Number(pct) >= tgt) {
      setResult({ pct, message: `You're on track — current attendance is ${pct}%` });
    } else {
      // compute how many consecutive classes to attend to reach target
      const attendedCount = a;
      const numer = (tgt / 100) * t - attendedCount;
      const denom = 1 - tgt / 100;
      if (denom <= 0) {
        setResult({ pct, error: 'Target must be less than 100% to compute' });
      } else {
        const need = Math.max(0, Math.ceil(numer / denom));
        setResult({ pct, message: `Attend the next ${need} classes to reach ${tgt}%` });
      }
    }
  };

  return (
    <div className="min-h-screen px-3 py-3 sm:px-4" style={{ background: 'var(--bg)' }}>
      <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[430px] flex-col overflow-hidden rounded-[32px] border border-surface card">
        <Header title="Attendance Predictor" />

        <motion.main
          initial={{ x: '30%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 140, damping: 20 }}
          className="flex-1 p-4"
        >
          <h2 className="text-lg font-medium text-[#111827]">Inputs:</h2>

          <form onSubmit={handlePredict} className="mt-4 space-y-6">
            <div>
              <label className="mb-2 block text-sm text-[#666666]">Classes Attended</label>
              <input inputMode="numeric" value={attended} onChange={(e) => setAttended(e.target.value)} className="w-full border-0 border-b border-[#E6E6F0] bg-transparent px-0 py-3 text-base text-[#111827] outline-none" placeholder="e.g. 12" />
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#666666]">Total Classes</label>
              <input inputMode="numeric" value={total} onChange={(e) => setTotal(e.target.value)} className="w-full border-0 border-b border-[#E6E6F0] bg-transparent px-0 py-3 text-base text-[#111827] outline-none" placeholder="e.g. 15" />
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#666666]">Target Attendance (%)</label>
              <input inputMode="numeric" value={target} onChange={(e) => setTarget(e.target.value)} className="w-full border-0 border-b border-[#E6E6F0] bg-transparent px-0 py-3 text-base text-[#111827] outline-none" />
            </div>

            <div>
              <button type="submit" className="w-full rounded-full bg-[#F3F4F8] py-3 text-center font-medium text-[#5965B5] border border-[#E6E6F0] shadow-sm">Predict</button>
            </div>
          </form>

          <div className="mt-6">
            {result ? (
              result.error ? (
                <div className="rounded-xl bg-[#FEE2E2] p-4 text-sm text-[#9B1C1C]">{result.error}</div>
              ) : (
                <div className="rounded-xl bg-[#E6F6FF] p-4 text-sm text-[#0B5E7E]">{result.message} (Current: {result.pct}%)</div>
              )
            ) : (
              <div className="rounded-xl bg-[#EEF6FB] h-16" />
            )}
          </div>
        </motion.main>
      </div>
    </div>
  );
}

export default Predictor;
