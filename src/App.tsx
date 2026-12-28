/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { ActorsSection } from './components/ActorsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ModelDetailModal } from './components/ModelDetailModal';
import { ModelDirectory } from './components/ModelDirectory';
import { RoiCalculator } from './components/RoiCalculator';
import { SaasStackSection } from './components/SaasStackSection';
import type { AIModel, SortOption, TaskFilter } from './types/models';
import { filterAndSortModels } from './utils/modelFilter';

export default function App() {
  const [models, setModels] = useState<AIModel[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTask, setActiveTask] = useState<TaskFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('likes');
  const [selectedModel, setSelectedModel] = useState<AIModel | null>(null);

  const loadModels = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/data/models.json', { cache: 'no-cache' });
      if (!response.ok) {
        throw new Error(`Could not load /data/models.json (HTTP ${response.status}).`);
      }
      const data: unknown = await response.json();
      if (!Array.isArray(data)) {
        throw new Error('Model catalog file returned an unexpected format.');
      }
      setModels(data as AIModel[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred while loading models.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadModels();
  }, [loadModels]);

  // Allow deep-linking to a model modal via ?model=<id> (used by sitemap.xml entries)
  useEffect(() => {
    if (models.length === 0) {
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const modelParam = params.get('model');
    if (modelParam) {
      const found = models.find((m) => m.id === modelParam);
      if (found) {
        setSelectedModel(found);
      }
    }
  }, [models]);

  const filteredModels = useMemo(
    () => filterAndSortModels(models, searchQuery, activeTask, sortBy),
    [models, searchQuery, activeTask, sortBy]
  );

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setActiveTask('all');
  }, []);

  const hasActiveFilters = searchQuery.trim().length > 0 || activeTask !== 'all';

  return (
    <div className="min-h-screen bg-[#0B0F14] text-[#F1F5F9]">
      <Header />
      <main>
        <HeroSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeTask={activeTask}
          onTaskChange={setActiveTask}
          totalModels={models.length}
          matchingCount={filteredModels.length}
        />

        <ModelDirectory
          models={filteredModels}
          isLoading={isLoading}
          error={error}
          onRetry={() => void loadModels()}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onSelectModel={setSelectedModel}
          onResetFilters={handleResetFilters}
          hasActiveFilters={hasActiveFilters}
        />

        <RoiCalculator />

        <ActorsSection />

        <SaasStackSection />
      </main>

      <Footer />

      <ModelDetailModal model={selectedModel} onClose={() => setSelectedModel(null)} />
    </div>
  );
}
