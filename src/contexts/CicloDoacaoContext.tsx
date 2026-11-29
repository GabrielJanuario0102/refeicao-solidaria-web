import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useAuth } from './AuthContext';
import {
  cancelarAnuncio, criarAnuncio, editarAnuncio, lerAnuncios,
  type Anuncio, type DadosAnuncio,
} from './regrasDoacao';

type Ciclo = {
  anuncios: Anuncio[];
  publicar: (dados: DadosAnuncio) => void;
  editar: (id: string, dados: DadosAnuncio) => void;
  cancelar: (id: string, motivo: string) => void;
};

type Estado = { chave: string | null; anuncios: Anuncio[] };
const Contexto = createContext<Ciclo | null>(null);
const PREFIXO = 'refeicao-solidaria:anuncios:v1:';

function carregar(chave: string | null): Estado {
  if (!chave) return { chave, anuncios: [] };
  try { return { chave, anuncios: lerAnuncios(localStorage.getItem(chave)) }; }
  catch { return { chave, anuncios: [] }; }
}

export function CicloDoacaoProvider({ children }: { children: ReactNode }) {
  const { usuario } = useAuth();
  const chave = usuario?.tipo === 'DOADOR'
    ? PREFIXO + encodeURIComponent(usuario.email.trim().toLowerCase())
    : null;
  const [estado, setEstado] = useState<Estado>(() => carregar(chave));

  useEffect(() => {
    if (estado.chave !== chave) setEstado(carregar(chave));
  }, [estado.chave, chave]);

  useEffect(() => {
    if (chave && estado.chave === chave) {
      try { localStorage.setItem(chave, JSON.stringify(estado.anuncios)); }
      catch { /* O usuário pode estar navegando com armazenamento indisponível. */ }
    }
  }, [chave, estado]);

  function alterar(fn: (anuncios: Anuncio[]) => Anuncio[]) {
    if (!chave || estado.chave !== chave) throw new Error('Entre com um perfil de doador.');
    setEstado(anterior => ({ ...anterior, anuncios: fn(anterior.anuncios) }));
  }

  function publicar(dados: DadosAnuncio) {
    if (!usuario || usuario.tipo !== 'DOADOR') throw new Error('Entre com um perfil de doador.');
    const anuncio = criarAnuncio(dados, usuario.email, crypto.randomUUID());
    alterar(lista => [anuncio, ...lista]);
  }

  function editar(id: string, dados: DadosAnuncio) {
    const atual = estado.anuncios.find(a => a.id === id);
    if (!atual) throw new Error('Doação não encontrada.');
    const revisado = editarAnuncio(atual, dados);
    alterar(lista => lista.map(a => a.id === id ? revisado : a));
  }

  function cancelar(id: string, motivo: string) {
    const atual = estado.anuncios.find(a => a.id === id);
    if (!atual) throw new Error('Doação não encontrada.');
    const cancelado = cancelarAnuncio(atual, motivo);
    alterar(lista => lista.map(a => a.id === id ? cancelado : a));
  }

  return (
    <Contexto.Provider value={{ anuncios: estado.chave === chave ? estado.anuncios : [], publicar, editar, cancelar }}>
      {children}
    </Contexto.Provider>
  );
}

export function useCicloDoacao(): Ciclo {
  const contexto = useContext(Contexto);
  if (!contexto) throw new Error('CicloDoacaoProvider não encontrado.');
  return contexto;
}
