import { useTransactionStore } from '@/stores/useTransactionStore';
import type { Transaction } from '@/types';
import AmountListEntity from '../AmountListEntity';

export default function Transaction({ transaction }: { transaction: Transaction }) {
  const categories = useTransactionStore((state) => state.categories);

  const localisedDate = transaction.date.toLocaleString('ru-RU', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  });
  const category = categories.find((category) => category.id === transaction.category)!;

  return (
    <AmountListEntity
      title={transaction.title}
      subtitle={localisedDate}
      color={category.color}
      icon={<category.icon />}
      amount={transaction.amount}
      type={transaction.type}
    />
  );
}
