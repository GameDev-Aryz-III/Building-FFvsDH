# Game Design Document

## Farms & Forges VS Dungeons & Hordes

Este é o documento central das regras e relações de gameplay. Ele consolida
decisões aprovadas sem preencher lacunas com hipóteses. O estado de cada
funcionalidade no código está em [`STATUS_DO_PROJETO.md`](./STATUS_DO_PROJETO.md);
o registro de decisões e pendências está em [`DECISOES.md`](./DECISOES.md).

### Como ler os estados

- **CONFIRMADO:** direção ou requisito aprovado; não implica implementação.
- **PENDENTE:** assunto conhecido, mas suas regras ainda não foram aprovadas.
- **A CONFIRMAR:** a origem, aprovação ou escopo não pode ser comprovado pelos
  documentos; não tratar como regra.
- **IMPLEMENTADO / NÃO IMPLEMENTADO:** estado do código, registrado no status
  técnico e não inferido a partir deste documento.

## 1. Estrutura geral

**CONFIRMADO:** o jogo integra RPG e progressão, profissões e habilidades,
agricultura e propriedade, fabricação e economia, exploração de mundo e
dungeons, combate individual e em grupo e defesa da vila contra hordas.
O jogador deve poder alternar entre atividades; as relações entre elas são
parte do design.

## 2. Personagem e progressão

### 2.1. Progressão geral

- **CONFIRMADO:** há um nível geral e níveis/experiência próprios para
  habilidades. O jogador não precisa escolher uma classe exclusiva.
- **CONFIRMADO:** o nível máximo geral da versão inicial é **5** (D016).
  Essa decisão não determina níveis máximos de habilidades.
- **PENDENTE:** experiência necessária por nível, fontes e fórmulas de
  progressão, recompensas por nível e regras de reinício ou redistribuição.

### 2.2. Habilidades e profissões

- **CONFIRMADO:** atividades concedem experiência às habilidades
  correspondentes; desenvolver uma habilidade não deve impedir desenvolver
  outras.
- **PENDENTE:** lista definitiva, níveis máximos, fontes exatas de experiência,
  efeitos, desbloqueios e recompensas.

### 2.3. Atributos

Os atributos discutidos são **Força, Destreza, Inteligência, Vigor ou
Vitalidade e Sorte**.

- **PENDENTE:** nomenclatura definitiva do atributo de resistência física,
  efeitos, fórmulas, distribuição de pontos e relações com combate/profissões.
- **Importante:** o possível atributo chamado Vigor não deve ser confundido com
  o recurso de ações físicas descrito abaixo. Até confirmação, são conceitos
  distintos, com nomes ainda sujeitos a definição.

### 2.4. Recursos do personagem

Foram discutidos **pontos de vida (HP), classe de armadura (CA), energia ou
vigor e mana**.

- **PENDENTE:** nome definitivo do recurso físico, limites, cálculo,
  regeneração, consumo e efeitos.
- **PENDENTE:** fórmulas e relações entre atributos e recursos.
- Não presumir que o recurso chamado provisoriamente de vigor seja o atributo
  Vigor/Vitalidade.

### 2.5. Classes e estilos

- **CONFIRMADO:** não haverá classe obrigatória; o estilo resulta da combinação
  de habilidades, atributos, conhecimentos e equipamentos.
- **CONFIRMADO como exemplos, não classes exclusivas:** linha de frente/tanque,
  suporte/curandeiro, mago, arqueiro, lanceiro, guerreiro e bárbaro.
- **PENDENTE:** regras que diferenciam cada estilo e os efeitos de suas
  combinações.

## 3. Equipamentos e inventário

- **CONFIRMADO:** slots previstos: capacete, armadura superior, armadura
  inferior, botas, braceletes e mãos.
- **CONFIRMADO:** itens podem vir de coleta, agricultura, mineração,
  fabricação, comércio e exploração.
- **PENDENTE:** categorias completas de itens, atributos, raridades,
  requisitos, durabilidade, limites e organização do inventário.
- **PENDENTE:** regras para os itens nas mãos e como armas/equipamentos
  interagem com as regras de combate.

## 4. Conhecimento e estudo

- **CONFIRMADO:** conhecimento e estudo fazem parte da progressão; podem
  desbloquear possibilidades ou melhorar atividades. Livros e materiais de
  estudo podem participar da economia.
- **PENDENTE:** conteúdos, requisitos, custos, duração, efeitos e forma de
  aprendizado de cada conhecimento.

## 5. Propriedade e agricultura

- **CONFIRMADO:** a propriedade inicial inclui casa, terreno cultivável e uma
  ferraria abandonada a reconstruir. Animais não fazem parte do conteúdo
  inicial aprovado.
- **CONFIRMADO como direção:** agricultura deve se integrar à economia e à
  progressão.
- **PENDENTE:** cultivos, preparo do solo, plantio, crescimento, colheita,
  calendário, ferramentas, custos e efeitos das estações.

## 6. Ferraria e fabricação

- **CONFIRMADO:** reconstruir a ferraria permite desenvolver fabricação
  associada à profissão de ferreiro; materiais da exploração/mineração devem
  integrar-se a esse sistema.
- **PENDENTE:** receitas, requisitos, custos, duração, qualidade,
  probabilidades, falhas e relação exata entre conhecimento e fabricação.

## 7. Mineração e dungeon

- **CONFIRMADO:** a dungeon principal da alfa possui três andares, mineração
  integrada e uma área segura.
