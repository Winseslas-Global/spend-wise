import React from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Eye, BarChart3 } from 'lucide-react';
import { ViewMode } from '../../../application/hooks/useViewMode';
import { Button } from '../common/Button';
// import { UserMenu } from '../../../components/layout/UserMenu';

interface SummaryProps {
  onNewTransaction: () => void;
  viewMode: ViewMode;
  onSwitchToList: () => void;
  onSwitchToCharts: () => void;
}

export const Summary: React.FC<SummaryProps> = ({
  onNewTransaction,
  viewMode,
  onSwitchToList,
  onSwitchToCharts
}) => {
  const { t } = useTranslation();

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
            {t('presentation.components.layout.Summary.list')}
          </Button>
          <Button
            onClick={onSwitchToCharts}
            variant={viewMode === 'charts' ? 'primary' : 'ghost'}
            icon={BarChart3}
            size="sm"
          >
            {t('presentation.components.layout.Summary.charts')}
          </Button>
        </div>
        
        <Button
          onClick={onNewTransaction}
          icon={Plus}
        >
          {t('presentation.components.layout.Summary.newTransaction')}
        </Button>
        
        {/* <UserMenu /> */}
      </div>
    </div>
  );
};