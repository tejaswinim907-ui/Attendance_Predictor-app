import { motion } from 'framer-motion';
import { BarChart3, BookOpen, Calculator, ClipboardList, Settings, TrendingUp } from 'lucide-react';
import Header from '../components/Header';
import MenuItem from '../components/MenuItem';
import WelcomeCard from '../components/WelcomeCard';

const menuItems = [
  { title: 'Attendance Calculator', to: '/calculator', icon: BarChart3 },
  { title: 'Bunk Calculator', to: '/bunk', icon: Calculator },
  { title: 'Subject-wise Attendance', to: '/subjects', icon: BookOpen },
  { title: 'Attendance Predictor', to: '/predictor', icon: TrendingUp },
  { title: 'Reports', to: '/reports', icon: ClipboardList },
  { title: 'Settings / About', to: '/settings', icon: Settings },
];

function Dashboard() {
  return (
    <div className="min-h-screen px-3 py-3 sm:px-4" style={{ background: 'var(--bg)' }}>
      <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[430px] flex-col overflow-hidden rounded-[32px] border border-surface card">
        <Header title="Dashboard" />
        <main className="flex-1 overflow-y-auto px-4 py-4">
          <WelcomeCard />
          <div className="mt-4 space-y-3">
            {menuItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * index, duration: 0.3 }}
              >
                <MenuItem {...item} />
              </motion.div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
