import test from 'node:test';
import assert from 'node:assert/strict';
import { ELEMENTS } from '../data/elements';
import {
  getElementPositionExplanation,
  getTilePresentation,
  searchElements,
  validatePeriodicDataset,
} from './chemistryLogic';

test('dataset contains 118 valid elements with no grid overlaps or zeroed unknowns', () => {
  const report = validatePeriodicDataset(ELEMENTS);
  assert.equal(report.totalElements, 118);
  assert.deepEqual(report.errors, []);
});

test('representative elements have exact IUPAC period, group, and shell data', () => {
  const byZ = new Map(ELEMENTS.map((e) => [e.number, e]));
  assert.equal(byZ.get(1)?.symbol, 'H');
  assert.equal(byZ.get(1)?.group, 1);
  assert.equal(byZ.get(1)?.period, 1);

  assert.equal(byZ.get(8)?.symbol, 'O');
  assert.equal(byZ.get(8)?.group, 16);
  assert.equal(byZ.get(8)?.groupTraditional, 'VIA');
  assert.equal(byZ.get(8)?.electronegativity, 3.44);

  assert.equal(byZ.get(11)?.symbol, 'Na');
  assert.equal(byZ.get(11)?.group, 1);
  assert.equal(byZ.get(11)?.period, 3);

  assert.equal(byZ.get(17)?.symbol, 'Cl');
  assert.equal(byZ.get(17)?.group, 17);
  assert.equal(byZ.get(17)?.groupTraditional, 'VIIA');

  assert.equal(byZ.get(18)?.symbol, 'Ar');
  assert.equal(byZ.get(18)?.electronegativity, null);
  assert.equal(byZ.get(18)?.covalentRadiusPm, null);
});

test('exact search returns ONLY the exact element and zero spurious suggestions', () => {
  const oxygenByEn = searchElements(ELEMENTS, 'Oxygen');
  assert.equal(oxygenByEn.exactMatch?.number, 8);
  assert.equal(oxygenByEn.suggestions.length, 0);
  assert.equal(oxygenByEn.notFound, false);

  const carbonByEn = searchElements(ELEMENTS, '  carbon  ');
  assert.equal(carbonByEn.exactMatch?.number, 6);
  assert.equal(carbonByEn.suggestions.length, 0);

  const chlorineByEn = searchElements(ELEMENTS, 'CHLORINE');
  assert.equal(chlorineByEn.exactMatch?.number, 17);
  assert.equal(chlorineByEn.suggestions.length, 0);

  const sodiumBySym = searchElements(ELEMENTS, 'Na');
  assert.equal(sodiumBySym.exactMatch?.number, 11);
  assert.equal(sodiumBySym.exactMatch?.nameEn, 'Sodium');
  assert.equal(sodiumBySym.suggestions.length, 0);

  const oxygenByZ = searchElements(ELEMENTS, '8');
  assert.equal(oxygenByZ.exactMatch?.number, 8);
  assert.equal(oxygenByZ.exactMatch?.symbol, 'O');
  assert.equal(oxygenByZ.suggestions.length, 0);

  const oxygenByVi = searchElements(ELEMENTS, 'Oxi');
  assert.equal(oxygenByVi.exactMatch?.number, 8);
  assert.equal(oxygenByVi.suggestions.length, 0);
});

test('partial search returns suggestions ONLY when no exact match exists, and unknown returns notFound', () => {
  const partial = searchElements(ELEMENTS, 'Chlo');
  assert.equal(partial.exactMatch, null);
  assert.ok(partial.suggestions.some((e) => e.symbol === 'Cl'));
  assert.equal(partial.notFound, false);

  const missing = searchElements(ELEMENTS, 'KhongTonTai');
  assert.equal(missing.exactMatch, null);
  assert.equal(missing.suggestions.length, 0);
  assert.equal(missing.notFound, true);

  const outOfRangeZ = searchElements(ELEMENTS, '119');
  assert.equal(outOfRangeZ.exactMatch, null);
  assert.equal(outOfRangeZ.notFound, true);
});

