import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LayoutPrincipal } from './components/LayoutPrincipal';
import { AppRoutes } from './routes';
import { CicloDoacaoProvider } from './contexts/CicloDoacaoContext';
import { FluxoSolicitacoesProvider } from './contexts/FluxoSolicitacoesContext';
import { TransporteProvider } from './contexts/TransporteContext';
import './styles/sprint6.css';

export default function App() {
  return <AuthProvider><CicloDoacaoProvider><FluxoSolicitacoesProvider><TransporteProvider>
    <BrowserRouter><LayoutPrincipal><AppRoutes /></LayoutPrincipal></BrowserRouter>
  </TransporteProvider></FluxoSolicitacoesProvider></CicloDoacaoProvider></AuthProvider>;
}
