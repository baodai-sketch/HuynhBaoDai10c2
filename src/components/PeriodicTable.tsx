import { useState } from 'react';
import { ArrowDown, ArrowRight, ZoomIn, ZoomOut } from 'lucide-react';
import { ChemicalElement, ElementCategory, PropertyMode } from '../types/chemistry';
import { CATEGORY_INFO, getTilePresentation } from '../utils/chemistryLogic';

interface PeriodicTableProps {
  elements: ChemicalElement[];
  mode: PropertyMode;
  selectedElement: ChemicalElement | null;
  activeCategoryFilter: ElementCategory | null;
  highlightedNumber: number | null;
  onSelectElement: (element: ChemicalElement) => void;
}

const GROUP_HEADERS: Array<{ col: number; iupac: number; traditional: string }> = [
  { col: 1, iupac: 1, traditional: 'IA' },
  { col: 2, iupac: 2, traditional: 'IIA' },
  { col: 3, iupac: 3, traditional: 'IIIB' },
  { col: 4, iupac: 4, traditional: 'IVB' },
  { col: 5, iupac: 5, traditional: 'VB' },
  { col: 6, iupac: 6, traditional: 'VIB' },
  { col: 7, iupac: 7, traditional: 'VIIB' },
  { col: 8, iupac: 8, traditional: 'VIIIB' },
  { col: 9, iupac: 9, traditional: 'VIIIB' },
  { col: 10, iupac: 10, traditional: 'VIIIB' },
  { col: 11, iupac: 11, traditional: 'IB' },
  { col: 12, iupac: 12, traditional: 'IIB' },
  { col: 13, iupac: 13, traditional: 'IIIA' },
  { col: 14, iupac: 14, traditional: 'IVA' },
  { col: 15, iupac: 15, traditional: 'VA' },
  { col: 16, iupac: 16, traditional: 'VIA' },
  { col: 17, iupac: 17, traditional: 'VIIA' },
  { col: 18, iupac: 18, traditional: 'VIIIA' },
];

