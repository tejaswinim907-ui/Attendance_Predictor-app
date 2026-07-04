import { useEffect, useState } from 'react';

export default function AddSubjectModal({ open, onClose, onAdd }) {
  const [name, setName] = useState('');
  const [attended, setAttended] = useState('');
  const [total, setTotal] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setError('');
      setName('');
      setAttended('');
      setTotal('');
    }
  }, [open]);

  if (!open) return null;

  const validate = () => {
    const a = Number(attended || 0);
    const t = Number(total || 0);
    if (!name.trim()) return 'Enter a subject name.';
    if (!Number.isFinite(t) || t <= 0) return 'Total must be a positive number.';
    if (!Number.isFinite(a) || a < 0) return 'Attended must be 0 or greater.';
    if (a > t) return 'Attended cannot exceed Total.';
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    const a = Number(attended || 0);
    const t = Number(total || 0);
    // diagnostics
    try {
      console.log('AddSubjectModal.onAdd ->', { name, attended: a, total: t });
    } catch (e) {}
    onAdd({ id: Date.now().toString(), name: name.trim(), attended: a, total: t });
    setName('');
    setAttended('');
    setTotal('');
    onClose();
  };

  const isValid = !validate();

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />

      <div className="relative w-full max-w-md rounded-t-2xl surface p-6 sm:rounded-2xl">
        <h3 className="text-lg font-semibold text-[#222244]">Add Subject</h3>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-sm text-muted">Subject name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-md border border-surface px-3 py-2 outline-none"
              style={{ color: 'var(--text)' }}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-muted">Attended</label>
              <input
                inputMode="numeric"
                value={attended}
                onChange={(e) => setAttended(e.target.value)}
                className="mt-1 w-full rounded-md border border-surface px-3 py-2 outline-none"
                style={{ color: 'var(--text)' }}
              />
            </div>

            <div>
              <label className="block text-sm text-muted">Total</label>
              <input
                inputMode="numeric"
                value={total}
                onChange={(e) => setTotal(e.target.value)}
                className="mt-1 w-full rounded-md border border-surface px-3 py-2 outline-none"
                style={{ color: 'var(--text)' }}
              />
            </div>
          </div>

          {error ? <div className="text-sm text-red-500">{error}</div> : null}

          <div className="flex items-center justify-end gap-3">
            <button type="button" onClick={onClose} className="rounded-md px-4 py-2 text-sm text-[#666666]">Cancel</button>
            <button disabled={!isValid} type="submit" className={`rounded-md px-4 py-2 text-sm text-white ${isValid ? 'bg-[#5965B5]' : 'bg-[#B8BFD6]'}`}>
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
