import { FormEvent, useRef } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { ChemicalElement, SearchResult } from '../types/chemistry';
import { CATEGORY_INFO } from '../utils/chemistryLogic';

interface SearchBarProps {
  query: string;
  searchResult: SearchResult;
  isDropdownOpen: boolean;
  onQueryChange: (value: string) => void;
  onOpenDropdown: () => void;
  onCloseDropdown: () => void;
  onSelectElement: (element: ChemicalElement) => void;
}

export function SearchBar({
  query,
  searchResult,
  isDropdownOpen,
  onQueryChange,
  onOpenDropdown,
  onCloseDropdown,
  onSelectElement,
}: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (searchResult.exactMatch) {
      onSelectElement(searchResult.exactMatch);
      onCloseDropdown();
      return;
    }
    onOpenDropdown();
  };

  const hasQuery = query.trim().length > 0;
  const showPanel = isDropdownOpen && hasQuery;

  return (
    <div className="relative w-full max-w-2xl">
      <form onSubmit={handleSubmit} role="search" aria-label="Tìm kiếm nguyên tố hóa học">
        <label htmlFor="element-search-input" className="sr-only">
          Tìm kiếm nguyên tố theo số hiệu nguyên tử, ký hiệu, tên tiếng Việt hoặc tiếng Anh
        </label>
        <div className="relative flex items-center">
          <Search
            className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400 dark:text-slate-500"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            id="element-search-input"
            type="text"
            value={query}
            onChange={(e) => {
              onQueryChange(e.target.value);
              onOpenDropdown();
            }}
            onFocus={onOpenDropdown}
            placeholder="Tìm Z (8), ký hiệu (Na), tên Anh/Việt (Oxygen, Oxi)..."
            autoComplete="off"
            spellCheck={false}
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-24 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:ring-sky-400/20"
          />
          {hasQuery && (
            <button
              type="button"
              onClick={() => {
                onQueryChange('');
                inputRef.current?.focus();
              }}
              aria-label="Xóa từ khóa tìm kiếm"
              className="absolute right-16 rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="submit"
            className="absolute right-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-600 whitespace-nowrap shrink-0 dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950"
          >
            Tra cứu
          </button>
        </div>
      </form>

      {showPanel && (
        <div
          role="region"
          aria-live="polite"
          aria-label="Kết quả tìm kiếm nguyên tố"
          className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900"
        >
          {searchResult.exactMatch && (
            <div className="p-2">
              <div className="px-2.5 pb-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                Khớp chính xác · Nhấn Enter hoặc chọn để mở chi tiết
              </div>
              <button
                type="button"
                onClick={() => {
                  onSelectElement(searchResult.exactMatch!);
                  onCloseDropdown();
                }}
                className="flex w-full items-center justify-between gap-3 rounded-lg border border-sky-200 bg-sky-50/70 px-3 py-2.5 text-left transition-colors hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-sky-600 dark:border-sky-800 dark:bg-sky-950/60 dark:hover:bg-sky-900/70"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg border border-sky-300 bg-white font-mono dark:border-sky-700 dark:bg-slate-900">
                    <span className="text-[10px] leading-none text-slate-500 tabular-nums dark:text-slate-400">
                      {searchResult.exactMatch.number}
                    </span>
                    <span className="text-base font-bold leading-tight text-slate-900 dark:text-white">
                      {searchResult.exactMatch.symbol}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 truncate dark:text-white">
                      {searchResult.exactMatch.nameVi} ({searchResult.exactMatch.nameEn})
                    </div>
                    <div className="text-xs text-slate-600 truncate dark:text-slate-300">
                      Chu kỳ {searchResult.exactMatch.period} · Nhóm {searchResult.exactMatch.group} (
                      {searchResult.exactMatch.groupTraditional}) ·{' '}
                      {CATEGORY_INFO[searchResult.exactMatch.category].labelVi}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-300">
                    {searchResult.exactMatch.atomicMass}
                  </span>
                  <ArrowRight className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                </div>
              </button>
            </div>
          )}

          {!searchResult.exactMatch && searchResult.suggestions.length > 0 && (
            <div className="p-2">
              <div className="px-2.5 pb-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                Gợi ý phù hợp ({searchResult.suggestions.length})
              </div>
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {searchResult.suggestions.map((el) => (
                  <li key={el.number}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectElement(el);
                        onCloseDropdown();
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-sky-600 dark:hover:bg-slate-800"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="inline-flex h-8 w-10 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 font-mono text-xs font-semibold text-slate-800 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                          {el.number} {el.symbol}
                        </span>
                        <div className="min-w-0">
                          <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                            {el.nameVi}
                          </span>
                          <span className="ml-1.5 text-xs text-slate-500 dark:text-slate-400">
                            ({el.nameEn})
                          </span>
                        </div>
                      </div>
                      <span className="text-xs text-slate-500 font-mono tabular-nums shrink-0 dark:text-slate-400">
                        CK {el.period} · {el.groupTraditional}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {searchResult.notFound && (
            <div className="px-4 py-3.5 text-sm font-medium text-rose-700 dark:text-rose-400">
              Không tìm thấy nguyên tố phù hợp
            </div>
          )}
        </div>
      )}
    </div>
  );
}
