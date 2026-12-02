import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTransportes } from '../contexts/TransporteContext';
export function PainelVoluntario(){
 const {usuario}=useAuth(); const {transportes}=useTransportes();
 const livres=transportes.filter(t=>t.status==='AGUARDANDO_RETIRADA').length;
 const ativos=transportes.filter(t=>t.voluntarioEmail===usuario?.email.toLowerCase()&&['ASSUMIDO','EM_TRANSITO'].includes(t.status)).length;
 const feitos=transportes.filter(t=>t.voluntarioEmail===usuario?.email.toLowerCase()&&t.status==='ENTREGUE').length;
 return <section className="s6-conteudo"><h1>Painel do voluntário</h1><p>Acompanhe os transportes disponíveis e as entregas em andamento.</p>
 <div className="s6-grid"><article><strong>{livres}</strong><span>Disponíveis</span></article><article><strong>{ativos}</strong><span>Em andamento</span></article><article><strong>{feitos}</strong><span>Entregues</span></article></div>
 <div className="s6-acoes"><Link to="/painel/voluntario/transportes">Consultar transportes</Link><Link to="/painel/voluntario/coletas">Coletas e entregas</Link><Link to="/painel/voluntario/historico">Histórico</Link></div>
 <p className="s6-nota">Os transportes são demonstrativos e ficam salvos neste navegador.</p></section>;
}
