import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Header({ title, showBack = true }) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center border-b border-surface surface px-4 backdrop-blur">
      {showBack ? (
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-surface surface text-[#333333] shadow-sm"
        >
          <ArrowLeft size={18} />
        </button>
      ) : (
        <div className="h-10 w-10" />
      )}
      <div className="flex-1 text-center">
        <h1 className="text-base font-semibold" style={{ color: 'var(--text)' }}>{title}</h1>
      </div>
      <div className="h-10 w-10" />
    </header>
  );
}

export default Header;
