export type StatusCadastro = 'PENDENTE' | 'APROVADO' | 'REJEITADO';
export type CadastroDemo = {id:string;nome:string;perfil:'DOADOR'|'INSTITUICAO'|'VOLUNTARIO';status:StatusCadastro};
export type DenunciaDemo = {id:string;motivo:string;referencia:string;status:'ABERTA'|'RESOLVIDA';resolucao?:string};
export function alterarCadastro(c:CadastroDemo,novo:Exclude<StatusCadastro,'PENDENTE'>):CadastroDemo {
 if(c.status!=='PENDENTE')throw new Error('Somente cadastros pendentes podem ser avaliados.');return {...c,status:novo};
}
export function resolverDenuncia(d:DenunciaDemo,resolucao:string):DenunciaDemo {
 if(d.status!=='ABERTA')throw new Error('A denúncia já foi resolvida.');
 if(!resolucao.trim())throw new Error('Informe a resolução da denúncia.');
 return {...d,status:'RESOLVIDA',resolucao:resolucao.trim()};
}
export function lerLista<T>(raw:string|null,verificar:(item:any)=>item is T):T[]{try{const data:unknown=JSON.parse(raw||'[]');return Array.isArray(data)?data.filter(verificar):[]}catch{return[]}}
