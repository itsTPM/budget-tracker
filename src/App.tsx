import { useState } from 'react';
import { Outlet } from 'react-router';
import { Box, Container, Fab, Paper } from '@mui/material';
import Add from '@mui/icons-material/Add';
import NavigationBar from './components/NavigationBar';
import NewTransactionDialog from './components/NewTransactionDialog';
import type { TransactionFormData } from './types';
import { useTransactionStore } from './stores/useTransactionStore';

export default function App() {
  const [isDialogOpen, setDialogOpen] = useState(false);
  const addTransaction = useTransactionStore((state) => state.addTransaction);
  const categories = useTransactionStore((state) => state.categories);

  function toggleDialogOpen() {
    setDialogOpen(!isDialogOpen);
  }

  function onDialogSubmit(data: TransactionFormData) {
    const category = categories.find((category) => category.id === data.category)!;

    addTransaction({
      title: data.title,
      amount: data.amount,
      category: data.category,
      type: category.type,
      date: new Date(),
    });
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <Container
        component="main"
        sx={{ flex: 1, p: 2, display: 'flex', flexDirection: 'column', gap: 2, pb: 10 }}
        maxWidth="xs">
        <Outlet />
      </Container>

      <Container
        maxWidth="xs"
        sx={{
          position: 'fixed',
          bottom: 72,
          display: 'flex',
          justifyContent: 'end',
          left: '50%',
          right: '50%',
          transform: 'translateX(-50%)',
        }}>
        <Fab color="primary" aria-label="Новая транзакция" onClick={toggleDialogOpen}>
          <Add />
        </Fab>
      </Container>

      <NewTransactionDialog open={isDialogOpen} onClose={toggleDialogOpen} onSubmit={onDialogSubmit} />

      <Paper
        elevation={3}
        square
        sx={{
          position: 'sticky',
          bottom: 0,
          left: 0,
          right: 0,
        }}>
        <Container maxWidth="xs">
          <NavigationBar />
        </Container>
      </Paper>
    </Box>
  );
}
