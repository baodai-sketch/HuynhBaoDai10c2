import { Moon, Sun } from 'lucide-react';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Header({ isDark, onToggleTheme }: HeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 sm:text-lg dark:text-slate-100"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="text-sky-600 dark:text-sky-400 shrink-0"
          >
            <rect
              x="2"
              y="2"
              width="24"
              height="24"
              rx="6"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle cx="14" cy="14" r="3.2" fill="currentColor" />
            <ellipse
              cx="14"
              cy="14"
              rx="9"
              ry="4.2"
              transform="rotate(-35 14 14)"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <ellipse
              cx="14"
              cy="14"
              rx="9"
              ry="4.2"
              transform="rotate(35 14 14)"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
          <span>Bảng Tuần Hoàn Hóa Học</span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          <a
            href="#bang-tuan-hoan"
            className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 dark:hover:text-white"
          >
            Bảng 118 nguyên tố
          </a>
          <a
            href="#quy-luat-tuan-hoan"
            className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 dark:hover:text-white"
          >
            Quy luật tuần hoàn
          </a>
          <a
            href="#ban-chat-cau-tao"
            className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 dark:hover:text-white"
          >
            Bản chất lớp 10
          </a>
          <a
            href="#nguon-du-lieu"
            className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 dark:hover:text-white"
          >
            Nguồn dữ liệu
          </a>
        </nav>

        {/* Zone 3: Primary Action (Light/Dark Theme Toggle) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>Chế độ sáng</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-slate-600" aria-hidden="true" />
                <span>Chế độ tối</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
