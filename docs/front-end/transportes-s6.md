# Transporte demonstrativo — REF-56

O `TransporteContext` deriva oportunidades de solicitações **aprovadas** pela REF-44, cruzando `PedidoDemo` e o catálogo local de anúncios. Ao assumir, o voluntário muda o estado para `ASSUMIDO`; confirma a coleta (`EM_TRANSITO`) e a entrega (`ENTREGUE`). Os transportes são persistidos em `localStorage`.

A autorização demonstrativa é feita pelo `AuthContext` da Sprint 2. Não há autenticação do lado do servidor e as ações de transporte não sincronizam a API nem atualizam automaticamente o status de recebimento da instituição. O local de entrega é informado pela instituição fora deste fluxo; a tela não inventa endereço.

Rotas: `/painel/voluntario`, `/painel/voluntario/transportes`, `/painel/voluntario/coletas`, `/painel/voluntario/historico`.

Para demonstrar, entre como doador, publique uma oferta válida; entre como instituição, solicite; volte como doador e aprove; por fim, entre como voluntário e conclua a entrega. Use o mesmo navegador para preservar os dados.
