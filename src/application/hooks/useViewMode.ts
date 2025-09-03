import { useState } from 'react';

export type ViewMode = 'list' | 'charts';

export const useViewMode = (initialMode: ViewMode = 'list') => {
  const [viewMode, setViewMode] = useState<ViewMode>(initialMode);

  const switchToList = () => setViewMode('list');
  const switchToCharts = () => setViewMode('charts');
  const toggleView = () => setViewMode(prev => prev === 'list' ? 'charts' : 'list');

  return {
    viewMode,
    switchToList,
    switchToCharts,
    toggleView,
    isListMode: viewMode === 'list',
    isChartsMode: viewMode === 'charts'
  };
};