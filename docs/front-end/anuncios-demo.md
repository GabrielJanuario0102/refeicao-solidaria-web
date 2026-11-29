# Publicação de anúncios no modo demonstrativo

**REF-40 · Nelson Nunes**

O módulo de anúncios possui três etapas (alimento, quantidade/validade e retirada) e lista as publicações associadas ao e-mail do doador na sessão local. A edição está disponível enquanto o anúncio estiver em `DISPONIVEL`. Para cancelar, o usuário deve informar uma justificativa.

## Arquivos incluídos

- `FormularioDoacao.tsx`: formulário, validações e confirmação da publicação.
- `GerenciarAnuncios.tsx`: consulta, edição, cancelamento e estado vazio.
- `CicloDoacaoContext.tsx`: gerenciamento de estado e persistência por conta demonstrativa.
- `regrasDoacao.ts`: regras e tipos reutilizáveis testáveis sem navegador.
- `App.tsx`, `routes/index.tsx` e `Sidebar.tsx`: integração com rotas protegidas da REF-31.
- `styles/doacoes.css`: estilos próprios das duas telas.

## Rotas

- `/painel/doador/publicar`
- `/painel/doador/anuncios`

## Persistência

A chave `refeicao-solidaria:anuncios:v1:<email>` separa registros por usuário. O `localStorage` não representa banco de dados, não sincroniza abas em tempo real e não é seguro para produção. Os anúncios locais não aparecem na API e vice-versa.

## Uso

1. Entre no login demonstrativo com perfil `DOADOR`.
2. Abra **Publicar doação** na barra lateral.
3. Complete as três etapas, com datas futuras e aceite.
4. Acesse **Meus anúncios**, edite uma publicação disponível e depois cancele com justificativa.
5. Atualize a página e confira a permanência dos registros.

A inspeção automática cobre as regras puras do módulo. Os testes de interface no navegador devem ser feitos após integração na aplicação React real.
