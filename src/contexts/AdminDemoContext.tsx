import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { alterarCadastro, resolverDenuncia, lerLista, type CadastroDemo, type DenunciaDemo } from './regrasAdmin';
const CHAVE_C='refeicao-solidaria:admin-cadastros:v1';const CHAVE_D='refeicao-solidaria:admin-denuncias:v1';
const exemplos:CadastroDemo[]=[{id:'DEMO-C01',nome:'Cozinha Comunitária',perfil:'INSTITUICAO',status:'PENDENTE'},
 {id:'DEMO-C02',nome:'Mercado Solidário',perfil:'DOADOR',status:'PENDENTE'},
 {id:'DEMO-C03',nome:'Voluntário de exemplo',perfil:'VOLUNTARIO',status:'APROVADO'}];
const exemploDenuncia:DenunciaDemo[]=[{id:'DEMO-D01',referencia:'Anúncio de exemplo',motivo:'Verificar horário de retirada',status:'ABERTA'}];
type AdminContexto={cadastros:CadastroDemo[];denuncias:DenunciaDemo[];
 avaliar:(id:string,novo:'APROVADO'|'REJEITADO')=>void;resolver:(id:string,resolucao:string)=>void};
const Contexto=createContext<AdminContexto|null>(null);
export function AdminDemoProvider({children}:{children:ReactNode}){
 const [cadastros,setCadastros]=useState<CadastroDemo[]>(()=>{
  try{const raw=localStorage.getItem(CHAVE_C);return raw===null?exemplos:lerLista(raw,(x):x is CadastroDemo=>x&&typeof x.id==='string'&&typeof x.nome==='string');}catch{return exemplos;}});
 const [denuncias,setDenuncias]=useState<DenunciaDemo[]>(()=>{
  try{const raw=localStorage.getItem(CHAVE_D);return raw===null?exemploDenuncia:lerLista(raw,(x):x is DenunciaDemo=>x&&typeof x.id==='string'&&typeof x.motivo==='string');}catch{return exemploDenuncia;}});
 useEffect(()=>{try{localStorage.setItem(CHAVE_C,JSON.stringify(cadastros));}catch{/* sem storage */}},[cadastros]);
 useEffect(()=>{try{localStorage.setItem(CHAVE_D,JSON.stringify(denuncias));}catch{/* sem storage */}},[denuncias]);
 function avaliar(id:string,novo:'APROVADO'|'REJEITADO'){const c=cadastros.find(x=>x.id===id);if(!c)throw new Error('Cadastro não encontrado.');const atualizado=alterarCadastro(c,novo);setCadastros(lista=>lista.map(x=>x.id===id?atualizado:x));}
 function resolver(id:string,nota:string){const d=denuncias.find(x=>x.id===id);if(!d)throw new Error('Denúncia não encontrada.');const atualizado=resolverDenuncia(d,nota);setDenuncias(lista=>lista.map(x=>x.id===id?atualizado:x));}
 return <Contexto.Provider value={{cadastros,denuncias,avaliar,resolver}}>{children}</Contexto.Provider>;
}
export function useAdminDemo(){const c=useContext(Contexto);if(!c)throw new Error('AdminDemoProvider ausente.');return c;}
