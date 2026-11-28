import { ChemicalElement, OxideHydroxideData } from '../types/chemistry';

const OXIDE_HYDROXIDE_MAP: Record<number, OxideHydroxideData> = {
  // Period 1
  1: {
    oxideFormula: 'H₂O',
    oxideClass: 'neutral',
    oxideLabel: 'Oxide trung tính',
    hydroxideOrOxyacidFormula: null,
    hydroxideOrOxyacidKind: 'none',
    hydroxideClass: 'no-data',
    hydroxideLabel: 'Không phân loại hydroxide tương ứng',
    reactionNote: 'H₂O là oxide trung tính (lưỡng tính yếu theo thuyết Brønsted–Lowry), môi trường trung tính (pH = 7 ở 25 °C).',
    explanation: 'Hydrogen là phi kim đặc biệt ở ô số 1; H₂O là dung môi trung tính quen thuộc, không xếp vào oxide base hay oxide acid điển hình.',
  },
  // Period 2
  3: {
    oxideFormula: 'Li₂O',
    oxideClass: 'base',
    oxideLabel: 'Oxide base',
    hydroxideOrOxyacidFormula: 'LiOH',
    hydroxideOrOxyacidKind: 'hydroxide-base',
    hydroxideClass: 'base',
    hydroxideLabel: 'Base (kiềm)',
    reactionNote: 'Li₂O + H₂O → 2LiOH; phản ứng với dung dịch acid tạo muối và nước.',
    explanation: 'Lithium là kim loại kiềm đầu chu kỳ 2 (nhóm IA). Oxide và hydroxide thể hiện tính base rõ rệt.',
  },
  4: {
    oxideFormula: 'BeO',
    oxideClass: 'amphoteric',
    oxideLabel: 'Oxide lưỡng tính',
    hydroxideOrOxyacidFormula: 'Be(OH)₂',
    hydroxideOrOxyacidKind: 'hydroxide-amphoteric',
    hydroxideClass: 'amphoteric',
    hydroxideLabel: 'Hydroxide lưỡng tính',
    reactionNote: 'BeO không tan trong nước nhưng tan trong cả dung dịch acid mạnh và dung dịch kiềm đặc.',
    explanation: 'Beryllium có bán kính nhỏ và độ âm điện tương đối cao trong nhóm IIA nên BeO và Be(OH)₂ có tính lưỡng tính.',
  },
  5: {
    oxideFormula: 'B₂O₃',
    oxideClass: 'acid',
    oxideLabel: 'Oxide acid',
    hydroxideOrOxyacidFormula: 'H₃BO₃',
    hydroxideOrOxyacidKind: 'oxyacid',
    hydroxideClass: 'acid',
    hydroxideLabel: 'Acid có oxygen (acid rất yếu)',
    reactionNote: 'B₂O₃ + 3H₂O → 2H₃BO₃ (boric acid là acid rất yếu).',
    explanation: 'Boron là á kim; oxide cao nhất B₂O₃ có tính acid yếu, đánh dấu sự chuyển tiếp từ tính lưỡng tính sang tính acid trong chu kỳ 2.',
  },
  6: {
    oxideFormula: 'CO₂',
    oxideClass: 'acid',
    oxideLabel: 'Oxide acid',
    hydroxideOrOxyacidFormula: 'H₂CO₃',
    hydroxideOrOxyacidKind: 'oxyacid',
    hydroxideClass: 'acid',
    hydroxideLabel: 'Acid có oxygen (acid yếu)',
    reactionNote: 'CO₂ tan một phần trong nước tạo H₂CO₃ (không bền) và tác dụng với dung dịch kiềm tạo muối carbonate. Lưu ý: CO là oxide trung tính (không tạo muối).',
    explanation: 'Carbon thuộc nhóm IVA. Oxide ứng với hóa trị cao nhất là CO₂ (oxide acid), tương ứng với H₂CO₃ là acid yếu.',
  },
  7: {
    oxideFormula: 'N₂O₅',
    oxideClass: 'acid',
    oxideLabel: 'Oxide acid',
    hydroxideOrOxyacidFormula: 'HNO₃',
    hydroxideOrOxyacidKind: 'oxyacid',
    hydroxideClass: 'acid',
    hydroxideLabel: 'Acid có oxygen (acid mạnh)',
    reactionNote: 'N₂O₅ + H₂O → 2HNO₃. Lưu ý: N còn có các oxide trung tính như NO, N₂O không tạo muối.',
    explanation: 'Nitrogen thuộc nhóm VA. Oxide cao nhất N₂O₅ là oxide acid mạnh, tương ứng với nitric acid (HNO₃) rất mạnh.',
  },
  // Period 3 (Core Grade 10 Curriculum)
  11: {
    oxideFormula: 'Na₂O',
    oxideClass: 'base',
    oxideLabel: 'Oxide base',
    hydroxideOrOxyacidFormula: 'NaOH',
    hydroxideOrOxyacidKind: 'hydroxide-base',
    hydroxideClass: 'base',
    hydroxideLabel: 'Base mạnh (kiềm)',
    reactionNote: 'Na₂O + H₂O → 2NaOH; Na₂O tác dụng dễ dàng với dung dịch acid tạo muối và nước.',
    explanation: 'Sodium ở đầu chu kỳ 3 (nhóm IA), có tính kim loại mạnh nên Na₂O là oxide base và NaOH là kiềm mạnh.',
  },
  12: {
    oxideFormula: 'MgO',
    oxideClass: 'base',
    oxideLabel: 'Oxide base',
    hydroxideOrOxyacidFormula: 'Mg(OH)₂',
    hydroxideOrOxyacidKind: 'hydroxide-base',
    hydroxideClass: 'base',
    hydroxideLabel: 'Base (ít tan, tính base yếu hơn NaOH)',
    reactionNote: 'MgO gần như không tan trong nước lạnh (phản ứng rất chậm với nước nóng), tan dễ trong dung dịch acid.',
    explanation: 'Từ Na sang Mg, tính kim loại giảm nên tính base của MgO và Mg(OH)₂ yếu hơn Na₂O và NaOH.',
  },
  13: {
    oxideFormula: 'Al₂O₃',
    oxideClass: 'amphoteric',
    oxideLabel: 'Oxide lưỡng tính',
    hydroxideOrOxyacidFormula: 'Al(OH)₃',
    hydroxideOrOxyacidKind: 'hydroxide-amphoteric',
    hydroxideClass: 'amphoteric',
    hydroxideLabel: 'Hydroxide lưỡng tính',
    reactionNote: 'Al₂O₃ và Al(OH)₃ không tan trong nước, nhưng tác dụng được với cả dung dịch acid mạnh (HCl) và dung dịch base mạnh (NaOH).',
    explanation: 'Aluminium nằm ở vùng chuyển tiếp của chu kỳ 3 (nhóm IIIA), thể hiện tính lưỡng tính đặc trưng ở Al₂O₃ và Al(OH)₃.',
  },
  14: {
    oxideFormula: 'SiO₂',
    oxideClass: 'acid',
    oxideLabel: 'Oxide acid',
    hydroxideOrOxyacidFormula: 'H₂SiO₃',
    hydroxideOrOxyacidKind: 'oxyacid',
    hydroxideClass: 'acid',
    hydroxideLabel: 'Acid có oxygen (acid rất yếu)',
    reactionNote: 'SiO₂ không tác dụng với nước, chỉ phản ứng với dung dịch kiềm đặc đun nóng, kiềm nóng chảy hoặc HF. Không phải mọi oxide đều phản ứng với nước.',
    explanation: 'Silicon thuộc nhóm IVA. SiO₂ là oxide acid (tạo muối silicate khi tác dụng với kiềm), tương ứng với H₂SiO₃ là acid rất yếu.',
  },
  15: {
    oxideFormula: 'P₂O₅',
    oxideClass: 'acid',
    oxideLabel: 'Oxide acid',
    hydroxideOrOxyacidFormula: 'H₃PO₄',
    hydroxideOrOxyacidKind: 'oxyacid',
    hydroxideClass: 'acid',
    hydroxideLabel: 'Acid có oxygen (acid trung bình)',
    reactionNote: 'P₂O₅ (tên hệ thống: diphosphorus pentoxide, công thức phân tử P₄O₁₀) tác dụng mạnh với nước tạo H₃PO₄.',
    explanation: 'Phosphorus thuộc nhóm VA; P₂O₅ là oxide acid và H₃PO₄ là acid có độ mạnh trung bình.',
  },
  16: {
    oxideFormula: 'SO₃',
    oxideClass: 'acid',
    oxideLabel: 'Oxide acid',
    hydroxideOrOxyacidFormula: 'H₂SO₄',
    hydroxideOrOxyacidKind: 'oxyacid',
    hydroxideClass: 'acid',
    hydroxideLabel: 'Acid có oxygen (acid mạnh)',
    reactionNote: 'SO₃ + H₂O → H₂SO₄ (tỏa nhiều nhiệt). Sulfur còn tạo SO₂ cũng là oxide acid (ứng với H₂SO₃).',
    explanation: 'Sulfur thuộc nhóm VIA. Từ P sang S, tính phi kim tăng nên tính acid của H₂SO₄ mạnh hơn H₃PO₄.',
  },
  17: {
    oxideFormula: 'Cl₂O₇',
    oxideClass: 'acid',
    oxideLabel: 'Oxide acid',
    hydroxideOrOxyacidFormula: 'HClO₄',
    hydroxideOrOxyacidKind: 'oxyacid',
    hydroxideClass: 'acid',
    hydroxideLabel: 'Acid có oxygen (acid rất mạnh)',
    reactionNote: 'Cl₂O₇ + H₂O → 2HClO₄ (perchloric acid là một trong những acid vô cơ mạnh nhất).',
    explanation: 'Chlorine ở cuối dãy nguyên tố nhóm A chu kỳ 3 (nhóm VIIA); Cl₂O₇ và HClO₄ thể hiện tính acid rất mạnh.',
  },
  // Period 4 & Representative Group A/B examples taught in high school
  19: {
    oxideFormula: 'K₂O',
    oxideClass: 'base',
    oxideLabel: 'Oxide base',
    hydroxideOrOxyacidFormula: 'KOH',
    hydroxideOrOxyacidKind: 'hydroxide-base',
    hydroxideClass: 'base',
    hydroxideLabel: 'Base mạnh (kiềm)',
    reactionNote: 'K₂O + H₂O → 2KOH; tác dụng mãnh liệt với nước và acid.',
    explanation: 'Potassium thuộc nhóm IA, tính kim loại mạnh hơn Na nên KOH có tính kiềm mạnh.',
  },
  20: {
    oxideFormula: 'CaO',
    oxideClass: 'base',
    oxideLabel: 'Oxide base',
    hydroxideOrOxyacidFormula: 'Ca(OH)₂',
    hydroxideOrOxyacidKind: 'hydroxide-base',
    hydroxideClass: 'base',
    hydroxideLabel: 'Base mạnh (kiềm ít tan)',
    reactionNote: 'CaO + H₂O → Ca(OH)₂ (phản ứng tôi vôi tỏa nhiệt).',
    explanation: 'Calcium thuộc nhóm IIA, tính kim loại mạnh hơn Mg nên CaO và Ca(OH)₂ có tính base mạnh hơn MgO và Mg(OH)₂.',
  },
  24: {
    oxideFormula: 'Cr₂O₃ / CrO₃',
    oxideClass: 'amphoteric',
    oxideLabel: 'Thay đổi theo số oxi hóa (Cr₂O₃ lưỡng tính; CrO₃ là oxide acid)',
    hydroxideOrOxyacidFormula: 'Cr(OH)₃ / H₂CrO₄',
    hydroxideOrOxyacidKind: 'hydroxide-amphoteric',
    hydroxideClass: 'amphoteric',
    hydroxideLabel: 'Phụ thuộc hóa trị (Cr(III) lưỡng tính; Cr(VI) tạo acid)',
    reactionNote: 'CrO có tính base, Cr₂O₃ và Cr(OH)₃ lưỡng tính, còn CrO₃ là oxide acid tạo H₂CrO₄ / H₂Cr₂O₇.',
    explanation: 'Chromium là kim loại chuyển tiếp có nhiều hóa trị; tính acid/base phụ thuộc vào công thức và số oxi hóa của nguyên tố trong hợp chất.',
  },
  26: {
    oxideFormula: 'FeO / Fe₂O₃',
    oxideClass: 'base',
    oxideLabel: 'Oxide base',
    hydroxideOrOxyacidFormula: 'Fe(OH)₂ / Fe(OH)₃',
    hydroxideOrOxyacidKind: 'hydroxide-base',
    hydroxideClass: 'base',
    hydroxideLabel: 'Base không tan',
    reactionNote: 'FeO, Fe₂O₃ và Fe(OH)₂, Fe(OH)₃ đều không tan trong nước, tan trong dung dịch acid.',
    explanation: 'Sắt là kim loại chuyển tiếp phổ biến; các oxide và hydroxide của Fe(II), Fe(III) mang tính base.',
  },
  29: {
    oxideFormula: 'CuO',
    oxideClass: 'base',
    oxideLabel: 'Oxide base',
    hydroxideOrOxyacidFormula: 'Cu(OH)₂',
    hydroxideOrOxyacidKind: 'hydroxide-base',
    hydroxideClass: 'base',
    hydroxideLabel: 'Base không tan',
    reactionNote: 'CuO và Cu(OH)₂ không tan trong nước, tác dụng với acid tạo muối đồng(II) và nước.',
    explanation: 'Copper tạo oxide CuO và hydroxide Cu(OH)₂ có tính base.',
  },
  30: {
    oxideFormula: 'ZnO',
    oxideClass: 'amphoteric',
    oxideLabel: 'Oxide lưỡng tính',
    hydroxideOrOxyacidFormula: 'Zn(OH)₂',
    hydroxideOrOxyacidKind: 'hydroxide-amphoteric',
    hydroxideClass: 'amphoteric',
    hydroxideLabel: 'Hydroxide lưỡng tính',
    reactionNote: 'ZnO và Zn(OH)₂ không tan trong nước nhưng tan trong cả dung dịch acid và dung dịch kiềm mạnh.',
    explanation: 'Zinc là kim loại chuyển tiếp (nhóm IIB) có oxide và hydroxide lưỡng tính quen thuộc trong chương trình phổ thông.',
  },
  31: {
    oxideFormula: 'Ga₂O₃',
    oxideClass: 'amphoteric',
    oxideLabel: 'Oxide lưỡng tính',
    hydroxideOrOxyacidFormula: 'Ga(OH)₃',
    hydroxideOrOxyacidKind: 'hydroxide-amphoteric',
    hydroxideClass: 'amphoteric',
    hydroxideLabel: 'Hydroxide lưỡng tính',
    reactionNote: 'Ga₂O₃ và Ga(OH)₃ tan trong cả dung dịch acid mạnh và dung dịch kiềm mạnh.',
    explanation: 'Gallium nằm dưới Aluminium trong nhóm IIIA, có oxide và hydroxide tương ứng mang tính lưỡng tính.',
  },
  32: {
    oxideFormula: 'GeO₂',
    oxideClass: 'amphoteric',
    oxideLabel: 'Oxide lưỡng tính (nghiêng nhẹ về acid)',
    hydroxideOrOxyacidFormula: 'Ge(OH)₄',
    hydroxideOrOxyacidKind: 'hydroxide-amphoteric',
    hydroxideClass: 'amphoteric',
    hydroxideLabel: 'Hydroxide lưỡng tính yếu',
    reactionNote: 'GeO₂ ít tan trong nước, tan dễ hơn trong dung dịch kiềm và một số acid đậm đặc.',
    explanation: 'Germanium là á kim thuộc nhóm IVA, tính lưỡng tính thể hiện ở GeO₂.',
  },
  33: {
    oxideFormula: 'As₂O₅',
    oxideClass: 'acid',
    oxideLabel: 'Oxide acid',
    hydroxideOrOxyacidFormula: 'H₃AsO₄',
    hydroxideOrOxyacidKind: 'oxyacid',
    hydroxideClass: 'acid',
    hydroxideLabel: 'Acid có oxygen (acid trung bình–yếu)',
    reactionNote: 'As₂O₅ tác dụng chậm với nước tạo H₃AsO₄.',
    explanation: 'Arsenic thuộc nhóm VA; oxide cao nhất As₂O₅ là oxide acid, tương ứng với H₃AsO₄.',
  },
  34: {
    oxideFormula: 'SeO₃',
    oxideClass: 'acid',
    oxideLabel: 'Oxide acid',
    hydroxideOrOxyacidFormula: 'H₂SeO₄',
    hydroxideOrOxyacidKind: 'oxyacid',
    hydroxideClass: 'acid',
    hydroxideLabel: 'Acid có oxygen (acid mạnh)',
    reactionNote: 'SeO₃ + H₂O → H₂SeO₄.',
    explanation: 'Selenium là phi kim thuộc nhóm VIA; SeO₃ là oxide acid mạnh, tương ứng với H₂SeO₄.',
  },
  35: {
    oxideFormula: 'Br₂O₇',
    oxideClass: 'acid',
    oxideLabel: 'Oxide acid',
    hydroxideOrOxyacidFormula: 'HBrO₄',
    hydroxideOrOxyacidKind: 'oxyacid',
    hydroxideClass: 'acid',
    hydroxideLabel: 'Acid có oxygen (acid rất mạnh)',
    reactionNote: 'HBrO₄ (perbromic acid) là acid có oxygen mạnh của bromine ở mức oxi hóa +7.',
    explanation: 'Bromine thuộc nhóm VIIA; tính acid của HBrO₄ rất mạnh nhưng yếu hơn một chút so với HClO₄ cùng nhóm.',
  },
  37: {
    oxideFormula: 'Rb₂O',
    oxideClass: 'base',
    oxideLabel: 'Oxide base',
    hydroxideOrOxyacidFormula: 'RbOH',
    hydroxideOrOxyacidKind: 'hydroxide-base',
    hydroxideClass: 'base',
    hydroxideLabel: 'Base rất mạnh (kiềm)',
    reactionNote: 'Rb₂O + H₂O → 2RbOH.',
    explanation: 'Rubidium thuộc nhóm IA; kim loại kiềm mạnh nên Rb₂O và RbOH có tính base rất mạnh.',
  },
  38: {
    oxideFormula: 'SrO',
    oxideClass: 'base',
    oxideLabel: 'Oxide base',
    hydroxideOrOxyacidFormula: 'Sr(OH)₂',
    hydroxideOrOxyacidKind: 'hydroxide-base',
    hydroxideClass: 'base',
    hydroxideLabel: 'Base mạnh (kiềm thổ)',
    reactionNote: 'SrO + H₂O → Sr(OH)₂.',
    explanation: 'Strontium thuộc nhóm IIA; tính base của Sr(OH)₂ mạnh hơn Ca(OH)₂.',
  },
  50: {
    oxideFormula: 'SnO₂',
    oxideClass: 'amphoteric',
    oxideLabel: 'Oxide lưỡng tính',
    hydroxideOrOxyacidFormula: 'Sn(OH)₂ / Sn(OH)₄',
    hydroxideOrOxyacidKind: 'hydroxide-amphoteric',
    hydroxideClass: 'amphoteric',
    hydroxideLabel: 'Hydroxide lưỡng tính',
    reactionNote: 'SnO, SnO₂ và hydroxide tương ứng tác dụng được với cả acid mạnh và kiềm mạnh.',
    explanation: 'Tin là kim loại hậu chuyển tiếp nhóm IVA có oxide và hydroxide lưỡng tính.',
  },
  52: {
    oxideFormula: 'TeO₃',
    oxideClass: 'acid',
    oxideLabel: 'Oxide acid',
    hydroxideOrOxyacidFormula: 'H₆TeO₆',
    hydroxideOrOxyacidKind: 'oxyacid',
    hydroxideClass: 'acid',
    hydroxideLabel: 'Acid có oxygen (acid yếu)',
    reactionNote: 'H₆TeO₆ (telluric acid) là acid yếu.',
    explanation: 'Tellurium thuộc nhóm VIA; dù Te là á kim nhưng oxide cao nhất TeO₃ vẫn có tính acid.',
  },
  53: {
    oxideFormula: 'I₂O₅ / I₂O₇',
    oxideClass: 'acid',
    oxideLabel: 'Oxide acid',
    hydroxideOrOxyacidFormula: 'HIO₃ / H₅IO₆',
    hydroxideOrOxyacidKind: 'oxyacid',
    hydroxideClass: 'acid',
    hydroxideLabel: 'Acid có oxygen',
    reactionNote: 'I₂O₅ tan trong nước tạo HIO₃ (iodic acid).',
    explanation: 'Iodine thuộc nhóm VIIA; tính acid của hợp chất có oxygen giảm dần từ Cl → Br → I.',
  },
  55: {
    oxideFormula: 'Cs₂O',
    oxideClass: 'base',
    oxideLabel: 'Oxide base',
    hydroxideOrOxyacidFormula: 'CsOH',
    hydroxideOrOxyacidKind: 'hydroxide-base',
    hydroxideClass: 'base',
    hydroxideLabel: 'Base cực mạnh (kiềm)',
    reactionNote: 'Cs₂O + H₂O → 2CsOH.',
    explanation: 'Caesium thuộc nhóm IA; có tính kim loại rất mạnh nên CsOH là một trong các base mạnh nhất.',
  },
  56: {
    oxideFormula: 'BaO',
    oxideClass: 'base',
    oxideLabel: 'Oxide base',
    hydroxideOrOxyacidFormula: 'Ba(OH)₂',
    hydroxideOrOxyacidKind: 'hydroxide-base',
    hydroxideClass: 'base',
    hydroxideLabel: 'Base mạnh (kiềm thổ)',
    reactionNote: 'BaO + H₂O → Ba(OH)₂ (dung dịch kiềm mạnh).',
    explanation: 'Barium thuộc nhóm IIA; tính base của Ba(OH)₂ mạnh nhất trong các nguyên tố IIA phổ biến.',
  },
  82: {
    oxideFormula: 'PbO / PbO₂',
    oxideClass: 'amphoteric',
    oxideLabel: 'Oxide lưỡng tính',
    hydroxideOrOxyacidFormula: 'Pb(OH)₂',
    hydroxideOrOxyacidKind: 'hydroxide-amphoteric',
    hydroxideClass: 'amphoteric',
    hydroxideLabel: 'Hydroxide lưỡng tính',
    reactionNote: 'PbO và Pb(OH)₂ tác dụng với cả dung dịch acid và dung dịch kiềm mạnh.',
    explanation: 'Lead thuộc nhóm IVA, có oxide và hydroxide lưỡng tính.',
  },
};

