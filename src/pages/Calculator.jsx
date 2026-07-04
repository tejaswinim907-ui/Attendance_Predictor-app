import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3 } from 'lucide-react';
import Header from '../components/Header';

function Calculator() {
  const [attended, setAttended] = useState('');
  const [total, setTotal] = useState('');
  const [result, setResult] = useState(null);

  const handleCalculate = (e) => {
    e.preventDefault();
    const a = Number(attended || 0);
    const t = Number(total || 0);
    if (!t) {
      setResult('Enter total classes');
      return;
    }
    const pct = Math.round((a / t) * 1000) / 10;
    setResult(`${pct}%`);
  };

  return (
    <div className="min-h-screen bg-[#F8F8FC] px-3 py-3 sm:px-4">
      <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[430px] flex-col overflow-hidden rounded-[32px] border border-[#E6E6F0] bg-white shadow-[0_16px_60px_rgba(15,23,42,0.08)]">
        <Header title="Attendance Calculator" />

        <motion.main
          initial={{ x: '30%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '30%', opacity: 0 }}
          transition={{ type: 'spring', stiffness: 140, damping: 20 }}
          className="flex-1 p-4"
        >
          <form onSubmit={handleCalculate} className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">Classes Attended</label>
              <input
                inputMode="numeric"
                value={attended}
                onChange={(e) => setAttended(e.target.value)}
                placeholder="e.g. 18"
                className="w-full border-0 border-b border-[#E6E6F0] bg-transparent px-0 py-3 text-base text-[#333333] outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">Total Classes</label>
              <input
                inputMode="numeric"
                value={total}
                onChange={(e) => setTotal(e.target.value)}
                placeholder="e.g. 20"
                className="w-full border-0 border-b border-[#E6E6F0] bg-transparent px-0 py-3 text-base text-[#333333] outline-none"
              />
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2 text-sm font-medium text-[#5965B5] shadow-sm border border-[#E6E6F0] hover:shadow-md transition-transform duration-150"
              >
                <BarChart3 size={16} />
                Calculate
              </button>
            </div>

            {result !== null ? (
              <div className="mt-2 text-center text-sm text-[#333333]">Result: <span className="font-semibold">{result}</span></div>
            ) : null}
          </form>
        </motion.main>
      </div>
    </div>
  );
}

export default Calculator;
