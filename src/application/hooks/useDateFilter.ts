import { useState } from 'react';
import { DateRange } from '../../domain/entities/Transaction';

export const useDateFilter = () => {
  const [dateRange, setDateRange] = useState<DateRange>({
    startDate: '',
    endDate: '',
    period: 'all'
  });

  const [tempDateRange, setTempDateRange] = useState<DateRange>({
    startDate: '',
    endDate: '',
    period: 'all'
  });

  const handlePeriodChange = (period: DateRange['period']) => {
    setTempDateRange(prev => ({
      ...prev,
      period,
      startDate: period !== 'custom' ? '' : prev.startDate,
      endDate: period !== 'custom' ? '' : prev.endDate
    }));
  };

  const applyFilter = () => {
    let finalDateRange = { ...tempDateRange };

    if (tempDateRange.period !== 'custom' && tempDateRange.period !== 'all') {
      const endDate = new Date();
      const startDate = new Date();

      switch (tempDateRange.period) {
        case 'today':
          break;
        case 'yesterday':
          startDate.setDate(startDate.getDate() - 1);
          endDate.setDate(endDate.getDate() - 1);
          break;
        case 'week': // Corresponds to '7 derniers jours'
          startDate.setDate(startDate.getDate() - 6);
          break;
        case 'month': // Corresponds to '30 derniers jours'
          startDate.setDate(startDate.getDate() - 29);
          break;
        case 'last90days':
          startDate.setDate(startDate.getDate() - 89);
          break;
        default:
          break;
      }

      finalDateRange = {
        ...finalDateRange,
        startDate: startDate.toISOString().split('T')[0],
        endDate: endDate.toISOString().split('T')[0],
      };
    }

    setDateRange(finalDateRange);
  };

  const resetFilter = () => {
    const resetValues: DateRange = { startDate: '', endDate: '', period: 'all' };
    setTempDateRange(resetValues);
    setDateRange(resetValues);
  };

  return {
    dateRange,
    tempDateRange,
    setTempDateRange,
    handlePeriodChange,
    applyFilter,
    resetFilter
  };
};