export function PeriodicTable({
  elements,
  mode,
  selectedElement,
  activeCategoryFilter,
  highlightedNumber,
  onSelectElement,
}: PeriodicTableProps) {
  const [hoveredElement, setHoveredElement] = useState<ChemicalElement | null>(null);
  const [zoomScale, setZoomScale] = useState<number>(100);

  const previewElement = hoveredElement ?? selectedElement;
  const previewPresentation = previewElement
    ? getTilePresentation(previewElement, mode)
    : null;

  const mainElements = elements.filter((el) => el.gridRow <= 7);
  const lanthanides = elements.filter((el) => el.gridRow === 9);
  const actinides = elements.filter((el) => el.gridRow === 10);

  const renderTile = (el: ChemicalElement) => {
    const presentation = getTilePresentation(el, mode);
    const isDimmed =
      mode === 'overview' &&
      activeCategoryFilter !== null &&
      el.category !== activeCategoryFilter;
    const isSelected = selectedElement?.number === el.number;
    const isHighlighted = highlightedNumber === el.number;

    return (
      <button
        key={el.number}
        type="button"
        onClick={() => onSelectElement(el)}
        onMouseEnter={() => setHoveredElement(el)}
        onFocus={() => setHoveredElement(el)}
        onMouseLeave={() => setHoveredElement(null)}
        aria-label={`${el.number} ${el.nameEn} (${el.symbol}) — ${el.nameVi}, ${presentation.ariaDescriptor}`}
        style={{
          gridRowStart: el.gridRow <= 7 ? el.gridRow + 1 : undefined,
          gridColumnStart: el.gridCol + 1,
        }}
        className={`group relative flex min-h-[60px] flex-col justify-between rounded-md border p-1 text-left transition-all duration-150 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-600 ${
          presentation.tileClass
        } ${isDimmed ? 'opacity-25' : 'opacity-100'} ${
          isSelected || isHighlighted
            ? 'ring-2 ring-sky-600 ring-offset-1 dark:ring-sky-400 dark:ring-offset-slate-950 z-10 scale-[1.03]'
            : 'hover:z-10 hover:-translate-y-0.5'
        }`}
      >
        <div className="flex w-full items-start justify-between gap-0.5">
          <span className="font-mono text-[10px] font-medium leading-none opacity-80 tabular-nums">
            {el.number}
          </span>
          <span className="font-mono text-[9px] leading-none opacity-65">
            {el.block}
          </span>
        </div>

        <div className="my-0.5 text-center text-sm font-bold leading-none tracking-tight sm:text-[15px]">
          {el.symbol}
        </div>

        <div className="w-full text-center">
          <div className="truncate text-[9px] font-medium leading-tight opacity-85">
            {el.nameEn}
          </div>
          <div className="truncate font-mono text-[8.5px] leading-tight opacity-80 tabular-nums">
            {presentation.metricDisplay}
          </div>
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-3">
      {/* Hover / Active Element Summary Bar + Mobile Zoom Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
        <div className="min-w-0 flex-1">
          {previewElement && previewPresentation ? (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm">
              <span className="font-mono font-bold text-sky-700 tabular-nums dark:text-sky-400">
                Z = {previewElement.number} · {previewElement.symbol}
              </span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {previewElement.nameVi} ({previewElement.nameEn})
              </span>
              <span className="text-slate-400" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-600 dark:text-slate-300">
                Chu kỳ {previewElement.period}, Nhóm {previewElement.group} (
                {previewElement.groupTraditional})
              </span>
              <span className="text-slate-400" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-600 dark:text-slate-300">
                {CATEGORY_INFO[previewElement.category].labelVi}
              </span>
              <span className="text-slate-400" aria-hidden="true">
                ·
              </span>
              <span className="font-mono font-medium text-slate-900 tabular-nums dark:text-slate-100">
                {previewPresentation.ariaDescriptor}
              </span>
            </div>
          ) : (
            <p className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">
              Di chuột hoặc chạm vào một ô nguyên tố để xem nhanh thông số; nhấn vào ô để mở bảng chi tiết Hóa học lớp 10.
            </p>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setZoomScale((z) => Math.max(75, z - 15))}
            aria-label="Thu nhỏ bảng tuần hoàn"
            disabled={zoomScale <= 75}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="w-11 text-center font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-300">
            {zoomScale}%
          </span>
          <button
            type="button"
            onClick={() => setZoomScale((z) => Math.min(130, z + 15))}
            aria-label="Phóng to bảng tuần hoàn"
            disabled={zoomScale >= 130}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main 18-Column IUPAC Periodic Grid */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-3 periodic-scroll sm:p-4 dark:border-slate-800 dark:bg-slate-900">
        {mode !== 'overview' && (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <ArrowRight className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              <span>
                {mode === 'atomic-radius' && 'Chiều chu kỳ (trái → phải): Bán kính nguyên tử giảm dần'}
                {mode === 'electronegativity' && 'Chiều chu kỳ (IA → VIIA): Độ âm điện Pauling tăng dần'}
                {mode === 'metallic' && 'Chiều chu kỳ (trái → phải): Tính kim loại giảm dần'}
                {mode === 'nonmetallic' && 'Chiều chu kỳ (IA → VIIA): Tính phi kim tăng dần'}
                {mode === 'oxide-acid-base' &&
                  'Chiều chu kỳ (trái → phải): Oxide & hydroxide chuyển từ tính base → lưỡng tính → tính acid'}
              </span>
            </span>
            {mode !== 'oxide-acid-base' && (
              <span className="inline-flex items-center gap-1.5">
                <ArrowDown className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <span>
                  {mode === 'atomic-radius' && 'Chiều nhóm A (trên → dưới): Bán kính tăng dần'}
                  {mode === 'electronegativity' && 'Chiều nhóm A (trên → dưới): Độ âm điện giảm dần'}
                  {mode === 'metallic' && 'Chiều nhóm A (trên → dưới): Tính kim loại tăng dần'}
                  {mode === 'nonmetallic' && 'Chiều nhóm A (trên → dưới): Tính phi kim giảm dần'}
                </span>
              </span>
            )}
          </div>
        )}
        <div
          style={{
            minWidth: `${Math.round(1040 * (zoomScale / 100))}px`,
          }}
          className="mx-auto transition-all duration-150"
        >
          {/* Main 7-Period Grid (18 columns + 1 period header column) */}
          <div
            data-testid="periodic-grid"
            className="grid gap-1"
            style={{
              gridTemplateColumns: '28px repeat(18, minmax(0, 1fr))',
            }}
          >
            {/* Top-left corner label */}
            <div className="flex flex-col items-center justify-end pb-1 text-[9px] font-medium text-slate-400 dark:text-slate-500">
              <span>CK</span>
            </div>

            {/* Group 1..18 + Traditional A/B Headers */}
            {GROUP_HEADERS.map((g) => (
              <div
                key={g.col}
                style={{ gridRowStart: 1, gridColumnStart: g.col + 1 }}
                className="flex flex-col items-center justify-end pb-1 text-center"
              >
                <span className="font-mono text-[11px] font-semibold leading-none text-slate-800 tabular-nums dark:text-slate-200">
                  {g.iupac}
                </span>
                <span className="mt-0.5 font-mono text-[9px] leading-none text-slate-500 dark:text-slate-400">
                  {g.traditional}
                </span>
              </div>
            ))}

            {/* Period 1..7 Row Headers */}
            {[1, 2, 3, 4, 5, 6, 7].map((period) => (
              <div
                key={`period-${period}`}
                style={{ gridRowStart: period + 1, gridColumnStart: 1 }}
                className="flex items-center justify-center font-mono text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400"
              >
                {period}
              </div>
            ))}

            {/* Main body elements (Periods 1..7) */}
            {mainElements.map((el) => renderTile(el))}

            {/* Period 6 Col 3 Lanthanide Linker Cell */}
            <div
              style={{ gridRowStart: 7, gridColumnStart: 4 }}
              aria-label="Họ Lanthanide từ 57 đến 71 hiển thị ở hàng riêng bên dưới"
              className="flex min-h-[60px] flex-col items-center justify-center rounded-md border border-dashed border-orange-300 bg-orange-50/70 p-1 text-center text-orange-900 dark:border-orange-700 dark:bg-orange-950/35 dark:text-orange-200"
            >
              <span className="font-mono text-[10px] font-semibold tabular-nums">57–71</span>
              <span className="text-xs font-bold">*</span>
              <span className="text-[8.5px] leading-tight">La–Lu</span>
            </div>

            {/* Period 7 Col 3 Actinide Linker Cell */}
            <div
              style={{ gridRowStart: 8, gridColumnStart: 4 }}
              aria-label="Họ Actinide từ 89 đến 103 hiển thị ở hàng riêng bên dưới"
              className="flex min-h-[60px] flex-col items-center justify-center rounded-md border border-dashed border-stone-300 bg-stone-100/80 p-1 text-center text-stone-800 dark:border-stone-600 dark:bg-stone-900/60 dark:text-stone-200"
            >
              <span className="font-mono text-[10px] font-semibold tabular-nums">89–103</span>
              <span className="text-xs font-bold">**</span>
              <span className="text-[8.5px] leading-tight">Ac–Lr</span>
            </div>
          </div>

          {/* Separated Lanthanide & Actinide Rows */}
          <div className="mt-4 space-y-1 border-t border-slate-100 pt-3 dark:border-slate-800">
            <div
              className="grid gap-1"
              style={{
                gridTemplateColumns: '28px repeat(18, minmax(0, 1fr))',
              }}
            >
              <div
                style={{ gridColumn: '1 / 5' }}
                className="flex items-center justify-end pr-2 text-right text-xs font-semibold text-orange-800 dark:text-orange-300"
              >
                * Họ Lanthanide (CK 6, IIIB)
              </div>
              {lanthanides.map((el) => (
                <button
                  key={el.number}
                  type="button"
                  onClick={() => onSelectElement(el)}
                  onMouseEnter={() => setHoveredElement(el)}
                  onFocus={() => setHoveredElement(el)}
                  onMouseLeave={() => setHoveredElement(null)}
                  aria-label={`${el.number} ${el.nameEn} (${el.symbol}) — ${el.nameVi}, ${getTilePresentation(el, mode).ariaDescriptor}`}
                  style={{ gridColumnStart: el.gridCol + 1 }}
                  className={`group relative flex min-h-[60px] flex-col justify-between rounded-md border p-1 text-left transition-all duration-150 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-600 ${
                    getTilePresentation(el, mode).tileClass
                  } ${
                    mode === 'overview' &&
                    activeCategoryFilter !== null &&
                    el.category !== activeCategoryFilter
                      ? 'opacity-25'
                      : 'opacity-100'
                  } ${
                    selectedElement?.number === el.number || highlightedNumber === el.number
                      ? 'ring-2 ring-sky-600 ring-offset-1 dark:ring-sky-400 dark:ring-offset-slate-950 z-10 scale-[1.03]'
                      : 'hover:z-10 hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex w-full items-start justify-between gap-0.5">
                    <span className="font-mono text-[10px] font-medium leading-none opacity-80 tabular-nums">
                      {el.number}
                    </span>
                    <span className="font-mono text-[9px] leading-none opacity-65">
                      {el.block}
                    </span>
                  </div>
                  <div className="my-0.5 text-center text-sm font-bold leading-none tracking-tight sm:text-[15px]">
                    {el.symbol}
                  </div>
                  <div className="w-full text-center">
                    <div className="truncate text-[9px] font-medium leading-tight opacity-85">
                      {el.nameEn}
                    </div>
                    <div className="truncate font-mono text-[8.5px] leading-tight opacity-80 tabular-nums">
                      {getTilePresentation(el, mode).metricDisplay}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div
              className="grid gap-1"
              style={{
                gridTemplateColumns: '28px repeat(18, minmax(0, 1fr))',
              }}
            >
              <div
                style={{ gridColumn: '1 / 5' }}
                className="flex items-center justify-end pr-2 text-right text-xs font-semibold text-stone-700 dark:text-stone-300"
              >
                ** Họ Actinide (CK 7, IIIB)
              </div>
              {actinides.map((el) => (
                <button
                  key={el.number}
                  type="button"
                  onClick={() => onSelectElement(el)}
                  onMouseEnter={() => setHoveredElement(el)}
                  onFocus={() => setHoveredElement(el)}
                  onMouseLeave={() => setHoveredElement(null)}
                  aria-label={`${el.number} ${el.nameEn} (${el.symbol}) — ${el.nameVi}, ${getTilePresentation(el, mode).ariaDescriptor}`}
                  style={{ gridColumnStart: el.gridCol + 1 }}
                  className={`group relative flex min-h-[60px] flex-col justify-between rounded-md border p-1 text-left transition-all duration-150 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-600 ${
                    getTilePresentation(el, mode).tileClass
                  } ${
                    mode === 'overview' &&
                    activeCategoryFilter !== null &&
                    el.category !== activeCategoryFilter
                      ? 'opacity-25'
                      : 'opacity-100'
                  } ${
                    selectedElement?.number === el.number || highlightedNumber === el.number
                      ? 'ring-2 ring-sky-600 ring-offset-1 dark:ring-sky-400 dark:ring-offset-slate-950 z-10 scale-[1.03]'
                      : 'hover:z-10 hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex w-full items-start justify-between gap-0.5">
                    <span className="font-mono text-[10px] font-medium leading-none opacity-80 tabular-nums">
                      {el.number}
                    </span>
                    <span className="font-mono text-[9px] leading-none opacity-65">
                      {el.block}
                    </span>
                  </div>
                  <div className="my-0.5 text-center text-sm font-bold leading-none tracking-tight sm:text-[15px]">
                    {el.symbol}
                  </div>
                  <div className="w-full text-center">
                    <div className="truncate text-[9px] font-medium leading-tight opacity-85">
                      {el.nameEn}
                    </div>
                    <div className="truncate font-mono text-[8.5px] leading-tight opacity-80 tabular-nums">
                      {getTilePresentation(el, mode).metricDisplay}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
