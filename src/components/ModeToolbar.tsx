import { PropertyMode } from '../types/chemistry';

interface ModeOption {
  id: PropertyMode;
  label: string;
  shortDesc: string;
}

export const PROPERTY_MODES: ModeOption[] = [
  {
    id: 'overview',
    label: 'Tổng quan',
    shortDesc: 'Phân loại 10 nhóm nguyên tố theo chuẩn IUPAC',
  },
  {
    id: 'atomic-radius',
    label: 'Bán kính nguyên tử',
    shortDesc: 'Bán kính cộng hóa trị liên kết đơn (đơn vị: pm)',
  },
  {
    id: 'electronegativity',
    label: 'Độ âm điện',
    shortDesc: 'Thang độ âm điện Pauling (không đơn vị)',
  },
  {
    id: 'metallic',
    label: 'Tính kim loại',
    shortDesc: 'Mức độ dễ nhường electron & xu hướng nhóm A',
  },
  {
    id: 'nonmetallic',
    label: 'Tính phi kim',
    shortDesc: 'Mức độ dễ nhận electron & phân biệt á kim',
  },
  {
    id: 'oxide-acid-base',
    label: 'Acid/Base Oxide & Hydroxide',
    shortDesc: 'Tính chất hợp chất oxide cao nhất & hydroxide/acid tương ứng',
  },
];

interface ModeToolbarProps {
  activeMode: PropertyMode;
  onChangeMode: (mode: PropertyMode) => void;
}

export function ModeToolbar({ activeMode, onChangeMode }: ModeToolbarProps) {
  return (
    <div
      role="tablist"
      aria-label="Chế độ hiển thị tính chất bảng tuần hoàn"
      className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100/90 p-1.5 lg:flex-nowrap lg:overflow-x-auto periodic-scroll dark:border-slate-800 dark:bg-slate-900/90"
    >
      {PROPERTY_MODES.map((mode) => {
        const isActive = mode.id === activeMode;
        return (
          <button
            key={mode.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChangeMode(mode.id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-600 sm:text-sm ${
              isActive
                ? 'bg-white text-sky-700 shadow-xs dark:bg-slate-800 dark:text-sky-300'
                : 'text-slate-600 hover:bg-white/60 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white'
            }`}
          >
            {mode.label}
          </button>
        );
      })}
    </div>
  );
}
