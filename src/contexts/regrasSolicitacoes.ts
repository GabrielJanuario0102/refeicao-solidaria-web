import type { Anuncio } from './regrasDoacao';

export type EstadoPedido = 'PENDENTE' | 'APROVADA' | 'RECUSADA' | 'CANCELADA' | 'RECEBIDA';
export type PedidoDemo = {
  id: string;
  idAnuncio: string;
  emailDoador: string;
  emailInstituicao: string;
  nomeInstituicao: string;
  quantidade: number;
  estado: EstadoPedido;
  criadoEm: string;
  atualizadoEm: string;
  motivo?: string;
};

const normalizar = (email: string) => email.trim().toLowerCase();
const reservado = (estado: EstadoPedido) => estado === 'APROVADA' || estado === 'RECEBIDA';

export function saldo(anuncio: Anuncio, pedidos: PedidoDemo[]): number {
  const totalReservado = pedidos.filter(p => p.idAnuncio === anuncio.id && reservado(p.estado))
    .reduce((soma, p) => soma + p.quantidade, 0);
  return Math.max(0, anuncio.quantidadeDisponivel - totalReservado);
}
export function criarPedido(anuncio: Anuncio, pedidos: PedidoDemo[],
   instituicao: { nome: string; email: string }, quantidade: number,
   id: string, agora = new Date()): PedidoDemo {
  if (!Number.isInteger(quantidade) || quantidade <= 0) throw new Error('Informe uma quantidade inteira positiva.');
  if (anuncio.status === 'CANCELADA' || anuncio.status === 'CONCLUIDA') throw new Error('Esta doação não aceita novas solicitações.');
  if (new Date(anuncio.validadeConsumo).getTime() <= agora.getTime()
      || new Date(anuncio.horarioLimiteRetirada).getTime() <= agora.getTime()) {
    throw new Error('Prazo de retirada ou validade encerrado.');
  }
  if (quantidade > saldo(anuncio, pedidos)) throw new Error('Quantidade acima do saldo disponível.');
  if (pedidos.some(p => p.idAnuncio === anuncio.id && p.estado === 'PENDENTE'
    && p.emailInstituicao === normalizar(instituicao.email))) {
    throw new Error('Você já possui uma solicitação pendente para esta doação.');
  }
  return { id, idAnuncio: anuncio.id, emailDoador: normalizar(anuncio.emailDoador),
    emailInstituicao: normalizar(instituicao.email), nomeInstituicao: instituicao.nome,
    quantidade, estado: 'PENDENTE', criadoEm: agora.toISOString(), atualizadoEm: agora.toISOString() };
}
export function alterarPedido(pedido: PedidoDemo, novoEstado: Exclude<EstadoPedido, 'PENDENTE'>,
  usuario: { tipo: string; email: string }, anuncio: Anuncio,
  pedidos: PedidoDemo[], motivo = '', agora = new Date()): PedidoDemo {
  const email = normalizar(usuario.email);
  if (novoEstado === 'APROVADA' || novoEstado === 'RECUSADA') {
    if (usuario.tipo !== 'DOADOR' || email !== pedido.emailDoador) throw new Error('Somente o doador pode decidir.');
    if (pedido.estado !== 'PENDENTE') throw new Error('Apenas solicitações pendentes podem ser avaliadas.');
    if (novoEstado === 'APROVADA' && (anuncio.status === 'CANCELADA' || pedido.quantidade > saldo(anuncio, pedidos))) {
      throw new Error('Doação indisponível ou saldo insuficiente.');
    }
  } else if (novoEstado === 'CANCELADA') {
    if (usuario.tipo !== 'INSTITUICAO' || email !== pedido.emailInstituicao) throw new Error('Apenas a instituição solicitante pode cancelar.');
    if (pedido.estado !== 'PENDENTE') throw new Error('Apenas solicitações pendentes podem ser canceladas.');
    if (!motivo.trim()) throw new Error('Informe o motivo do cancelamento.');
  } else if (novoEstado === 'RECEBIDA') {
    if (usuario.tipo !== 'INSTITUICAO' || email !== pedido.emailInstituicao) throw new Error('Apenas a instituição solicitante pode confirmar.');
    if (pedido.estado !== 'APROVADA') throw new Error('Apenas solicitações aprovadas permitem confirmação.');
  }
  return { ...pedido, estado: novoEstado, motivo: motivo.trim() || pedido.motivo,
    atualizadoEm: agora.toISOString() };
}
export function lerPedidos(raw: string | null): PedidoDemo[] {
  try {
    const valores: unknown = JSON.parse(raw || '[]');
    if (!Array.isArray(valores)) return [];
    return valores.filter((p): p is PedidoDemo => p && typeof p.id === 'string'
      && typeof p.idAnuncio === 'string' && typeof p.emailInstituicao === 'string'
      && typeof p.emailDoador === 'string' && Number.isInteger(p.quantidade)
      && ['PENDENTE','APROVADA','RECUSADA','CANCELADA','RECEBIDA'].includes(p.estado));
  } catch { return []; }
}
