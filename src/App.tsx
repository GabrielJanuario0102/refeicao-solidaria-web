import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LayoutPrincipal } from './components/LayoutPrincipal';
import { AppRoutes } from './routes';
import { CicloDoacaoProvider } from './contexts/CicloDoacaoContext';
import { FluxoSolicitacoesProvider } from './contexts/FluxoSolicitacoesContext';

export default function App() {
  return <AuthProvider><CicloDoacaoProvider><FluxoSolicitacoesProvider>
    <BrowserRouter><LayoutPrincipal><AppRoutes /></LayoutPrincipal></BrowserRouter>
  </FluxoSolicitacoesProvider></CicloDoacaoProvider></AuthProvider>;
}
