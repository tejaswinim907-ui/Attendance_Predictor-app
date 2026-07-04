import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function MenuItem({ icon: Icon, title, to }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2, boxShadow: '0 12px 28px rgba(89, 101, 181, 0.12)' }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3 }}
      className="rounded-full border border-surface surface shadow-sm"
    >
      <Link to={to} className="flex h-[60px] items-center justify-between gap-3 rounded-full px-4 text-left">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full soft-gradient" style={{ background: 'var(--bg)' }}>
            <Icon size={18} />
          </div>
          <span className="text-sm font-medium" style={{ color: 'var(--text)' }}>{title}</span>
        </div>
        <ChevronRight size={18} style={{ color: 'var(--muted)' }} />
      </Link>
    </motion.div>
  );
}

export default MenuItem;
