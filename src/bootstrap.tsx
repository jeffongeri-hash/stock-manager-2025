import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.tsx';
import './index.css';
import './design/system.css';
import './styles/liquid-background.css';
import './styles/motion.css';
import { ThemeProvider } from './components/ThemeProvider';

export function mountApp() {
  createRoot(document.getElementById('root')!).render(
    <HelmetProvider>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} storageKey="profit-pathfinder-theme">
        <App />
      </ThemeProvider>
    </HelmetProvider>,
  );
}
