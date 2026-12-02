import { useAuth } from '../contexts/AuthContext';
import { useTransportes } from '../contexts/TransporteContext';
export function HistoricoTransportes(){const {usuario}=useAuth();const {transportes}=useTransportes();
 const concluidos=transportes.filter(t=>t.status==='ENTREGUE'&&t.voluntarioEmail===usuario?.email.toLowerCase());
 return <section className="s6-conteudo"><h1>Histórico de transportes</h1><p>Entregas concluídas nesta demonstração.</p>
 {concluidos.length===0?<p className="s6-nota">Você ainda não concluiu entregas.</p>:<div className="s6-lista">{concluidos.map(t=><article key={t.id} className="s6-item"><h2>{t.nomeAlimento}</h2><p>Instituição: {t.nomeInstituicao} · {t.quantidade} porções</p><p>Entregue em: {t.entregueEm?new Date(t.entregueEm).toLocaleString('pt-BR'):'Data indisponível'}</p></article>)}</div>}</section>;
}
