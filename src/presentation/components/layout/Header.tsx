import React from 'react';
import { Plus, Eye, BarChart3 } from 'lucide-react';
import { ViewMode } from '../../../application/hooks/useViewMode';
import { Button } from '../common/Button';
import { UserMenu } from '../../../components/layout/UserMenu';

interface HeaderProps {
  onNewTransaction: () => void;
  viewMode: ViewMode;
  onSwitchToList: () => void;
  onSwitchToCharts: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onNewTransaction,
  viewMode,
  onSwitchToList,
  onSwitchToCharts
}) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
      <div className="flex items-center gap-4">
        <h1 className="text-3xl font-bold text-gray-800">SpendWise</h1>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-3 items-center">
        <div className="flex gap-2">
          <Button
            onClick={onSwitchToList}
            variant={viewMode === 'list' ? 'primary' : 'ghost'}
            icon={Eye}
            size="sm"
          >
            Liste
          </Button>
          <Button
            onClick={onSwitchToCharts}
            variant={viewMode === 'charts' ? 'primary' : 'ghost'}
            icon={BarChart3}
            size="sm"
          >
            Graphiques
          </Button>
        </div>
        
        <Button
          onClick={onNewTransaction}
          icon={Plus}
        >
          Nouvelle Transaction
        </Button>
        
        <UserMenu />
      </div>
    </div>
  );
};