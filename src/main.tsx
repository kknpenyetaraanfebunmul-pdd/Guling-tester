import { pullContent } from '@/lib/cloud';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import { getInitialTheme, setTheme } from '@/lib/theme';

setTheme(getInitialTheme());
void pullContent().finally(() => {
createRoot(document.getElementById('root')!).render(<StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>);
});
