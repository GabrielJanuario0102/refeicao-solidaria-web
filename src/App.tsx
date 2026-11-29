import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LayoutPrincipal } from './components/LayoutPrincipal';
import { AppRoutes } from './routes';
import { CicloDoacaoProvider } from './contexts/CicloDoacaoContext';

export default function App() {
  return (
    <AuthProvider>
      <CicloDoacaoProvider>
      <BrowserRouter>
        <LayoutPrincipal>
          <AppRoutes />
        </LayoutPrincipal>
      </BrowserRouter>
      </CicloDoacaoProvider>
    </AuthProvider>
  );
}
