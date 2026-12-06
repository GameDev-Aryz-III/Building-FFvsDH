# Registro de Decisões

## Farms & Forges VS Dungeons & Hordes

Este documento preserva os IDs e o histórico das decisões existentes.
**Confirmado** significa aprovado como direção ou requisito, não que esteja
implementado. O estado do código é registrado em
[`STATUS_DO_PROJETO.md`](./STATUS_DO_PROJETO.md).

## Estados usados

- **CONFIRMADO:** aprovado pelo responsável do projeto.
- **PENDENTE:** tema conhecido/discutido, mas sem regra final aprovada.
- **A CONFIRMAR:** não é possível comprovar a origem, aprovação ou escopo;
  requer confirmação antes de ser tratado como regra.
- **IMPLEMENTADO / NÃO IMPLEMENTADO:** estado técnico, não estado de decisão.

## Decisões confirmadas

### Identidade e produto

| ID | Decisão | Estado |
|---|---|---|
| D001 | Nome provisório: Farms & Forges VS Dungeons & Hordes; disponibilidade deve ser verificada antes de lançamento público. | CONFIRMADO |
| D002 | Jogo gratuito. | CONFIRMADO |
| D003 | Plataforma de navegador. | CONFIRMADO |
| D004 | Experiência single-player. | CONFIRMADO |
| D005 | Apresentação 2D com profundidade. | CONFIRMADO |
| D006 | Fantasia medieval com identidade própria. | CONFIRMADO |
| D007 | Priorizar jogabilidade na alfa. | CONFIRMADO |

### Escopo e gameplay

| ID | Decisão | Estado |
|---|---|---|
| D008 | Propriedade inicial com casa, terreno cultivável e ferraria abandonada. | CONFIRMADO |
| D009 | Sem animais inicialmente. | CONFIRMADO |
| D010 | Dungeon principal inicial com três andares. | CONFIRMADO |
| D011 | Mineração integrada à dungeon. | CONFIRMADO |
| D012 | Uma área segura na dungeon. | CONFIRMADO |
| D013 | Grupo com protagonista e até três companheiros. | CONFIRMADO |
| D014 | Formações A e B desde o início. | CONFIRMADO |
| D015 | Sem recrutamento de companheiros inicialmente na alfa. | CONFIRMADO |
| D016 | Nível máximo geral 5 na versão inicial; não define nível máximo das habilidades. | CONFIRMADO |
| D017 | Uma horda por estação. | CONFIRMADO |
| D018 | Cinco waves por horda. | CONFIRMADO |
| D019 | Habilidades utilizáveis durante as hordas. | CONFIRMADO |
| D020 | Sem multiplayer na alfa. | CONFIRMADO |
| D021 | Conquistas não são prioridade da alfa. | CONFIRMADO |

### Equipamentos e economia

| ID | Decisão | Estado |
|---|---|---|
| D022 | Slots: capacete, armadura superior, armadura inferior, botas, braceletes e mãos. | CONFIRMADO |
| D023 | Moeda denominada Real. | CONFIRMADO |
| D024 | Todo item deve possuir função de cálculo de preço de venda. | CONFIRMADO |
| D025 | Equipamentos básicos relativamente caros nas lojas. | CONFIRMADO como direção |
| D026 | Livros de conhecimento relativamente acessíveis. | CONFIRMADO como direção |

### Conta e persistência

| ID | Decisão | Estado |
|---|---|---|
| D027 | Login por Google. | CONFIRMADO para a versão planejada |
| D028 | Conta com nome e e-mail. | CONFIRMADO para a versão planejada |
| D029 | Progresso persistente. | CONFIRMADO para a versão planejada |

D027–D029 são requisitos aprovados, mas não descrevem a etapa do protótipo nem
comprovam implementação. O escopo e o roadmap organizam quando serão
desenvolvidos. Acesso de visitante é uma questão separada e ainda a confirmar.

### Tecnologia

| ID | Decisão | Estado |
|---|---|---|
| D030 | TypeScript. | CONFIRMADO como tecnologia do projeto |
| D031 | React. | CONFIRMADO como tecnologia do projeto |
| D032 | Phaser. | CONFIRMADO como tecnologia do projeto |
| D033 | Vite. | CONFIRMADO como tecnologia do projeto |
| D034 | Supabase para autenticação/persistência planejadas. | CONFIRMADO como escolha |
| D035 | Vitest. | CONFIRMADO como ferramenta prevista |
| D036 | Playwright. | CONFIRMADO como ferramenta prevista |
| D037 | ESLint. | CONFIRMADO como ferramenta do projeto |
| D038 | Git e GitHub. | CONFIRMADO como ferramentas de versionamento |

