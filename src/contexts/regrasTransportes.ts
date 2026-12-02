import type { PedidoDemo } from './regrasSolicitacoes';
import type { Anuncio } from './regrasDoacao';
export type EstadoTransporte = 'AGUARDANDO_RETIRADA' | 'ASSUMIDO' | 'EM_TRANSITO' | 'ENTREGUE';
export type TransporteDemo = {
  id: string; idPedido: string; nomeAlimento: string; quantidade: number;
  nomeInstituicao: string; localRetirada: string; prazoRetirada: string;
  status: EstadoTransporte; voluntarioEmail?: string;
  assumidoEm?: string; coletadoEm?: string; entregueEm?: string;
};
export function criarTransportes(pedidos: PedidoDemo[], catalogo: Anuncio[], anteriores: TransporteDemo[]): TransporteDemo[] {
  const porPedido = new Map(anteriores.map(t => [t.idPedido, t]));
  for (const pedido of pedidos) {
    // A solicitação aprovada pode ser transportada; não reabrimos pedidos cancelados.
    if (pedido.estado !== 'APROVADA' && pedido.estado !== 'RECEBIDA') continue;
    if (porPedido.has(pedido.id)) continue;
    const anuncio = catalogo.find(a => a.id === pedido.idAnuncio);
    if (!anuncio || anuncio.status === 'CANCELADA') continue;
    porPedido.set(pedido.id, { id: `TR-${pedido.id}`, idPedido: pedido.id,
      nomeAlimento: anuncio.nomeAlimento, quantidade: pedido.quantidade,
      nomeInstituicao: pedido.nomeInstituicao, localRetirada: anuncio.localRetirada,
      prazoRetirada: anuncio.horarioLimiteRetirada, status: 'AGUARDANDO_RETIRADA' });
  }
  return [...porPedido.values()];
}
export function mudarTransporte(t: TransporteDemo, acao: 'ASSUMIR' | 'COLETAR' | 'ENTREGAR',
    email: string, agora = new Date()): TransporteDemo {
  const conta = email.trim().toLowerCase();
  if (!conta) throw new Error('É necessário identificar o voluntário.');
  const data = agora.toISOString();
  if (acao === 'ASSUMIR') {
    if (t.status !== 'AGUARDANDO_RETIRADA') throw new Error('O transporte já foi assumido ou concluído.');
    if (new Date(t.prazoRetirada).getTime() <= agora.getTime()) throw new Error('O prazo de retirada foi encerrado.');
    return {...t, status: 'ASSUMIDO', voluntarioEmail: conta, assumidoEm: data};
  }
  if (t.voluntarioEmail !== conta) throw new Error('Somente quem assumiu o transporte pode avançar.');
  if (acao === 'COLETAR') {
    if (t.status !== 'ASSUMIDO') throw new Error('É necessário assumir antes da coleta.');
    return {...t, status:'EM_TRANSITO', coletadoEm:data};
  }
  if (t.status !== 'EM_TRANSITO') throw new Error('Confirme a coleta antes da entrega.');
  return {...t, status:'ENTREGUE', entregueEm:data};
}
export function lerTransportes(raw: string | null): TransporteDemo[] {
  try {
    const dados: unknown = JSON.parse(raw ?? '[]');
    return Array.isArray(dados) ? dados.filter((t): t is TransporteDemo =>
      t && typeof t.id === 'string' && typeof t.idPedido === 'string' &&
      ['AGUARDANDO_RETIRADA','ASSUMIDO','EM_TRANSITO','ENTREGUE'].includes(t.status)) : [];
  } catch { return []; }
}
