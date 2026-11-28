import { ArrowDown, ArrowRight } from 'lucide-react';
import { ElementCategory, PropertyMode } from '../types/chemistry';
import { CATEGORY_INFO } from '../utils/chemistryLogic';

interface ModeLegendProps {
  mode: PropertyMode;
  activeCategoryFilter: ElementCategory | null;
  onToggleCategoryFilter: (category: ElementCategory) => void;
}

const ORDERED_CATEGORIES: ElementCategory[] = [
  'alkali-metal',
  'alkaline-earth',
  'transition-metal',
  'post-transition-metal',
  'metalloid',
  'nonmetal',
  'halogen',
  'noble-gas',
  'lanthanide',
  'actinide',
];

export function ModeLegend({
  mode,
  activeCategoryFilter,
  onToggleCategoryFilter,
}: ModeLegendProps) {
  if (mode === 'overview') {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Chú giải phân loại 118 nguyên tố hóa học (chuẩn IUPAC)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Nhấn vào một nhóm phân loại để làm nổi bật các nguyên tố thuộc nhóm đó trên bảng.
            </p>
          </div>
          {activeCategoryFilter && (
            <button
              type="button"
              onClick={() => onToggleCategoryFilter(activeCategoryFilter)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Bỏ lọc nhóm
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
          {ORDERED_CATEGORIES.map((cat) => {
            const info = CATEGORY_INFO[cat];
            const isSelected = activeCategoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onToggleCategoryFilter(cat)}
                aria-pressed={isSelected}
                className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  isSelected
                    ? 'border-sky-600 bg-sky-50 text-sky-950 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-100'
                    : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-300 dark:hover:bg-slate-800/80'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 rounded-sm border shrink-0 ${info.swatchClass}`}
                />
                <span className="truncate">{info.labelVi}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (mode === 'atomic-radius') {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Bán kính nguyên tử — Quy ước bán kính cộng hóa trị liên kết đơn (pm)
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Số liệu đồng nhất theo chuẩn bán kính cộng hóa trị thực nghiệm/ước tính (Cordero et al., 2008). Không trộn lẫn với bán kính Van der Waals; các khí hiếm nhẹ (He, Ne, Ar) và nguyên tố siêu nặng (Rf–Og) hiển thị dấu <span className="font-mono font-semibold">&ldquo;—&rdquo;</span>.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-sky-200 bg-slate-50 dark:border-sky-900 dark:bg-slate-900" />
                <span>Rất nhỏ (&lt; 90 pm)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-sky-300 bg-sky-100 dark:border-sky-800 dark:bg-sky-950" />
                <span>Nhỏ (90–124 pm)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-sky-400 bg-sky-200 dark:border-sky-600 dark:bg-sky-800" />
                <span>Trung bình (125–159 pm)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-blue-600 bg-blue-500" />
                <span>Lớn (160–199 pm)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-blue-800 bg-blue-700" />
                <span>Rất lớn (≥ 200 pm)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800" />
                <span>Chưa xác định (—)</span>
              </div>
            </div>
          </div>

          <div className="grid gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-start gap-2 text-slate-800 dark:text-slate-200">
              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              <span>
                <strong>Trong một chu kỳ (trái → phải):</strong> Bán kính nguyên tử nhìn chung <strong>giảm dần</strong> do số lớp electron không đổi nhưng điện tích hạt nhân tăng, hút electron lớp ngoài cùng mạnh hơn.
              </span>
            </div>
            <div className="flex items-start gap-2 text-slate-800 dark:text-slate-200">
              <ArrowDown className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              <span>
                <strong>Trong một nhóm A (trên → dưới):</strong> Bán kính nguyên tử nhìn chung <strong>tăng dần</strong> do số lớp electron tăng nhanh.
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'electronegativity') {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Độ âm điện — Thang đo Pauling (đại lượng không đơn vị)
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Độ âm điện đặc trưng cho khả năng hút electron liên kết của nguyên tử. Các khí hiếm He, Ne, Ar, Rn và nguyên tố siêu nặng Rf–Og không có giá trị Pauling xác định (<span className="font-mono font-semibold">&ldquo;—&rdquo;</span>) và không đưa vào so sánh xu hướng nhóm A.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-amber-200 bg-yellow-50 dark:border-amber-900 dark:bg-slate-900" />
                <span>Rất thấp (&lt; 1,10)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-amber-200 bg-amber-100 dark:border-amber-800 dark:bg-amber-950" />
                <span>Thấp (1,10–1,59)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-amber-300 bg-amber-200 dark:border-amber-700 dark:bg-amber-900" />
                <span>Trung bình (1,60–2,19)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-amber-500 bg-amber-400" />
                <span>Cao (2,20–2,99)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-amber-700 bg-amber-600" />
                <span>Rất cao (≥ 3,00 · F = 3,98)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800" />
                <span>Chưa xác định (—)</span>
              </div>
            </div>
          </div>

          <div className="grid gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-start gap-2 text-slate-800 dark:text-slate-200">
              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <span>
                <strong>Trong một chu kỳ (từ IA đến VIIA):</strong> Độ âm điện nhìn chung <strong>tăng dần</strong> do bán kính giảm và lực hút hạt nhân tăng.
              </span>
            </div>
            <div className="flex items-start gap-2 text-slate-800 dark:text-slate-200">
              <ArrowDown className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <span>
                <strong>Trong một nhóm A (trên → dưới):</strong> Độ âm điện nhìn chung <strong>giảm dần</strong> do bán kính nguyên tử tăng.
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'metallic') {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Tính kim loại — Khả năng nhường electron hóa trị
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Nguyên tử càng dễ nhường electron lớp ngoài cùng thì tính kim loại càng mạnh. Bảng phân tách rõ các mức độ kim loại nhóm A, kim loại chuyển tiếp, á kim trung gian và nhóm phi kim/khí hiếm.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-rose-800 bg-rose-700" />
                <span>Kim loại rất mạnh (K–Fr, Sr–Ra)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-rose-600 bg-rose-500" />
                <span>Kim loại mạnh (Li, Na, Mg, Ca)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-rose-300 bg-rose-200 dark:border-rose-700 dark:bg-rose-900" />
                <span>KL chuyển tiếp / Be / f-block</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-rose-200 bg-rose-100 dark:border-rose-800 dark:bg-rose-950" />
                <span>KL hậu chuyển tiếp (yếu hơn)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-emerald-400 bg-emerald-100 dark:border-emerald-600 dark:bg-emerald-950" />
                <span>Á kim (trung gian)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800" />
                <span>Phi kim / Khí hiếm</span>
              </div>
            </div>
          </div>

          <div className="grid gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-start gap-2 text-slate-800 dark:text-slate-200">
              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
              <span>
                <strong>Trong một chu kỳ (trái → phải):</strong> Tính kim loại nhìn chung <strong>giảm dần</strong> do bán kính giảm, khó nhường electron hơn.
              </span>
            </div>
            <div className="flex items-start gap-2 text-slate-800 dark:text-slate-200">
              <ArrowDown className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
              <span>
                <strong>Trong một nhóm A (trên → dưới):</strong> Tính kim loại nhìn chung <strong>tăng dần</strong> do electron lớp ngoài cùng xa hạt nhân hơn, dễ tách ra hơn.
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'nonmetallic') {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Tính phi kim — Khả năng nhận hoặc góp chung electron
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Tập trung phân biệt rõ phi kim điển hình, á kim vùng chuyển tiếp và khí hiếm (bền vững, không xếp vào nhóm phi kim hoạt động mạnh). Fluorine (F) là phi kim mạnh nhất.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-indigo-800 bg-indigo-700" />
                <span>Phi kim rất mạnh (F, O, Cl)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-indigo-600 bg-indigo-500" />
                <span>Phi kim mạnh (N, Br, S)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-indigo-300 bg-indigo-200 dark:border-indigo-600 dark:bg-indigo-900" />
                <span>Phi kim trung bình (C, P, Se, I, H)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-emerald-400 bg-emerald-100 dark:border-emerald-600 dark:bg-emerald-950" />
                <span>Á kim (B, Si, Ge, As, Sb, Te)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-cyan-300 bg-cyan-50 dark:border-cyan-800 dark:bg-cyan-950" />
                <span>Khí hiếm (bền vững)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-sm border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800" />
                <span>Kim loại</span>
              </div>
            </div>
          </div>

          <div className="grid gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-start gap-2 text-slate-800 dark:text-slate-200">
              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              <span>
                <strong>Trong một chu kỳ (từ IA đến VIIA):</strong> Tính phi kim nhìn chung <strong>tăng dần</strong>.
              </span>
            </div>
            <div className="flex items-start gap-2 text-slate-800 dark:text-slate-200">
              <ArrowDown className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              <span>
                <strong>Trong một nhóm A (trên → dưới):</strong> Tính phi kim nhìn chung <strong>giảm dần</strong>.
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // oxide-acid-base mode
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Tính acid/base của oxide và hydroxide (hoặc acid có oxygen tương ứng)
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Lưu ý khoa học: Tính acid/base thuộc về <strong>hợp chất oxide và hydroxide/acid tương ứng</strong>, không phải của bản thân đơn chất nguyên tố. Không phải mọi oxide đều tác dụng với nước (như SiO₂), và không đánh đồng acid có oxygen của phi kim với hydroxide kim loại. Những nguyên tố ngoài phạm vi minh họa lớp 10 hiển thị &ldquo;Chưa có dữ liệu minh họa&rdquo;.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-700 dark:text-slate-300">
            <div className="flex items-center gap-1.5">
              <span className="h-3.5 w-3.5 rounded-sm border border-sky-400 bg-sky-100 dark:border-sky-500 dark:bg-sky-900" />
              <span>Oxide base / Base</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3.5 w-3.5 rounded-sm border border-amber-400 bg-amber-100 dark:border-amber-500 dark:bg-amber-900" />
              <span>Oxide lưỡng tính / Hydroxide lưỡng tính</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3.5 w-3.5 rounded-sm border border-rose-400 bg-rose-100 dark:border-rose-500 dark:bg-rose-900" />
              <span>Oxide acid / Acid có oxygen</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3.5 w-3.5 rounded-sm border border-emerald-400 bg-emerald-100 dark:border-emerald-500 dark:bg-emerald-900" />
              <span>Oxide trung tính (VD: H₂O)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3.5 w-3.5 rounded-sm border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800" />
              <span>Chưa có dữ liệu minh họa (—)</span>
            </div>
          </div>
        </div>

        <div className="grid gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-start gap-2 text-slate-800 dark:text-slate-200">
            <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <span>
              <strong>Xu hướng trong một chu kỳ (trái → phải):</strong> Hợp chất oxide cao nhất và hydroxide/acid tương ứng chuyển từ <strong>tính base → lưỡng tính → tính acid</strong> (tiêu biểu ở chu kỳ 3: Na₂O/NaOH → MgO/Mg(OH)₂ → Al₂O₃/Al(OH)₃ → SiO₂/H₂SiO₃ → P₂O₅/H₃PO₄ → SO₃/H₂SO₄ → Cl₂O₇/HClO₄).
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
