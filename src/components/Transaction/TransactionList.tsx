import { List, ListItem } from '@mui/material';
import Transaction from './Transaction';
import { useTransactionStore } from '@/stores/useTransactionStore';

export default function TransactionList({ limit = 'none' }: { limit?: number | 'none' }) {
  const transactions = useTransactionStore((state) => state.transactions);
  const endIndex = limit === 'none' ? undefined : limit;

  return (
    <List sx={{ p: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
      {transactions
        .sort((a, b) => b.date.getTime() - a.date.getTime())
        .slice(0, endIndex)
        .map((transaction) => (
          <ListItem key={transaction.id} sx={{ p: 0, display: 'block' }}>
            <Transaction transaction={transaction} />
          </ListItem>
        ))}
    </List>
  );
}
