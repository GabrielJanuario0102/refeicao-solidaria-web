import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { useFluxoSolicitacoes } from './FluxoSolicitacoesContext';
import { criarTransportes, lerTransportes, mudarTransporte, type TransporteDemo } from './regrasTransportes';
const CHAVE = 'refeicao-solidaria:transportes:s6';
type Contexto = { transportes: TransporteDemo[]; realizar: (id:string, acao:'ASSUMIR'|'COLETAR'|'ENTREGAR')=>void };
const TransporteContext = createContext<Contexto | null>(null);
export function TransporteProvider({children}:{children:ReactNode}) {
  const {usuario} = useAuth();
  const {pedidos,catalogo} = useFluxoSolicitacoes();
  const [salvos,setSalvos] = useState<TransporteDemo[]>(()=>{
    try {return lerTransportes(localStorage.getItem(CHAVE));} catch {return [];}
  });
  const transportes = useMemo(()=>criarTransportes(pedidos,catalogo,salvos),[pedidos,catalogo,salvos]);
  useEffect(()=>{try {localStorage.setItem(CHAVE,JSON.stringify(transportes));} catch {/* sem storage */}},[transportes]);
  function realizar(id:string,acao:'ASSUMIR'|'COLETAR'|'ENTREGAR') {
    if (usuario?.tipo!=='VOLUNTARIO') throw new Error('A ação exige perfil voluntário.');
    const atual = transportes.find(t=>t.id===id);
    if(!atual) throw new Error('Transporte não encontrado.');
    const novo = mudarTransporte(atual,acao,usuario.email);
    setSalvos(lista=>[...lista.filter(t=>t.id!==id),novo]);
  }
  return <TransporteContext.Provider value={{transportes,realizar}}>{children}</TransporteContext.Provider>;
}
export function useTransportes(){const ctx=useContext(TransporteContext);if(!ctx)throw new Error('TransporteProvider ausente.');return ctx;}
