# Escopo da Versão Alfa

## Farms & Forges VS Dungeons & Hordes

Este documento define o conteúdo-alvo da alfa, não o que já existe no
protótipo. Para o estado do código, consulte
[`STATUS_DO_PROJETO.md`](./STATUS_DO_PROJETO.md). As regras detalhadas e
pendências estão em [`GAME_DESIGN.md`](./GAME_DESIGN.md) e
[`DECISOES.md`](./DECISOES.md).

## Estados e limites

- **CONFIRMADO:** requisito de produto/design aprovado para a alfa.
- **PENDENTE / A CONFIRMAR:** não implementar como regra final sem decisão.
- **IMPLEMENTADO / NÃO IMPLEMENTADO:** estado técnico descrito somente no
  status do projeto.
- Uma etapa do roadmap ou item deste escopo não comprova implementação nem
  autoriza assumir regras que ainda estejam pendentes.

## Objetivo

Validar que os sistemas centrais do jogo funcionem de maneira integrada. A
prioridade é consistência e jogabilidade, não volume de conteúdo.

## Conteúdo confirmado para a alfa

### Plataforma e acesso

- Jogo para navegador, single-player, com apresentação 2D com profundidade.
- Login por Google e progresso persistente estão confirmados como requisitos
  da versão planejada (D027–D029), não como parte já implementada do protótipo.
- Acesso de visitante foi informado como assunto discutido para a primeira
  versão, mas sua aprovação, etapa e comportamento não estão registrados:
  **A CONFIRMAR**. Não assumir modo sem login, persistência local ou migração/
  associação posterior de dados.

### Personagem, progressão e itens

- Personagem jogável, nível geral e progressão de habilidades.
- Nível máximo geral **5** na versão inicial; níveis máximos de habilidades
  continuam pendentes.
- Sistema inicial de atributos e recursos, quando suas regras forem definidas.
- Equipamentos e inventário.
- Slots confirmados: capacete, armadura superior, armadura inferior, botas,
  braceletes e mãos.

### Propriedade e região

- Propriedade com casa, terreno cultivável e ferraria abandonada a reconstruir.
- Sem animais inicialmente.
- Região inicial planejada com vila pequena, propriedade, guilda, floresta,
  dungeon principal e áreas próximas.

### Exploração e grupo

- Dungeon principal com três andares, mineração integrada e uma área segura.
- Grupo com protagonista e até três companheiros; formações A e B desde o
  início.
- Recrutamento de companheiros fora do escopo inicial da alfa. A origem/
  disponibilidade de companheiros iniciais permanece pendente.

### Propriedade, economia e defesa

- Agricultura, fabricação, ferraria e comércio inicial integrados aos outros
  sistemas.
- Moeda Real; função de cálculo de preço de venda para todos os itens.
- Equipamentos básicos relativamente caros e livros de conhecimento
  relativamente acessíveis, como direções confirmadas.
- Uma horda por estação, cinco waves por evento e habilidades utilizáveis
  durante as hordas.
- Regras detalhadas de todos esses sistemas permanecem sujeitas às pendências
  de [`DECISOES.md`](./DECISOES.md).

## Fora do escopo inicial

Não implementar na alfa sem nova decisão explícita:

- Multiplayer.
- Recrutamento de companheiros.
- Animais na propriedade.
- Novas cidades, grandes regiões ou expansão mitológica.
- Coliseu, arenas avançadas, templos especiais e novas dungeons além da
  principal.
- Sistema completo de conquistas.
- Narrativa extensa.
- Conteúdo que não seja necessário para validar os pilares centrais.

## Ordem de desenvolvimento

As etapas são dependências gerais; podem se sobrepor quando isso não assumir
regras ainda não definidas.

1. **Fundação:** estrutura, inicialização React/Phaser, integração, módulos,
   testes e preparação da persistência.
2. **Núcleo jogável:** personagem, mundo inicial, movimentação, interações,
   tempo/calendário e interface.
3. **Progressão:** nível geral, habilidades, atributos, equipamentos e
   inventário.
4. **Propriedade e economia:** terreno, agricultura, itens/recursos, preços,
   comércio e ferraria.
5. **Exploração e combate:** floresta, dungeon, mineração, combate, grupo e
   formações.
6. **Hordas:** evento sazonal, waves, preparação, combate em grupo, resultado e
   recompensas.
7. **Acesso e validação:** login Google, salvamento/carregamento, testes de
   integração e ponta a ponta e correções.

O protótipo atual cobre apenas parte da fundação e do núcleo jogável; não
representa uma alfa concluída. Consulte o status técnico para detalhes.

## Critérios de conclusão da alfa

A alfa estará funcional quando:

1. O jogador puder acessar o jogo pelo fluxo de conta aprovado e manter o
   progresso.
2. O mundo inicial puder ser explorado.
3. A propriedade puder ser utilizada.
4. A progressão, inventário e equipamentos funcionarem.
5. A economia permitir calcular preços e realizar operações previstas.
6. A dungeon oferecer exploração e mineração.
7. Combate, grupo e formações funcionarem segundo regras aprovadas.
8. Hordas puderem ser iniciadas e concluídas.
9. Os principais sistemas estiverem integrados e não houver falhas críticas.

O fluxo de visitante não é critério confirmado até resolver ACONF-01.

## Controle de escopo

Avaliar cada adição pela relevância para os pilares, necessidade para a alfa,
dependências, custo e impacto. A alfa deve ser pequena o suficiente para ser
concluída e completa o suficiente para demonstrar a identidade do jogo.
