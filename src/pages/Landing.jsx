import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,_#F8F8FC_0%,_#EEF2FF_100%)] px-3 py-3 sm:px-4">
      <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[430px] items-center justify-center rounded-[36px] border border-white/80 bg-white/80 p-4 shadow-[0_18px_70px_rgba(89,101,181,0.12)] backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full rounded-[30px] bg-[linear-gradient(135deg,_#ECECFA_0%,_#F7F7FD_100%)] p-6 text-center shadow-[0_10px_35px_rgba(89,101,181,0.09)]"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#5965B5] to-[#7D8BEA] text-white shadow-[0_14px_30px_rgba(89,101,181,0.25)]"
          >
            <GraduationCap size={32} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-5 inline-flex rounded-full border border-white/70 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#5965B5]"
          >
            VFSTR
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.24 }}
            className="mt-4 text-[30px] font-bold leading-tight text-[#5563A9]"
          >
            Monitor, predict, and stay ahead
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-3 text-sm leading-6 text-[#777777]"
          >
            Track your classes, forecast shortages, and move through the term with calm, confident planning.
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={() => navigate('/dashboard')}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5965B5] to-[#7D8BEA] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(89,101,181,0.2)]"
          >
            Open Dashboard
            <ArrowRight size={16} />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}

export default Landing;
