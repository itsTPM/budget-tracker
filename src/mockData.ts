import DirectionsCar from '@mui/icons-material/DirectionsCar';
import LocalHospital from '@mui/icons-material/LocalHospital';
import ShoppingCart from '@mui/icons-material/ShoppingCart';
import SportsEsports from '@mui/icons-material/SportsEsports';
import Work from '@mui/icons-material/Work';
import Home from '@mui/icons-material/Home';
import type { Category, Transaction } from './types';

export const MOCK_CATEGORIES: Category[] = [
  {
    id: 'food',
    name: 'Продукты',
    icon: ShoppingCart,
    color: '#FF7043',
    type: 'expense',
  },
  {
    id: 'transport',
    name: 'Транспорт',
    icon: DirectionsCar,
    color: '#42A5F5',
    type: 'expense',
  },
  {
    id: 'housing',
    name: 'Жильё',
    icon: Home,
    color: '#AB47BC',
    type: 'expense',
  },
  {
    id: 'health',
    name: 'Здоровье',
    icon: LocalHospital,
    color: '#EF5350',
    type: 'expense',
  },
  {
    id: 'entertainment',
    name: 'Развлечения',
    icon: SportsEsports,
    color: '#FFCA28',
    type: 'expense',
  },
  {
    id: 'salary',
    name: 'Зарплата',
    icon: Work,
    color: '#66BB6A',
    type: 'income',
  },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  // 14 апреля
  {
    id: 1,
    date: new Date('2026-04-14T09:23:00'),
    amount: 2340,
    type: 'expense',
    title: 'Продукты',
    category: 'food',
  },
  {
    id: 2,
    date: new Date('2026-04-14T08:45:00'),
    amount: 500,
    type: 'expense',
    title: 'Транспортная карта',
    category: 'transport',
  },
  {
    id: 3,
    date: new Date('2026-04-14T18:00:00'),
    amount: 65000,
    type: 'income',
    title: 'Зарплата',
    category: 'salary',
  },

  // 15 апреля
  {
    id: 4,
    date: new Date('2026-04-15T11:30:00'),
    amount: 1200,
    type: 'expense',
    title: 'Аптека',
    category: 'health',
  },
  {
    id: 5,
    date: new Date('2026-04-15T19:15:00'),
    amount: 450,
    type: 'expense',
    title: 'Такси',
    category: 'transport',
  },
  {
    id: 6,
    date: new Date('2026-04-15T14:20:00'),
    amount: 1200,
    type: 'expense',
    title: 'Доставка еды',
    category: 'food',
  },
  {
    id: 7,
    date: new Date('2026-04-15T21:47:00'),
    amount: 800,
    type: 'expense',
    title: 'Продукты',
    category: 'food',
  },
  {
    id: 8,
    date: new Date('2026-04-15T10:00:00'),
    amount: 20000,
    type: 'income',
    title: 'Фриланс',
    category: 'salary',
  },

  // 16 апреля
  {
    id: 9,
    date: new Date('2026-04-16T12:00:00'),
    amount: 32000,
    type: 'expense',
    title: 'Аренда квартиры',
    category: 'housing',
  },
  {
    id: 10,
    date: new Date('2026-04-16T08:30:00'),
    amount: 150,
    type: 'expense',
    title: 'Автобус',
    category: 'transport',
  },
  {
    id: 11,
    date: new Date('2026-04-16T19:40:00'),
    amount: 1890,
    type: 'expense',
    title: 'Цветы на подоконник',
    category: 'housing',
  },
  {
    id: 12,
    date: new Date('2026-04-16T17:55:00'),
    amount: 2500,
    type: 'expense',
    title: 'Steam',
    category: 'entertainment',
  },
];