- **PENDENTE:** distribuição de recursos, inimigos, obstáculos e acessos;
  regras de progressão entre andares e funcionamento da área segura.

## 8. Grupo e companheiros

- **CONFIRMADO:** grupo composto pelo protagonista e até três companheiros;
  formações A e B disponíveis desde o início.
- **CONFIRMADO:** recrutamento de companheiros não será implementado
  inicialmente na alfa.
- **PENDENTE:** origem/disponibilidade dos companheiros iniciais, atributos,
  comportamento, controle, progressão e regras de formação.
- A existência das formações não define automaticamente quem as preenche nem
  como os integrantes são obtidos.

## 9. Combate e controles

- **CONFIRMADO:** combate estratégico integrado à progressão; atributos,
  habilidades, equipamentos, composição do grupo, posicionamento e recursos
  são dimensões relevantes. O jogador deve participar ativamente.
- **PENDENTE:** iniciativa, alcance, precisão, defesa, dano, estados,
  movimentação durante o combate, alvos, fórmulas e comportamento das
  habilidades.
- **A CONFIRMAR:** comandos de mouse, seleção de alvo, direcionamento de
  ataques pelo cursor, ataques com mão direita/esquerda, segurar comando para
  direcionar, ataque automático após selecionar alvo, teclas 1–4 para
  habilidades, tecla 4 como ultimate, teclas 5–8 para consumíveis e
  remapeamento. Os documentos consultados não comprovam que essas opções
  tenham sido aprovadas nem especificam seus comportamentos.
- A combinação “habilidade na tecla 4” e “ultimate na tecla 4” apresenta uma
  sobreposição aparente, caso ambos se apliquem; não resolver sem confirmação.
- Os controles WASD/setas existentes são controles do protótipo, não uma
  especificação aprovada do combate.

## 10. Hordas

- **CONFIRMADO:** uma horda por estação, cinco waves por evento e habilidades
  utilizáveis durante o combate.
- **CONFIRMADO como inspiração:** Auto Chess e Tower Defense, sem reproduzir
  integralmente esses gêneros.
- **PENDENTE:** tabuleiro, posicionamento, unidades, composição, resolução das
  waves, preparo, recompensas e regras completas. O tabuleiro 8×8 e pesos
  inspirados em peças de xadrez foram discutidos, mas não confirmados.

## 11. Tempo, calendário e atividades

- **CONFIRMADO:** o jogo terá tempo e estações; eventos de horda se organizam
  por estação.
- **PENDENTE:** conversão de tempo real, duração de dias/estações/anos e
  calendário completo. Foram consideradas razões de 1 s real para 1, 10,
  2,5 ou 3 minutos de jogo, sem decisão final.
- **CONFIRMADO como princípio:** algumas atividades podem continuar em segundo
  plano; fundição foi citada como exemplo.
- **PENDENTE:** quais atividades continuam, duração, condições e possibilidade
  de interrupção. Não presumir que todas funcionam da mesma forma.

## 12. Sono e recuperação

- **PENDENTE:** sono como mecanismo de recuperação, quantidade de horas,
  efeitos de cansaço/insônia e possível uso de café foram discutidos, mas não
  estão confirmados como regras.

## 13. Economia e comércio

- **CONFIRMADO:** moeda chamada **Real**; todo item deve possuir uma função de
  cálculo de preço de venda; comércio inicial deve incluir equipamentos
  básicos e livros de conhecimento.
- **CONFIRMADO como direção:** equipamentos básicos relativamente caros e
  livros de conhecimento relativamente acessíveis.
- **PENDENTE:** fórmula de preço, custos, margens, impostos, descontos,
  variação de mercado e operações comerciais.

## 14. Aleatoriedade e transparência

- **CONFIRMADO como princípio:** cálculos importantes devem ser transparentes
  ao jogador.
- **PENDENTE:** dados, rolagens, probabilidades e fórmulas aplicadas a hordas,
  fabricação, poções, feitiços e demais sistemas.

## 15. Conta e persistência

- **CONFIRMADO para a versão planejada:** login por Google; conta com nome e
  e-mail; progresso persistente; Supabase como plataforma prevista.
- **A CONFIRMAR:** foi relatada discussão sobre acesso de visitante para a
  primeira versão, mas os documentos disponíveis não registram escopo,
  aprovação ou comportamento. Não assumir modo sem login, salvamento local,
  migração de dados ou vínculo posterior com Google.
- **CONFIRMADO:** single-player; multiplayer fora da alfa.
- Conta, autenticação e persistência ainda não significam funcionalidades
  presentes no protótipo; consultar o status técnico.

## 16. Conquistas e narrativa

- **CONFIRMADO:** conquistas não são prioridade da alfa.
- **PENDENTE:** eventual sistema de conquistas e conteúdo detalhado.
- **PENDENTE:** introdução por reencarnação; a narrativa inicial deve ser
  suficiente para contextualizar jogador, propriedade e região.

## 17. Integração entre sistemas

**CONFIRMADO:** agricultura pode alimentar economia/fabricação; exploração
fornece recursos; conhecimento amplia possibilidades; fabricação contribui
para progressão e combate; hordas devem valorizar preparação. Estas relações
orientam o design, sem fixar fórmulas ou sequências obrigatórias.

## Referências

- Decisões numeradas e histórico: [`DECISOES.md`](./DECISOES.md).
- Conteúdo permitido na alfa: [`ESCOPO_ALFA.md`](./ESCOPO_ALFA.md).
- Implementação verificada: [`STATUS_DO_PROJETO.md`](./STATUS_DO_PROJETO.md).
