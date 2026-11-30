import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useFluxoSolicitacoes } from '../contexts/FluxoSolicitacoesContext';
import '../styles/solicitacoes.css';

export function FeedDoacoes() {
  const { catalogo, solicitar, saldoDisponivel } = useFluxoSolicitacoes();
  const [busca, setBusca] = useState('');
  const [selecionado, setSelecionado] = useState<string | null>(null);
  const [quantidade, setQuantidade] = useState(1);
  const [erro, setErro] = useState('');
  const [mensagem, setMensagem] = useState('');
  const itens = catalogo.filter(a => a.status !== 'CANCELADA' && a.status !== 'CONCLUIDA'
    && new Date(a.horarioLimiteRetirada).getTime() > Date.now()
    && new Date(a.validadeConsumo).getTime() > Date.now()
    && saldoDisponivel(a) > 0
    && (a.nomeAlimento + ' ' + a.localRetirada).toLowerCase().includes(busca.trim().toLowerCase()));
  function enviar(e: FormEvent) {
    e.preventDefault();
    if (!selecionado) return;
    try { solicitar(selecionado, quantidade); setMensagem('Solicitação registrada neste navegador.');
      setSelecionado(null); setErro(''); setQuantidade(1); }
    catch (e) { setErro(e instanceof Error ? e.message : 'Não foi possível solicitar.'); }
  }
  return <section className="solicitacoes-card">
    <h1>Buscar doações disponíveis</h1>
    <p>Ofertas publicadas neste navegador. <Link to="/painel/instituicao/solicitacoes">Acompanhar meus pedidos</Link></p>
    <label htmlFor="busca-doacoes">Buscar alimento ou endereço</label>
    <input id="busca-doacoes" value={busca} onChange={e => setBusca(e.target.value)} placeholder="Ex.: marmitas" />
    {mensagem && <p role="status" className="solicitacoes-sucesso">{mensagem}</p>}
    {erro && <p role="alert" className="solicitacoes-erro">{erro}</p>}
    {itens.length === 0 && <p>Nenhuma oferta disponível neste navegador para a pesquisa.</p>}
    <div className="solicitacoes-lista">{itens.map(a => <article key={a.id} className="solicitacoes-item">
      <h2>{a.nomeAlimento}</h2><p>{saldoDisponivel(a)} porções disponíveis · {a.localRetirada}</p>
      <p>Retirada até {new Date(a.horarioLimiteRetirada).toLocaleString('pt-BR')}</p>
      <button className="button button-primary" type="button" onClick={() => {setSelecionado(a.id);setErro('');}}>Solicitar</button>
      {selecionado === a.id && <form onSubmit={enviar}>
        <label htmlFor={'q-'+a.id}>Quantidade desejada</label>
        <input id={'q-'+a.id} type="number" min={1} max={saldoDisponivel(a)} step={1}
          value={quantidade} onChange={e => setQuantidade(Number(e.target.value))} required />
        <div className="solicitacoes-acoes"><button className="button button-primary" type="submit">Enviar solicitação</button>
          <button className="button button-secondary" type="button" onClick={() => setSelecionado(null)}>Voltar</button></div>
      </form>}
    </article>)}</div><p className="solicitacoes-nota">Demonstração local: anúncios e pedidos não são sincronizados com outros navegadores nem com a API.</p>
  </section>;
}
