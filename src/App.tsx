/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { ELEMENTS } from './data/elements';
import { ChemicalElement, ElementCategory, PropertyMode } from './types/chemistry';
import { searchElements } from './utils/chemistryLogic';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { ModeToolbar } from './components/ModeToolbar';
import { ModeLegend } from './components/ModeLegend';
import { PeriodicTable } from './components/PeriodicTable';
import { ElementDetailModal } from './components/ElementDetailModal';
import { PeriodicTrendsExplorer } from './components/PeriodicTrendsExplorer';
import { DataSourcesFooter } from './components/DataSourcesFooter';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('pt-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return false;
  });

  const [query, setQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [mode, setMode] = useState<PropertyMode>('overview');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<ElementCategory | null>(null);
  const [selectedElement, setSelectedElement] = useState<ChemicalElement | null>(null);

  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('pt-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage access issues
    }
  }, [isDark]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResult = useMemo(() => searchElements(ELEMENTS, query), [query]);

  const handleSelectElement = (element: ChemicalElement) => {
    setSelectedElement(element);
  };

  const handleNavigateZ = (z: number) => {
    const target = ELEMENTS.find((el) => el.number === z) ?? null;
    if (target) {
      setSelectedElement(target);
    }
  };

  const handleModeChange = (nextMode: PropertyMode) => {
    setMode(nextMode);
    if (nextMode !== 'overview') {
      setActiveCategoryFilter(null);
    }
  };

  const handleToggleCategoryFilter = (cat: ElementCategory) => {
    setActiveCategoryFilter((prev) => (prev === cat ? null : cat));
  };

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header isDark={isDark} onToggleTheme={() => setIsDark((d) => !d)} />

      <main className="mx-auto max-w-[1400px] space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Intro + Search Workspace Header */}
        <section
          aria-labelledby="workspace-title"
          className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="max-w-xl space-y-1.5">
            <h1
              id="workspace-title"
              className="text-xl font-bold tracking-tight text-slate-900 text-balance sm:text-2xl dark:text-white"
            >
              Bảng tuần hoàn 118 nguyên tố &amp; Phân tích xu hướng Hóa học 10
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Tra cứu chính xác theo số hiệu nguyên tử, ký hiệu hoặc tên nguyên tố; chuyển đổi 6 chế độ tính chất và khám phá bản chất quy luật tuần hoàn.
            </p>
          </div>

          <div ref={searchContainerRef} className="w-full lg:max-w-xl">
            <SearchBar
              query={query}
              searchResult={searchResult}
              isDropdownOpen={isSearchOpen}
              onQueryChange={(val) => setQuery(val)}
              onOpenDropdown={() => setIsSearchOpen(true)}
              onCloseDropdown={() => setIsSearchOpen(false)}
              onSelectElement={handleSelectElement}
            />
          </div>
        </section>

        {/* Central Periodic Table Section */}
        <section id="bang-tuan-hoan" aria-label="Bảng tuần hoàn hóa học tương tác" className="space-y-4">
          <ModeToolbar activeMode={mode} onChangeMode={handleModeChange} />

          <ModeLegend
            mode={mode}
            activeCategoryFilter={activeCategoryFilter}
            onToggleCategoryFilter={handleToggleCategoryFilter}
          />

          <PeriodicTable
            elements={ELEMENTS}
            mode={mode}
            selectedElement={selectedElement}
            activeCategoryFilter={activeCategoryFilter}
            highlightedNumber={searchResult.exactMatch?.number ?? null}
            onSelectElement={handleSelectElement}
          />
        </section>

        {/* Grade 10 Periodic Trends Explorer */}
        <PeriodicTrendsExplorer
          elements={ELEMENTS}
          onSelectElement={handleSelectElement}
        />
      </main>

      <DataSourcesFooter />

      <ElementDetailModal
        element={selectedElement}
        onClose={() => setSelectedElement(null)}
        onNavigateZ={handleNavigateZ}
      />
    </div>
  );
}
