'use client';

import { AvailabilityStatus } from '@/lib/types';
import { AlertCircle, Clock, Check } from 'lucide-react';

interface StockStatusProps {
  status: AvailabilityStatus;
  className?: string;
}

const STATUS_CONFIG = {
  'in-stock': {
    icon: Check,
    label: 'In Stock',
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-200',
  },
  'limited': {
    icon: AlertCircle,
    label: 'Limited Stock',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
  },
  'coming-soon': {
    icon: Clock,
    label: 'Coming Soon',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
  },
  'out-of-stock': {
    icon: AlertCircle,
    label: 'Out of Stock',
    color: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-200',
  },
};

export function StockStatus({ status, className = '' }: StockStatusProps) {
  const config = STATUS_CONFIG[status];
  const Icon = config.icon;

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg border ${config.bg} ${config.border} ${className}`}
    >
      <Icon className={`h-4 w-4 sm:h-5 sm:w-5 ${config.color}`} />
      <span className={`text-xs sm:text-sm font-medium ${config.color}`}>
        {config.label}
      </span>
    </div>
  );
}
