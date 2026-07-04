import { motion } from 'framer-motion';

function WelcomeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="rounded-[24px] bg-[#ECECFA] p-6 shadow-[0_8px_30px_rgba(89,101,181,0.08)]"
    >
      <p className="text-[32px] font-bold leading-tight text-[#5563A9]">Welcome back!</p>
      <p className="mt-3 text-sm leading-6 text-[#777777]">
        Here is your attendance summary for the current term.
      </p>
    </motion.div>
  );
}

export default WelcomeCard;
