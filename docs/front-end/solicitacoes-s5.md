# Fluxo local de solicitações

As rotas da REF-44 ficam disponíveis apenas nos perfis correspondentes:

- Instituição: `/painel/instituicao/doacoes`, `/painel/instituicao/solicitacoes`, `/painel/instituicao/recebimento`.
- Doador: `/painel/doador/solicitacoes`.

**Sequência de demonstração (no mesmo navegador):** entrar como doador → publicar um alimento com validade futura → sair → entrar como instituição → buscar oferta e solicitar → sair → entrar com o doador original → aprovar/recusar → retornar à instituição → confirmar o recebimento do pedido aprovado.

As publicações da REF-40 continuam armazenadas por e-mail do doador; o feed consulta essas chaves do `localStorage` para compor um catálogo compartilhado no **mesmo navegador e mesma origem**. Pedidos ficam na chave `refeicao-solidaria:solicitacoes:v1`. Aprovar desconta a quantidade do saldo calculado nas telas de solicitações; não altera diretamente o registro original da publicação da REF-40. A tela `GerenciarAnuncios` foi ajustada para exibir o saldo calculado e restringir edição e cancelamento quando há pedidos aprovados.

A confirmação `RECEBIDA` existe apenas no navegador e não no enum JPA da Sprint 3. A API REST de Robson é outro fluxo, baseado em IDs numéricos e PostgreSQL. Não há sincronização nem autenticação remota.

**Observação:** após publicar/editar/cancelar anúncio, recarregue o feed quando alternar de perfil para atualizar a lista. Evite manter abas simultâneas para não criar divergências no armazenamento local.
