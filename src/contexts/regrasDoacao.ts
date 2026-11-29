export type StatusAnuncio =
  | 'DISPONIVEL'
  | 'PARCIALMENTE_RESERVADA'
  | 'TOTALMENTE_RESERVADA'
  | 'AGUARDANDO_RETIRADA'
  | 'CONCLUIDA'
  | 'CANCELADA';

export interface DadosAnuncio {
  nomeAlimento: string;
  descricao: string;
  quantidadeDisponivel: number;
  dataHoraPreparo: string;
  validadeConsumo: string;
  armazenamentoConservacao: string;
  declaracaoDoadorAceite: boolean;
  localRetirada: string;
  horarioLimiteRetirada: string;
}

export interface Anuncio extends DadosAnuncio {
  id: string;
  emailDoador: string;
  status: StatusAnuncio;
  dataCriacao: string;
  motivoCancelamento?: string;
}

function horarioValido(valor: string): number {
  const t = new Date(valor).getTime();
  return Number.isFinite(t) ? t : NaN;
}

export function validarDados(dados: DadosAnuncio, agora = Date.now()): string[] {
  const erros: string[] = [];
  if (!dados.nomeAlimento.trim()) erros.push('Informe o alimento.');
  if (dados.nomeAlimento.trim().length > 150) erros.push('O nome deve ter até 150 caracteres.');
  if (!Number.isInteger(dados.quantidadeDisponivel) || dados.quantidadeDisponivel <= 0) {
    erros.push('A quantidade deve ser um número inteiro maior que zero.');
  }
  if (!dados.armazenamentoConservacao.trim()) erros.push('Informe as condições de conservação.');
  if (!dados.localRetirada.trim()) erros.push('Informe o endereço para retirada.');
  if (!dados.declaracaoDoadorAceite) erros.push('Confirme as condições do alimento.');
  const validade = horarioValido(dados.validadeConsumo);
  const retirada = horarioValido(dados.horarioLimiteRetirada);
  if (!(validade > agora)) erros.push('A validade precisa ser futura.');
  if (!(retirada > agora)) erros.push('A retirada precisa ser futura.');
  if (Number.isFinite(retirada) && Number.isFinite(validade) && retirada > validade) {
    erros.push('O limite de retirada não pode ser posterior à validade.');
  }
  if (dados.dataHoraPreparo) {
    const preparo = horarioValido(dados.dataHoraPreparo);
    if (!Number.isFinite(preparo) || (Number.isFinite(validade) && preparo > validade)) {
      erros.push('O preparo não pode ser posterior à validade.');
    }
  }
  return erros;
}

export function criarAnuncio(dados: DadosAnuncio, emailDoador: string, id: string, agora = new Date()): Anuncio {
  const erros = validarDados(dados, agora.getTime());
  if (erros.length) throw new Error(erros[0]);
  return {
    ...dados,
    nomeAlimento: dados.nomeAlimento.trim(),
    armazenamentoConservacao: dados.armazenamentoConservacao.trim(),
    localRetirada: dados.localRetirada.trim(),
    id,
    emailDoador: emailDoador.trim().toLowerCase(),
    status: 'DISPONIVEL',
    dataCriacao: agora.toISOString(),
  };
}

export function editarAnuncio(anuncio: Anuncio, alteracoes: DadosAnuncio, agora = Date.now()): Anuncio {
  if (anuncio.status !== 'DISPONIVEL') {
    throw new Error('Só é possível editar uma doação disponível.');
  }
  const erros = validarDados(alteracoes, agora);
  if (erros.length) throw new Error(erros[0]);
  return { ...anuncio, ...alteracoes, nomeAlimento: alteracoes.nomeAlimento.trim() };
}

export function cancelarAnuncio(anuncio: Anuncio, motivo: string): Anuncio {
  if (!['DISPONIVEL', 'PARCIALMENTE_RESERVADA'].includes(anuncio.status)) {
    throw new Error('Esta doação não pode mais ser cancelada.');
  }
  if (!motivo.trim()) throw new Error('Informe o motivo do cancelamento.');
  return { ...anuncio, status: 'CANCELADA', motivoCancelamento: motivo.trim() };
}

export function lerAnuncios(texto: string | null): Anuncio[] {
  if (!texto) return [];
  try {
    const dados: unknown = JSON.parse(texto);
    if (!Array.isArray(dados)) return [];
    return dados.filter((item): item is Anuncio =>
      item !== null && typeof item === 'object'
      && typeof item.id === 'string'
      && typeof item.nomeAlimento === 'string'
      && typeof item.emailDoador === 'string'
      && typeof item.status === 'string');
  } catch {
    return [];
  }
}