O estado de instalação e uso de cada ferramenta é técnico e consta em
[`STATUS_DO_PROJETO.md`](./STATUS_DO_PROJETO.md).

### Direções de design

| ID | Direção | Estado |
|---|---|---|
| D039 | Progressão por nível geral e habilidades individuais. | CONFIRMADO |
| D040 | Liberdade para desenvolver várias habilidades. | CONFIRMADO |
| D041 | Conhecimento e estudo como parte da progressão. | CONFIRMADO |
| D042 | Combate estratégico integrado à progressão. | CONFIRMADO |
| D043 | Hordas inspiradas em Auto Chess e Tower Defense, sem copiar esses gêneros. | CONFIRMADO |
| D044 | Algumas atividades podem continuar em segundo plano. | CONFIRMADO como princípio |
| D045 | Sistemas devem se integrar, não funcionar isoladamente. | CONFIRMADO |

## Decisões pendentes

Os IDs P001–P017 são preservados. Os assuntos permanecem pendentes enquanto
não houver aprovação explícita de regras detalhadas.

| ID | Assunto | Pendência |
|---|---|---|
| P001 | Velocidade do tempo | Definir conversão entre tempo real e tempo do jogo. |
| P002 | Calendário | Definir duração de dias, estações e anos. |
| P003 | Atributos | Confirmar nomenclatura e efeitos; diferenciar Vigor/Vitalidade como possível atributo do recurso físico provisoriamente chamado energia/vigor. |
| P004 | Recursos | Definir fórmulas de vida, energia/recurso físico, mana e regeneração; confirmar nomes e relações. |
| P005 | Combate | Definir alcance, precisão, defesa, dano, iniciativa e demais regras. |
| P006 | Habilidades | Definir lista, progressão e efeitos. |
| P007 | Conhecimento | Definir livros, custos, requisitos e desbloqueios. |
| P008 | Equipamentos | Definir atributos, raridade e requisitos. |
| P009 | Fabricação | Definir receitas, custos, tempos e probabilidades. |
| P010 | Economia | Definir fórmula de preço e margens comerciais. |
| P011 | Agricultura | Definir cultivos, crescimento e calendário. |
| P012 | Companheiros | Definir origem/disponibilidade inicial, atributos, comportamento e controle. |
| P013 | Dungeon | Definir distribuição de inimigos, recursos e obstáculos. |
| P014 | Hordas | Definir tabuleiro, posicionamento, unidades e regras. |
| P015 | Aleatoriedade | Definir dados, rolagens e transparência dos cálculos. |
| P016 | Sono | Definir duração, recuperação e consequências. |
| P017 | Narrativa | Confirmar ou descartar a introdução por reencarnação. |

## Assuntos a confirmar

Os itens abaixo não são decisões aprovadas nem substituem os itens pendentes.
O usuário informou que acesso de visitante foi discutido para a primeira
versão, mas os documentos anteriores não registravam o conteúdo ou a aprovação
dessa discussão. A ausência documental não prova que ela nunca ocorreu.

| Referência | Assunto | O que falta confirmar |
|---|---|---|
| ACONF-01 | Acesso de visitante | Se haverá acesso sem login na primeira versão, em qual etapa e como seus dados/progresso serão tratados. Não presumir salvamento local ou vínculo posterior a uma conta Google. |
| ACONF-02 | Controles de combate | Se foram aprovados e como funcionariam mouse esquerdo/direito, seleção de alvo, direcionamento pelo cursor, ataques com mão direita/esquerda, segurar comando para mirar e ataque automático após selecionar alvo. |
| ACONF-03 | Atalhos de combate | Se habilidades usam teclas 1–4, ultimate usa a tecla 4, consumíveis usam 5–8 e se haverá remapeamento. A tecla 4 apresenta sobreposição aparente entre habilidade e ultimate. |

Os tópicos ACONF-02 e ACONF-03 foram levantados para verificação; não há
comportamento confirmado. Controles WASD/setas e Esc vistos no protótipo são
implementações técnicas da cena, não aprovação dessas mecânicas.

## Processo de alteração

Decisões confirmadas só podem ser alteradas mediante solicitação ou aprovação
explícita. Ao alterar uma decisão:

1. preservar o registro anterior;
2. registrar a nova decisão e sua motivação;
3. atualizar documentos dependentes;
4. distinguir aprovação de implementação.

Uma sugestão, hipótese, item de roadmap ou implementação provisória não é uma
decisão confirmada.
