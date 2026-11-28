import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ChemicalElement } from '../types/chemistry';
import {
  CATEGORY_INFO,
  getElementPositionExplanation,
} from '../utils/chemistryLogic';

interface ElementDetailModalProps {
  element: ChemicalElement | null;
  onClose: () => void;
  onNavigateZ: (z: number) => void;
}

function StatusTag({ status }: { status: 'experimental' | 'estimated' | 'predicted' | 'unknown' }) {
  if (status === 'experimental') {
    return (
      <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
        · Dữ liệu thực nghiệm
      </span>
    );
  }
  if (status === 'estimated') {
    return (
      <span className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
        · Dữ liệu ước tính
      </span>
    );
  }
  if (status === 'predicted') {
    return (
      <span className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
        · Dự đoán lý thuyết
      </span>
    );
  }
  return (
    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
      · Chưa xác định
    </span>
  );
}

function BohrShellDiagram({ element }: { element: ChemicalElement }) {
  const shells = element.shells;
  const maxR = 86;
  const minR = 24;
  const step = shells.length > 1 ? (maxR - minR) / (shells.length - 1) : 0;

  return (
    <svg
      viewBox="0 0 210 210"
      className="h-44 w-44 shrink-0 sm:h-48 sm:w-48"
      role="img"
      aria-label={`Mô hình lớp electron nguyên tử ${element.nameEn}: ${shells.join(', ')}`}
    >
      {/* Nucleus */}
      <circle
        cx="105"
        cy="105"
        r="16"
        className="fill-sky-600 dark:fill-sky-500"
      />
      <text
        x="105"
        y="109"
        textAnchor="middle"
        className="fill-white font-mono text-[11px] font-bold"
      >
        {element.number}+
      </text>

      {shells.map((electronCount, shellIdx) => {
        const radius = shells.length === 1 ? 48 : minR + shellIdx * step;
        const isOutermost = shellIdx === shells.length - 1;
        const dots = [];
        for (let i = 0; i < electronCount; i++) {
          const angle = (2 * Math.PI * i) / electronCount - Math.PI / 2;
          const x = 105 + radius * Math.cos(angle);
          const y = 105 + radius * Math.sin(angle);
          dots.push(
            <circle
              key={`s${shellIdx}-e${i}`}
              cx={x}
              cy={y}
              r={shells.length >= 6 ? 2.4 : 3}
              className={
                isOutermost
                  ? 'fill-amber-500 dark:fill-amber-400'
                  : 'fill-sky-500/80 dark:fill-sky-300/80'
              }
            />
          );
        }

        return (
          <g key={`shell-${shellIdx}`}>
            <circle
              cx="105"
              cy="105"
              r={radius}
              fill="none"
              strokeWidth={isOutermost ? 1.5 : 1}
              className={
                isOutermost
                  ? 'stroke-amber-500/70 dark:stroke-amber-400/60'
                  : 'stroke-slate-300 dark:stroke-slate-700'
              }
            />
            {dots}
          </g>
        );
      })}
    </svg>
  );
}

