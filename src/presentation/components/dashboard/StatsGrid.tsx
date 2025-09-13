import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Calendar } from 'lucide-react';
import { TransactionStats } from '../../../domain/entities/Transaction';
import { StatsCard } from './StatsCard';

interface StatsGridProps {
  stats: TransactionStats;
  formatCurrency: (amount: number) => string;
}

export const StatsGrid: React.FC<StatsGridProps> = ({ stats, formatCurrency }) => {
  if (!stats) {
    return null; // Or a loading spinner
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <StatsCard
        title="Revenus"
        value={formatCurrency(stats.totalIncome)}
        icon={TrendingUp}
        color="green"
      />
      <StatsCard
        title="Dépenses"
        value={formatCurrency(stats.totalExpenses)}
        icon={TrendingDown}
        color="red"
      />
      <StatsCard
        title="Solde"
        value={formatCurrency(stats.currentBalance)}
        icon={DollarSign}
        color="blue"
      />
      <StatsCard
        title="Frais Total"
        value={formatCurrency(stats.totalFees)}
        icon={Calendar}
        color="orange"
      />
    </div>
  );
};