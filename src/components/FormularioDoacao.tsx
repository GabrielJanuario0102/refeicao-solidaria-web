import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useCicloDoacao } from '../contexts/CicloDoacaoContext';
import { validarDados, type DadosAnuncio } from '../contexts/regrasDoacao';
import '../styles/doacoes.css';

const inicial: DadosAnuncio = {
  nomeAlimento: '', descricao: '', quantidadeDisponivel: 1,
  dataHoraPreparo: '', validadeConsumo: '', armazenamentoConservacao: '',
  declaracaoDoadorAceite: false, localRetirada: '', horarioLimiteRetirada: '',
};

export function FormularioDoacao() {
  const { publicar } = useCicloDoacao();
  const [dados, setDados] = useState<DadosAnuncio>(inicial);
  const [etapa, setEtapa] = useState(1);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState(false);
  const mudar = (campo: keyof DadosAnuncio, valor: string | number | boolean) =>
    setDados(atual => ({ ...atual, [campo]: valor }));

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErro('');
    if (etapa < 3) { setEtapa(etapa + 1); return; }
    const erros = validarDados(dados);
    if (erros.length) { setErro(erros[0]); return; }
    try {
      publicar(dados);
      setSucesso(true);
      setDados(inicial);
    } catch (e) { setErro(e instanceof Error ? e.message : 'Não foi possível registrar a doação.'); }
  }

  if (sucesso) return (
    <section className="doacoes-card" role="status">
      <h1>Doação publicada</h1>
      <p>O anúncio foi registrado neste navegador. Ele estará disponível na sua lista de anúncios.</p>
      <p className="doacoes-acoes"><Link className="button button-primary" to="/painel/doador/anuncios">Ver meus anúncios</Link></p>
      <button type="button" className="button button-secondary" onClick={() => { setSucesso(false); setEtapa(1); }}>Publicar outra doação</button>
    </section>
  );

  return (
    <section className="doacoes-card">
      <h1>Publicar doação</h1>
      <p>Informe os dados do alimento e como será feita a retirada.</p>
      <p className="doacoes-etapas" aria-live="polite">Etapa {etapa} de 3 — {['Alimento', 'Quantidade e validade', 'Retirada'][etapa - 1]}</p>
      <form onSubmit={enviar} className="doacoes-formulario">
        {etapa === 1 && <>
          <label htmlFor="d-nome">Nome do alimento</label>
          <input id="d-nome" maxLength={150} required value={dados.nomeAlimento} onChange={e => mudar('nomeAlimento', e.target.value)} />
          <label htmlFor="d-descricao">Descrição</label>
          <textarea id="d-descricao" rows={3} value={dados.descricao} onChange={e => mudar('descricao', e.target.value)} placeholder="Embalagem, ingredientes e observações" />
          <label htmlFor="d-conservacao">Condições de conservação</label>
          <textarea id="d-conservacao" rows={2} required value={dados.armazenamentoConservacao} onChange={e => mudar('armazenamentoConservacao', e.target.value)} />
        </>}
        {etapa === 2 && <>
          <label htmlFor="d-quantidade">Quantidade disponível (unidades/porções)</label>
          <input id="d-quantidade" type="number" min={1} step={1} required value={dados.quantidadeDisponivel} onChange={e => mudar('quantidadeDisponivel', Number(e.target.value))} />
          <label htmlFor="d-preparo">Data e horário de preparo (se aplicável)</label>
          <input id="d-preparo" type="datetime-local" value={dados.dataHoraPreparo} onChange={e => mudar('dataHoraPreparo', e.target.value)} />
          <label htmlFor="d-validade">Validade de consumo</label>
          <input id="d-validade" type="datetime-local" required value={dados.validadeConsumo} onChange={e => mudar('validadeConsumo', e.target.value)} />
        </>}
        {etapa === 3 && <>
          <label htmlFor="d-retirada">Endereço de retirada</label>
          <textarea id="d-retirada" rows={2} required value={dados.localRetirada} onChange={e => mudar('localRetirada', e.target.value)} />
          <label htmlFor="d-limite">Horário limite de retirada</label>
          <input id="d-limite" type="datetime-local" required value={dados.horarioLimiteRetirada} onChange={e => mudar('horarioLimiteRetirada', e.target.value)} />
          <label className="doacoes-checkbox" htmlFor="d-aceite">
            <input id="d-aceite" type="checkbox" required checked={dados.declaracaoDoadorAceite} onChange={e => mudar('declaracaoDoadorAceite', e.target.checked)} />
            Declaro que os alimentos estão em condições adequadas para doação.
          </label>
        </>}
        {erro && <p role="alert" className="doacoes-erro">{erro}</p>}
        <div className="doacoes-acoes">
          {etapa > 1 && <button type="button" className="button button-secondary" onClick={() => { setErro(''); setEtapa(etapa - 1); }}>Voltar</button>}
          <button type="submit" className="button button-primary">{etapa === 3 ? 'Publicar doação' : 'Continuar'}</button>
        </div>
      </form>
      <p className="doacoes-observacao">Modo demonstrativo: os dados ficam apenas no armazenamento deste navegador, sem envio à API.</p>
    </section>
  );
}
