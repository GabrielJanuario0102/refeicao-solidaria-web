import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { useCicloDoacao } from './CicloDoacaoContext';
import { lerAnuncios, type Anuncio } from './regrasDoacao';
import { alterarPedido, criarPedido, lerPedidos, saldo, type PedidoDemo, type EstadoPedido } from './regrasSolicitacoes';

const CHAVE = 'refeicao-solidaria:solicitacoes:v1';
const PREFIXO = 'refeicao-solidaria:anuncios:v1:';
function lerCatalogo(): Anuncio[] {
  const itens = new Map<string, Anuncio>();
  try {
    for (let indice = 0; indice < localStorage.length; indice++) {
      const chave = localStorage.key(indice);
      if (!chave || !chave.startsWith(PREFIXO)) continue;
      for (const a of lerAnuncios(localStorage.getItem(chave))) itens.set(a.id, a);
    }
  } catch { /* Contexto demonstrativo sem armazenamento disponível. */ }
  return [...itens.values()].sort((a, b) => b.dataCriacao.localeCompare(a.dataCriacao));
}
type Contexto = {
  catalogo: Anuncio[];
  pedidos: PedidoDemo[];
  solicitar: (idAnuncio: string, quantidade: number) => void;
  decidir: (idPedido: string, estado: Exclude<EstadoPedido, 'PENDENTE'>, motivo?: string) => void;
  saldoDisponivel: (anuncio: Anuncio) => number;
};
const FluxoContexto = createContext<Contexto | null>(null);
export function FluxoSolicitacoesProvider({ children }: { children: ReactNode }) {
  const { usuario } = useAuth();
  const { anuncios } = useCicloDoacao(); // mantém o catálogo atualizado ao publicar no mesmo navegador
  const [pedidos, setPedidos] = useState<PedidoDemo[]>(() => {
    try { return lerPedidos(localStorage.getItem(CHAVE)); } catch { return []; }
  });
  const catalogo = useMemo(() => {
    const registros = lerCatalogo();
    for (const a of anuncios) if (!registros.some(x => x.id === a.id)) registros.push(a);
    return registros;
  }, [anuncios, usuario]);
  useEffect(() => {
    try { localStorage.setItem(CHAVE, JSON.stringify(pedidos)); }
    catch { /* Armazenamento pode estar indisponível. */ }
  }, [pedidos]);
  function solicitar(idAnuncio: string, quantidade: number) {
    if (!usuario || usuario.tipo !== 'INSTITUICAO') throw new Error('Entre como instituição para solicitar.');
    const anuncio = catalogo.find(a => a.id === idAnuncio);
    if (!anuncio) throw new Error('Anúncio não encontrado.');
    const pedido = criarPedido(anuncio, pedidos, usuario, quantidade, crypto.randomUUID());
    setPedidos(atual => [pedido, ...atual]);
  }
  function decidir(idPedido: string, estado: Exclude<EstadoPedido, 'PENDENTE'>, motivo = '') {
    if (!usuario) throw new Error('Entre na plataforma.');
    const pedido = pedidos.find(p => p.id === idPedido);
    if (!pedido) throw new Error('Solicitação não encontrada.');
    const anuncio = catalogo.find(a => a.id === pedido.idAnuncio);
    if (!anuncio) throw new Error('Doação não encontrada.');
    const resultado = alterarPedido(pedido, estado, usuario, anuncio, pedidos, motivo);
    setPedidos(atual => atual.map(p => p.id === idPedido ? resultado : p));
  }
  return <FluxoContexto.Provider value={{ catalogo, pedidos, solicitar, decidir,
     saldoDisponivel: a => saldo(a, pedidos) }}>{children}</FluxoContexto.Provider>;
}
export function useFluxoSolicitacoes(): Contexto {
  const contexto = useContext(FluxoContexto);
  if (!contexto) throw new Error('FluxoSolicitacoesProvider não encontrado.');
  return contexto;
}
