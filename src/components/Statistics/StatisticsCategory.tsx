import type { Category, Transaction } from '@/types';
import AmountListEntity from '../AmountListEntity';

interface PropsCategory extends Category {
  transactions: Transaction[];
  amount: number;
}

export default function StatisticsCategory({ category }: { category: PropsCategory }) {
  return (
    <AmountListEntity
      title={category.name}
      subtitle={`${category.transactions.length} транзакций`}
      amount={category.amount}
      icon={<category.icon />}
      color={category.color}
      type={category.type}
    />
  );
}
