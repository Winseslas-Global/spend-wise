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
    setDateRange({ ...tempDateRange });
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