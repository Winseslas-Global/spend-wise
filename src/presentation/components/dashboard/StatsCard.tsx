import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';
import { Card } from '../common/Card';

interface StatsCardProps {
  title: string;
  value: string;
  icon: typeof LucideIcon;
  color: 'green' | 'red' | 'blue' | 'orange' | 'purple';
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon: Icon, color }) => {
  const colorClasses = {
    green: 'bg-green-50 text-green-600',
    red: 'bg-red-50 text-red-600',
    blue: 'bg-blue-50 text-blue-600',
    orange: 'bg-orange-50 text-orange-600',
    purple: 'bg-purple-50 text-purple-600'
  };

  const textColorClasses = {
    green: 'text-green-700',
    red: 'text-red-700',
    blue: 'text-blue-700',
    orange: 'text-orange-700',
    purple: 'text-purple-700'
  };

  return (
    <Card padding="md" className={colorClasses[color]}>
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-5 h-5" />
        <span className="text-sm font-medium">{title}</span>
      </div>
      <p className={`text-xl font-bold ${textColorClasses[color]}`}>
        {value}
      </p>
    </Card>
  );
};