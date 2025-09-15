import React from 'react';
import { useTranslation } from 'react-i18next';
import { Filter } from 'lucide-react';
import { DateRange } from '../../../domain/entities/Transaction';
import { Card } from '../common/Card';
import { Button } from '../common/Button';

interface DateFilterProps {
  dateRange: DateRange;
  tempDateRange: DateRange;
  onTempDateRangeChange: (range: DateRange) => void;
  onPeriodChange: (period: DateRange['period']) => void;
  onApplyFilter: () => void;
  onResetFilter: () => void;
  filteredCount: number;
}

export const DateFilter: React.FC<DateFilterProps> = ({
  tempDateRange,
  onTempDateRangeChange,
  onPeriodChange,
  onApplyFilter,
  onResetFilter,
  filteredCount
}) => {
  const { t } = useTranslation();

  return (
    <Card className="bg-gray-50">
      <div className="flex items-center gap-2 mb-3">
        <Filter className="w-4 h-4 text-gray-600" />
        <span className="text-sm font-medium text-gray-700">{t('presentation.components.filters.DateFilter.title')}</span>
      </div>
      
      <div className="flex flex-wrap gap-2 mb-3">
        {[
          { key: 'all', label: t('presentation.components.filters.DateFilter.allTime') },
          { key: 'today', label: t('presentation.components.filters.DateFilter.today', 'Today') },
          { key: 'yesterday', label: t('presentation.components.filters.DateFilter.yesterday', 'Yesterday') },
          { key: 'week', label: t('presentation.components.filters.DateFilter.last7Days') },
          { key: 'month', label: t('presentation.components.filters.DateFilter.last30Days') },
          { key: 'last90days', label: t('presentation.components.filters.DateFilter.last90Days', 'Last 90 days') },
          { key: 'custom', label: t('presentation.components.filters.DateFilter.customPeriod') }
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => onPeriodChange(key as DateRange['period'])}
            className={`px-3 py-1 rounded text-sm transition-colors ${
              tempDateRange.period === key 
                ? 'bg-blue-600 text-white' 
                : 'bg-white text-gray-700 border hover:bg-gray-50'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      
      {tempDateRange.period === 'custom' && (
        <div className="flex gap-3 items-center mb-3">
          <div>
            <label className="block text-xs text-gray-600 mb-1">{t('presentation.components.filters.DateFilter.startDate')}</label>
            <input
              type="date"
              value={tempDateRange.startDate}
              onChange={(e) => onTempDateRangeChange({
                ...tempDateRange,
                startDate: e.target.value
              })}
              className="border rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">{t('presentation.components.filters.DateFilter.endDate')}</label>
            <input
              type="date"
              value={tempDateRange.endDate}
              onChange={(e) => onTempDateRangeChange({
                ...tempDateRange,
                endDate: e.target.value
              })}
              className="border rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
      )}

      <div className="flex gap-2 mb-3">
        <Button onClick={onApplyFilter} icon={Filter} size="sm">
          {t('presentation.components.filters.DateFilter.applyButton')}
        </Button>
        <Button onClick={onResetFilter} variant="secondary" size="sm">
          {t('presentation.components.filters.DateFilter.resetButton')}
        </Button>
      </div>
      
      <div className="text-xs text-gray-500">
        {t('presentation.components.filters.DateFilter.results', { count: filteredCount })}
      </div>
    </Card>
  );
};