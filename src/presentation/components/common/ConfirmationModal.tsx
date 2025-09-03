import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from './Button';
import { Card } from './Card';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
}) => {
  const { t } = useTranslation();

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <Card className="w-full max-w-md p-6">
        <h2 className="text-lg font-bold">{title}</h2>
        <p className="mt-4">{message}</p>
        <div className="mt-6 flex justify-end gap-4">
          <Button onClick={onClose} variant="secondary">
            {t('cancel')}
          </Button>
          <Button onClick={onConfirm} variant="danger">
            {t('confirm')}
          </Button>
        </div>
      </Card>
    </div>
  );
};
