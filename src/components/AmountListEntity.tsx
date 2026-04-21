import { Avatar, Box, Typography } from '@mui/material';
import type { TransactionType } from '@/types';

interface Props {
  title: string;
  subtitle: string;
  amount: number;
  icon: React.ReactNode;
  color: string;
  type: TransactionType;
}

export default function AmountListEntity({ title, subtitle, amount, color, icon, type }: Props) {
  const amountSign = type === 'expense' ? '-' : '+';

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        alignItems: 'center',
      }}>
      <Avatar
        sx={{
          bgcolor: color,
        }}>
        {icon}
      </Avatar>

      <Box
        sx={{
          display: 'flex',
          gap: 2,
          alignItems: 'center',
          flex: 1,
          borderBottom: 1,
          borderColor: 'divider',
          py: 1,
        }}>
        <Box
          sx={{
            flex: 1,
          }}>
          <Typography>{title}</Typography>
          <Typography variant="caption" color="textSecondary">
            {subtitle}
          </Typography>
        </Box>

        <Typography variant="h6">
          {amountSign} {amount} ₽
        </Typography>
      </Box>
    </Box>
  );
}
