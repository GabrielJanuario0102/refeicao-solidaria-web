import { useState } from 'react';
import { useTransportes } from '../contexts/TransporteContext';
export function ConsultarTransportes(){
 const {transportes,realizar}=useTransportes();const [msg,setMsg]=useState('');
 const disponiveis=transportes.filter(t=>t.status==='AGUARDANDO_RETIRADA');
 function assumir(id:string){try {realizar(id,'ASSUMIR');setMsg('Transporte assumido. Acompanhe em Coletas e entregas.');}catch(e){setMsg((e as Error).message)}}
 return <section className="s6-conteudo"><h1>Oportunidades de transporte</h1><p>Pedidos aprovados pelas instituições e seus doadores.</p>
 {msg&&<p role="status" className="s6-feedback">{msg}</p>}
 {disponiveis.length===0?<p className="s6-nota">Não há transportes aguardando retirada. Aprove uma solicitação no fluxo demonstrativo para criar uma oportunidade.</p>:
 <div className="s6-lista">{disponiveis.map(t=><article key={t.id} className="s6-item"><h2>{t.nomeAlimento} — {t.quantidade} porções</h2><p>Instituição: {t.nomeInstituicao}</p><p>Retirada: {t.localRetirada}</p><p>Prazo: {new Date(t.prazoRetirada).toLocaleString('pt-BR')}</p><button onClick={()=>assumir(t.id)}>Assumir transporte</button></article>)}</div>}</section>;
}
