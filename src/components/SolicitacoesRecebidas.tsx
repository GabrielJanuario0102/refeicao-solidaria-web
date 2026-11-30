import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useFluxoSolicitacoes } from '../contexts/FluxoSolicitacoesContext';
import '../styles/solicitacoes.css';

export function SolicitacoesRecebidas() {
  const { usuario } = useAuth();
  const { catalogo, pedidos, decidir, saldoDisponivel } = useFluxoSolicitacoes();
  const [erro, setErro] = useState('');
  const [mensagem, setMensagem] = useState('');
  const meus = pedidos.filter(p => p.emailDoador === usuario?.email.trim().toLowerCase());
  function acao(id: string, tipo: 'APROVADA' | 'RECUSADA') {
    const motivo = tipo === 'RECUSADA' ? window.prompt('Motivo da recusa (opcional):') : '';
    if (motivo === null) return;
    try { decidir(id, tipo, motivo); setErro(''); setMensagem(tipo === 'APROVADA' ? 'Pedido aprovado.' : 'Pedido recusado.'); }
    catch (e) { setErro(e instanceof Error ? e.message : 'Falha ao avaliar pedido.'); }
  }
  return <section className="solicitacoes-card"><h1>Solicitações recebidas</h1>
    <p>Pedidos associados às suas doações cadastradas neste navegador.</p>
    {erro && <p role="alert" className="solicitacoes-erro">{erro}</p>}
    {mensagem && <p role="status" className="solicitacoes-sucesso">{mensagem}</p>}
    {meus.length === 0 && <p>Não há solicitações recebidas.</p>}
    <div className="solicitacoes-lista">{meus.map(p => { const anuncio = catalogo.find(a => a.id === p.idAnuncio);
      return <article key={p.id} className="solicitacoes-item">
        <h2>{anuncio?.nomeAlimento ?? 'Doação não disponível'}</h2>
        <p>Instituição: {p.nomeInstituicao} · Quantidade: {p.quantidade} · <strong>{p.estado}</strong></p>
        {anuncio && <p>Saldo restante: {saldoDisponivel(anuncio)} porções</p>}
        {p.estado === 'PENDENTE' && <div className="solicitacoes-acoes">
          <button type="button" className="button button-primary" onClick={() => acao(p.id, 'APROVADA')}>Aprovar</button>
          <button type="button" className="button button-secondary" onClick={() => acao(p.id, 'RECUSADA')}>Recusar</button>
        </div>}
      </article>;
    })}</div></section>;
}