export function ElementDetailModal({
  element,
  onClose,
  onNavigateZ,
}: ElementDetailModalProps) {
  useEffect(() => {
    if (!element) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && element.number > 1) {
        onNavigateZ(element.number - 1);
      } else if (e.key === 'ArrowRight' && element.number < 118) {
        onNavigateZ(element.number + 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [element, onClose, onNavigateZ]);

  if (!element) return null;

  const category = CATEGORY_INFO[element.category];
  const explanation = getElementPositionExplanation(element);
  const oxide = element.oxideHydroxide;

  const outermostText = (() => {
    if (element.outermostElectrons === null) return '—';
    if (element.electronConfigStatus === 'predicted') {
      return `${element.outermostElectrons} electron lớp ngoài cùng (theo cấu hình dự đoán)`;
    }
    if (element.groupTraditional.endsWith('A')) {
      return `${element.outermostElectrons} electron lớp ngoài cùng`;
    }
    return `${element.outermostElectrons} electron ở lớp ngoài cùng (ns); lưu ý nguyên tố khối ${element.block} còn có electron hóa trị ở phân lớp bên trong`;
  })();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="element-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-5 py-4 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl border font-mono ${category.tileClass}`}
            >
              <span className="text-[10px] leading-none tabular-nums">{element.number}</span>
              <span className="text-lg font-bold leading-tight">{element.symbol}</span>
            </div>
            <div className="min-w-0">
              <h2
                id="element-modal-title"
                className="text-lg font-bold text-slate-900 truncate sm:text-xl dark:text-white"
              >
                {element.nameVi} — {element.nameEn}
              </h2>
              <p className="text-xs text-slate-500 truncate dark:text-slate-400">
                Số hiệu Z = {element.number} · Chu kỳ {element.period} · Nhóm {element.group} (
                {element.groupTraditional}) · {category.labelVi}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              disabled={element.number <= 1}
              onClick={() => onNavigateZ(element.number - 1)}
              aria-label="Nguyên tố đứng trước"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={element.number >= 118}
              onClick={() => onNavigateZ(element.number + 1)}
              aria-label="Nguyên tố tiếp theo"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng bảng thông tin chi tiết"
              className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body Content */}
        <div className="space-y-6 p-5 sm:p-6">
          {/* Top Split: Bohr Model + Core Identity Grid */}
          <div className="grid gap-6 md:grid-cols-[210px_1fr] md:items-center">
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-950/60">
              <BohrShellDiagram element={element} />
              <div className="mt-1 text-center font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
                Phân bố lớp: {element.shells.join(' / ')}
              </div>
            </div>

            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-950/40">
                <dt className="text-xs text-slate-500 dark:text-slate-400">
                  Tên tiếng Việt / Tên tiếng Anh
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {element.nameVi} / {element.nameEn}
                </dd>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-950/40">
                <dt className="text-xs text-slate-500 dark:text-slate-400">
                  Ký hiệu · Số hiệu nguyên tử (Z)
                </dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {element.symbol} · Z = {element.number}
                </dd>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-950/40">
                <dt className="text-xs text-slate-500 dark:text-slate-400">
                  Nguyên tử khối tương đối
                </dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {element.atomicMass}{' '}
                  <span className="font-sans text-xs font-normal text-slate-500 dark:text-slate-400">
                    {element.massType === 'isotope-mass-number'
                      ? '(số khối đồng vị bền nhất)'
                      : '(chuẩn IUPAC)'}
                  </span>
                </dd>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-950/40">
                <dt className="text-xs text-slate-500 dark:text-slate-400">
                  Vị trí (Chu kỳ · Nhóm · Khối)
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Chu kỳ {element.period} · Nhóm {element.group} ({element.groupTraditional}) · Khối{' '}
                  <span className="font-mono">{element.block}</span>
                </dd>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-950/40">
                <dt className="text-xs text-slate-500 dark:text-slate-400">
                  Phân loại nguyên tố
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {category.labelVi}
                </dd>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-950/40">
                <dt className="text-xs text-slate-500 dark:text-slate-400">
                  Cấu hình electron{' '}
                  <StatusTag status={element.electronConfigStatus} />
                </dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {element.electronConfig}
                </dd>
              </div>
            </dl>
          </div>

          {/* Atomic Properties & Periodic Metrics */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Số electron lớp ngoài cùng
              </div>
              <div className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                {outermostText}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Bán kính cộng hóa trị (đơn vị: pm){' '}
                <StatusTag status={element.radiusStatus} />
              </div>
              <div className="mt-1.5 font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {element.covalentRadiusPm !== null ? `${element.covalentRadiusPm} pm` : '—'}
              </div>
              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                {element.covalentRadiusPm !== null
                  ? 'Quy ước bán kính cộng hóa trị liên kết đơn (Cordero et al.).'
                  : 'Chưa có số liệu bán kính cộng hóa trị liên kết đơn xác thực.'}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Độ âm điện (Thang Pauling){' '}
                <StatusTag status={element.electronegativityStatus} />
              </div>
              <div className="mt-1.5 font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {element.electronegativity !== null ? element.electronegativity.toFixed(2) : '—'}
              </div>
              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                {element.electronegativityNote ??
                  'Giá trị trên thang Pauling (F = 3,98 là lớn nhất).'}
              </p>
            </div>
          </div>

          {/* Metallic/Nonmetallic & Oxide/Hydroxide Grade 10 Block */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Tính kim loại / Tính phi kim
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {element.metallicCharacterSummary}.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Oxide tiêu biểu &amp; Hydroxide / Acid có oxygen tương ứng
              </h3>
              {oxide ? (
                <div className="mt-2 space-y-2 text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span className="text-slate-500 dark:text-slate-400">Oxide:</span>
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                      {oxide.oxideFormula ?? '—'} ·{' '}
                      <span className="font-sans font-medium text-sky-700 dark:text-sky-400">
                        {oxide.oxideLabel}
                      </span>
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span className="text-slate-500 dark:text-slate-400">
                      {oxide.hydroxideOrOxyacidKind === 'oxyacid'
                        ? 'Acid có oxygen tương ứng:'
                        : 'Hydroxide tương ứng:'}
                    </span>
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                      {oxide.hydroxideOrOxyacidFormula ?? '—'} ·{' '}
                      <span className="font-sans font-medium text-sky-700 dark:text-sky-400">
                        {oxide.hydroxideLabel}
                      </span>
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {oxide.reactionNote}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {oxide.explanation}
                  </p>
                </div>
              ) : (
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Chưa có dữ liệu minh họa phù hợp trong phạm vi kiến thức Hóa học lớp 10.
                </p>
              )}
            </div>
          </div>

          {/* Position & Property Prediction Explanation */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Liên hệ vị trí trong bảng tuần hoàn &amp; Dự đoán tính chất (Hóa học 10)
            </h3>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <li>
                <strong className="text-slate-900 dark:text-slate-100">
                  Vì sao ở chu kỳ {element.period}?
                </strong>{' '}
                {explanation.whyPeriod}
              </li>
              <li>
                <strong className="text-slate-900 dark:text-slate-100">
                  Vì sao ở nhóm {element.group} ({element.groupTraditional})?
                </strong>{' '}
                {explanation.whyGroup}
              </li>
              <li>
                <strong className="text-slate-900 dark:text-slate-100">
                  Dự đoán xu hướng tính chất từ vị trí:
                </strong>{' '}
                {explanation.predictedTrends}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
