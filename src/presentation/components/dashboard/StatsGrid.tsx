import React from 'react';
import { useTranslation } from 'react-i18next';
import { TrendingUp, TrendingDown, DollarSign, Scale, Calendar } from 'lucide-react';
import { TransactionStats } from '../../../domain/entities/Transaction';
import { StatsCard } from './StatsCard';

interface StatsGridProps {
  stats: TransactionStats;
  formatCurrency: (amount: number) => string;
}

export const StatsGrid: React.FC<StatsGridProps> = ({ stats, formatCurrency }) => {
  const { t } = useTranslation();
  if (!stats) {
    return null; // Or a loading spinner
  }

  const difference = stats.totalIncome - stats.totalExpenses;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
      <StatsCard
        title={t('presentation.components.dashboard.StatsGrid.income')}
        value={formatCurrency(stats.totalIncome)}
        icon={TrendingUp}
        color="green"
      />
      <StatsCard
        title={t('presentation.components.dashboard.StatsGrid.expenses')}
        value={formatCurrency(stats.totalExpenses)}
        icon={TrendingDown}
        color="red"
      />
      <StatsCard
        title={t('presentation.components.dashboard.StatsGrid.difference')}
        value={formatCurrency(difference)}
        icon={Scale}
        color="purple"
      />
      <StatsCard
        title={t('presentation.components.dashboard.StatsGrid.balance')}
        value={formatCurrency(stats.currentBalance)}
        icon={DollarSign}
        color="blue"
      />
      <StatsCard
        title={t('presentation.components.dashboard.StatsGrid.totalFees')}
        value={formatCurrency(stats.totalFees)}
        icon={Calendar}
        color="orange"
      />
    </div>
  );
};