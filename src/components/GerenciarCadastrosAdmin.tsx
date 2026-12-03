import { useState } from 'react';import { useAdminDemo } from '../contexts/AdminDemoContext';
export function GerenciarCadastrosAdmin(){const {cadastros,avaliar}=useAdminDemo();const [msg,setMsg]=useState('');
 function acao(id:string,novo:'APROVADO'|'REJEITADO'){try{avaliar(id,novo);setMsg('Cadastro atualizado na demonstração.');}catch(e){setMsg((e as Error).message)}}
 return <section className="s6-conteudo"><h1>Cadastros da plataforma</h1><p>Dados de exemplo armazenados localmente. Estas ações não alteram o banco da API.</p>{msg&&<p role="status" className="s6-feedback">{msg}</p>}
 <table className="s6-tabela"><thead><tr><th>Nome</th><th>Perfil</th><th>Situação</th><th>Ações</th></tr></thead><tbody>{cadastros.map(c=><tr key={c.id}><td>{c.nome}</td><td>{c.perfil}</td><td>{c.status}</td><td>{c.status==='PENDENTE'?<><button onClick={()=>acao(c.id,'APROVADO')}>Aprovar</button><button onClick={()=>acao(c.id,'REJEITADO')}>Rejeitar</button></>:'—'}</td></tr>)}</tbody></table></section>;
}
