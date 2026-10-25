import { BrowserRouter, Route, Routes } from 'react-router';
import { SiteLayout } from '../layouts/SiteLayout';
import { NotFound } from '../pages/NotFound';
import { pages } from './routes';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          {pages.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
