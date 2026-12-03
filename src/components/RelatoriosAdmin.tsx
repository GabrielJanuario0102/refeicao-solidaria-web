import { useAdminDemo } from '../contexts/AdminDemoContext';import { useFluxoSolicitacoes } from '../contexts/FluxoSolicitacoesContext';
export function RelatoriosAdmin(){const {cadastros,denuncias}=useAdminDemo();const {pedidos,catalogo}=useFluxoSolicitacoes();
 const medidas=[['Cadastros em análise',cadastros.filter(c=>c.status==='PENDENTE').length],['Denúncias abertas',denuncias.filter(d=>d.status==='ABERTA').length],['Doações locais',catalogo.length],['Solicitações locais',pedidos.length]] as const;
 return <section className="s6-conteudo"><h1>Relatórios demonstrativos</h1><p>Indicadores referentes somente aos dados deste navegador; não representam totais da plataforma.</p><div className="s6-grid">{medidas.map(([nome,total])=><article key={nome}><strong>{total}</strong><span>{nome}</span></article>)}</div></section>;
}
