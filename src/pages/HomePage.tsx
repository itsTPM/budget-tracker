import { Card, Typography, LinearProgress, Stack, type LinearProgressProps } from '@mui/material';
import TransactionList from '@/components/Transaction/TransactionList';
import { useTransactionStore } from '@/stores/useTransactionStore';
import type { Transaction } from '@/types';

export default function HomePage() {
  function getTransactionsTotalAmount(transactions: Transaction[]) {
    return transactions.reduce((acc, transaction) => acc + transaction.amount, 0);
  }

  const transactions = useTransactionStore((state) => state.transactions);

  const totalExpenses = getTransactionsTotalAmount(
    transactions.filter((transaction) => transaction.type === 'expense')
  );
  const totalIncomes = getTransactionsTotalAmount(transactions.filter((transaction) => transaction.type === 'income'));
  const percent = totalIncomes === 0 ? 0 : Math.round((totalExpenses / totalIncomes) * 100);
  const progressBarColor: LinearProgressProps['color'] = percent >= 80 ? 'warning' : 'primary';

  return (
    <>
      <Typography variant="h5" component="h1">
        Главная
      </Typography>

      <Card sx={{ p: 2 }}>
        <Typography variant="subtitle2" color="text.secondary" component="h2">
          Расходы за месяц
        </Typography>
        <Typography variant="h3" component="p">
          {totalExpenses} ₽
        </Typography>
        <Typography variant="body1" color="text.secondary">
          из {totalIncomes} ₽
        </Typography>
        <LinearProgress variant="determinate" value={Math.min(percent, 100)} sx={{ mt: 2 }} color={progressBarColor} />
      </Card>

      <Stack spacing={1}>
        <Typography variant="h6" component="h2">
          Последние транзакции
        </Typography>

        <TransactionList limit={3} />
      </Stack>
    </>
  );
}
