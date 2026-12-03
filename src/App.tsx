import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LayoutPrincipal } from './components/LayoutPrincipal';
import { AppRoutes } from './routes';
import { CicloDoacaoProvider } from './contexts/CicloDoacaoContext';
import { FluxoSolicitacoesProvider } from './contexts/FluxoSolicitacoesContext';
import { TransporteProvider } from './contexts/TransporteContext';
import { AdminDemoProvider } from './contexts/AdminDemoContext';
import './styles/sprint6.css';

export default function App() {
  return <AuthProvider><CicloDoacaoProvider><FluxoSolicitacoesProvider><TransporteProvider><AdminDemoProvider>
    <BrowserRouter><LayoutPrincipal><AppRoutes /></LayoutPrincipal></BrowserRouter>
  </AdminDemoProvider></TransporteProvider></FluxoSolicitacoesProvider></CicloDoacaoProvider></AuthProvider>;
}
