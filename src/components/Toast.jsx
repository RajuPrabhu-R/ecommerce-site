import { CheckCircle2, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

export default function Toast() {
  const { toast } = useStore();
  if (!toast) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[70] max-w-sm animate-scale-up">
      <div className="flex items-center gap-2.5 bg-[#111111] text-[#FAF9F6] px-4 py-3 rounded-sm shadow-2xl border border-[#2D2D2D] text-xs font-medium">
        {toast.type === 'info' ? (
          <Info className="w-4 h-4 text-[#D7C4A3] shrink-0" />
        ) : (
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
        )}
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
