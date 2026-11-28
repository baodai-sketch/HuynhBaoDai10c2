import { useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { ChemicalElement } from '../types/chemistry';

interface PeriodicTrendsExplorerProps {
  elements: ChemicalElement[];
  onSelectElement: (element: ChemicalElement) => void;
}

type TrendSeriesKey = 'period-3' | 'period-2' | 'group-1A' | 'group-7A';

export function PeriodicTrendsExplorer({
  elements,
  onSelectElement,
}: PeriodicTrendsExplorerProps) {
  const [selectedSeries, setSelectedSeries] = useState<TrendSeriesKey>('period-3');

  const byZ = new Map(elements.map((el) => [el.number, el]));

  const seriesConfig: Record<
    TrendSeriesKey,
    {
      title: string;
      axisType: 'period' | 'group';
      elements: ChemicalElement[];
      summary: string;
    }
  > = {
    'period-3': {
      title: 'Chu kỳ 3 (Na → Cl, nhóm IA đến VIIA)',
      axisType: 'period',
      elements: [11, 12, 13, 14, 15, 16, 17].map((z) => byZ.get(z)!),
      summary:
        'Cùng có 3 lớp electron. Từ trái sang phải, điện tích hạt nhân tăng từ +11 đến +17 khiến lực hút với electron lớp ngoài cùng tăng: bán kính giảm (166 → 102 pm), độ âm điện tăng (0,93 → 3,16), tính kim loại giảm, tính phi kim tăng; oxide và hydroxide chuyển từ base (Na₂O, NaOH) → lưỡng tính (Al₂O₃, Al(OH)₃) → acid (SiO₂, P₂O₅/H₃PO₄, SO₃/H₂SO₄, Cl₂O₇/HClO₄).',
    },
    'period-2': {
      title: 'Chu kỳ 2 (Li → F, nhóm IA đến VIIA)',
      axisType: 'period',
      elements: [3, 4, 5, 6, 7, 8, 9].map((z) => byZ.get(z)!),
      summary:
        'Cùng có 2 lớp electron. Từ Li đến F, điện tích hạt nhân tăng từ +3 đến +9 nên bán kính giảm mạnh (128 → 57 pm), độ âm điện tăng liên tục (0,98 → 3,98 — lớn nhất bảng tuần hoàn), tính kim loại giảm và tính phi kim tăng rõ rệt.',
    },
    'group-1A': {
      title: 'Nhóm IA — Kim loại kiềm (Li → Cs)',
      axisType: 'group',
      elements: [3, 11, 19, 37, 55].map((z) => byZ.get(z)!),
      summary:
        'Cùng có 1 electron lớp ngoài cùng (ns¹). Từ trên xuống dưới, số lớp electron tăng (2 → 6 lớp) nên bán kính tăng nhanh (128 → 244 pm), electron lớp ngoài cùng xa hạt nhân hơn và dễ tách ra hơn: độ âm điện giảm (0,98 → 0,79) và tính kim loại tăng mạnh.',
    },
    'group-7A': {
      title: 'Nhóm VIIA — Halogen (F → I)',
      axisType: 'group',
      elements: [9, 17, 35, 53].map((z) => byZ.get(z)!),
      summary:
        'Cùng có 7 electron lớp ngoài cùng (ns² np⁵). Từ trên xuống dưới, số lớp electron tăng (2 → 5 lớp) nên bán kính tăng (57 → 139 pm), khả năng hút thêm 1 electron giảm: độ âm điện giảm (3,98 → 2,66) và tính phi kim giảm dần.',
    },
  };

  const current = seriesConfig[selectedSeries];
  const maxRadius = Math.max(
    ...current.elements.map((e) => e.covalentRadiusPm ?? 0),
    244
  );

  return (
    <section
      id="quy-luat-tuan-hoan"
      aria-labelledby="trends-heading"
      className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div>
          <h2
            id="trends-heading"
            className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
          >
            Khám phá quy luật tuần hoàn
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            Quan sát trực quan sự biến đổi đồng thời của bán kính nguyên tử, độ âm điện Pauling, tính kim loại/phi kim và tính acid/base của hợp chất theo chương trình Hóa học lớp 10.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Chọn dãy nguyên tố để phân tích quy luật"
          className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-950"
        >
          {(
            [
              { id: 'period-3', label: 'Chu kỳ 3 (Na–Cl)' },
              { id: 'period-2', label: 'Chu kỳ 2 (Li–F)' },
              { id: 'group-1A', label: 'Nhóm IA (Li–Cs)' },
              { id: 'group-7A', label: 'Nhóm VIIA (F–I)' },
            ] as const
          ).map((tab) => {
            const active = selectedSeries === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedSeries(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-sky-700 shadow-xs dark:bg-slate-800 dark:text-sky-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Trend Cards Grid */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
          {current.axisType === 'period' ? (
            <ArrowRight className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
          ) : (
            <ArrowDown className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
          )}
          <span>{current.title}</span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {current.elements.map((el) => {
            const r = el.covalentRadiusPm ?? 0;
            const circleSize = Math.max(22, Math.round((r / maxRadius) * 62));
            return (
              <button
                key={el.number}
                type="button"
                onClick={() => onSelectElement(el)}
                className="flex flex-col items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-center transition-colors hover:border-sky-400 hover:bg-sky-50/60 focus-visible:outline-2 focus-visible:outline-sky-600 dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-sky-600 dark:hover:bg-sky-950/30"
              >
                <div className="w-full flex items-center justify-between font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                  <span>Z={el.number}</span>
                  <span>{el.shells.length} lớp</span>
                </div>

                {/* Proportional Atomic Radius Circle */}
                <div className="my-3 flex h-16 items-center justify-center">
                  <div
                    aria-hidden="true"
                    style={{ width: `${circleSize}px`, height: `${circleSize}px` }}
                    className="flex items-center justify-center rounded-full border-2 border-sky-600 bg-sky-500/15 font-mono text-xs font-bold text-sky-900 transition-all dark:border-sky-400 dark:bg-sky-400/20 dark:text-sky-100"
                  >
                    {el.symbol}
                  </div>
                </div>

                <div className="w-full space-y-1 text-xs">
                  <div className="font-semibold text-slate-900 truncate dark:text-slate-100">
                    {el.nameEn}
                  </div>
                  <div className="font-mono text-[11px] text-slate-600 tabular-nums dark:text-slate-300">
                    r = {el.covalentRadiusPm ?? '—'} pm
                  </div>
                  <div className="font-mono text-[11px] text-amber-700 tabular-nums dark:text-amber-400">
                    χ = {el.electronegativity !== null ? el.electronegativity.toFixed(2) : '—'}
                  </div>
                  {el.oxideHydroxide && (
                    <div className="pt-1 font-mono text-[10px] text-slate-600 dark:text-slate-400">
                      {el.oxideHydroxide.oxideFormula} ·{' '}
                      <span className="font-sans">
                        {el.oxideHydroxide.oxideClass === 'base'
                          ? 'Base'
                          : el.oxideHydroxide.oxideClass === 'amphoteric'
                          ? 'Lưỡng tính'
                          : 'Acid'}
                      </span>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <p className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
          {current.summary}
        </p>
      </div>

      {/* Period vs Group A Summary Table & Atomic Structure Mechanism */}
      <div
        id="ban-chat-cau-tao"
        className="grid gap-5 border-t border-slate-200 pt-6 lg:grid-cols-2 dark:border-slate-800"
      >
        {/* Left: Summary Rules Table */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Tổng hợp quy luật biến đổi tuần hoàn (Nhóm A)
          </h3>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                <tr>
                  <th className="px-3.5 py-2.5 font-semibold">Tính chất</th>
                  <th className="px-3.5 py-2.5 font-semibold">Trong chu kỳ (Trái → Phải)</th>
                  <th className="px-3.5 py-2.5 font-semibold">Trong nhóm A (Trên → Dưới)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900 dark:text-slate-100">
                    Bán kính nguyên tử
                  </td>
                  <td className="px-3.5 py-2.5 text-sky-700 dark:text-sky-400">Giảm dần</td>
                  <td className="px-3.5 py-2.5 text-rose-700 dark:text-rose-400">Tăng dần</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900 dark:text-slate-100">
                    Độ âm điện (Pauling)
                  </td>
                  <td className="px-3.5 py-2.5 text-rose-700 dark:text-rose-400">Tăng dần</td>
                  <td className="px-3.5 py-2.5 text-sky-700 dark:text-sky-400">Giảm dần</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900 dark:text-slate-100">
                    Tính kim loại
                  </td>
                  <td className="px-3.5 py-2.5 text-sky-700 dark:text-sky-400">Giảm dần</td>
                  <td className="px-3.5 py-2.5 text-rose-700 dark:text-rose-400">Tăng dần</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900 dark:text-slate-100">
                    Tính phi kim
                  </td>
                  <td className="px-3.5 py-2.5 text-rose-700 dark:text-rose-400">Tăng dần</td>
                  <td className="px-3.5 py-2.5 text-sky-700 dark:text-sky-400">Giảm dần</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900 dark:text-slate-100">
                    Oxide &amp; hydroxide cao nhất
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700 dark:text-slate-300">
                    Base giảm, acid tăng (có lưỡng tính ở vùng chuyển tiếp)
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700 dark:text-slate-300">
                    Base tăng dần / Acid giảm dần
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Lưu ý: Các quy luật trên áp dụng chuẩn cho nguyên tố nhóm A (không tính khí hiếm vào xu hướng độ âm điện/tính phi kim); không áp dụng máy móc cho mọi kim loại chuyển tiếp d/f.
          </p>
        </div>

        {/* Right: Physical Mechanism Diagram (Nuclear Charge vs Electron Shells) */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Giải thích bản chất từ cấu tạo nguyên tử
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
              <div className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                1. Cùng một chu kỳ
              </div>
              <svg
                viewBox="0 0 220 90"
                className="my-2.5 w-full"
                role="img"
                aria-label="Sơ đồ cùng số lớp electron nhưng điện tích hạt nhân tăng làm bán kính co lại"
              >
                <circle cx="48" cy="45" r="32" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-sky-500" />
                <circle cx="48" cy="45" r="10" className="fill-sky-600 dark:fill-sky-500" />
                <text x="48" y="48.5" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">+11</text>
                <text x="48" y="86" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] dark:fill-slate-400">Na (3 lớp)</text>

                <line x1="92" y1="45" x2="128" y2="45" stroke="currentColor" strokeWidth="1.5" className="text-slate-400" />
                <polygon points="128,41 135,45 128,49" className="fill-slate-400" />

                <circle cx="172" cy="45" r="20" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-amber-500" />
                <circle cx="172" cy="45" r="10" className="fill-amber-600 dark:fill-amber-500" />
                <text x="172" y="48.5" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">+17</text>
                <text x="172" y="86" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] dark:fill-slate-400">Cl (3 lớp)</text>
              </svg>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                <strong>Số lớp electron giữ nguyên</strong>, nhưng <strong>điện tích hạt nhân (Z+) tăng</strong> → lực hút tĩnh điện giữa hạt nhân và lớp vỏ ngoài cùng tăng → bán kính thu hẹp, dễ giữ/hút electron hơn.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
              <div className="text-xs font-semibold text-rose-700 dark:text-rose-400">
                2. Cùng một nhóm A
              </div>
              <svg
                viewBox="0 0 220 90"
                className="my-2.5 w-full"
                role="img"
                aria-label="Sơ đồ số lớp electron tăng từ trên xuống làm bán kính phình to"
              >
                <circle cx="48" cy="45" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-rose-400" />
                <circle cx="48" cy="45" r="8" className="fill-rose-600 dark:fill-rose-500" />
                <text x="48" y="48" textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">+3</text>
                <text x="48" y="86" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] dark:fill-slate-400">Li (2 lớp)</text>

                <line x1="80" y1="45" x2="112" y2="45" stroke="currentColor" strokeWidth="1.5" className="text-slate-400" />
                <polygon points="112,41 119,45 112,49" className="fill-slate-400" />

                <circle cx="166" cy="45" r="34" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-rose-300 dark:text-rose-700" />
                <circle cx="166" cy="45" r="25" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-rose-400 dark:text-rose-600" />
                <circle cx="166" cy="45" r="16" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-rose-500" />
                <circle cx="166" cy="45" r="8" className="fill-rose-700 dark:fill-rose-500" />
                <text x="166" y="48" textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">+19</text>
                <text x="166" y="86" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] dark:fill-slate-400">K (4 lớp)</text>
              </svg>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                <strong>Số lớp electron tăng nhanh</strong> qua mỗi chu kỳ → các electron lớp ngoài cùng nằm xa hạt nhân hơn và bị các lớp trong chắn → lực hút hiệu dụng giảm → bán kính tăng, dễ nhường electron hơn.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
