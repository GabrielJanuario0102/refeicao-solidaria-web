import type { TipoUsuario } from '../contexts/AuthContext';
import { useAuth } from '../contexts/AuthContext';
import { PainelLayout } from '../components/PainelLayout';
import { Link } from 'react-router-dom';
const textos: Record<TipoUsuario, { titulo: string; descricao: string; proximaEtapa: string }> = {
 DOADOR: { titulo: 'Painel do doador', descricao: 'Publique alimentos e acompanhe as solicitações recebidas.', proximaEtapa: 'Ofertas e pedidos são demonstrativos, gravados neste navegador.' },
 INSTITUICAO: { titulo: 'Painel da instituição', descricao: 'Consulte as ofertas disponíveis e acompanhe suas solicitações.', proximaEtapa: 'Veja as doações e solicite as quantidades necessárias.' },
 VOLUNTARIO: { titulo: 'Painel do voluntário', descricao: 'Aqui serão organizadas as coletas e as entregas de alimentos.', proximaEtapa: 'O acompanhamento de transporte está previsto para a Sprint 6.' },
 ADMIN: { titulo: 'Painel administrativo', descricao: 'Aqui ficarão os controles de usuários e o acompanhamento da plataforma.', proximaEtapa: 'Consulte cadastros, denúncias e relatórios usando dados demonstrativos do navegador.' },
};
export function PainelPerfil({ tipo }: { tipo: TipoUsuario }) {
 const { usuario } = useAuth();const conteudo = textos[tipo];
 return <PainelLayout><p className="eyebrow">Refeição Solidária · Área demonstrativa</p>
   <h1>{conteudo.titulo}</h1><p>Olá, <strong>{usuario?.nome}</strong>!</p><p>{conteudo.descricao}</p>
   {tipo === 'DOADOR' && <p className="doacoes-acoes"><Link to="/painel/doador/publicar" className="button button-primary">Publicar doação</Link>
     <Link to="/painel/doador/anuncios" className="button button-secondary">Meus anúncios</Link>
     <Link to="/painel/doador/solicitacoes" className="button button-secondary">Solicitações recebidas</Link></p>}
   {tipo === 'INSTITUICAO' && <p className="doacoes-acoes"><Link to="/painel/instituicao/doacoes" className="button button-primary">Buscar doações</Link>
     <Link to="/painel/instituicao/solicitacoes" className="button button-secondary">Minhas solicitações</Link>
     <Link to="/painel/instituicao/recebimento" className="button button-secondary">Confirmar recebimento</Link></p>}
   {tipo === 'ADMIN' && <p className="doacoes-acoes"><Link className="button button-primary" to="/painel/admin/cadastros">Cadastros</Link><Link className="button button-secondary" to="/painel/admin/denuncias">Denúncias</Link><Link className="button button-secondary" to="/painel/admin/relatorios">Relatórios</Link></p>}
   <div className="painel-aviso"><strong>Modo demonstrativo</strong><p>{conteudo.proximaEtapa}</p>
   <p>A sessão e os pedidos são locais; este painel não usa autenticação nem pedidos da API.</p></div>
 </PainelLayout>;
}
