import { StrictMode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import 'lenis/dist/lenis.css';
import './styles/site.css';
import './styles/theme.css';
import './styles/overrides.css';
import { App } from './app/App';

const root = createRoot(document.getElementById('root')!);

flushSync(() => {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
