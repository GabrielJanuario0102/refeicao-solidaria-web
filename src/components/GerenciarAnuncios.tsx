import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useCicloDoacao } from '../contexts/CicloDoacaoContext';
import { useFluxoSolicitacoes } from '../contexts/FluxoSolicitacoesContext';
import type { DadosAnuncio, Anuncio } from '../contexts/regrasDoacao';
import '../styles/doacoes.css';

function apresentarData(valor: string) {
  const data = new Date(valor);
  return Number.isFinite(data.getTime()) ? data.toLocaleString('pt-BR') : valor;
}

export function GerenciarAnuncios() {
  const { anuncios, editar, cancelar } = useCicloDoacao();
  const { pedidos, saldoDisponivel } = useFluxoSolicitacoes();
  const [editando, setEditando] = useState<string | null>(null);
  const [formulario, setFormulario] = useState<DadosAnuncio | null>(null);
  const [cancelando, setCancelando] = useState<string | null>(null);
  const [motivo, setMotivo] = useState('');
  const [erro, setErro] = useState('');
  const [mensagem, setMensagem] = useState('');

  function iniciarEdicao(anuncio: Anuncio) {
    setEditando(anuncio.id);
    setFormulario({
      nomeAlimento: anuncio.nomeAlimento, descricao: anuncio.descricao,
      quantidadeDisponivel: anuncio.quantidadeDisponivel, dataHoraPreparo: anuncio.dataHoraPreparo,
      validadeConsumo: anuncio.validadeConsumo,
      armazenamentoConservacao: anuncio.armazenamentoConservacao,
      declaracaoDoadorAceite: anuncio.declaracaoDoadorAceite,
      localRetirada: anuncio.localRetirada, horarioLimiteRetirada: anuncio.horarioLimiteRetirada,
    });
    setErro(''); setMensagem('');
  }

  function salvar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!editando || !formulario) return;
    try { editar(editando, formulario); setEditando(null); setFormulario(null); setMensagem('Alterações salvas neste navegador.'); setErro(''); }
    catch (e) { setErro(e instanceof Error ? e.message : 'Não foi possível atualizar.'); }
  }

  function confirmarCancelamento(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!cancelando) return;
    try { cancelar(cancelando, motivo); setCancelando(null); setMotivo(''); setErro(''); setMensagem('Doação cancelada.'); }
    catch (e) { setErro(e instanceof Error ? e.message : 'Não foi possível cancelar.'); }
  }

  return (
    <section className="doacoes-card">
      <div className="doacoes-topo"><div><h1>Meus anúncios</h1><p>Consulte, edite ou cancele as publicações deste navegador.</p></div>
        <Link to="/painel/doador/publicar" className="button button-primary">Nova doação</Link></div>
      {mensagem && <p role="status" className="doacoes-sucesso">{mensagem}</p>}
      {erro && <p role="alert" className="doacoes-erro">{erro}</p>}
      {anuncios.length === 0 && <p className="doacoes-vazio">Nenhuma doação cadastrada. Publique um anúncio para começar.</p>}
      <div className="doacoes-lista">
        {anuncios.map(anuncio => {
          const saldo = saldoDisponivel(anuncio);
          const possuiReservas = pedidos.some(p => p.idAnuncio === anuncio.id && (p.estado === 'APROVADA' || p.estado === 'RECEBIDA'));
          const status = anuncio.status === 'DISPONIVEL' && possuiReservas
            ? (saldo === 0 ? 'TOTALMENTE_RESERVADA' : 'PARCIALMENTE_RESERVADA') : anuncio.status;
          return (<article key={anuncio.id} className="doacoes-item">
            <div className="doacoes-topo"><h2>{anuncio.nomeAlimento}</h2><span className="doacoes-status">{status.replaceAll('_', ' ')}</span></div>
            <p>{saldo} porções disponíveis de {anuncio.quantidadeDisponivel} anunciadas · Retirada até {apresentarData(anuncio.horarioLimiteRetirada)}</p>
            <p>Conservação: {anuncio.armazenamentoConservacao}</p>
            {anuncio.motivoCancelamento && <p>Motivo: {anuncio.motivoCancelamento}</p>}
            {anuncio.status === 'DISPONIVEL' && !possuiReservas && <div className="doacoes-acoes">
              <button type="button" className="button button-secondary" onClick={() => iniciarEdicao(anuncio)}>Editar</button>
              <button type="button" className="button button-secondary" onClick={() => { setCancelando(anuncio.id); setMotivo(''); setErro(''); }}>Cancelar doação</button>
            </div>}
            {editando === anuncio.id && formulario && <form className="doacoes-formulario" onSubmit={salvar}>
              <h3>Editar publicação</h3>
              <label htmlFor={'nome-'+anuncio.id}>Alimento</label>
              <input id={'nome-'+anuncio.id} required value={formulario.nomeAlimento} onChange={e => setFormulario({ ...formulario, nomeAlimento: e.target.value })} />
              <label htmlFor={'quantidade-'+anuncio.id}>Quantidade</label>
              <input id={'quantidade-'+anuncio.id} type="number" min={1} step={1} required value={formulario.quantidadeDisponivel} onChange={e => setFormulario({ ...formulario, quantidadeDisponivel: Number(e.target.value) })} />
              <label htmlFor={'validade-'+anuncio.id}>Validade</label>
              <input id={'validade-'+anuncio.id} type="datetime-local" required value={formulario.validadeConsumo} onChange={e => setFormulario({ ...formulario, validadeConsumo: e.target.value })} />
              <label htmlFor={'limite-'+anuncio.id}>Limite para retirada</label>
              <input id={'limite-'+anuncio.id} type="datetime-local" required value={formulario.horarioLimiteRetirada} onChange={e => setFormulario({ ...formulario, horarioLimiteRetirada: e.target.value })} />
              <label htmlFor={'local-'+anuncio.id}>Endereço</label>
              <textarea id={'local-'+anuncio.id} required value={formulario.localRetirada} onChange={e => setFormulario({ ...formulario, localRetirada: e.target.value })} />
              <label htmlFor={'conservacao-'+anuncio.id}>Conservação</label>
              <textarea id={'conservacao-'+anuncio.id} required value={formulario.armazenamentoConservacao} onChange={e => setFormulario({ ...formulario, armazenamentoConservacao: e.target.value })} />
              <div className="doacoes-acoes"><button type="submit" className="button button-primary">Salvar</button><button type="button" className="button button-secondary" onClick={() => setEditando(null)}>Descartar</button></div>
            </form>}
            {cancelando === anuncio.id && <form onSubmit={confirmarCancelamento} className="doacoes-formulario">
              <label htmlFor={'motivo-'+anuncio.id}>Motivo do cancelamento</label>
              <textarea id={'motivo-'+anuncio.id} required rows={2} value={motivo} onChange={e => setMotivo(e.target.value)} />
              <div className="doacoes-acoes"><button type="submit" className="button button-primary">Confirmar cancelamento</button><button type="button" className="button button-secondary" onClick={() => setCancelando(null)}>Voltar</button></div>
            </form>}
          </article>);
        })}
      </div>
      <p className="doacoes-observacao">Dados demonstrativos salvos localmente; alterações não são enviadas ao servidor.
      Anúncios com pedidos aprovados ficam bloqueados para edição ou cancelamento pelo fluxo demonstrativo.</p>
    </section>
  );
}
