export type ElementCategory =
  | 'alkali-metal'
  | 'alkaline-earth'
  | 'transition-metal'
  | 'post-transition-metal'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide';

export type ElementBlock = 's' | 'p' | 'd' | 'f';

export type DataStatus = 'experimental' | 'estimated' | 'unknown';

export type PropertyMode =
  | 'overview'
  | 'atomic-radius'
  | 'electronegativity'
  | 'metallic'
  | 'nonmetallic'
  | 'oxide-acid-base';

export type OxideAcidBaseClass =
  | 'base'
  | 'acid'
  | 'amphoteric'
  | 'neutral'
  | 'no-data';

export interface OxideHydroxideData {
  oxideFormula: string | null;
  oxideClass: OxideAcidBaseClass;
  oxideLabel: string;
  hydroxideOrOxyacidFormula: string | null;
  hydroxideOrOxyacidKind: 'hydroxide-base' | 'oxyacid' | 'hydroxide-amphoteric' | 'none';
  hydroxideClass: 'base' | 'acid' | 'amphoteric' | 'no-data';
  hydroxideLabel: string;
  reactionNote: string;
  explanation: string;
}

export interface ChemicalElement {
  number: number; // Z: 1..118
  symbol: string;
  nameEn: string;
  nameVi: string;
  aliasesVi?: string[]; // Alternative Vietnamese spellings for accurate lookup (e.g., "Oxy", "Hidro", "Photpho")
  atomicMass: string; // Formatted IUPAC standard atomic weight or [massNumber] for radioactive elements
  atomicMassNumeric: number;
  massType: 'standard' | 'isotope-mass-number';
  period: number; // 1..7
  group: number; // 1..18 (Lanthanides/Actinides belong to Group 3 in IUPAC)
  groupTraditional: string; // IA..VIIIA, IB..VIIIB
  gridRow: number; // Visual row: 1..7 for main body, 9 for Lanthanides, 10 for Actinides
  gridCol: number; // Visual column: 1..18
  category: ElementCategory;
  block: ElementBlock;
  electronConfig: string;
  electronConfigStatus: 'experimental' | 'predicted';
  shells: number[]; // Electron distribution per shell (K, L, M, ...)
  outermostElectrons: number | null; // Null only if predicted/uncertain in Grade 10 context, otherwise exact ns/np outermost count
  covalentRadiusPm: number | null; // Single-bond covalent radius in pm (Cordero et al. / Pyykkö & Atsumi)
  radiusStatus: DataStatus;
  electronegativity: number | null; // Pauling scale
  electronegativityStatus: DataStatus;
  electronegativityNote?: string;
  metallicCharacterSummary: string;
  oxideHydroxide: OxideHydroxideData | null; // Verified Grade 10 data only; null => "Chưa có dữ liệu minh họa"
  grade10Summary?: string;
}

export interface SearchResult {
  query: string;
  exactMatch: ChemicalElement | null;
  suggestions: ChemicalElement[];
  notFound: boolean;
}
