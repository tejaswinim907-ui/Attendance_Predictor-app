import { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';

function BunkCalculator() {
  const [current, setCurrent] = useState('');
  const [target, setTarget] = useState('75');
  const [total, setTotal] = useState('');
  const [message, setMessage] = useState(null);

  const handleCalculate = (e) => {
    e.preventDefault();
    const cur = Number(current || 0);
    const tgt = Number(target || 0);
    const T = Number(total || 0);

    if (!T) {
      setMessage('Enter total classes');
      return;
    }

    const attended = Math.round((cur / 100) * T);

    if (cur >= tgt) {
      // compute max bunks possible while staying >= target
      // Find x such that (attended / (T + x)) * 100 >= tgt
      // => attended >= tgt/100 * (T + x)
      // => x <= (attended * 100) / tgt - T
      const maxBunks = Math.floor((attended * 100) / (tgt || 1) - T);
      const safeBunks = Math.max(0, maxBunks);
      setMessage(safeBunks > 0 ? `You can bunk up to ${safeBunks} classes.` : 'You cannot bunk any classes without falling below target.');
    } else {
      // compute consecutive classes to attend to reach target
      // Let x = classes to attend -> (attended + x) / (T + x) >= tgt/100
      // Solve for x: (attended + x) >= (tgt/100)*(T + x)
      // => attended + x >= (tgt/100)*T + (tgt/100)*x
      // => x*(1 - tgt/100) >= (tgt/100)*T - attended
      const numer = (tgt / 100) * T - attended;
      const denom = 1 - tgt / 100;
      if (denom <= 0) {
        setMessage('Target must be less than 100% to compute improvements.');
      } else {
        const need = Math.max(0, Math.ceil(numer / denom));
        setMessage(`Attend the next ${need} classes to reach ${tgt}%.`);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F8FC] px-3 py-3 sm:px-4">
      <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[430px] flex-col overflow-hidden rounded-[32px] border border-[#E6E6F0] bg-white shadow-[0_16px_60px_rgba(15,23,42,0.08)]">
        <Header title="Bunk Calculator" />

        <motion.main
          initial={{ x: '30%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 140, damping: 20 }}
          className="flex-1 p-4"
        >
          <h2 className="text-2xl font-semibold text-[#333333]">Bunk Calculator</h2>

          <form onSubmit={handleCalculate} className="mt-4 space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">Current Attendance (%)</label>
              <input
                inputMode="numeric"
                value={current}
                onChange={(e) => setCurrent(e.target.value)}
                placeholder="e.g. 85"
                className="w-full border-0 border-b border-[#E6E6F0] bg-transparent px-0 py-3 text-base text-[#333333] outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">Target Attendance (%)</label>
              <input
                inputMode="numeric"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder="e.g. 75"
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

            <div>
              <button type="submit" className="w-full rounded-full bg-[#F3F4F8] py-3 text-center font-medium text-[#5965B5] border border-[#E6E6F0] shadow-sm">Calculate</button>
            </div>

            {message ? <div className="text-center text-sm text-[#333333]">{message}</div> : null}
          </form>
        </motion.main>
      </div>
    </div>
  );
}

export default BunkCalculator;
