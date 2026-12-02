import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTransportes } from '../contexts/TransporteContext';
export function GestaoColetaEntrega(){const {usuario}=useAuth();const {transportes,realizar}=useTransportes();const [msg,setMsg]=useState('');
 const meus=transportes.filter(t=>t.voluntarioEmail===usuario?.email.toLowerCase()&&['ASSUMIDO','EM_TRANSITO'].includes(t.status));
 function avancar(id:string,acao:'COLETAR'|'ENTREGAR'){try {realizar(id,acao);setMsg('Etapa registrada no histórico local.');}catch(e){setMsg((e as Error).message)}}
 return <section className="s6-conteudo"><h1>Coletas e entregas</h1><p>Confirme as etapas do transporte que você assumiu.</p>{msg&&<p role="status" className="s6-feedback">{msg}</p>}
 {meus.length===0?<p className="s6-nota">Nenhum transporte em andamento.</p>:<div className="s6-lista">{meus.map(t=><article key={t.id} className="s6-item"><h2>{t.nomeAlimento}</h2><p>Destino: {t.nomeInstituicao}</p><p>Status: {t.status==='ASSUMIDO'?'Aguardando coleta':'Em trânsito'}</p><button onClick={()=>avancar(t.id,t.status==='ASSUMIDO'?'COLETAR':'ENTREGAR')}>{t.status==='ASSUMIDO'?'Confirmar coleta':'Confirmar entrega'}</button></article>)}</div>}</section>;
}