test('Period 3 covalent radius decreases left-to-right and electronegativity increases left-to-right', () => {
  const p3 = ELEMENTS.filter((e) => e.period === 3 && e.group !== 18).sort(
    (a, b) => a.number - b.number
  );
  assert.equal(p3.length, 7);
  for (let i = 1; i < p3.length; i++) {
    assert.ok(
      (p3[i].covalentRadiusPm ?? 0) < (p3[i - 1].covalentRadiusPm ?? 0),
      `Radius did not decrease from ${p3[i - 1].symbol} to ${p3[i].symbol}`
    );
    assert.ok(
      (p3[i].electronegativity ?? 0) > (p3[i - 1].electronegativity ?? 0),
      `Electronegativity did not increase from ${p3[i - 1].symbol} to ${p3[i].symbol}`
    );
  }
});

test('Group IA covalent radius increases top-to-bottom and electronegativity decreases top-to-bottom', () => {
  const groupIA = ELEMENTS.filter((e) => e.group === 1 && e.number >= 3 && e.number <= 55).sort(
    (a, b) => a.number - b.number
  );
  for (let i = 1; i < groupIA.length; i++) {
    assert.ok((groupIA[i].covalentRadiusPm ?? 0) > (groupIA[i - 1].covalentRadiusPm ?? 0));
    assert.ok((groupIA[i].electronegativity ?? 0) <= (groupIA[i - 1].electronegativity ?? 0));
  }
});

test('Period 3 oxide and hydroxide classification matches Grade 10 curriculum', () => {
  const bySym = new Map(ELEMENTS.map((e) => [e.symbol, e]));

  assert.equal(bySym.get('Na')?.oxideHydroxide?.oxideFormula, 'Na₂O');
  assert.equal(bySym.get('Na')?.oxideHydroxide?.oxideClass, 'base');
  assert.equal(bySym.get('Na')?.oxideHydroxide?.hydroxideOrOxyacidFormula, 'NaOH');

  assert.equal(bySym.get('Mg')?.oxideHydroxide?.oxideFormula, 'MgO');
  assert.equal(bySym.get('Mg')?.oxideHydroxide?.oxideClass, 'base');
  assert.equal(bySym.get('Mg')?.oxideHydroxide?.hydroxideOrOxyacidFormula, 'Mg(OH)₂');

  assert.equal(bySym.get('Al')?.oxideHydroxide?.oxideFormula, 'Al₂O₃');
  assert.equal(bySym.get('Al')?.oxideHydroxide?.oxideClass, 'amphoteric');
  assert.equal(bySym.get('Al')?.oxideHydroxide?.hydroxideOrOxyacidFormula, 'Al(OH)₃');

  assert.equal(bySym.get('Si')?.oxideHydroxide?.oxideFormula, 'SiO₂');
  assert.equal(bySym.get('Si')?.oxideHydroxide?.oxideClass, 'acid');

  assert.equal(bySym.get('P')?.oxideHydroxide?.oxideFormula, 'P₂O₅');
  assert.equal(bySym.get('P')?.oxideHydroxide?.oxideClass, 'acid');
  assert.equal(bySym.get('P')?.oxideHydroxide?.hydroxideOrOxyacidFormula, 'H₃PO₄');

  assert.equal(bySym.get('S')?.oxideHydroxide?.oxideFormula, 'SO₃');
  assert.equal(bySym.get('S')?.oxideHydroxide?.oxideClass, 'acid');
  assert.equal(bySym.get('S')?.oxideHydroxide?.hydroxideOrOxyacidFormula, 'H₂SO₄');

  assert.equal(bySym.get('Cl')?.oxideHydroxide?.oxideFormula, 'Cl₂O₇');
  assert.equal(bySym.get('Cl')?.oxideHydroxide?.oxideClass, 'acid');
  assert.equal(bySym.get('Cl')?.oxideHydroxide?.hydroxideOrOxyacidFormula, 'HClO₄');

  // Noble gas has no oxide data (displays "—")
  assert.equal(bySym.get('Ar')?.oxideHydroxide, null);
  assert.equal(getTilePresentation(bySym.get('Ar')!, 'oxide-acid-base').metricDisplay, '—');
});

test('element position explanation generates accurate Grade 10 reasoning', () => {
  const na = ELEMENTS.find((e) => e.symbol === 'Na')!;
  const exp = getElementPositionExplanation(na);
  assert.ok(exp.whyPeriod.includes('3 lớp electron'));
  assert.ok(exp.whyGroup.includes('1 electron'));
  assert.ok(exp.whyGroup.includes('IA'));
});
