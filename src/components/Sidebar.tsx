import { NavLink } from 'react-router-dom';
import { useAuth, type TipoUsuario } from '../contexts/AuthContext';

export const caminhoPainel: Record<TipoUsuario, string> = {
  DOADOR: '/painel/doador', INSTITUICAO: '/painel/instituicao',
  VOLUNTARIO: '/painel/voluntario', ADMIN: '/painel/admin',
};
export function Sidebar() {
  const { usuario } = useAuth();
  if (!usuario) return null;
  return <aside className="painel-sidebar" aria-label="Menu do painel">
    <p className="painel-sidebar-titulo">Minha área</p><nav className="painel-menu">
      <NavLink to={caminhoPainel[usuario.tipo]} end>Visão geral</NavLink>
      {usuario.tipo === 'DOADOR' && <><NavLink to="/painel/doador/publicar">Publicar doação</NavLink>
        <NavLink to="/painel/doador/anuncios">Meus anúncios</NavLink>
        <NavLink to="/painel/doador/solicitacoes">Solicitações recebidas</NavLink></>}
      {usuario.tipo === 'INSTITUICAO' && <><NavLink to="/painel/instituicao/doacoes">Buscar doações</NavLink>
        <NavLink to="/painel/instituicao/solicitacoes">Minhas solicitações</NavLink>
        <NavLink to="/painel/instituicao/recebimento">Confirmar recebimento</NavLink></>}
      {usuario.tipo === 'VOLUNTARIO' && <><NavLink to="/painel/voluntario/transportes">Transportes disponíveis</NavLink><NavLink to="/painel/voluntario/coletas">Coletas e entregas</NavLink><NavLink to="/painel/voluntario/historico">Histórico</NavLink></>}
      {usuario.tipo === 'ADMIN' && <><NavLink to="/painel/admin/cadastros">Cadastros</NavLink><NavLink to="/painel/admin/denuncias">Denúncias</NavLink><NavLink to="/painel/admin/relatorios">Relatórios</NavLink></>}
      <NavLink to="/painel/perfil">Meu perfil</NavLink><NavLink to="/painel/estados">Estados da interface</NavLink>
      <NavLink to="/">Página inicial</NavLink>
    </nav></aside>;
}
