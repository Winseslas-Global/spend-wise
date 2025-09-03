import React from 'react';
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
  totalCount: number;
}

export const DateFilter: React.FC<DateFilterProps> = ({
  dateRange,
  tempDateRange,
  onTempDateRangeChange,
  onPeriodChange,
  onApplyFilter,
  onResetFilter,
  filteredCount,
  totalCount
}) => {
  return (
    <Card className="bg-gray-50">
      <div className="flex items-center gap-2 mb-3">
        <Filter className="w-4 h-4 text-gray-600" />
        <span className="text-sm font-medium text-gray-700">Filtrer par période</span>
      </div>
      
      <div className="flex flex-wrap gap-2 mb-3">
        {[
          { key: 'all', label: 'Toutes' },
          { key: 'week', label: '7 derniers jours' },
          { key: 'month', label: '30 derniers jours' },
          { key: 'custom', label: 'Période personnalisée' }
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
            <label className="block text-xs text-gray-600 mb-1">Date début</label>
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
            <label className="block text-xs text-gray-600 mb-1">Date fin</label>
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
          Appliquer le filtre
        </Button>
        <Button onClick={onResetFilter} variant="secondary" size="sm">
          Réinitialiser
        </Button>
      </div>
      
      <div className="text-xs text-gray-500">
        Affichage de {filteredCount} transaction(s) sur {totalCount} au total
      </div>
    </Card>
  );
};