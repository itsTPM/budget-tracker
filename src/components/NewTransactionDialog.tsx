import { Dialog, DialogTitle, DialogContent, Stack, TextField, DialogActions, Button, MenuItem } from '@mui/material';
import { useTransactionStore } from '@/stores/useTransactionStore';
import type { TransactionFormData } from '@/types';

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: TransactionFormData) => void;
}

export default function NewTransactionDialog({ open, onClose, onSubmit }: Props) {
  const categories = useTransactionStore((state) => state.categories);

  function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    onSubmit({
      title: formData.get('title') as string,
      category: formData.get('category') as string,
      amount: Number(formData.get('amount') as string),
    });
    onClose();
  }

  return (
    <Dialog
      open={open}
      fullWidth
      maxWidth="xs"
      slotProps={{ paper: { component: 'form', onSubmit: handleSubmit } }}
      onClose={onClose}>
      <DialogTitle>Новая транзакция</DialogTitle>

      <DialogContent>
        <Stack spacing={1} sx={{ mt: 1 }}>
          <TextField name="title" label="Название" required fullWidth autoFocus />
          <TextField name="category" label="Категория" required select fullWidth defaultValue="">
            {categories.map((category) => (
              <MenuItem value={category.id}>{category.name}</MenuItem>
            ))}
          </TextField>
          <TextField
            name="amount"
            label="Сумма"
            type="number"
            required
            fullWidth
            slotProps={{ htmlInput: { min: 0 } }}
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Отмена</Button>
        <Button variant="contained" type="submit">
          Добавить
        </Button>
      </DialogActions>
    </Dialog>
  );
}
