import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useFluxoSolicitacoes } from '../contexts/FluxoSolicitacoesContext';
import '../styles/solicitacoes.css';

export function MinhasSolicitacoes() {
  const { usuario } = useAuth();
  const { pedidos, catalogo, decidir } = useFluxoSolicitacoes();
  const [erro, setErro] = useState('');
  const [mensagem, setMensagem] = useState('');
  const meus = pedidos.filter(p => p.emailInstituicao === usuario?.email.trim().toLowerCase());
  function cancelar(id: string) {
    const motivo = window.prompt('Motivo do cancelamento:');
    if (motivo === null) return;
    try { decidir(id, 'CANCELADA', motivo); setErro(''); setMensagem('Solicitação cancelada neste navegador.'); }
    catch (e) { setErro(e instanceof Error ? e.message : 'Falha ao cancelar.'); }
  }
  return <section className="solicitacoes-card"><h1>Minhas solicitações</h1>
    <p>Consulte os pedidos enviados e suas decisões. <Link to="/painel/instituicao/doacoes">Buscar mais doações</Link></p>
    {erro && <p role="alert" className="solicitacoes-erro">{erro}</p>}{mensagem && <p role="status">{mensagem}</p>}
    {meus.length === 0 && <p>Você ainda não solicitou nenhuma doação neste navegador.</p>}
    <div className="solicitacoes-lista">{meus.map(p => {
      const alimento = catalogo.find(a => a.id === p.idAnuncio)?.nomeAlimento ?? 'Doação não disponível';
      return <article key={p.id} className="solicitacoes-item"><h2>{alimento}</h2>
        <p>{p.quantidade} porções · <strong>{p.estado}</strong></p>
        {p.motivo && <p>Observação: {p.motivo}</p>}
        {p.estado === 'PENDENTE' && <button className="button button-secondary" type="button" onClick={() => cancelar(p.id)}>Cancelar pedido</button>}
        {p.estado === 'APROVADA' && <Link className="button button-primary" to="/painel/instituicao/recebimento">Confirmar recebimento</Link>}
      </article>;
    })}</div></section>;
}