type RawTuple = [
  number, // 0: Z
  string, // 1: symbol
  string, // 2: nameEn
  string, // 3: nameVi
  string[], // 4: aliasesVi
  string, // 5: atomicMass
  number, // 6: atomicMassNumeric
  'standard' | 'isotope-mass-number', // 7: massType
  number, // 8: period
  number, // 9: group (1..18)
  string, // 10: groupTraditional
  number, // 11: gridRow
  number, // 12: gridCol
  ChemicalElement['category'], // 13: category
  ChemicalElement['block'], // 14: block
  string, // 15: electronConfig
  'experimental' | 'predicted', // 16: electronConfigStatus
  number[], // 17: shells
  number | null, // 18: covalentRadiusPm (Cordero et al. 2008 single-bond covalent radius)
  ChemicalElement['radiusStatus'], // 19: radiusStatus
  number | null, // 20: electronegativity (Pauling scale)
  ChemicalElement['electronegativityStatus'], // 21: electronegativityStatus
  string | undefined // 22: electronegativityNote
];

const RAW_ELEMENTS: RawTuple[] = [
  // Period 1
  [1, 'H', 'Hydrogen', 'Hydro', ['hiđro', 'hidro', 'hiđrô', 'hydrogen'], '1.008', 1.008, 'standard', 1, 1, 'IA', 1, 1, 'nonmetal', 's', '1s¹', 'experimental', [1], 31, 'experimental', 2.20, 'experimental', undefined],
  [2, 'He', 'Helium', 'Heli', ['heli', 'helium'], '4.0026', 4.0026, 'standard', 1, 18, 'VIIIA', 1, 18, 'noble-gas', 's', '1s²', 'experimental', [2], null, 'unknown', null, 'unknown', 'Khí hiếm có lớp vỏ 1s² bão hòa bền vững, không tạo liên kết hóa học bền ở điều kiện thường nên không xác định độ âm điện Pauling.'],

  // Period 2
  [3, 'Li', 'Lithium', 'Liti', ['liti', 'lithium'], '6.94', 6.94, 'standard', 2, 1, 'IA', 2, 1, 'alkali-metal', 's', '[He] 2s¹', 'experimental', [2, 1], 128, 'experimental', 0.98, 'experimental', undefined],
  [4, 'Be', 'Beryllium', 'Beri', ['beri', 'beryli', 'beryllium'], '9.0122', 9.0122, 'standard', 2, 2, 'IIA', 2, 2, 'alkaline-earth', 's', '[He] 2s²', 'experimental', [2, 2], 96, 'experimental', 1.57, 'experimental', undefined],
  [5, 'B', 'Boron', 'Bo', ['bo', 'boron'], '10.81', 10.81, 'standard', 2, 13, 'IIIA', 2, 13, 'metalloid', 'p', '[He] 2s² 2p¹', 'experimental', [2, 3], 84, 'experimental', 2.04, 'experimental', undefined],
  [6, 'C', 'Carbon', 'Cacbon', ['cacbon', 'carbon'], '12.011', 12.011, 'standard', 2, 14, 'IVA', 2, 14, 'nonmetal', 'p', '[He] 2s² 2p²', 'experimental', [2, 4], 76, 'experimental', 2.55, 'experimental', undefined],
  [7, 'N', 'Nitrogen', 'Nitơ', ['nitơ', 'nito', 'nitrogen'], '14.007', 14.007, 'standard', 2, 15, 'VA', 2, 15, 'nonmetal', 'p', '[He] 2s² 2p³', 'experimental', [2, 5], 71, 'experimental', 3.04, 'experimental', undefined],
  [8, 'O', 'Oxygen', 'Oxi', ['oxi', 'oxy', 'oxygen'], '15.999', 15.999, 'standard', 2, 16, 'VIA', 2, 16, 'nonmetal', 'p', '[He] 2s² 2p⁴', 'experimental', [2, 6], 66, 'experimental', 3.44, 'experimental', undefined],
  [9, 'F', 'Fluorine', 'Flo', ['flo', 'fluor', 'fluorine'], '18.998', 18.998, 'standard', 2, 17, 'VIIA', 2, 17, 'halogen', 'p', '[He] 2s² 2p⁵', 'experimental', [2, 7], 57, 'experimental', 3.98, 'experimental', 'Nguyên tố có độ âm điện lớn nhất trong bảng tuần hoàn (3,98 theo thang Pauling).'],
  [10, 'Ne', 'Neon', 'Neon', ['neon', 'nêon'], '20.180', 20.180, 'standard', 2, 18, 'VIIIA', 2, 18, 'noble-gas', 'p', '[He] 2s² 2p⁶', 'experimental', [2, 8], null, 'unknown', null, 'unknown', 'Khí hiếm có 8 electron lớp ngoài cùng bền vững, không có giá trị độ âm điện Pauling xác định.'],

  // Period 3
  [11, 'Na', 'Sodium', 'Natri', ['natri', 'sodium'], '22.990', 22.990, 'standard', 3, 1, 'IA', 3, 1, 'alkali-metal', 's', '[Ne] 3s¹', 'experimental', [2, 8, 1], 166, 'experimental', 0.93, 'experimental', undefined],
  [12, 'Mg', 'Magnesium', 'Magie', ['magie', 'magiê', 'magnesium'], '24.305', 24.305, 'standard', 3, 2, 'IIA', 3, 2, 'alkaline-earth', 's', '[Ne] 3s²', 'experimental', [2, 8, 2], 141, 'experimental', 1.31, 'experimental', undefined],
  [13, 'Al', 'Aluminium', 'Nhôm', ['nhôm', 'nhom', 'aluminum', 'aluminium'], '26.982', 26.982, 'standard', 3, 13, 'IIIA', 3, 13, 'post-transition-metal', 'p', '[Ne] 3s² 3p¹', 'experimental', [2, 8, 3], 121, 'experimental', 1.61, 'experimental', undefined],
  [14, 'Si', 'Silicon', 'Silic', ['silic', 'silicon'], '28.085', 28.085, 'standard', 3, 14, 'IVA', 3, 14, 'metalloid', 'p', '[Ne] 3s² 3p²', 'experimental', [2, 8, 4], 111, 'experimental', 1.90, 'experimental', undefined],
  [15, 'P', 'Phosphorus', 'Phốt pho', ['phốt pho', 'phot pho', 'photpho', 'phosphorus'], '30.974', 30.974, 'standard', 3, 15, 'VA', 3, 15, 'nonmetal', 'p', '[Ne] 3s² 3p³', 'experimental', [2, 8, 5], 107, 'experimental', 2.19, 'experimental', undefined],
  [16, 'S', 'Sulfur', 'Lưu huỳnh', ['lưu huỳnh', 'luu huynh', 'sulfur', 'sulphur'], '32.06', 32.06, 'standard', 3, 16, 'VIA', 3, 16, 'nonmetal', 'p', '[Ne] 3s² 3p⁴', 'experimental', [2, 8, 6], 105, 'experimental', 2.58, 'experimental', undefined],
  [17, 'Cl', 'Chlorine', 'Clo', ['clo', 'chlor', 'chlorine'], '35.45', 35.45, 'standard', 3, 17, 'VIIA', 3, 17, 'halogen', 'p', '[Ne] 3s² 3p⁵', 'experimental', [2, 8, 7], 102, 'experimental', 3.16, 'experimental', undefined],
  [18, 'Ar', 'Argon', 'Argon', ['argon', 'acgon'], '39.95', 39.95, 'standard', 3, 18, 'VIIIA', 3, 18, 'noble-gas', 'p', '[Ne] 3s² 3p⁶', 'experimental', [2, 8, 8], null, 'unknown', null, 'unknown', 'Khí hiếm có cấu hình electron bão hòa bền vững (8e lớp ngoài cùng), không có giá trị độ âm điện Pauling xác định.'],

  // Period 4
  [19, 'K', 'Potassium', 'Kali', ['kali', 'potassium'], '39.098', 39.098, 'standard', 4, 1, 'IA', 4, 1, 'alkali-metal', 's', '[Ar] 4s¹', 'experimental', [2, 8, 8, 1], 203, 'experimental', 0.82, 'experimental', undefined],
  [20, 'Ca', 'Calcium', 'Canxi', ['canxi', 'calci', 'calcium'], '40.078', 40.078, 'standard', 4, 2, 'IIA', 4, 2, 'alkaline-earth', 's', '[Ar] 4s²', 'experimental', [2, 8, 8, 2], 176, 'experimental', 1.00, 'experimental', undefined],
  [21, 'Sc', 'Scandium', 'Scandi', ['scandi', 'scandium'], '44.956', 44.956, 'standard', 4, 3, 'IIIB', 4, 3, 'transition-metal', 'd', '[Ar] 3d¹ 4s²', 'experimental', [2, 8, 9, 2], 170, 'experimental', 1.36, 'experimental', undefined],
  [22, 'Ti', 'Titanium', 'Titan', ['titan', 'titanium'], '47.867', 47.867, 'standard', 4, 4, 'IVB', 4, 4, 'transition-metal', 'd', '[Ar] 3d² 4s²', 'experimental', [2, 8, 10, 2], 160, 'experimental', 1.54, 'experimental', undefined],
  [23, 'V', 'Vanadium', 'Vanadi', ['vanadi', 'vanadium'], '50.942', 50.942, 'standard', 4, 5, 'VB', 4, 5, 'transition-metal', 'd', '[Ar] 3d³ 4s²', 'experimental', [2, 8, 11, 2], 153, 'experimental', 1.63, 'experimental', undefined],
  [24, 'Cr', 'Chromium', 'Crom', ['crom', 'crôm', 'chromium'], '51.996', 51.996, 'standard', 4, 6, 'VIB', 4, 6, 'transition-metal', 'd', '[Ar] 3d⁵ 4s¹', 'experimental', [2, 8, 13, 1], 139, 'experimental', 1.66, 'experimental', undefined],
  [25, 'Mn', 'Manganese', 'Mangan', ['mangan', 'manganese'], '54.938', 54.938, 'standard', 4, 7, 'VIIB', 4, 7, 'transition-metal', 'd', '[Ar] 3d⁵ 4s²', 'experimental', [2, 8, 13, 2], 139, 'experimental', 1.55, 'experimental', undefined],
  [26, 'Fe', 'Iron', 'Sắt', ['sắt', 'sat', 'iron'], '55.845', 55.845, 'standard', 4, 8, 'VIIIB', 4, 8, 'transition-metal', 'd', '[Ar] 3d⁶ 4s²', 'experimental', [2, 8, 14, 2], 132, 'experimental', 1.83, 'experimental', undefined],
  [27, 'Co', 'Cobalt', 'Coban', ['coban', 'cobalt'], '58.933', 58.933, 'standard', 4, 9, 'VIIIB', 4, 9, 'transition-metal', 'd', '[Ar] 3d⁷ 4s²', 'experimental', [2, 8, 15, 2], 126, 'experimental', 1.88, 'experimental', undefined],
  [28, 'Ni', 'Nickel', 'Niken', ['niken', 'nickel'], '58.693', 58.693, 'standard', 4, 10, 'VIIIB', 4, 10, 'transition-metal', 'd', '[Ar] 3d⁸ 4s²', 'experimental', [2, 8, 16, 2], 124, 'experimental', 1.91, 'experimental', undefined],
  [29, 'Cu', 'Copper', 'Đồng', ['đồng', 'dong', 'copper'], '63.546', 63.546, 'standard', 4, 11, 'IB', 4, 11, 'transition-metal', 'd', '[Ar] 3d¹⁰ 4s¹', 'experimental', [2, 8, 18, 1], 132, 'experimental', 1.90, 'experimental', undefined],
  [30, 'Zn', 'Zinc', 'Kẽm', ['kẽm', 'kem', 'zinc'], '65.38', 65.38, 'standard', 4, 12, 'IIB', 4, 12, 'transition-metal', 'd', '[Ar] 3d¹⁰ 4s²', 'experimental', [2, 8, 18, 2], 122, 'experimental', 1.65, 'experimental', undefined],
  [31, 'Ga', 'Gallium', 'Gali', ['gali', 'gallium'], '69.723', 69.723, 'standard', 4, 13, 'IIIA', 4, 13, 'post-transition-metal', 'p', '[Ar] 3d¹⁰ 4s² 4p¹', 'experimental', [2, 8, 18, 3], 122, 'experimental', 1.81, 'experimental', undefined],
  [32, 'Ge', 'Germanium', 'Gemani', ['gemani', 'germanium'], '72.630', 72.630, 'standard', 4, 14, 'IVA', 4, 14, 'metalloid', 'p', '[Ar] 3d¹⁰ 4s² 4p²', 'experimental', [2, 8, 18, 4], 120, 'experimental', 2.01, 'experimental', undefined],
  [33, 'As', 'Arsenic', 'Asen', ['asen', 'arsenic'], '74.922', 74.922, 'standard', 4, 15, 'VA', 4, 15, 'metalloid', 'p', '[Ar] 3d¹⁰ 4s² 4p³', 'experimental', [2, 8, 18, 5], 119, 'experimental', 2.18, 'experimental', undefined],
  [34, 'Se', 'Selenium', 'Selen', ['selen', 'selenium'], '78.971', 78.971, 'standard', 4, 16, 'VIA', 4, 16, 'nonmetal', 'p', '[Ar] 3d¹⁰ 4s² 4p⁴', 'experimental', [2, 8, 18, 6], 120, 'experimental', 2.55, 'experimental', undefined],
  [35, 'Br', 'Bromine', 'Brom', ['brom', 'bromine'], '79.904', 79.904, 'standard', 4, 17, 'VIIA', 4, 17, 'halogen', 'p', '[Ar] 3d¹⁰ 4s² 4p⁵', 'experimental', [2, 8, 18, 7], 120, 'experimental', 2.96, 'experimental', undefined],
  [36, 'Kr', 'Krypton', 'Krypton', ['krypton', 'kripton'], '83.798', 83.798, 'standard', 4, 18, 'VIIIA', 4, 18, 'noble-gas', 'p', '[Ar] 3d¹⁰ 4s² 4p⁶', 'experimental', [2, 8, 18, 8], 116, 'experimental', 3.00, 'estimated', 'Giá trị 3,00 được ước tính từ các hợp chất KrF₂; trong chương trình lớp 10, khí hiếm không dùng để so sánh xu hướng tăng độ âm điện thông thường.'],

  // Period 5
  [37, 'Rb', 'Rubidium', 'Rubidi', ['rubidi', 'rubidium'], '85.468', 85.468, 'standard', 5, 1, 'IA', 5, 1, 'alkali-metal', 's', '[Kr] 5s¹', 'experimental', [2, 8, 18, 8, 1], 220, 'experimental', 0.82, 'experimental', undefined],
  [38, 'Sr', 'Strontium', 'Stronti', ['stronti', 'strontium'], '87.62', 87.62, 'standard', 5, 2, 'IIA', 5, 2, 'alkaline-earth', 's', '[Kr] 5s²', 'experimental', [2, 8, 18, 8, 2], 195, 'experimental', 0.95, 'experimental', undefined],
  [39, 'Y', 'Yttrium', 'Ytri', ['ytri', 'yttrium'], '88.906', 88.906, 'standard', 5, 3, 'IIIB', 5, 3, 'transition-metal', 'd', '[Kr] 4d¹ 5s²', 'experimental', [2, 8, 18, 9, 2], 190, 'experimental', 1.22, 'experimental', undefined],
  [40, 'Zr', 'Zirconium', 'Ziriconi', ['ziriconi', 'zirconium'], '91.224', 91.224, 'standard', 5, 4, 'IVB', 5, 4, 'transition-metal', 'd', '[Kr] 4d² 5s²', 'experimental', [2, 8, 18, 10, 2], 175, 'experimental', 1.33, 'experimental', undefined],
  [41, 'Nb', 'Niobium', 'Niobi', ['niobi', 'niobium'], '92.906', 92.906, 'standard', 5, 5, 'VB', 5, 5, 'transition-metal', 'd', '[Kr] 4d⁴ 5s¹', 'experimental', [2, 8, 18, 12, 1], 164, 'experimental', 1.60, 'experimental', undefined],
  [42, 'Mo', 'Molybdenum', 'Molipđen', ['molipden', 'molipđen', 'molybdenum'], '95.95', 95.95, 'standard', 5, 6, 'VIB', 5, 6, 'transition-metal', 'd', '[Kr] 4d⁵ 5s¹', 'experimental', [2, 8, 18, 13, 1], 154, 'experimental', 2.16, 'experimental', undefined],
  [43, 'Tc', 'Technetium', 'Tecneti', ['tecneti', 'technetium'], '[98]', 98, 'isotope-mass-number', 5, 7, 'VIIB', 5, 7, 'transition-metal', 'd', '[Kr] 4d⁵ 5s²', 'experimental', [2, 8, 18, 13, 2], 147, 'experimental', 1.90, 'experimental', undefined],
  [44, 'Ru', 'Ruthenium', 'Ruteni', ['ruteni', 'ruthenium'], '101.07', 101.07, 'standard', 5, 8, 'VIIIB', 5, 8, 'transition-metal', 'd', '[Kr] 4d⁷ 5s¹', 'experimental', [2, 8, 18, 15, 1], 146, 'experimental', 2.20, 'experimental', undefined],
  [45, 'Rh', 'Rhodium', 'Rodi', ['rodi', 'rhodium'], '102.91', 102.91, 'standard', 5, 9, 'VIIIB', 5, 9, 'transition-metal', 'd', '[Kr] 4d⁸ 5s¹', 'experimental', [2, 8, 18, 16, 1], 142, 'experimental', 2.28, 'experimental', undefined],
  [46, 'Pd', 'Palladium', 'Paladi', ['paladi', 'palladium'], '106.42', 106.42, 'standard', 5, 10, 'VIIIB', 5, 10, 'transition-metal', 'd', '[Kr] 4d¹⁰', 'experimental', [2, 8, 18, 18], 139, 'experimental', 2.20, 'experimental', undefined],
  [47, 'Ag', 'Silver', 'Bạc', ['bạc', 'bac', 'silver'], '107.87', 107.87, 'standard', 5, 11, 'IB', 5, 11, 'transition-metal', 'd', '[Kr] 4d¹⁰ 5s¹', 'experimental', [2, 8, 18, 18, 1], 145, 'experimental', 1.93, 'experimental', undefined],
  [48, 'Cd', 'Cadmium', 'Cađimi', ['cadimi', 'cađimi', 'cadmium'], '112.41', 112.41, 'standard', 5, 12, 'IIB', 5, 12, 'transition-metal', 'd', '[Kr] 4d¹⁰ 5s²', 'experimental', [2, 8, 18, 18, 2], 144, 'experimental', 1.69, 'experimental', undefined],
  [49, 'In', 'Indium', 'Indi', ['indi', 'indium'], '114.82', 114.82, 'standard', 5, 13, 'IIIA', 5, 13, 'post-transition-metal', 'p', '[Kr] 4d¹⁰ 5s² 5p¹', 'experimental', [2, 8, 18, 18, 3], 142, 'experimental', 1.78, 'experimental', undefined],
  [50, 'Sn', 'Tin', 'Thiếc', ['thiếc', 'thiec', 'tin'], '118.71', 118.71, 'standard', 5, 14, 'IVA', 5, 14, 'post-transition-metal', 'p', '[Kr] 4d¹⁰ 5s² 5p²', 'experimental', [2, 8, 18, 18, 4], 139, 'experimental', 1.96, 'experimental', undefined],
  [51, 'Sb', 'Antimony', 'Antimon', ['antimon', 'antimony', 'stibi'], '121.76', 121.76, 'standard', 5, 15, 'VA', 5, 15, 'metalloid', 'p', '[Kr] 4d¹⁰ 5s² 5p³', 'experimental', [2, 8, 18, 18, 5], 139, 'experimental', 2.05, 'experimental', undefined],
  [52, 'Te', 'Tellurium', 'Telu', ['telu', 'tellurium'], '127.60', 127.60, 'standard', 5, 16, 'VIA', 5, 16, 'metalloid', 'p', '[Kr] 4d¹⁰ 5s² 5p⁴', 'experimental', [2, 8, 18, 18, 6], 138, 'experimental', 2.10, 'experimental', undefined],
  [53, 'I', 'Iodine', 'Iot', ['iot', 'iốt', 'iod', 'iodine'], '126.90', 126.90, 'standard', 5, 17, 'VIIA', 5, 17, 'halogen', 'p', '[Kr] 4d¹⁰ 5s² 5p⁵', 'experimental', [2, 8, 18, 18, 7], 139, 'experimental', 2.66, 'experimental', undefined],
  [54, 'Xe', 'Xenon', 'Xenon', ['xenon', 'xênon'], '131.29', 131.29, 'standard', 5, 18, 'VIIIA', 5, 18, 'noble-gas', 'p', '[Kr] 4d¹⁰ 5s² 5p⁶', 'experimental', [2, 8, 18, 18, 8], 140, 'experimental', 2.60, 'estimated', 'Giá trị 2,60 được ước tính từ các hợp chất fluoride của xenon (như XeF₂, XeF₄).'],

  // Period 6 (Main + Lanthanides)
  [55, 'Cs', 'Caesium', 'Xesi', ['xesi', 'cesi', 'caesium', 'cesium'], '132.91', 132.91, 'standard', 6, 1, 'IA', 6, 1, 'alkali-metal', 's', '[Xe] 6s¹', 'experimental', [2, 8, 18, 18, 8, 1], 244, 'experimental', 0.79, 'experimental', undefined],
  [56, 'Ba', 'Barium', 'Bari', ['bari', 'barium'], '137.33', 137.33, 'standard', 6, 2, 'IIA', 6, 2, 'alkaline-earth', 's', '[Xe] 6s²', 'experimental', [2, 8, 18, 18, 8, 2], 215, 'experimental', 0.89, 'experimental', undefined],
  // Lanthanides (57..71 -> gridRow 9, gridCol 4..18)
  [57, 'La', 'Lanthanum', 'Lantan', ['lantan', 'lanthanum'], '138.91', 138.91, 'standard', 6, 3, 'IIIB', 9, 4, 'lanthanide', 'f', '[Xe] 5d¹ 6s²', 'experimental', [2, 8, 18, 18, 9, 2], 207, 'experimental', 1.10, 'experimental', undefined],
  [58, 'Ce', 'Cerium', 'Xeri', ['xeri', 'cerium'], '140.12', 140.12, 'standard', 6, 3, 'IIIB', 9, 5, 'lanthanide', 'f', '[Xe] 4f¹ 5d¹ 6s²', 'experimental', [2, 8, 18, 19, 9, 2], 204, 'experimental', 1.12, 'experimental', undefined],
  [59, 'Pr', 'Praseodymium', 'Prazeodim', ['prazeodim', 'praseodymium'], '140.91', 140.91, 'standard', 6, 3, 'IIIB', 9, 6, 'lanthanide', 'f', '[Xe] 4f³ 6s²', 'experimental', [2, 8, 18, 21, 8, 2], 203, 'experimental', 1.13, 'experimental', undefined],
  [60, 'Nd', 'Neodymium', 'Neodim', ['neodim', 'neodymium'], '144.24', 144.24, 'standard', 6, 3, 'IIIB', 9, 7, 'lanthanide', 'f', '[Xe] 4f⁴ 6s²', 'experimental', [2, 8, 18, 22, 8, 2], 201, 'experimental', 1.14, 'experimental', undefined],
  [61, 'Pm', 'Promethium', 'Prometi', ['prometi', 'promethium'], '[145]', 145, 'isotope-mass-number', 6, 3, 'IIIB', 9, 8, 'lanthanide', 'f', '[Xe] 4f⁵ 6s²', 'experimental', [2, 8, 18, 23, 8, 2], 199, 'estimated', 1.13, 'estimated', undefined],
  [62, 'Sm', 'Samarium', 'Samari', ['samari', 'samarium'], '150.36', 150.36, 'standard', 6, 3, 'IIIB', 9, 9, 'lanthanide', 'f', '[Xe] 4f⁶ 6s²', 'experimental', [2, 8, 18, 24, 8, 2], 198, 'experimental', 1.17, 'experimental', undefined],
  [63, 'Eu', 'Europium', 'Europi', ['europi', 'europium'], '151.96', 151.96, 'standard', 6, 3, 'IIIB', 9, 10, 'lanthanide', 'f', '[Xe] 4f⁷ 6s²', 'experimental', [2, 8, 18, 25, 8, 2], 198, 'experimental', 1.20, 'estimated', undefined],
  [64, 'Gd', 'Gadolinium', 'Gadolini', ['gadolini', 'gadolinium'], '157.25', 157.25, 'standard', 6, 3, 'IIIB', 9, 11, 'lanthanide', 'f', '[Xe] 4f⁷ 5d¹ 6s²', 'experimental', [2, 8, 18, 25, 9, 2], 196, 'experimental', 1.20, 'experimental', undefined],
  [65, 'Tb', 'Terbium', 'Tecbi', ['tecbi', 'terbium'], '158.93', 158.93, 'standard', 6, 3, 'IIIB', 9, 12, 'lanthanide', 'f', '[Xe] 4f⁹ 6s²', 'experimental', [2, 8, 18, 27, 8, 2], 194, 'experimental', 1.20, 'estimated', undefined],
  [66, 'Dy', 'Dysprosium', 'Đisprosi', ['disprosi', 'đisprosi', 'dysprosium'], '162.50', 162.50, 'standard', 6, 3, 'IIIB', 9, 13, 'lanthanide', 'f', '[Xe] 4f¹⁰ 6s²', 'experimental', [2, 8, 18, 28, 8, 2], 192, 'experimental', 1.22, 'experimental', undefined],
  [67, 'Ho', 'Holmium', 'Honmi', ['honmi', 'holmium'], '164.93', 164.93, 'standard', 6, 3, 'IIIB', 9, 14, 'lanthanide', 'f', '[Xe] 4f¹¹ 6s²', 'experimental', [2, 8, 18, 29, 8, 2], 192, 'experimental', 1.23, 'experimental', undefined],
  [68, 'Er', 'Erbium', 'Erbi', ['erbi', 'erbium'], '167.26', 167.26, 'standard', 6, 3, 'IIIB', 9, 15, 'lanthanide', 'f', '[Xe] 4f¹² 6s²', 'experimental', [2, 8, 18, 30, 8, 2], 189, 'experimental', 1.24, 'experimental', undefined],
  [69, 'Tm', 'Thulium', 'Tuli', ['tuli', 'thulium'], '168.93', 168.93, 'standard', 6, 3, 'IIIB', 9, 16, 'lanthanide', 'f', '[Xe] 4f¹³ 6s²', 'experimental', [2, 8, 18, 31, 8, 2], 190, 'experimental', 1.25, 'experimental', undefined],
  [70, 'Yb', 'Ytterbium', 'Yterbi', ['yterbi', 'ytterbium'], '173.05', 173.05, 'standard', 6, 3, 'IIIB', 9, 17, 'lanthanide', 'f', '[Xe] 4f¹⁴ 6s²', 'experimental', [2, 8, 18, 32, 8, 2], 187, 'experimental', 1.10, 'estimated', undefined],
  [71, 'Lu', 'Lutetium', 'Luteti', ['luteti', 'lutetium'], '174.97', 174.97, 'standard', 6, 3, 'IIIB', 9, 18, 'lanthanide', 'd', '[Xe] 4f¹⁴ 5d¹ 6s²', 'experimental', [2, 8, 18, 32, 9, 2], 187, 'experimental', 1.27, 'experimental', undefined],

  // Period 6 continued (Hf..Rn)
  [72, 'Hf', 'Hafnium', 'Hafini', ['hafini', 'hafnium'], '178.49', 178.49, 'standard', 6, 4, 'IVB', 6, 4, 'transition-metal', 'd', '[Xe] 4f¹⁴ 5d² 6s²', 'experimental', [2, 8, 18, 32, 10, 2], 175, 'experimental', 1.30, 'experimental', undefined],
  [73, 'Ta', 'Tantalum', 'Tantan', ['tantan', 'tantalum'], '180.95', 180.95, 'standard', 6, 5, 'VB', 6, 5, 'transition-metal', 'd', '[Xe] 4f¹⁴ 5d³ 6s²', 'experimental', [2, 8, 18, 32, 11, 2], 170, 'experimental', 1.50, 'experimental', undefined],
  [74, 'W', 'Tungsten', 'Vonfram', ['vonfram', 'tungsten', 'wolfram'], '183.84', 183.84, 'standard', 6, 6, 'VIB', 6, 6, 'transition-metal', 'd', '[Xe] 4f¹⁴ 5d⁴ 6s²', 'experimental', [2, 8, 18, 32, 12, 2], 162, 'experimental', 2.36, 'experimental', undefined],
  [75, 'Re', 'Rhenium', 'Reni', ['reni', 'rhenium'], '186.21', 186.21, 'standard', 6, 7, 'VIIB', 6, 7, 'transition-metal', 'd', '[Xe] 4f¹⁴ 5d⁵ 6s²', 'experimental', [2, 8, 18, 32, 13, 2], 151, 'experimental', 1.90, 'experimental', undefined],
  [76, 'Os', 'Osmium', 'Osimi', ['osimi', 'osmium'], '190.23', 190.23, 'standard', 6, 8, 'VIIIB', 6, 8, 'transition-metal', 'd', '[Xe] 4f¹⁴ 5d⁶ 6s²', 'experimental', [2, 8, 18, 32, 14, 2], 144, 'experimental', 2.20, 'experimental', undefined],
  [77, 'Ir', 'Iridium', 'Iridi', ['iridi', 'iridium'], '192.22', 192.22, 'standard', 6, 9, 'VIIIB', 6, 9, 'transition-metal', 'd', '[Xe] 4f¹⁴ 5d⁷ 6s²', 'experimental', [2, 8, 18, 32, 15, 2], 141, 'experimental', 2.20, 'experimental', undefined],
  [78, 'Pt', 'Platinum', 'Platin', ['platin', 'bạch kim', 'bach kim', 'platinum'], '195.08', 195.08, 'standard', 6, 10, 'VIIIB', 6, 10, 'transition-metal', 'd', '[Xe] 4f¹⁴ 5d⁹ 6s¹', 'experimental', [2, 8, 18, 32, 17, 1], 136, 'experimental', 2.28, 'experimental', undefined],
  [79, 'Au', 'Gold', 'Vàng', ['vàng', 'vang', 'gold'], '196.97', 196.97, 'standard', 6, 11, 'IB', 6, 11, 'transition-metal', 'd', '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', 'experimental', [2, 8, 18, 32, 18, 1], 136, 'experimental', 2.54, 'experimental', undefined],
  [80, 'Hg', 'Mercury', 'Thủy ngân', ['thủy ngân', 'thuy ngan', 'mercury'], '200.59', 200.59, 'standard', 6, 12, 'IIB', 6, 12, 'transition-metal', 'd', '[Xe] 4f¹⁴ 5d¹⁰ 6s²', 'experimental', [2, 8, 18, 32, 18, 2], 132, 'experimental', 2.00, 'experimental', undefined],
  [81, 'Tl', 'Thallium', 'Tali', ['tali', 'thallium'], '204.38', 204.38, 'standard', 6, 13, 'IIIA', 6, 13, 'post-transition-metal', 'p', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹', 'experimental', [2, 8, 18, 32, 18, 3], 145, 'experimental', 1.62, 'experimental', undefined],
  [82, 'Pb', 'Lead', 'Chì', ['chì', 'chi', 'lead'], '207.2', 207.2, 'standard', 6, 14, 'IVA', 6, 14, 'post-transition-metal', 'p', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²', 'experimental', [2, 8, 18, 32, 18, 4], 146, 'experimental', 2.33, 'experimental', undefined],
  [83, 'Bi', 'Bismuth', 'Bitmut', ['bitmut', 'bismut', 'bismuth'], '208.98', 208.98, 'standard', 6, 15, 'VA', 6, 15, 'post-transition-metal', 'p', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³', 'experimental', [2, 8, 18, 32, 18, 5], 148, 'experimental', 2.02, 'experimental', undefined],
  [84, 'Po', 'Polonium', 'Poloni', ['poloni', 'polonium'], '[209]', 209, 'isotope-mass-number', 6, 16, 'VIA', 6, 16, 'post-transition-metal', 'p', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴', 'experimental', [2, 8, 18, 32, 18, 6], 140, 'estimated', 2.00, 'experimental', undefined],
  [85, 'At', 'Astatine', 'Astatin', ['astatin', 'astatine'], '[210]', 210, 'isotope-mass-number', 6, 17, 'VIIA', 6, 17, 'halogen', 'p', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵', 'experimental', [2, 8, 18, 32, 18, 7], 150, 'estimated', 2.20, 'experimental', undefined],
  [86, 'Rn', 'Radon', 'Radon', ['radon', 'rađon'], '[222]', 222, 'isotope-mass-number', 6, 18, 'VIIIA', 6, 18, 'noble-gas', 'p', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶', 'experimental', [2, 8, 18, 32, 18, 8], 150, 'estimated', null, 'unknown', 'Radon là khí hiếm phóng xạ, thiếu số liệu thực nghiệm Pauling chuẩn hóa đáng tin cậy.'],

  // Period 7 (Main + Actinides)
  [87, 'Fr', 'Francium', 'Franxi', ['franxi', 'francium'], '[223]', 223, 'isotope-mass-number', 7, 1, 'IA', 7, 1, 'alkali-metal', 's', '[Rn] 7s¹', 'experimental', [2, 8, 18, 32, 18, 8, 1], 260, 'estimated', 0.70, 'estimated', 'Giá trị ước tính (chu kỳ 7, nguyên tố phóng xạ có thời gian bán rã rất ngắn).'],
  [88, 'Ra', 'Radium', 'Rađi', ['radi', 'rađi', 'radium'], '[226]', 226, 'isotope-mass-number', 7, 2, 'IIA', 7, 2, 'alkaline-earth', 's', '[Rn] 7s²', 'experimental', [2, 8, 18, 32, 18, 8, 2], 221, 'estimated', 0.90, 'experimental', undefined],
  // Actinides (89..103 -> gridRow 10, gridCol 4..18)
  [89, 'Ac', 'Actinium', 'Actini', ['actini', 'actinium'], '[227]', 227, 'isotope-mass-number', 7, 3, 'IIIB', 10, 4, 'actinide', 'f', '[Rn] 6d¹ 7s²', 'experimental', [2, 8, 18, 32, 18, 9, 2], 215, 'estimated', 1.10, 'experimental', undefined],
  [90, 'Th', 'Thorium', 'Thori', ['thori', 'thorium'], '232.04', 232.04, 'standard', 7, 3, 'IIIB', 10, 5, 'actinide', 'f', '[Rn] 6d² 7s²', 'experimental', [2, 8, 18, 32, 18, 10, 2], 206, 'experimental', 1.30, 'experimental', undefined],
  [91, 'Pa', 'Protactinium', 'Protactini', ['protactini', 'protactinium'], '231.04', 231.04, 'standard', 7, 3, 'IIIB', 10, 6, 'actinide', 'f', '[Rn] 5f² 6d¹ 7s²', 'experimental', [2, 8, 18, 32, 20, 9, 2], 200, 'experimental', 1.50, 'experimental', undefined],
  [92, 'U', 'Uranium', 'Urani', ['urani', 'uranium'], '238.03', 238.03, 'standard', 7, 3, 'IIIB', 10, 7, 'actinide', 'f', '[Rn] 5f³ 6d¹ 7s²', 'experimental', [2, 8, 18, 32, 21, 9, 2], 196, 'experimental', 1.38, 'experimental', undefined],
  [93, 'Np', 'Neptunium', 'Neptuni', ['neptuni', 'neptunium'], '[237]', 237, 'isotope-mass-number', 7, 3, 'IIIB', 10, 8, 'actinide', 'f', '[Rn] 5f⁴ 6d¹ 7s²', 'experimental', [2, 8, 18, 32, 22, 9, 2], 190, 'experimental', 1.36, 'experimental', undefined],
  [94, 'Pu', 'Plutonium', 'Plutoni', ['plutoni', 'plutonium'], '[244]', 244, 'isotope-mass-number', 7, 3, 'IIIB', 10, 9, 'actinide', 'f', '[Rn] 5f⁶ 7s²', 'experimental', [2, 8, 18, 32, 24, 8, 2], 187, 'experimental', 1.28, 'experimental', undefined],
  [95, 'Am', 'Americium', 'Amerixi', ['amerixi', 'americium'], '[243]', 243, 'isotope-mass-number', 7, 3, 'IIIB', 10, 10, 'actinide', 'f', '[Rn] 5f⁷ 7s²', 'experimental', [2, 8, 18, 32, 25, 8, 2], 180, 'experimental', 1.13, 'experimental', undefined],
  [96, 'Cm', 'Curium', 'Curi', ['curi', 'curium'], '[247]', 247, 'isotope-mass-number', 7, 3, 'IIIB', 10, 11, 'actinide', 'f', '[Rn] 5f⁷ 6d¹ 7s²', 'experimental', [2, 8, 18, 32, 25, 9, 2], 169, 'experimental', 1.28, 'experimental', undefined],
  [97, 'Bk', 'Berkelium', 'Beckeli', ['beckeli', 'berkelium'], '[247]', 247, 'isotope-mass-number', 7, 3, 'IIIB', 10, 12, 'actinide', 'f', '[Rn] 5f⁹ 7s²', 'experimental', [2, 8, 18, 32, 27, 8, 2], null, 'unknown', 1.30, 'estimated', undefined],
  [98, 'Cf', 'Californium', 'Califoni', ['califoni', 'californium'], '[251]', 251, 'isotope-mass-number', 7, 3, 'IIIB', 10, 13, 'actinide', 'f', '[Rn] 5f¹⁰ 7s²', 'experimental', [2, 8, 18, 32, 28, 8, 2], null, 'unknown', 1.30, 'estimated', undefined],
  [99, 'Es', 'Einsteinium', 'Ensteni', ['ensteni', 'einsteinium'], '[252]', 252, 'isotope-mass-number', 7, 3, 'IIIB', 10, 14, 'actinide', 'f', '[Rn] 5f¹¹ 7s²', 'experimental', [2, 8, 18, 32, 29, 8, 2], null, 'unknown', 1.30, 'estimated', undefined],
  [100, 'Fm', 'Fermium', 'Fecmi', ['fecmi', 'fermium'], '[257]', 257, 'isotope-mass-number', 7, 3, 'IIIB', 10, 15, 'actinide', 'f', '[Rn] 5f¹² 7s²', 'experimental', [2, 8, 18, 32, 30, 8, 2], null, 'unknown', 1.30, 'estimated', undefined],
  [101, 'Md', 'Mendelevium', 'Menđêlêvi', ['mendelevi', 'menđêlêvi', 'mendelevium'], '[258]', 258, 'isotope-mass-number', 7, 3, 'IIIB', 10, 16, 'actinide', 'f', '[Rn] 5f¹³ 7s²', 'experimental', [2, 8, 18, 32, 31, 8, 2], null, 'unknown', 1.30, 'estimated', undefined],
  [102, 'No', 'Nobelium', 'Nobeli', ['nobeli', 'nobelium'], '[259]', 259, 'isotope-mass-number', 7, 3, 'IIIB', 10, 17, 'actinide', 'f', '[Rn] 5f¹⁴ 7s²', 'experimental', [2, 8, 18, 32, 32, 8, 2], null, 'unknown', 1.30, 'estimated', undefined],
  [103, 'Lr', 'Lawrencium', 'Lorenxi', ['lorenxi', 'lawrencium'], '[266]', 266, 'isotope-mass-number', 7, 3, 'IIIB', 10, 18, 'actinide', 'd', '[Rn] 5f¹⁴ 7s² 7p¹', 'predicted', [2, 8, 18, 32, 32, 8, 3], null, 'unknown', 1.30, 'estimated', undefined],

  // Period 7 continued (Transactinides Rf..Og, Z=104..118)
  [104, 'Rf', 'Rutherfordium', 'Rutherfordium', ['rutherfordi', 'rutherfordium'], '[267]', 267, 'isotope-mass-number', 7, 4, 'IVB', 7, 4, 'transition-metal', 'd', '[Rn] 5f¹⁴ 6d² 7s²', 'predicted', [2, 8, 18, 32, 32, 10, 2], null, 'unknown', null, 'unknown', 'Nguyên tố siêu nặng nhân tạo, chưa có dữ liệu đo đạc Pauling thực nghiệm.'],
  [105, 'Db', 'Dubnium', 'Dubnium', ['dubni', 'dubnium'], '[268]', 268, 'isotope-mass-number', 7, 5, 'VB', 7, 5, 'transition-metal', 'd', '[Rn] 5f¹⁴ 6d³ 7s²', 'predicted', [2, 8, 18, 32, 32, 11, 2], null, 'unknown', null, 'unknown', 'Nguyên tố siêu nặng nhân tạo, chưa có dữ liệu đo đạc Pauling thực nghiệm.'],
  [106, 'Sg', 'Seaborgium', 'Seaborgium', ['seaborgi', 'seaborgium'], '[269]', 269, 'isotope-mass-number', 7, 6, 'VIB', 7, 6, 'transition-metal', 'd', '[Rn] 5f¹⁴ 6d⁴ 7s²', 'predicted', [2, 8, 18, 32, 32, 12, 2], null, 'unknown', null, 'unknown', 'Nguyên tố siêu nặng nhân tạo, chưa có dữ liệu đo đạc Pauling thực nghiệm.'],
  [107, 'Bh', 'Bohrium', 'Bohrium', ['bohri', 'bohrium'], '[270]', 270, 'isotope-mass-number', 7, 7, 'VIIB', 7, 7, 'transition-metal', 'd', '[Rn] 5f¹⁴ 6d⁵ 7s²', 'predicted', [2, 8, 18, 32, 32, 13, 2], null, 'unknown', null, 'unknown', 'Nguyên tố siêu nặng nhân tạo, chưa có dữ liệu đo đạc Pauling thực nghiệm.'],
  [108, 'Hs', 'Hassium', 'Hassium', ['hassi', 'hassium'], '[277]', 277, 'isotope-mass-number', 7, 8, 'VIIIB', 7, 8, 'transition-metal', 'd', '[Rn] 5f¹⁴ 6d⁶ 7s²', 'predicted', [2, 8, 18, 32, 32, 14, 2], null, 'unknown', null, 'unknown', 'Nguyên tố siêu nặng nhân tạo, chưa có dữ liệu đo đạc Pauling thực nghiệm.'],
  [109, 'Mt', 'Meitnerium', 'Meitnerium', ['meitneri', 'meitnerium'], '[278]', 278, 'isotope-mass-number', 7, 9, 'VIIIB', 7, 9, 'transition-metal', 'd', '[Rn] 5f¹⁴ 6d⁷ 7s²', 'predicted', [2, 8, 18, 32, 32, 15, 2], null, 'unknown', null, 'unknown', 'Nguyên tố siêu nặng nhân tạo, chưa có dữ liệu đo đạc Pauling thực nghiệm.'],
  [110, 'Ds', 'Darmstadtium', 'Darmstadtium', ['darmstadti', 'darmstadtium'], '[281]', 281, 'isotope-mass-number', 7, 10, 'VIIIB', 7, 10, 'transition-metal', 'd', '[Rn] 5f¹⁴ 6d⁸ 7s²', 'predicted', [2, 8, 18, 32, 32, 16, 2], null, 'unknown', null, 'unknown', 'Nguyên tố siêu nặng nhân tạo, chưa có dữ liệu đo đạc Pauling thực nghiệm.'],
  [111, 'Rg', 'Roentgenium', 'Roentgenium', ['roentgeni', 'roentgenium'], '[282]', 282, 'isotope-mass-number', 7, 11, 'IB', 7, 11, 'transition-metal', 'd', '[Rn] 5f¹⁴ 6d⁹ 7s²', 'predicted', [2, 8, 18, 32, 32, 17, 2], null, 'unknown', null, 'unknown', 'Nguyên tố siêu nặng nhân tạo, chưa có dữ liệu đo đạc Pauling thực nghiệm.'],
  [112, 'Cn', 'Copernicium', 'Copernicium', ['copernici', 'copernicium'], '[285]', 285, 'isotope-mass-number', 7, 12, 'IIB', 7, 12, 'transition-metal', 'd', '[Rn] 5f¹⁴ 6d¹⁰ 7s²', 'predicted', [2, 8, 18, 32, 32, 18, 2], null, 'unknown', null, 'unknown', 'Nguyên tố siêu nặng nhân tạo, chưa có dữ liệu đo đạc Pauling thực nghiệm.'],
  [113, 'Nh', 'Nihonium', 'Nihonium', ['nihoni', 'nihonium'], '[286]', 286, 'isotope-mass-number', 7, 13, 'IIIA', 7, 13, 'post-transition-metal', 'p', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹', 'predicted', [2, 8, 18, 32, 32, 18, 3], null, 'unknown', null, 'unknown', 'Nguyên tố siêu nặng nhân tạo, chưa có dữ liệu đo đạc Pauling thực nghiệm.'],
  [114, 'Fl', 'Flerovium', 'Flerovium', ['flerovi', 'flerovium'], '[289]', 289, 'isotope-mass-number', 7, 14, 'IVA', 7, 14, 'post-transition-metal', 'p', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²', 'predicted', [2, 8, 18, 32, 32, 18, 4], null, 'unknown', null, 'unknown', 'Nguyên tố siêu nặng nhân tạo, chưa có dữ liệu đo đạc Pauling thực nghiệm.'],
  [115, 'Mc', 'Moscovium', 'Moscovium', ['moscovi', 'moscovium'], '[290]', 290, 'isotope-mass-number', 7, 15, 'VA', 7, 15, 'post-transition-metal', 'p', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³', 'predicted', [2, 8, 18, 32, 32, 18, 5], null, 'unknown', null, 'unknown', 'Nguyên tố siêu nặng nhân tạo, chưa có dữ liệu đo đạc Pauling thực nghiệm.'],
  [116, 'Lv', 'Livermorium', 'Livermorium', ['livermori', 'livermorium'], '[293]', 293, 'isotope-mass-number', 7, 16, 'VIA', 7, 16, 'post-transition-metal', 'p', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴', 'predicted', [2, 8, 18, 32, 32, 18, 6], null, 'unknown', null, 'unknown', 'Nguyên tố siêu nặng nhân tạo, chưa có dữ liệu đo đạc Pauling thực nghiệm.'],
  [117, 'Ts', 'Tennessine', 'Tennessine', ['tennessin', 'tennessine'], '[294]', 294, 'isotope-mass-number', 7, 17, 'VIIA', 7, 17, 'halogen', 'p', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵', 'predicted', [2, 8, 18, 32, 32, 18, 7], null, 'unknown', null, 'unknown', 'Nguyên tố siêu nặng nhân tạo ở nhóm VIIA; tính chất vật lý/hóa học phần lớn dựa trên dự đoán lý thuyết.'],
  [118, 'Og', 'Oganesson', 'Oganesson', ['oganesson'], '[294]', 294, 'isotope-mass-number', 7, 18, 'VIIIA', 7, 18, 'noble-gas', 'p', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶', 'predicted', [2, 8, 18, 32, 32, 18, 8], null, 'unknown', null, 'unknown', 'Nguyên tố siêu nặng ở nhóm VIIIA; chưa đủ dữ liệu thực nghiệm về liên kết và độ âm điện.'],
];

function summarizeMetallicCharacter(category: ChemicalElement['category'], number: number): string {
  if (number >= 104) {
    return 'Nguyên tố siêu nặng (phóng xạ, thời gian bán rã cực ngắn; tính chất chủ yếu theo dự đoán)';
  }
  switch (category) {
    case 'alkali-metal':
      return 'Kim loại kiềm — tính kim loại rất mạnh, dễ nhường 1 electron lớp ngoài cùng';
    case 'alkaline-earth':
      return 'Kim loại kiềm thổ — tính kim loại mạnh, dễ nhường 2 electron lớp ngoài cùng';
    case 'transition-metal':
      return 'Kim loại chuyển tiếp (khối d) — có tính kim loại, thường có nhiều số oxi hóa';
    case 'post-transition-metal':
      return 'Kim loại hậu chuyển tiếp — tính kim loại yếu đến trung bình';
    case 'lanthanide':
      return 'Kim loại họ Lanthanide (khối f) — tính kim loại đặc trưng';
    case 'actinide':
      return 'Kim loại họ Actinide (khối f) — các nguyên tố phóng xạ mang tính kim loại';
    case 'metalloid':
      return 'Á kim — mang tính chất trung gian giữa kim loại và phi kim';
    case 'nonmetal':
      return number === 1
        ? 'Phi kim đặc biệt — cấu hình 1s¹, dễ góp chung hoặc nhường/nhận electron'
        : 'Phi kim — có xu hướng nhận hoặc góp chung electron';
    case 'halogen':
      return 'Phi kim điển hình (nhóm Halogen) — tính phi kim mạnh, dễ nhận 1 electron';
    case 'noble-gas':
      return 'Khí hiếm — cấu hình electron bão hòa bền vững, rất trơ về mặt hóa học';
  }
}

export const ELEMENTS: ChemicalElement[] = RAW_ELEMENTS.map((item) => {
  const number = item[0];
  const shells = item[17];
  const category = item[13];
  const outermostElectrons = shells[shells.length - 1] ?? null;

  return {
    number,
    symbol: item[1],
    nameEn: item[2],
    nameVi: item[3],
    aliasesVi: item[4],
    atomicMass: item[5],
    atomicMassNumeric: item[6],
    massType: item[7],
    period: item[8],
    group: item[9],
    groupTraditional: item[10],
    gridRow: item[11],
    gridCol: item[12],
    category,
    block: item[14],
    electronConfig: item[15],
    electronConfigStatus: item[16],
    shells,
    outermostElectrons,
    covalentRadiusPm: item[18],
    radiusStatus: item[19],
    electronegativity: item[20],
    electronegativityStatus: item[21],
    electronegativityNote: item[22],
    metallicCharacterSummary: summarizeMetallicCharacter(category, number),
    oxideHydroxide: OXIDE_HYDROXIDE_MAP[number] ?? null,
  };
});
