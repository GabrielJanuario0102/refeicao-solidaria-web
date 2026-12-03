import { useState } from 'react';import { useAdminDemo } from '../contexts/AdminDemoContext';
export function GerenciarDenunciasAdmin(){const {denuncias,resolver}=useAdminDemo();const [msg,setMsg]=useState('');const [notas,setNotas]=useState<Record<string,string>>({});
 function salvar(id:string){try{resolver(id,notas[id]??'');setMsg('Denúncia encerrada na demonstração.');}catch(e){setMsg((e as Error).message)}}
 return <section className="s6-conteudo"><h1>Denúncias e ocorrências</h1><p>Registros demonstrativos, sem moderação real na API.</p>{msg&&<p role="status" className="s6-feedback">{msg}</p>}
 {denuncias.map(d=><article key={d.id} className="s6-item"><h2>{d.referencia}</h2><p>{d.motivo}</p><p>Situação: {d.status}</p>{d.status==='ABERTA'?<><label>Resolução<textarea value={notas[d.id]??''} onChange={e=>setNotas(n=>({...n,[d.id]:e.target.value}))}/></label><button onClick={()=>salvar(d.id)}>Registrar resolução</button></>:<p>Resultado: {d.resolucao}</p>}</article>)}</section>;
}
