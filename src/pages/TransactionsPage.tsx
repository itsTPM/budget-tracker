import { Typography } from '@mui/material';
import TransactionList from '@/components/Transaction/TransactionList';

export default function TransactionsPage() {
  return (
    <>
      <Typography variant="h5" component="h1">
        Транзакции
      </Typography>

      <TransactionList />
    </>
  );
}
