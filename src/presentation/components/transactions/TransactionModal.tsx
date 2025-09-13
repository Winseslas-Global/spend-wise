import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import Select, { StylesConfig } from 'react-select';
import { Transaction } from '../../../domain/entities/Transaction';
import { Button } from '../common/Button';
import { useAuth } from '../../../components/auth/AuthProvider';
import { useCategories } from '../../../application/hooks/useCategories';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Transaction, 'id'>) => Promise<void>;
  editingTransaction?: Transaction | null;
  calculateNewBalance: (amount: number) => number;
}

interface CategoryOption {
  value: number;
  label: string;
  color: string;
  type: 'income' | 'expense';
}

const categoryStyles: StylesConfig<CategoryOption, false> = {
  control: (styles) => ({ ...styles, backgroundColor: 'white', border: '1px solid #d1d5db', borderRadius: '0.5rem', padding: '2px', '&:hover': { borderColor: '#3b82f6' } }),
  option: (styles, { data, isFocused, isSelected }) => {
    return {
      ...styles,
      backgroundColor: isSelected ? data.color : isFocused ? '#f3f4f6' : undefined,
      color: isSelected ? 'white' : '#111827',
      ':active': {
        ...styles[':active'],
        backgroundColor: !isSelected ? data.color : undefined,
        opacity: 0.8,
      },
    };
  },
  singleValue: (styles, { data }) => ({
    ...styles,
    display: 'flex',
    alignItems: 'center',
    ':before': {
      content: '""',
      backgroundColor: data.color,
      borderRadius: '10px',
      display: 'inline-block',
      marginRight: 8,
      height: 10,
      width: 10,
    },
  }),
  input: (styles) => ({ ...styles, padding: '0.5rem' }),
  placeholder: (styles) => ({ ...styles, paddingLeft: '0.5rem' }),
};


export const TransactionModal: React.FC<TransactionModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  editingTransaction,
  calculateNewBalance
}) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { categories, loading: categoriesLoading, error: categoriesError } = useCategories();
  
  const categoryOptions: CategoryOption[] = useMemo(() => 
    categories.map(cat => ({
      value: cat.id,
      label: cat.name,
      color: cat.color,
      type: cat.type,
    })),
    [categories]
  );

  const [formData, setFormData] = useState({
    date: '',
    time: '',
    categoryId: null as number | null,
    recipient: '',
    phone: '',
    amount: '',
    fees: '0',
    reference: ''
  });

  const [loading, setLoading] = useState(false);

  const resetForm = useCallback(() => {
    const now = new Date();
    const date = now.toISOString().split('T')[0];
    const time = now.toTimeString().slice(0, 5);

    setFormData({
      date: date,
      time: time,
      categoryId: categoryOptions.length > 0 ? categoryOptions[0].value : null,
      recipient: '',
      phone: '',
      amount: '',
      fees: '0',
      reference: ''
    });
  }, [categoryOptions]);

  useEffect(() => {
    if (isOpen) {
      if (editingTransaction) {
        setFormData({
          date: editingTransaction.date,
          time: editingTransaction.time,
          categoryId: editingTransaction.categoryId,
          recipient: editingTransaction.recipient,
          phone: editingTransaction.phone,
          amount: Math.abs(editingTransaction.amount).toString(),
          fees: editingTransaction.fees.toString(),
          reference: editingTransaction.reference
        });
      } else {
        resetForm();
      }
    }
  }, [editingTransaction, isOpen, resetForm]);

  const handleCategoryChange = (option: CategoryOption | null) => {
    setFormData(prev => ({ ...prev, categoryId: option ? option.value : null }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.categoryId === null) {
        console.error(t('presentation.components.transactions.TransactionModal.categoryNotSelectedError'));
        return;
    }
    setLoading(true);

    try {
      const selectedCategory = categories.find(c => c.id === formData.categoryId);
      const amount = parseFloat(formData.amount) * (selectedCategory?.type === 'income' ? 1 : -1);
      
      const balance = editingTransaction 
        ? editingTransaction.balance 
        : calculateNewBalance(amount);

      if (!user) {
        console.error(t('presentation.components.transactions.TransactionModal.userNotAuthenticatedError'));
        return;
      }

      const datetime = new Date(`${formData.date}T${formData.time}`).toISOString();

      await onSubmit({
        datetime,
        date: formData.date,
        time: formData.time,
        recipient: formData.recipient,
        phone: formData.phone,
        amount,
        fees: parseFloat(formData.fees) || 0,
        balance,
        reference: formData.reference,
        categoryId: formData.categoryId,
        userId: user.id
      });

      onClose();
    } catch (error) {
      console.error(t('presentation.components.transactions.TransactionModal.submissionError'), error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const selectedOption = categoryOptions.find(opt => opt.value === formData.categoryId);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-md max-h-screen overflow-y-auto">
        <div className="p-6">
          <h2 className="text-xl font-bold mb-4">
            {editingTransaction ? t('presentation.components.transactions.TransactionModal.editTitle') : t('presentation.components.transactions.TransactionModal.newTitle')}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">{t('presentation.components.transactions.TransactionModal.dateLabel')} <span className="text-red-500">*</span></label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t('presentation.components.transactions.TransactionModal.timeLabel')} <span className="text-red-500">*</span></label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">{t('presentation.components.transactions.TransactionModal.typeLabel')}</label>
              <Select<CategoryOption>
                options={categoryOptions}
                value={selectedOption}
                onChange={handleCategoryChange}
                styles={categoryStyles}
                isLoading={categoriesLoading}
                isDisabled={categoriesLoading || !!categoriesError}
                placeholder={categoriesLoading ? t('presentation.components.transactions.TransactionModal.loadingType') : t('presentation.components.transactions.TransactionModal.selectType')}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">{t('presentation.components.transactions.TransactionModal.recipientLabel')} <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={formData.recipient}
                onChange={(e) => setFormData(prev => ({ ...prev, recipient: e.target.value }))}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">{t('presentation.components.transactions.TransactionModal.phoneLabel')}</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">{t('presentation.components.transactions.TransactionModal.amountLabel')} <span className="text-red-500">*</span></label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t('presentation.components.transactions.TransactionModal.feesLabel')}</label>
                <input
                  type="number"
                  value={formData.fees}
                  onChange={(e) => setFormData(prev => ({ ...prev, fees: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">{t('presentation.components.transactions.TransactionModal.referenceLabel')}</label>
              <input
                type="text"
                value={formData.reference}
                onChange={(e) => setFormData(prev => ({ ...prev, reference: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div className="flex gap-4 pt-4">
              <Button
                type="submit"
                disabled={loading || categoriesLoading}
                className="flex-1"
              >
                {loading ? t('presentation.components.transactions.TransactionModal.savingButton') : (editingTransaction ? t('presentation.components.transactions.TransactionModal.editButton') : t('presentation.components.transactions.TransactionModal.addButton'))}
              </Button>
              <Button
                type="button"
                onClick={onClose}
                variant="secondary"
                className="flex-1"
              >
                {t('presentation.components.transactions.TransactionModal.cancelButton')}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};