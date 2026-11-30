import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useFluxoSolicitacoes } from '../contexts/FluxoSolicitacoesContext';
import '../styles/solicitacoes.css';

export function ConfirmarRecebimento() {
  const { usuario } = useAuth();
  const { pedidos, catalogo, decidir } = useFluxoSolicitacoes();
  const [erro, setErro] = useState('');
  const [mensagem, setMensagem] = useState('');
  const meus = pedidos.filter(p => p.emailInstituicao === usuario?.email.trim().toLowerCase()
    && (p.estado === 'APROVADA' || p.estado === 'RECEBIDA'));
  function confirmar(id: string) {
    try { decidir(id, 'RECEBIDA'); setErro(''); setMensagem('Recebimento registrado neste navegador.'); }
    catch (e) { setErro(e instanceof Error ? e.message : 'Falha na confirmação.'); }
  }
  return <section className="solicitacoes-card"><h1>Confirmar recebimento</h1>
    <p>Confirme apenas os alimentos que sua instituição efetivamente recebeu.</p>
    {erro && <p role="alert" className="solicitacoes-erro">{erro}</p>}
    {mensagem && <p role="status" className="solicitacoes-sucesso">{mensagem}</p>}
    {meus.length === 0 && <p>Nenhum pedido aprovado aguardando confirmação.</p>}
    <div className="solicitacoes-lista">{meus.map(p => <article key={p.id} className="solicitacoes-item">
      <h2>{catalogo.find(a => a.id === p.idAnuncio)?.nomeAlimento ?? 'Doação'}</h2>
      <p>{p.quantidade} porções · <strong>{p.estado}</strong></p>
      {p.estado === 'APROVADA' && <button type="button" className="button button-primary" onClick={() => confirmar(p.id)}>Confirmar recebimento</button>}
    </article>)}</div><p className="solicitacoes-nota">Esta confirmação é demonstrativa e não atualiza o status da API.</p></section>;
}
