import React, { useState, useEffect } from 'react';
import { Transaction, TransactionType } from '../../../domain/entities/Transaction';
import { Button } from '../common/Button';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Transaction, 'id'>) => Promise<void>;
  editingTransaction?: Transaction | null;
  calculateNewBalance: (amount: number) => number;
}

const transactionTypes: TransactionType[] = [
  'Débit', 'Crédit', 'Encaisser', 'Retrait', 'Forfait', 'Utilisateur MoMo'
];

export const TransactionModal: React.FC<TransactionModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  editingTransaction,
  calculateNewBalance
}) => {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    type: 'Débit' as TransactionType,
    recipient: '',
    phone: '',
    amount: '',
    fees: '0',
    reference: ''
  });

  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    const now = new Date();
    // Format date to YYYY-MM-DD
    const date = now.toISOString().split('T')[0];
    // Format time to HH:MM
    const time = now.toTimeString().slice(0, 5);

    setFormData({
      date: date,
      time: time,
      type: 'Débit',
      recipient: '',
      phone: '',
      amount: '',
      fees: '0',
      reference: ''
    });
  };

  useEffect(() => {
    if (isOpen) {
      if (editingTransaction) {
        setFormData({
          date: editingTransaction.date,
          time: editingTransaction.time,
          type: editingTransaction.type,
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
  }, [editingTransaction, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const amount = parseFloat(formData.amount) * 
        (formData.type === 'Encaisser' || formData.type === 'Crédit' ? 1 : -1);
      
      const balance = editingTransaction 
        ? editingTransaction.balance 
        : calculateNewBalance(amount);

      await onSubmit({
        date: formData.date,
        time: formData.time,
        type: formData.type,
        recipient: formData.recipient,
        phone: formData.phone,
        amount,
        fees: parseFloat(formData.fees) || 0,
        balance,
        reference: formData.reference
      });

      onClose();
    } catch (error) {
      console.error('Erreur lors de la soumission:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-md max-h-screen overflow-y-auto">
        <div className="p-6">
          <h2 className="text-xl font-bold mb-4">
            {editingTransaction ? 'Modifier la Transaction' : 'Nouvelle Transaction'}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Heure</label>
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
              <label className="block text-sm font-medium mb-1">Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value as TransactionType }))}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {transactionTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Destinataire</label>
              <input
                type="text"
                value={formData.recipient}
                onChange={(e) => setFormData(prev => ({ ...prev, recipient: e.target.value }))}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Téléphone/ID</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Montant (FCFA)</label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Frais (FCFA)</label>
                <input
                  type="number"
                  value={formData.fees}
                  onChange={(e) => setFormData(prev => ({ ...prev, fees: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Référence</label>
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
                disabled={loading}
                className="flex-1"
              >
                {loading ? 'Enregistrement...' : (editingTransaction ? 'Modifier' : 'Ajouter')}
              </Button>
              <Button
                type="button"
                onClick={onClose}
                variant="secondary"
                className="flex-1"
              >
                Annuler
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};