import { GerenciarCadastrosAdmin } from '../components/GerenciarCadastrosAdmin';
import { GerenciarDenunciasAdmin } from '../components/GerenciarDenunciasAdmin';
import { RelatoriosAdmin } from '../components/RelatoriosAdmin';
import { PerfilConfiguracoes } from '../components/PerfilConfiguracoes';
import { EstadosInterface } from '../components/EstadosInterface';
import { PainelVoluntario } from '../components/PainelVoluntario';
import { ConsultarTransportes } from '../components/ConsultarTransportes';
import { GestaoColetaEntrega } from '../components/GestaoColetaEntrega';
import { HistoricoTransportes } from '../components/HistoricoTransportes';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { Home } from '../pages/Home';
import { Sobre } from '../pages/Sobre';
import { ComoFunciona } from '../pages/ComoFunciona';
import { Cadastro } from '../pages/Cadastro';
import { Login } from '../pages/Login';
import { PainelPerfil } from '../pages/PainelPerfil';
import { AcessoNegado } from '../pages/AcessoNegado';
import { AprovacaoPendente } from '../pages/AprovacaoPendente';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { RoleProtectedRoute } from '../components/RoleProtectedRoute';
import { caminhoPainel } from '../components/Sidebar';
import { useAuth, type TipoUsuario } from '../contexts/AuthContext';
import { FormularioDoacao } from '../components/FormularioDoacao';
import { GerenciarAnuncios } from '../components/GerenciarAnuncios';
import { PainelLayout } from '../components/PainelLayout';
import { FeedDoacoes } from '../components/FeedDoacoes';
import { MinhasSolicitacoes } from '../components/MinhasSolicitacoes';
import { SolicitacoesRecebidas } from '../components/SolicitacoesRecebidas';
import { ConfirmarRecebimento } from '../components/ConfirmarRecebimento';

function IrParaMeuPainel() {
  const { usuario } = useAuth();
  if (!usuario) return <Navigate to="/login" replace />;
  return <Navigate to={caminhoPainel[usuario.tipo]} replace />;
}
const perfis: { tipo: TipoUsuario; caminho: string }[] = [
  { tipo: 'DOADOR', caminho: 'doador' }, { tipo: 'INSTITUICAO', caminho: 'instituicao' },
  { tipo: 'VOLUNTARIO', caminho: 'voluntario' }, { tipo: 'ADMIN', caminho: 'admin' },
];
export function AppRoutes() {
  return <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/sobre" element={<Sobre />} />
    <Route path="/como-funciona" element={<ComoFunciona />} />
    <Route path="/cadastro" element={<Cadastro />} />
    <Route path="/login" element={<Login />} />
    <Route path="/area-demo" element={<IrParaMeuPainel />} />
    <Route path="/painel" element={<ProtectedRoute><IrParaMeuPainel /></ProtectedRoute>} />
    {perfis.map(({ tipo, caminho }) => <Route key={tipo} path={`/painel/${caminho}`}
      element={<RoleProtectedRoute tiposPermitidos={[tipo]}>{tipo === 'VOLUNTARIO' ? <PainelLayout><PainelVoluntario /></PainelLayout> : <PainelPerfil tipo={tipo} />}</RoleProtectedRoute>} />)}
    <Route path="/painel/doador/publicar" element={<RoleProtectedRoute tiposPermitidos={['DOADOR']}>
      <PainelLayout><FormularioDoacao /></PainelLayout></RoleProtectedRoute>} />
    <Route path="/painel/doador/anuncios" element={<RoleProtectedRoute tiposPermitidos={['DOADOR']}>
      <PainelLayout><GerenciarAnuncios /></PainelLayout></RoleProtectedRoute>} />
    <Route path="/painel/doador/solicitacoes" element={<RoleProtectedRoute tiposPermitidos={['DOADOR']}>
      <PainelLayout><SolicitacoesRecebidas /></PainelLayout></RoleProtectedRoute>} />
    <Route path="/painel/instituicao/doacoes" element={<RoleProtectedRoute tiposPermitidos={['INSTITUICAO']}>
      <PainelLayout><FeedDoacoes /></PainelLayout></RoleProtectedRoute>} />
    <Route path="/painel/instituicao/solicitacoes" element={<RoleProtectedRoute tiposPermitidos={['INSTITUICAO']}>
      <PainelLayout><MinhasSolicitacoes /></PainelLayout></RoleProtectedRoute>} />
    <Route path="/painel/instituicao/recebimento" element={<RoleProtectedRoute tiposPermitidos={['INSTITUICAO']}>
      <PainelLayout><ConfirmarRecebimento /></PainelLayout></RoleProtectedRoute>} />
    <Route path="/painel/voluntario/transportes" element={<RoleProtectedRoute tiposPermitidos={['VOLUNTARIO']}><PainelLayout><ConsultarTransportes /></PainelLayout></RoleProtectedRoute>} />
    <Route path="/painel/voluntario/coletas" element={<RoleProtectedRoute tiposPermitidos={['VOLUNTARIO']}><PainelLayout><GestaoColetaEntrega /></PainelLayout></RoleProtectedRoute>} />
    <Route path="/painel/voluntario/historico" element={<RoleProtectedRoute tiposPermitidos={['VOLUNTARIO']}><PainelLayout><HistoricoTransportes /></PainelLayout></RoleProtectedRoute>} />
    <Route path="/painel/admin/cadastros" element={<RoleProtectedRoute tiposPermitidos={['ADMIN']}><PainelLayout><GerenciarCadastrosAdmin /></PainelLayout></RoleProtectedRoute>} />
    <Route path="/painel/admin/denuncias" element={<RoleProtectedRoute tiposPermitidos={['ADMIN']}><PainelLayout><GerenciarDenunciasAdmin /></PainelLayout></RoleProtectedRoute>} />
    <Route path="/painel/admin/relatorios" element={<RoleProtectedRoute tiposPermitidos={['ADMIN']}><PainelLayout><RelatoriosAdmin /></PainelLayout></RoleProtectedRoute>} />
    <Route path="/painel/perfil" element={<ProtectedRoute><PainelLayout><PerfilConfiguracoes /></PainelLayout></ProtectedRoute>} />
    <Route path="/painel/estados" element={<ProtectedRoute><PainelLayout><EstadosInterface /></PainelLayout></ProtectedRoute>} />
    <Route path="/acesso-negado" element={<ProtectedRoute><AcessoNegado /></ProtectedRoute>} />
    <Route path="/aprovacao-pendente" element={<ProtectedRoute><AprovacaoPendente /></ProtectedRoute>} />
    <Route path="*" element={<section className="container section narrow"><h1>Página não encontrada</h1>
      <p>O endereço solicitado não existe.</p><Link to="/">Voltar ao início</Link></section>} />
  </Routes>;
}
