# Glossário

## Farms & Forges VS Dungeons & Hordes

Este documento define os termos utilizados na documentação e no desenvolvimento do jogo.

Os termos deverão ser utilizados de maneira consistente na interface, no código e nos documentos.

## 1. Conceitos gerais

| Termo         | Significado                                                           |
| ------------- | --------------------------------------------------------------------- |
| Alfa          | Primeira versão jogável destinada à validação dos sistemas principais |
| Single-player | Experiência para um único jogador                                     |
| Progressão    | Evolução do personagem e de suas habilidades                          |
| Propriedade   | Área pertencente ao jogador                                           |
| Região        | Área geográfica do mundo                                              |
| Dungeon       | Masmorra explorável com inimigos, recursos e desafios                 |
| Horda         | Evento de defesa da vila contra ondas de inimigos                     |
| Wave          | Uma das etapas de um evento de horda                                  |

## 2. Personagem e combate

| Termo       | Significado                                                  |
| ----------- | ------------------------------------------------------------ |
| HP          | Pontos de vida                                               |
| Mana        | Recurso utilizado por determinadas habilidades               |
| Vigor (atributo provisório) | Possível atributo de resistência física; nome e efeitos pendentes. Não confundir com o recurso físico. |
| Energia/vigor (recurso provisório) | Recurso relacionado a ações físicas; nome, limites e regras pendentes. |
| Atributo    | Característica que influencia o desempenho do personagem     |
| Habilidade  | Competência individual que pode evoluir                      |
| Nível geral | Indicador amplo de progressão do personagem                  |
| Equipamento | Item equipado para modificar capacidades ou fornecer funções |
| Slot        | Espaço destinado a um tipo de equipamento                    |
| CA          | Classe de armadura, relacionada à defesa                     |
| Tanque      | Papel de combate voltado à resistência e proteção            |
| Suporte     | Papel voltado ao auxílio do grupo                            |
| Formação    | Organização dos integrantes do grupo para uma situação       |

## 3. Profissões e economia

| Termo          | Significado                                                        |
| -------------- | ------------------------------------------------------------------ |
| Profissão      | Atividade especializada que pode ser desenvolvida                  |
| Conhecimento   | Conteúdo aprendido que pode desbloquear ou melhorar possibilidades |
| Fabricação     | Produção de itens a partir de materiais e receitas                 |
| Receita        | Conjunto de requisitos para fabricar um item                       |
| Material       | Recurso utilizado em fabricação ou outras atividades               |
| Recurso        | Elemento coletável ou utilizável nos sistemas do jogo               |
| Preço de venda | Valor calculado para comercializar um item                         |
| Real           | Moeda utilizada no jogo                                            |

## 4. Tempo e calendário

| Termo                      | Significado                                                         |
| -------------------------- | ------------------------------------------------------------------- |
| Tempo real                 | Tempo efetivamente transcorrido fora do jogo                        |
| Tempo de jogo              | Tempo transcorrido dentro do mundo                                  |
| Dia                        | Unidade de calendário do jogo                                       |
| Estação                    | Período do calendário utilizado para organizar eventos e atividades |
| Ano                        | Ciclo completo do calendário                                        |
| Atividade em segundo plano | Atividade que continua enquanto o jogador executa outras ações      |

## 5. Tecnologias

| Termo      | Significado                                                                     |
| ---------- | ------------------------------------------------------------------------------- |
| React      | Biblioteca utilizada para construir a interface                                 |
| Phaser     | Framework utilizado para o mundo 2D                                             |
| Vite       | Ferramenta de desenvolvimento e build                                           |
| TypeScript | Linguagem utilizada no desenvolvimento                                          |
| Supabase   | Plataforma escolhida para autenticação e persistência planejadas; integração ainda não implementada |
| PostgreSQL | Sistema de banco de dados relacional previsto por meio do Supabase              |
| Vitest     | Ferramenta prevista para testes unitários; ainda não configurada                |
| Playwright | Ferramenta prevista para testes de ponta a ponta; ainda não configurada         |
| ESLint     | Ferramenta de análise e padronização de código                                  |
| RLS        | Row Level Security, mecanismo de controle de acesso por linha no banco de dados |
| Build      | Processo de geração da versão compilada do projeto                              |
| Mock       | Substituição controlada de uma dependência durante testes                       |

## 6. Convenções

- Utilizar os termos oficiais deste documento.
- Evitar nomes diferentes para o mesmo conceito.
- Utilizar nomes em inglês no código quando isso favorecer a consistência técnica.
- Manter os textos da interface em português brasileiro inicialmente.
- Atualizar este glossário quando novos conceitos forem incorporados.

## 7. Estados da documentação

| Estado | Significado |
|---|---|
| CONFIRMADO | Decisão aprovada; não implica que exista no código. |
| PENDENTE | Tema conhecido sem regra final aprovada. |
| A CONFIRMAR | Origem, aprovação ou escopo não comprovado; exige confirmação. |
| IMPLEMENTADO | Comportamento presente no código e verificado, conforme o status técnico. |
| NÃO IMPLEMENTADO | Requisito ou funcionalidade ausente do código, conforme o status técnico. |

## 8. Termos ainda sujeitos a definição

Alguns conceitos ainda não possuem nomenclatura definitiva:

- Vigor ou Vitalidade como atributo, separado do recurso físico energia/vigor.
- Nome oficial das formações e posições.
- Categorias completas de itens.
- Categorias de habilidades e profissões.
- Terminologia específica das mecânicas de combate.
- **Acesso de visitante:** tema informado como discutido, mas aprovação,
  escopo e comportamento ainda a confirmar.

Não estabelecer nomenclaturas definitivas sem aprovação.
