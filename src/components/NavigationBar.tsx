import BarChart from '@mui/icons-material/BarChart';
import History from '@mui/icons-material/History';
import Home from '@mui/icons-material/Home';
import { BottomNavigation, BottomNavigationAction } from '@mui/material';
import { useState } from 'react';
import { Link } from 'react-router';

export default function NavigationBar() {
  const [currentPage, setCurrentPage] = useState(0);

  return (
    <BottomNavigation
      showLabels
      value={currentPage}
      onChange={(_, newValue) => {
        setCurrentPage(newValue);
      }}
      component="nav"
      sx={{
        '& .MuiBottomNavigationAction-label': {
          fontSize: '0.75rem',
          '&.Mui-selected': {
            fontSize: '0.75rem',
          },
        },
      }}>
      <BottomNavigationAction label="Главная" icon={<Home />} component={Link} to="/" />
      <BottomNavigationAction label="Транзакции" icon={<History />} component={Link} to="/transactions" />
      <BottomNavigationAction label="Статистика" icon={<BarChart />} component={Link} to="/statistics" />
    </BottomNavigation>
  );
}
