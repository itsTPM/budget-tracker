import StatisticsCategoryList from '@/components/Statistics/StatisticsCategoryList';
import { Typography } from '@mui/material';

export default function StatisticsPage() {
  return (
    <>
      <Typography variant="h5" component="h1">
        Статистика
      </Typography>

      <StatisticsCategoryList />
    </>
  );
}
