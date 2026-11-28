import {
  ChemicalElement,
  ElementCategory,
  OxideAcidBaseClass,
  PropertyMode,
  SearchResult,
} from '../types/chemistry';

export function normalizeText(value: string): string {
  return value.trim().replace(/\s+/g, ' ').toLowerCase();
}

export function stripVietnameseDiacritics(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

export function searchElements(
  elements: ChemicalElement[],
  rawQuery: string
): SearchResult {
  const normalized = normalizeText(rawQuery);
  if (!normalized) {
    return {
      query: rawQuery,
      exactMatch: null,
      suggestions: [],
      notFound: false,
    };
  }

  // 1. Check exact atomic number match (pure digits only)
  if (/^\d+$/.test(normalized)) {
    const z = Number.parseInt(normalized, 10);
    const byNumber = elements.find((el) => el.number === z) ?? null;
    if (byNumber) {
      return {
        query: rawQuery,
        exactMatch: byNumber,
        suggestions: [],
        notFound: false,
      };
    }
    return {
      query: rawQuery,
      exactMatch: null,
      suggestions: [],
      notFound: true,
    };
  }

  const strippedQuery = stripVietnameseDiacritics(normalized);

  // 2. Exact match priority: Symbol -> English Name -> Vietnamese Name -> Exact Alias
  const bySymbol = elements.find((el) => el.symbol.toLowerCase() === normalized);
  if (bySymbol) {
    return { query: rawQuery, exactMatch: bySymbol, suggestions: [], notFound: false };
  }

  const byNameEn = elements.find((el) => el.nameEn.toLowerCase() === normalized);
  if (byNameEn) {
    return { query: rawQuery, exactMatch: byNameEn, suggestions: [], notFound: false };
  }

  const byNameVi = elements.find((el) => el.nameVi.toLowerCase() === normalized);
  if (byNameVi) {
    return { query: rawQuery, exactMatch: byNameVi, suggestions: [], notFound: false };
  }

  const byExactAlias = elements.find((el) =>
    el.aliasesVi?.some((alias) => alias.toLowerCase() === normalized)
  );
  if (byExactAlias) {
    return { query: rawQuery, exactMatch: byExactAlias, suggestions: [], notFound: false };
  }

  const byStrippedExact = elements.find(
    (el) =>
      stripVietnameseDiacritics(el.nameVi) === strippedQuery ||
      el.aliasesVi?.some((alias) => stripVietnameseDiacritics(alias) === strippedQuery)
  );
  if (byStrippedExact) {
    return { query: rawQuery, exactMatch: byStrippedExact, suggestions: [], notFound: false };
  }

  // 3. Partial suggestions ONLY when no exact match exists
  const scored: Array<{ el: ChemicalElement; score: number }> = [];
  for (const el of elements) {
    const sym = el.symbol.toLowerCase();
    const en = el.nameEn.toLowerCase();
    const vi = el.nameVi.toLowerCase();
    const viStripped = stripVietnameseDiacritics(el.nameVi);
    const aliases = (el.aliasesVi ?? []).map((a) => a.toLowerCase());
    const aliasesStripped = aliases.map(stripVietnameseDiacritics);

    let score = 0;
    if (sym.startsWith(normalized)) {
      score = 100;
    } else if (en.startsWith(normalized) || vi.startsWith(normalized) || viStripped.startsWith(strippedQuery)) {
      score = 80;
    } else if (
      aliases.some((a) => a.startsWith(normalized)) ||
      aliasesStripped.some((a) => a.startsWith(strippedQuery))
    ) {
      score = 70;
    } else if (
      en.includes(normalized) ||
      vi.includes(normalized) ||
      viStripped.includes(strippedQuery) ||
      aliasesStripped.some((a) => a.includes(strippedQuery))
    ) {
      score = 40;
    }

    if (score > 0) {
      scored.push({ el, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.el.number - b.el.number);
  const suggestions = scored.slice(0, 8).map((s) => s.el);

  return {
    query: rawQuery,
    exactMatch: null,
    suggestions,
    notFound: suggestions.length === 0,
  };
}

export interface CategoryDisplayInfo {
  id: ElementCategory;
  labelVi: string;
  shortLabelVi: string;
  tileClass: string;
  swatchClass: string;
}

export const CATEGORY_INFO: Record<ElementCategory, CategoryDisplayInfo> = {
  'alkali-metal': {
    id: 'alkali-metal',
    labelVi: 'Kim loại kiềm',
    shortLabelVi: 'KL kiềm',
    tileClass:
      'bg-rose-50 border-rose-300 text-rose-950 hover:bg-rose-100 dark:bg-rose-950/60 dark:border-rose-700/80 dark:text-rose-100 dark:hover:bg-rose-900/70',
    swatchClass: 'bg-rose-200 border-rose-400 dark:bg-rose-800 dark:border-rose-500',
  },
  'alkaline-earth': {
    id: 'alkaline-earth',
    labelVi: 'Kim loại kiềm thổ',
    shortLabelVi: 'KL kiềm thổ',
    tileClass:
      'bg-amber-50 border-amber-300 text-amber-950 hover:bg-amber-100 dark:bg-amber-950/60 dark:border-amber-700/80 dark:text-amber-100 dark:hover:bg-amber-900/70',
    swatchClass: 'bg-amber-200 border-amber-400 dark:bg-amber-800 dark:border-amber-500',
  },
  'transition-metal': {
    id: 'transition-metal',
    labelVi: 'Kim loại chuyển tiếp',
    shortLabelVi: 'KL chuyển tiếp',
    tileClass:
      'bg-sky-50 border-sky-300 text-sky-950 hover:bg-sky-100 dark:bg-sky-950/55 dark:border-sky-700/80 dark:text-sky-100 dark:hover:bg-sky-900/65',
    swatchClass: 'bg-sky-200 border-sky-400 dark:bg-sky-800 dark:border-sky-500',
  },
  'post-transition-metal': {
    id: 'post-transition-metal',
    labelVi: 'Kim loại hậu chuyển tiếp',
    shortLabelVi: 'KL hậu CT',
    tileClass:
      'bg-teal-50 border-teal-300 text-teal-950 hover:bg-teal-100 dark:bg-teal-950/55 dark:border-teal-700/80 dark:text-teal-100 dark:hover:bg-teal-900/65',
    swatchClass: 'bg-teal-200 border-teal-400 dark:bg-teal-800 dark:border-teal-500',
  },
  metalloid: {
    id: 'metalloid',
    labelVi: 'Á kim',
    shortLabelVi: 'Á kim',
    tileClass:
      'bg-emerald-50 border-emerald-300 text-emerald-950 hover:bg-emerald-100 dark:bg-emerald-950/55 dark:border-emerald-700/80 dark:text-emerald-100 dark:hover:bg-emerald-900/65',
    swatchClass: 'bg-emerald-200 border-emerald-400 dark:bg-emerald-800 dark:border-emerald-500',
  },
  nonmetal: {
    id: 'nonmetal',
    labelVi: 'Phi kim',
    shortLabelVi: 'Phi kim',
    tileClass:
      'bg-indigo-50 border-indigo-300 text-indigo-950 hover:bg-indigo-100 dark:bg-indigo-950/55 dark:border-indigo-700/80 dark:text-indigo-100 dark:hover:bg-indigo-900/65',
    swatchClass: 'bg-indigo-200 border-indigo-400 dark:bg-indigo-800 dark:border-indigo-500',
  },
  halogen: {
    id: 'halogen',
    labelVi: 'Halogen',
    shortLabelVi: 'Halogen',
    tileClass:
      'bg-violet-50 border-violet-300 text-violet-950 hover:bg-violet-100 dark:bg-violet-950/55 dark:border-violet-700/80 dark:text-violet-100 dark:hover:bg-violet-900/65',
    swatchClass: 'bg-violet-200 border-violet-400 dark:bg-violet-800 dark:border-violet-500',
  },
  'noble-gas': {
    id: 'noble-gas',
    labelVi: 'Khí hiếm',
    shortLabelVi: 'Khí hiếm',
    tileClass:
      'bg-cyan-50 border-cyan-300 text-cyan-950 hover:bg-cyan-100 dark:bg-cyan-950/55 dark:border-cyan-700/80 dark:text-cyan-100 dark:hover:bg-cyan-900/65',
    swatchClass: 'bg-cyan-200 border-cyan-400 dark:bg-cyan-800 dark:border-cyan-500',
  },
  lanthanide: {
    id: 'lanthanide',
    labelVi: 'Họ Lanthanide',
    shortLabelVi: 'Lanthanide',
    tileClass:
      'bg-orange-50 border-orange-300 text-orange-950 hover:bg-orange-100 dark:bg-orange-950/55 dark:border-orange-700/80 dark:text-orange-100 dark:hover:bg-orange-900/65',
    swatchClass: 'bg-orange-200 border-orange-400 dark:bg-orange-800 dark:border-orange-500',
  },
  actinide: {
    id: 'actinide',
    labelVi: 'Họ Actinide',
    shortLabelVi: 'Actinide',
    tileClass:
      'bg-stone-100 border-stone-300 text-stone-900 hover:bg-stone-200/80 dark:bg-stone-900/80 dark:border-stone-700 dark:text-stone-100 dark:hover:bg-stone-800',
    swatchClass: 'bg-stone-300 border-stone-400 dark:bg-stone-700 dark:border-stone-500',
  },
};

export interface PropertyTilePresentation {
  tileClass: string;
  metricDisplay: string;
  ariaDescriptor: string;
}

export function getMetallicTier(el: ChemicalElement): {
  tier: 'very-strong' | 'strong' | 'moderate' | 'weak' | 'metalloid' | 'nonmetal' | 'noble-gas';
  label: string;
} {
  if (el.category === 'noble-gas') {
    return { tier: 'noble-gas', label: 'Khí hiếm (trơ)' };
  }
  if (el.category === 'nonmetal' || el.category === 'halogen') {
    return { tier: 'nonmetal', label: 'Phi kim' };
  }
  if (el.category === 'metalloid') {
    return { tier: 'metalloid', label: 'Á kim (trung gian)' };
  }
  if (el.category === 'alkali-metal') {
    return el.period >= 4
      ? { tier: 'very-strong', label: 'Kim loại rất mạnh' }
      : { tier: 'strong', label: 'Kim loại mạnh' };
  }
  if (el.category === 'alkaline-earth') {
    return el.period >= 5
      ? { tier: 'very-strong', label: 'Kim loại rất mạnh' }
      : el.period >= 3
      ? { tier: 'strong', label: 'Kim loại mạnh' }
      : { tier: 'moderate', label: 'Kim loại trung bình' };
  }
  if (el.category === 'post-transition-metal') {
    return { tier: 'weak', label: 'Kim loại hậu chuyển tiếp' };
  }
  return { tier: 'moderate', label: 'Kim loại chuyển tiếp / f' };
}

export function getNonmetallicTier(el: ChemicalElement): {
  tier: 'very-strong' | 'strong' | 'moderate' | 'metalloid' | 'metal' | 'noble-gas';
  label: string;
} {
  if (el.category === 'noble-gas') {
    return { tier: 'noble-gas', label: 'Khí hiếm (bền vững)' };
  }
  if (el.category === 'metalloid') {
    return { tier: 'metalloid', label: 'Á kim (trung gian)' };
  }
  if (el.category === 'halogen' || el.category === 'nonmetal') {
    if (el.number === 9 || el.number === 8 || el.number === 17) {
      return { tier: 'very-strong', label: 'Phi kim rất mạnh' };
    }
    if (el.number === 7 || el.number === 35 || el.number === 16) {
      return { tier: 'strong', label: 'Phi kim mạnh' };
    }
    return { tier: 'moderate', label: 'Phi kim trung bình' };
  }
  return { tier: 'metal', label: 'Kim loại' };
}

export function getOxideClassForTile(el: ChemicalElement): OxideAcidBaseClass {
  if (!el.oxideHydroxide) return 'no-data';
  return el.oxideHydroxide.oxideClass;
}

export function getTilePresentation(
  el: ChemicalElement,
  mode: PropertyMode
): PropertyTilePresentation {
  const unknownClass =
    'bg-slate-100/80 border-slate-200 text-slate-400 hover:bg-slate-200/70 dark:bg-slate-900/60 dark:border-slate-800 dark:text-slate-500 dark:hover:bg-slate-800/80';

  if (mode === 'overview') {
    return {
      tileClass: CATEGORY_INFO[el.category].tileClass,
      metricDisplay: el.atomicMass,
      ariaDescriptor: CATEGORY_INFO[el.category].labelVi,
    };
  }

  if (mode === 'atomic-radius') {
    const r = el.covalentRadiusPm;
    if (r === null) {
      return {
        tileClass: unknownClass,
        metricDisplay: '—',
        ariaDescriptor: 'Chưa có dữ liệu bán kính cộng hóa trị',
      };
    }
    // Single-bond covalent radius range ~31 pm (H) to 260 pm (Fr)
    if (r >= 200) {
      return {
        tileClass:
          'bg-blue-700 border-blue-800 text-white hover:bg-blue-600 dark:bg-blue-600 dark:border-blue-400 dark:text-white',
        metricDisplay: `${r} pm`,
        ariaDescriptor: `Bán kính rất lớn (${r} pm)`,
      };
    }
    if (r >= 160) {
      return {
        tileClass:
          'bg-blue-500 border-blue-600 text-white hover:bg-blue-400 dark:bg-blue-700/85 dark:border-blue-500 dark:text-white',
        metricDisplay: `${r} pm`,
        ariaDescriptor: `Bán kính lớn (${r} pm)`,
      };
    }
    if (r >= 125) {
      return {
        tileClass:
          'bg-sky-200 border-sky-400 text-sky-950 hover:bg-sky-300/80 dark:bg-sky-800/80 dark:border-sky-600 dark:text-sky-50',
        metricDisplay: `${r} pm`,
        ariaDescriptor: `Bán kính trung bình (${r} pm)`,
      };
    }
    if (r >= 90) {
      return {
        tileClass:
          'bg-sky-100 border-sky-300 text-sky-900 hover:bg-sky-200/80 dark:bg-sky-950/75 dark:border-sky-800 dark:text-sky-200',
        metricDisplay: `${r} pm`,
        ariaDescriptor: `Bán kính nhỏ (${r} pm)`,
      };
    }
    return {
      tileClass:
        'bg-slate-50 border-sky-200 text-slate-800 hover:bg-sky-50 dark:bg-slate-900 dark:border-sky-900 dark:text-sky-300',
      metricDisplay: `${r} pm`,
      ariaDescriptor: `Bán kính rất nhỏ (${r} pm)`,
    };
  }

  if (mode === 'electronegativity') {
    const en = el.electronegativity;
    if (en === null) {
      return {
        tileClass: unknownClass,
        metricDisplay: '—',
        ariaDescriptor: 'Không có giá trị độ âm điện Pauling xác định',
      };
    }
    if (en >= 3.0) {
      return {
        tileClass:
          'bg-amber-600 border-amber-700 text-white hover:bg-amber-500 dark:bg-amber-600 dark:border-amber-400 dark:text-white',
        metricDisplay: en.toFixed(2),
        ariaDescriptor: `Độ âm điện rất cao (${en})`,
      };
    }
    if (en >= 2.2) {
      return {
        tileClass:
          'bg-amber-400 border-amber-500 text-amber-950 hover:bg-amber-300 dark:bg-amber-700/90 dark:border-amber-500 dark:text-amber-50',
        metricDisplay: en.toFixed(2),
        ariaDescriptor: `Độ âm điện cao (${en})`,
      };
    }
    if (en >= 1.6) {
      return {
        tileClass:
          'bg-amber-200 border-amber-300 text-amber-950 hover:bg-amber-300/70 dark:bg-amber-900/65 dark:border-amber-700 dark:text-amber-100',
        metricDisplay: en.toFixed(2),
        ariaDescriptor: `Độ âm điện trung bình (${en})`,
      };
    }
    if (en >= 1.1) {
      return {
        tileClass:
          'bg-amber-100 border-amber-200 text-amber-900 hover:bg-amber-200/60 dark:bg-amber-950/60 dark:border-amber-800 dark:text-amber-200',
        metricDisplay: en.toFixed(2),
        ariaDescriptor: `Độ âm điện thấp (${en})`,
      };
    }
    return {
      tileClass:
        'bg-yellow-50 border-amber-200 text-slate-800 hover:bg-amber-50 dark:bg-slate-900 dark:border-amber-900/70 dark:text-amber-300',
      metricDisplay: en.toFixed(2),
      ariaDescriptor: `Độ âm điện rất thấp (${en})`,
    };
  }

  if (mode === 'metallic') {
    const { tier, label } = getMetallicTier(el);
    switch (tier) {
      case 'very-strong':
        return {
          tileClass:
            'bg-rose-700 border-rose-800 text-white hover:bg-rose-600 dark:bg-rose-600 dark:border-rose-400 dark:text-white',
          metricDisplay: 'KL rất mạnh',
          ariaDescriptor: label,
        };
      case 'strong':
        return {
          tileClass:
            'bg-rose-500 border-rose-600 text-white hover:bg-rose-400 dark:bg-rose-700/85 dark:border-rose-500 dark:text-white',
          metricDisplay: 'KL mạnh',
          ariaDescriptor: label,
        };
      case 'moderate':
        return {
          tileClass:
            'bg-rose-200 border-rose-300 text-rose-950 hover:bg-rose-300/70 dark:bg-rose-900/60 dark:border-rose-700 dark:text-rose-100',
          metricDisplay: 'Kim loại',
          ariaDescriptor: label,
        };
      case 'weak':
        return {
          tileClass:
            'bg-rose-100 border-rose-200 text-rose-900 hover:bg-rose-200/70 dark:bg-rose-950/55 dark:border-rose-800 dark:text-rose-200',
          metricDisplay: 'KL yếu',
          ariaDescriptor: label,
        };
      case 'metalloid':
        return {
          tileClass:
            'bg-emerald-100 border-emerald-400 text-emerald-950 hover:bg-emerald-200/70 dark:bg-emerald-950/70 dark:border-emerald-600 dark:text-emerald-200',
          metricDisplay: 'Á kim',
          ariaDescriptor: label,
        };
      case 'nonmetal':
      case 'noble-gas':
        return {
          tileClass: unknownClass,
          metricDisplay: tier === 'noble-gas' ? 'Khí hiếm' : 'Phi kim',
          ariaDescriptor: label,
        };
    }
  }

  if (mode === 'nonmetallic') {
    const { tier, label } = getNonmetallicTier(el);
    switch (tier) {
      case 'very-strong':
        return {
          tileClass:
            'bg-indigo-700 border-indigo-800 text-white hover:bg-indigo-600 dark:bg-indigo-600 dark:border-indigo-400 dark:text-white',
          metricDisplay: 'PK rất mạnh',
          ariaDescriptor: label,
        };
      case 'strong':
        return {
          tileClass:
            'bg-indigo-500 border-indigo-600 text-white hover:bg-indigo-400 dark:bg-indigo-700/85 dark:border-indigo-500 dark:text-white',
          metricDisplay: 'PK mạnh',
          ariaDescriptor: label,
        };
      case 'moderate':
        return {
          tileClass:
            'bg-indigo-200 border-indigo-300 text-indigo-950 hover:bg-indigo-300/80 dark:bg-indigo-900/70 dark:border-indigo-600 dark:text-indigo-100',
          metricDisplay: 'Phi kim',
          ariaDescriptor: label,
        };
      case 'metalloid':
        return {
          tileClass:
            'bg-emerald-100 border-emerald-400 text-emerald-950 hover:bg-emerald-200/70 dark:bg-emerald-950/70 dark:border-emerald-600 dark:text-emerald-200',
          metricDisplay: 'Á kim',
          ariaDescriptor: label,
        };
      case 'noble-gas':
        return {
          tileClass:
            'bg-cyan-50 border-cyan-300 text-cyan-900 hover:bg-cyan-100 dark:bg-cyan-950/45 dark:border-cyan-800 dark:text-cyan-200',
          metricDisplay: 'Khí hiếm',
          ariaDescriptor: label,
        };
      case 'metal':
        return {
          tileClass: unknownClass,
          metricDisplay: 'Kim loại',
          ariaDescriptor: label,
        };
    }
  }

  // mode === 'oxide-acid-base'
  const oxide = el.oxideHydroxide;
  if (!oxide) {
    return {
      tileClass: unknownClass,
      metricDisplay: '—',
      ariaDescriptor: 'Chưa có dữ liệu minh họa trong phạm vi Hóa học 10',
    };
  }
  switch (oxide.oxideClass) {
    case 'base':
      return {
        tileClass:
          'bg-sky-100 border-sky-400 text-sky-950 hover:bg-sky-200 dark:bg-sky-900/75 dark:border-sky-500 dark:text-sky-50',
        metricDisplay: oxide.oxideFormula ?? 'Base',
        ariaDescriptor: `${oxide.oxideFormula ?? ''}: ${oxide.oxideLabel}`,
      };
    case 'amphoteric':
      return {
        tileClass:
          'bg-amber-100 border-amber-400 text-amber-950 hover:bg-amber-200 dark:bg-amber-900/75 dark:border-amber-500 dark:text-amber-50',
        metricDisplay: oxide.oxideFormula?.split(' / ')[0] ?? 'Lưỡng tính',
        ariaDescriptor: `${oxide.oxideFormula ?? ''}: ${oxide.oxideLabel}`,
      };
    case 'acid':
      return {
        tileClass:
          'bg-rose-100 border-rose-400 text-rose-950 hover:bg-rose-200 dark:bg-rose-900/75 dark:border-rose-500 dark:text-rose-50',
        metricDisplay: oxide.oxideFormula?.split(' / ')[0] ?? 'Acid',
        ariaDescriptor: `${oxide.oxideFormula ?? ''}: ${oxide.oxideLabel}`,
      };
    case 'neutral':
      return {
        tileClass:
          'bg-emerald-100 border-emerald-400 text-emerald-950 hover:bg-emerald-200 dark:bg-emerald-900/75 dark:border-emerald-500 dark:text-emerald-50',
        metricDisplay: oxide.oxideFormula ?? 'Trung tính',
        ariaDescriptor: `${oxide.oxideFormula ?? ''}: ${oxide.oxideLabel}`,
      };
    default:
      return {
        tileClass: unknownClass,
        metricDisplay: '—',
        ariaDescriptor: 'Chưa có dữ liệu minh họa',
      };
  }
}

export interface PositionExplanation {
  whyPeriod: string;
  whyGroup: string;
  predictedTrends: string;
}

export function getElementPositionExplanation(el: ChemicalElement): PositionExplanation {
  const shellCount = el.shells.length;
  const whyPeriod =
    el.number === 46
      ? `Palladium (Pd) là trường hợp ngoại lệ đặc biệt: cấu hình trạng thái cơ bản [Kr] 4d¹⁰ (5s⁰) chỉ có 4 lớp mang electron (${el.shells.join(', ')}), nhưng vẫn được xếp ở chu kỳ 5 cùng các nguyên tố chuyển tiếp dãy 4d/5s.`
      : `Nguyên tử ${el.nameEn} (${el.symbol}) có ${shellCount} lớp electron (${el.shells.join(', ')}), do đó nguyên tố nằm ở chu kỳ ${el.period}.`;

  let whyGroup = '';
  if (el.number === 2) {
    whyGroup =
      'Helium có cấu hình 1s² (2 electron, lớp ngoài cùng đã bão hòa bền vững tương tự khí hiếm) nên được xếp vào nhóm VIIIA (nhóm 18) cùng các khí hiếm.';
  } else if (el.category === 'lanthanide') {
    whyGroup =
      'Các nguyên tố họ Lanthanide đang điền electron vào phân lớp 4f (khối f) ở chu kỳ 6, nên cùng được xếp vào nhóm IIIB (nhóm 3) và tách thành hàng riêng phía dưới để giữ bảng cân đối.';
  } else if (el.category === 'actinide') {
    whyGroup =
      'Các nguyên tố họ Actinide đang điền electron vào phân lớp 5f (khối f) ở chu kỳ 7, nên cùng được xếp vào nhóm IIIB (nhóm 3) và tách thành hàng riêng phía dưới.';
  } else if (el.groupTraditional.endsWith('A')) {
    whyGroup = `Là nguyên tố nhóm A (khối ${el.block}), có ${el.outermostElectrons} electron ở lớp ngoài cùng nên thuộc nhóm ${el.groupTraditional} (nhóm ${el.group} theo IUPAC).`;
  } else {
    whyGroup = `Là nguyên tố chuyển tiếp khối d, có electron cuối cùng điền vào phân lớp d, thuộc nhóm ${el.groupTraditional} (nhóm ${el.group} theo IUPAC).`;
  }

  let predictedTrends = '';
  if (el.category === 'noble-gas') {
    predictedTrends =
      'Vì nằm ở cuối chu kỳ (nhóm VIIIA) với lớp vỏ electron ngoài cùng bão hòa, nguyên tố rất bền và trơ về mặt hóa học; không áp dụng xu hướng tăng độ âm điện hay tính phi kim hoạt động như nhóm Halogen.';
  } else if (el.groupTraditional.endsWith('A')) {
    if (el.group === 1 && el.number !== 1) {
      predictedTrends =
        'Đứng đầu chu kỳ (nhóm IA), nguyên tố có bán kính nguyên tử lớn nhất trong chu kỳ, độ âm điện nhỏ và tính kim loại mạnh; oxide/hydroxide tương ứng có tính base mạnh.';
    } else if (el.group === 2) {
      predictedTrends =
        'Thuộc nhóm IIA, tính kim loại mạnh nhưng yếu hơn kim loại kiềm liền trước cùng chu kỳ; bán kính nhỏ hơn nguyên tố IA cùng chu kỳ và tăng dần từ Be đến Ba.';
    } else if (el.group === 17) {
      predictedTrends =
        'Thuộc nhóm VIIA (Halogen) gần cuối chu kỳ, có độ âm điện lớn, bán kính nhỏ hơn các nguyên tố đứng trước cùng chu kỳ và thể hiện tính phi kim mạnh.';
    } else {
      predictedTrends = `Trong chu kỳ ${el.period}, khi đi từ trái sang phải đến ${el.symbol}, điện tích hạt nhân tăng nên bán kính có xu hướng giảm, độ âm điện và tính phi kim tăng dần. Trong nhóm ${el.groupTraditional} từ trên xuống dưới, số lớp electron tăng làm bán kính tăng và tính kim loại tăng (tính phi kim giảm).`;
    }
  } else {
    predictedTrends =
      'Là nguyên tố kim loại chuyển tiếp / họ f, các tính chất biến đổi phức tạp hơn nhóm A do sự tham gia của phân lớp d hoặc f; không áp dụng máy móc quy luật nhóm A cho mọi trường hợp.';
  }

  return { whyPeriod, whyGroup, predictedTrends };
}

export interface DatasetValidationResult {
  valid: boolean;
  errors: string[];
  totalElements: number;
}

export function validatePeriodicDataset(elements: ChemicalElement[]): DatasetValidationResult {
  const errors: string[] = [];

  if (elements.length !== 118) {
    errors.push(`Expected 118 elements, got ${elements.length}`);
  }

  const seenNumbers = new Set<number>();
  const seenSymbols = new Set<string>();
  const seenGridCells = new Set<string>();

  for (const el of elements) {
    if (seenNumbers.has(el.number)) {
      errors.push(`Duplicate atomic number Z=${el.number}`);
    }
    seenNumbers.add(el.number);

    if (seenSymbols.has(el.symbol)) {
      errors.push(`Duplicate symbol ${el.symbol}`);
    }
    seenSymbols.add(el.symbol);

    const cellKey = `${el.gridRow}:${el.gridCol}`;
    if (seenGridCells.has(cellKey)) {
      errors.push(`Grid overlap at row ${el.gridRow}, col ${el.gridCol} for ${el.symbol}`);
    }
    seenGridCells.add(cellKey);

    if (el.covalentRadiusPm === 0) {
      errors.push(`Invalid 0 radius for Z=${el.number}`);
    }
    if (el.electronegativity === 0) {
      errors.push(`Invalid 0 electronegativity for Z=${el.number}`);
    }
    const shellSum = el.shells.reduce((acc, n) => acc + n, 0);
    if (shellSum !== el.number) {
      errors.push(`Shell sum (${shellSum}) != Z (${el.number}) for ${el.symbol}`);
    }
    if (el.shells.length !== el.period && el.number !== 46) {
      errors.push(`Shell count (${el.shells.length}) != period (${el.period}) for ${el.symbol}`);
    }
  }

  for (let z = 1; z <= 118; z++) {
    if (!seenNumbers.has(z)) {
      errors.push(`Missing atomic number Z=${z}`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    totalElements: elements.length,
  };
}
