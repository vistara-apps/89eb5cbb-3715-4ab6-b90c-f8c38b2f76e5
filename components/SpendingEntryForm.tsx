'use client';

import { useState } from 'react';
import { Plus, DollarSign, Tag, Calendar, FileText } from 'lucide-react';
import { SPENDING_CATEGORIES, EMOTIONAL_TRIGGERS } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface SpendingEntryFormProps {
  onSubmit: (entry: {
    amount: number;
    category: string;
    notes?: string;
    emotionalTrigger?: string;
  }) => void;
  className?: string;
}

export function SpendingEntryForm({ onSubmit, className }: SpendingEntryFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    amount: '',
    category: '',
    notes: '',
    emotionalTrigger: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.amount || !formData.category) return;

    onSubmit({
      amount: parseFloat(formData.amount),
      category: formData.category,
      notes: formData.notes || undefined,
      emotionalTrigger: formData.emotionalTrigger || undefined,
    });

    // Reset form
    setFormData({
      amount: '',
      category: '',
      notes: '',
      emotionalTrigger: '',
    });
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          'w-full bg-primary text-white py-3 px-4 rounded-lg font-medium flex items-center justify-center space-x-2 hover:bg-blue-600 transition-colors duration-200',
          className
        )}
      >
        <Plus className="w-5 h-5" />
        <span>Add Spending Entry</span>
      </button>
    );
  }

  return (
    <div className={cn('bg-surface rounded-lg p-4 shadow-card border', className)}>
      <h3 className="text-base font-semibold text-text-primary mb-4">
        Add Spending Entry
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Amount */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">
            Amount
          </label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="number"
              step="0.01"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="0.00"
              required
            />
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">
            Category
          </label>
          <div className="relative">
            <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none"
              required
            >
              <option value="">Select category</option>
              {SPENDING_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Emotional Trigger */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">
            Emotional Trigger (Optional)
          </label>
          <select
            value={formData.emotionalTrigger}
            onChange={(e) => setFormData({ ...formData, emotionalTrigger: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none"
          >
            <option value="">None selected</option>
            {EMOTIONAL_TRIGGERS.map((trigger) => (
              <option key={trigger} value={trigger}>
                {trigger}
              </option>
            ))}
          </select>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">
            Notes (Optional)
          </label>
          <div className="relative">
            <FileText className="absolute left-3 top-3 w-4 h-4 text-text-secondary" />
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              rows={3}
              placeholder="What prompted this purchase?"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-3">
          <button
            type="submit"
            className="flex-1 bg-primary text-white py-2 px-4 rounded-md font-medium hover:bg-blue-600 transition-colors duration-200"
          >
            Add Entry
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="flex-1 bg-gray-100 text-text-primary py-2 px-4 rounded-md font-medium hover:bg-gray-200 transition-colors duration-200"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
