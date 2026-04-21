import type { SvgIconProps } from '@mui/material';
import type { ComponentType } from 'react';

export type TransactionType = 'expense' | 'income';

export interface Transaction {
  id: number;
  date: Date;
  amount: number;
  type: TransactionType;
  title: string;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  icon: ComponentType<SvgIconProps>;
  color: string;
  type: TransactionType;
}

export interface TransactionFormData {
  title: string;
  category: string;
  amount: number;
}
