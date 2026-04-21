import { useTransactionStore } from '@/stores/useTransactionStore';
import { List, ListItem } from '@mui/material';
import StatisticsCategory from './StatisticsCategory';

export default function StatisticsCategoryList({ limit = 'none' }: { limit?: number | 'none' }) {
  const endIndex = limit === 'none' ? undefined : limit;

  const categories = useTransactionStore((state) => state.categories);
  const transactions = useTransactionStore((state) => state.transactions);

  const statisticsCategories = categories.map((category) => {
    const categoryTransactions = transactions.filter((transaction) => transaction.category === category.id);

    return {
      ...category,
      transactions: categoryTransactions,
      amount: categoryTransactions.reduce((acc, curr) => acc + curr.amount, 0),
    };
  });

  return (
    <List sx={{ p: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
      {statisticsCategories
        .sort((a, b) => b.amount - a.amount)
        .slice(0, endIndex)
        .map((category) => (
          <ListItem key={category.id} sx={{ p: 0, display: 'block' }}>
            <StatisticsCategory category={category} />
          </ListItem>
        ))}
    </List>
  );
}
