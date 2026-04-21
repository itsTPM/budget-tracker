import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route } from 'react-router';
import { Routes } from 'react-router';
import App from './App.tsx';
import './main.css';
import HomePage from './pages/HomePage.tsx';
import TransactionsPage from './pages/TransactionsPage.tsx';
import StatisticsPage from './pages/StatisticsPage.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route index element={<HomePage />} />
          <Route path="/transactions" element={<TransactionsPage />} />
          <Route path="/statistics" element={<StatisticsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
