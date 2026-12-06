$ErrorActionPreference = 'Stop'

# Execute este script na raiz do projeto.
$projectRoot = Get-Location
$docsPath = Join-Path $projectRoot 'docs'
New-Item -ItemType Directory -Path $docsPath -Force | Out-Null

$content = @'
# CLAUDE.md

## Sobre o projeto

**Farms & Forges VS Dungeons & Hordes** é um jogo gratuito, single-player, 2D com profundidade, desenvolvido para navegadores.

O projeto combina RPG, exploração, progressão de habilidades, profissões, fabricação de itens, agricultura, gerenciamento de recursos e defesa contra hordas.

A proposta central é oferecer uma experiência de RPG em que o jogador tenha liberdade para desenvolver diferentes habilidades e construir sua própria trajetória, sem depender de uma classe fixa.

## Documentação oficial

Antes de implementar ou modificar qualquer funcionalidade, consulte os documentos relevantes:

- `docs/VISAO_GERAL.md`: conceito, identidade e direção do jogo.
- `docs/GAME_DESIGN.md`: mecânicas e regras dos sistemas.
- `docs/ESCOPO_ALFA.md`: funcionalidades permitidas na versão alfa.
- `docs/DECISOES.md`: decisões já confirmadas.
- `docs/ROADMAP.md`: possibilidades e planos futuros.
- `docs/ARQUITETURA.md`: estrutura técnica e responsabilidades.
- `docs/GLOSSARIO.md`: terminologia oficial.

O `README.md` contém as instruções de instalação, execução e testes.

Em caso de divergência, não escolha arbitrariamente uma interpretação. Identifique o conflito e solicite esclarecimento.

## Regras fundamentais de desenvolvimento

1. Respeite o escopo da versão alfa. Não implemente funcionalidades futuras apenas porque parecem interessantes ou úteis.
2. Não altere decisões confirmadas sem autorização.
3. Não invente regras de gameplay quando a documentação não fornecer informações suficientes.
4. Não adicione dependências, bibliotecas ou serviços sem necessidade justificada.
5. Não introduza novas camadas arquiteturais sem avaliar seu impacto e explicar a necessidade.
6. Não faça refatorações amplas quando a tarefa solicitar uma alteração específica.
7. Preserve funcionalidades existentes, salvo quando a tarefa exigir explicitamente sua modificação.
8. Mantenha a lógica de jogo separada da apresentação visual.
9. Priorize código legível, modular, tipado e testável.
10. Não implemente sistemas antecipadamente apenas para supostamente facilitar expansões futuras.

## Organização técnica

A arquitetura utiliza:

- **TypeScript:** linguagem principal.
- **React:** interfaces, menus, inventário, HUD e elementos tradicionais da aplicação.
- **Phaser:** mundo 2D, cenas, entidades, movimentação, animações e interações.
- **Vite:** desenvolvimento e build.
- **Supabase:** autenticação e persistência de dados.
- **Vitest:** testes unitários.
- **Playwright:** testes de ponta a ponta.

React e Phaser devem trabalhar de maneira coordenada, evitando duplicação desnecessária de estado.

Consulte `docs/ARQUITETURA.md` antes de definir a organização de novos módulos.

## Fluxo de trabalho

Para cada tarefa:

1. Entenda o objetivo solicitado.
2. Consulte os documentos relacionados.
3. Examine o código existente antes de modificá-lo.
4. Identifique os arquivos envolvidos.
5. Apresente um plano breve quando a tarefa envolver múltiplos arquivos ou mudanças estruturais.
6. Implemente a menor alteração coerente com o objetivo.
7. Execute os testes pertinentes.
8. Corrija regressões introduzidas pela alteração.
9. Atualize a documentação quando uma regra, comportamento ou decisão mudar.

Não considere uma funcionalidade concluída apenas porque o código foi escrito. Verifique seu funcionamento sempre que possível.

## Tratamento de dúvidas

Se uma informação estiver ausente:

- Não transforme uma hipótese em regra oficial.
- Não escolha arbitrariamente entre alternativas relevantes.
- Não faça perguntas sobre decisões que já estejam documentadas.
- Se a dúvida não impedir o trabalho, registre-a como pendência e prossiga com o que estiver definido.
- Se impedir uma implementação correta, faça uma pergunta objetiva antes de avançar.

## Testes e qualidade

- Escreva testes para regras importantes da lógica de jogo.
- Evite testes que dependam desnecessariamente de interfaces gráficas.
- Utilize mocks quando integrações externas ou componentes visuais dificultarem testes isolados.
- Verifique o build após alterações relevantes.
- Não remova testes apenas para fazer uma implementação passar.
- Não ignore erros de TypeScript, lint ou testes sem explicar o motivo.

## Segurança e persistência

- Nunca exponha chaves secretas no código enviado ao navegador.
- Utilize corretamente as políticas de segurança do Supabase, incluindo RLS quando aplicável.
- Valide dados recebidos e enviados.
- Não confie exclusivamente no cliente para operações que precisem de validação de segurança.

## Atualização da documentação

Quando uma implementação modificar uma regra já documentada:

1. Identifique o documento afetado.
2. Atualize seu conteúdo.
3. Mantenha `DECISOES.md` coerente com as decisões confirmadas.
4. Não registre sugestões ou hipóteses como decisões aprovadas.

A documentação deve representar o comportamento real do jogo, não funcionalidades imaginadas.

## Comunicação ao concluir uma tarefa

Ao terminar, informe:

- O que foi implementado.
- Quais arquivos foram criados ou modificados.
- Quais testes foram executados e seus resultados.
- Quais problemas permanecem.
- Quais decisões ainda dependem de aprovação.

Explique escolhas técnicas relevantes de maneira compreensível, sem presumir que o usuário conheça profundamente todas as ferramentas utilizadas.

## Princípio geral

**Implemente o jogo que foi planejado, não o jogo que você imagina que deveria ter sido planejado.**

A documentação e as decisões do projeto são a referência. A criatividade deve ser aplicada à solução dos problemas, não à alteração silenciosa dos requisitos.
'@
$content | Set-Content -LiteralPath (Join-Path $projectRoot 'CLAUDE.md') -Encoding utf8
Write-Host 'Criado: CLAUDE.md'

$content = @'
# Farms & Forges VS Dungeons & Hordes

## Visão Geral do Projeto

## 1. Identidade

**Nome provisório:** Farms & Forges VS Dungeons & Hordes

**Gênero:** RPG, simulação, exploração, gerenciamento e defesa estratégica.

**Plataforma:** Navegadores de internet.

**Modelo:** Gratuito, single-player.

**Estilo visual:** 2D com profundidade.

**Idioma inicial:** Português brasileiro.

O nome é provisório e deverá passar por uma verificação de disponibilidade antes de qualquer lançamento público.

## 2. Conceito

Farms & Forges VS Dungeons & Hordes é um RPG de fantasia medieval que combina a liberdade de desenvolvimento de personagem e exploração com a administração de uma propriedade, profissões, fabricação de equipamentos e enfrentamentos estratégicos contra hordas.

A proposta pode ser resumida como:

**Um Stardew Valley com foco em RPG, exploração, profissões e combate.**

O jogador não é obrigado a seguir uma classe predefinida. Pode desenvolver diferentes habilidades, aprender conhecimentos, fabricar equipamentos, explorar masmorras, cultivar a propriedade e construir sua própria maneira de enfrentar os desafios.

O jogo deve oferecer uma sensação constante de evolução: sempre haverá alguma habilidade para aprimorar, algum recurso para obter, alguma estrutura para reconstruir ou algum desafio para enfrentar.

## 3. Pilares de design

### 3.1. Liberdade de progressão

O jogador pode desenvolver diferentes habilidades sem ficar permanentemente preso a uma classe.

A especialização deve surgir das escolhas, dos investimentos e das atividades realizadas.

### 3.2. Profissões e conhecimento

As profissões fazem parte da progressão principal.

O jogador deve conseguir aprender, praticar e aprimorar atividades como agricultura, mineração, fabricação e outras profissões que forem incorporadas ao jogo.

O conhecimento também deve ter valor próprio, permitindo desbloquear possibilidades e melhorar a eficiência das atividades.

### 3.3. Exploração e descoberta

O mundo deve recompensar a curiosidade.

Masmorras, áreas naturais, recursos, inimigos e locais especiais devem oferecer motivos para o jogador explorar e retornar a regiões já conhecidas.

### 3.4. Administração da propriedade

A propriedade é uma base importante para a experiência.

O jogador poderá cultivar recursos, utilizar estruturas de produção e reconstruir instalações importantes, começando por uma ferraria abandonada.

### 3.5. Combate e estratégia

O combate individual deve coexistir com confrontos em grupo e eventos de defesa contra hordas.

A estratégia deve valorizar composição, posicionamento, equipamentos e habilidades, sem reduzir o jogador a um espectador.

### 3.6. Progressão contínua

O jogo deve equilibrar atividades tranquilas e desafios.

O jogador precisa ter liberdade para alternar entre agricultura, fabricação, exploração, treinamento e combate, sem que uma atividade torne as demais irrelevantes.

## 4. Experiência desejada

A experiência deve alternar entre momentos de preparação, desenvolvimento e desafio.

O jogador pode passar um período cuidando da propriedade, aprimorando equipamentos e estudando conhecimentos. Em seguida, pode organizar seu grupo, explorar uma dungeon ou preparar a defesa da vila contra uma horda.

Nenhum desses sistemas deve existir isoladamente. A economia, as profissões, a exploração e o combate devem alimentar uns aos outros.

Exemplo de ciclo:

1. Cultivar ou coletar recursos.
2. Utilizar recursos na fabricação de itens.
3. Melhorar equipamentos e conhecimentos.
4. Explorar regiões e enfrentar inimigos.
5. Obter novos materiais e recompensas.
6. Fortalecer a propriedade e preparar desafios futuros.

Esse ciclo é ilustrativo e não estabelece uma sequência obrigatória.

## 5. Mundo e ambientação

O universo é uma fantasia medieval com espaço para referências mitológicas reinterpretadas em uma mitologia própria.

A versão inicial será concentrada em uma região pequena, permitindo desenvolver os sistemas fundamentais antes de expandir o mapa.

### Região inicial

A versão alfa considera:

- Uma vila pequena.
- A propriedade do jogador.
- Uma guilda.
- Uma floresta.
- Uma dungeon principal.
- Áreas próximas para exploração e obtenção de recursos.

A região deve parecer parte de um mundo maior, mesmo que seus limites sejam pequenos inicialmente.

## 6. Expansão do universo

O mundo poderá crescer com a inclusão de novas regiões e sistemas.

Possibilidades discutidas:

- Novas vilas e cidades.
- Estradas e regiões intermediárias.
- Biomas distintos.
- Templos e locais mitológicos.
- Arenas e coliseus.
- Novas dungeons.
- Equipamentos e artefatos especiais.

Exemplos conceituais de conteúdo futuro:

- Um templo associado a monges, macacos e uma figura inspirada em Wukong, com um bastão especial.
- Um coliseu associado a Ares e artefatos de combate.
- Uma dungeon ligada a Yggdrasil e a um artefato inspirado em Mjölnir.

Essas referências são pontos de partida criativos. O jogo deverá desenvolver sua própria identidade, sem reproduzir diretamente personagens, histórias ou propriedades intelectuais de terceiros.

## 7. Narrativa

A narrativa inicial deverá ser simples e suficiente para contextualizar a chegada do jogador à região, sua propriedade e os desafios existentes.

A prioridade da alfa é estabelecer uma experiência jogável consistente.

A possibilidade de utilizar reencarnação como introdução narrativa foi discutida, mas não está confirmada.

Não desenvolver uma narrativa extensa antes de consolidar os sistemas fundamentais.

## 8. Filosofia de desenvolvimento

O projeto deve crescer de maneira incremental.

A primeira versão precisa provar que os principais sistemas funcionam juntos:

- Progressão.
- Economia.
- Profissões.
- Propriedade.
- Exploração.
- Combate.
- Defesa contra hordas.

A expansão de conteúdo deverá acontecer depois que a base estiver funcional e coerente.

O objetivo não é produzir um mundo enorme imediatamente, mas construir uma base que permita expandi-lo sem comprometer a qualidade dos sistemas existentes.
'@
$content | Set-Content -LiteralPath (Join-Path $projectRoot 'docs/VISAO_GERAL.md') -Encoding utf8
Write-Host 'Criado: docs/VISAO_GERAL.md'

$content = @'
# Game Design Document

## Farms & Forges VS Dungeons & Hordes

Este documento reúne as regras e os conceitos de gameplay definidos para o projeto.

Quando uma regra ainda não estiver decidida, ela será identificada como pendente. Hipóteses e sugestões não devem ser tratadas como mecânicas oficiais.

## 1. Estrutura geral

O jogo combina:

- RPG e progressão de personagem.
- Profissões e habilidades.
- Agricultura e administração de propriedade.
- Fabricação e economia.
- Exploração de mundo e dungeons.
- Combate individual e em grupo.
- Defesa da vila contra hordas.

O jogador deve poder alternar entre essas atividades.

## 2. Personagem e progressão

### 2.1. Progressão geral

O personagem possui um nível geral e habilidades individuais.

O nível geral representa a evolução ampla do personagem.

As habilidades possuem seus próprios níveis e experiência, evoluindo conforme as atividades realizadas.

A progressão não deve exigir que o jogador escolha uma única classe.

### 2.2. Habilidades

Atividades diferentes concedem experiência às habilidades correspondentes.

A progressão de uma habilidade não deve impedir o desenvolvimento de outras.

O sistema deve permitir que o jogador desenvolva várias competências ao longo da partida.

A lista definitiva de habilidades, seus níveis máximos e suas recompensas ainda deverá ser detalhada.

### 2.3. Atributos

Os atributos discutidos são:

- Força.
- Destreza.
- Inteligência.
- Vigor ou Vitalidade.
- Sorte.

A nomenclatura definitiva do atributo relacionado à resistência física ainda precisa ser confirmada.

Os atributos devem influenciar aspectos pertinentes do personagem, mas suas fórmulas e relações exatas ainda não foram fechadas.

### 2.4. Recursos do personagem

Foram discutidos:

- Pontos de vida (HP).
- Classe de armadura (CA).
- Energia ou vigor.
- Mana.

As fórmulas de cálculo, regeneração, limites e efeitos ainda precisam ser definidas.

## 3. Classes e estilos de combate

O jogo não deverá impor uma classe obrigatória.

Foram discutidos diferentes papéis e estilos:

- Linha de frente ou tanque.
- Suporte e curandeiro.
- Mago.
- Arqueiro.
- Lanceiro.
- Guerreiro.
- Bárbaro.

Esses papéis representam possibilidades de especialização, não classes exclusivas e obrigatórias.

O sistema deve permitir combinações entre atributos, habilidades, conhecimentos e equipamentos.

## 4. Equipamentos

A estrutura inicial de equipamentos considera:

- Capacete.
- Armadura superior.
- Armadura inferior.
- Botas.
- Braceletes.
- Itens nas mãos.

Os itens nas mãos podem representar armas e outros equipamentos utilizáveis, conforme as regras específicas que forem definidas.

Os equipamentos deverão influenciar o desempenho do personagem e contribuir para a construção de diferentes estilos.

A lista de atributos, raridades, requisitos, durabilidade e fórmulas de equipamento permanece pendente.

## 5. Inventário e itens

O jogo contará com itens obtidos por coleta, agricultura, mineração, fabricação, comércio e exploração.

Os itens deverão possuir informações suficientes para identificar sua função e seu valor econômico.

A classificação definitiva entre materiais, equipamentos, consumíveis, conhecimentos e demais categorias ainda deverá ser documentada.

## 6. Conhecimento e estudo

O sistema de estudo e conhecimento foi aprovado como direção de design.

O conhecimento deverá permitir que o personagem aprenda novas possibilidades ou melhore atividades.

Livros e materiais de estudo poderão integrar a economia.

Os conteúdos, requisitos, custos, tempos e efeitos de cada conhecimento ainda não foram definidos.

## 7. Propriedade e agricultura

A propriedade será uma das bases principais do jogador.

Na versão alfa, contará com:

- Casa.
- Terreno cultivável.
- Ferraria abandonada a reconstruir.

Animais não estarão presentes inicialmente.

A agricultura deverá se conectar à economia e à progressão, mas o catálogo de cultivos, calendário, crescimento e regras de colheita ainda precisa ser especificado.

## 8. Ferraria e fabricação

A ferraria abandonada será uma estrutura importante da propriedade.

Sua reconstrução permitirá desenvolver o sistema de fabricação associado à profissão de ferreiro.

O sistema deverá se integrar aos materiais obtidos na exploração e na mineração.

Receitas, requisitos, custos, tempos e probabilidades de fabricação ainda não estão fechados.

## 9. Mineração e dungeon

A mineração será integrada à exploração da dungeon.

A versão alfa contará com três andares e uma área segura.

A área segura deverá funcionar como ponto de apoio durante a exploração.

A distribuição dos recursos, inimigos, obstáculos, acessos e regras de progressão entre os andares ainda deverá ser detalhada.

## 10. Grupo e companheiros

O grupo poderá ser composto pelo protagonista e até três companheiros.

O jogador contará com formações A e B desde o início.

As formações permitem organizar configurações diferentes para o grupo.

O sistema de recrutamento de companheiros não estará disponível inicialmente na alfa.

A origem, disponibilidade, comportamento, atributos e regras de controle dos companheiros ainda precisam ser especificados.

## 11. Combate

O combate deverá integrar:

- Atributos.
- Habilidades.
- Equipamentos.
- Composição do grupo.
- Posicionamento.
- Recursos como vida, energia e mana.

O jogador deverá ter participação ativa nos confrontos.

As regras detalhadas de iniciativa, alcance, movimentação, precisão, defesa, dano, efeitos e estados ainda precisam ser formalizadas.

## 12. Hordas

As hordas são eventos periódicos de defesa da vila.

A versão alfa considera:

- Uma horda por estação.
- Cinco waves por evento.
- Possibilidade de utilizar habilidades durante o combate.

O sistema possui inspiração em Auto Chess e Tower Defense, mas não deverá reproduzir integralmente nenhum dos dois gêneros.

A composição, posicionamento e estratégia do jogador deverão ter importância.

Foi discutida a possibilidade de um tabuleiro 8×8 e de pesos inspirados em peças de xadrez, mas esses elementos ainda não foram confirmados como regras finais.

## 13. Tempo e calendário

O jogo terá um sistema de tempo e estações.

A velocidade do tempo ainda está em avaliação.

Foram discutidas as seguintes referências:

- 1 segundo real para 1 minuto de jogo: considerado lento.
- 1 segundo real para 10 minutos de jogo: considerado rápido demais.
- Alternativas de 2,5 ou 3 segundos reais por minuto de jogo: em consideração.

O objetivo é permitir planejamento sem tornar o ciclo anual excessivamente demorado.

A duração das estações, dias e anos deverá ser definida junto com a velocidade final.

## 14. Atividades em segundo plano

Algumas atividades poderão continuar enquanto o jogador realiza outras ações.

A fundição foi citada como exemplo de atividade que pode ocorrer em segundo plano.

Outras atividades podem exigir presença ou atenção contínua.

Cada atividade deverá ter sua regra específica. Não presumir que todas funcionam de maneira idêntica.

## 15. Sono e recuperação

O sono foi discutido como mecanismo de recuperação de energia.

Também foram cogitados efeitos de insônia, cansaço e café.

Esses elementos ainda não estão confirmados como regras definitivas.

A quantidade de horas de sono, recuperação e eventuais consequências deverão ser especificadas antes da implementação.

## 16. Economia

A moeda oficial é o **Real**.

Todo item deverá possuir uma função de cálculo de preço de venda.

A economia deverá conectar coleta, fabricação, comércio e progressão.

A fórmula de preço, margens, custos, impostos, descontos e eventuais variações de mercado ainda precisam ser detalhados.

## 17. Comércio e lojas

As lojas deverão oferecer equipamentos e outros produtos.

A direção inicial considera:

- Equipamentos básicos relativamente caros.
- Livros de conhecimento mais acessíveis.

Os preços definitivos deverão respeitar a progressão e a economia do jogo.

## 18. Aleatoriedade e transparência

Foram discutidos dados, rolagens e sorte em diferentes sistemas, incluindo:

- Hordas.
- Fabricação.
- Poções.
- Feitiços.

A intenção é que os cálculos importantes sejam transparentes para o jogador.

As fórmulas e regras de aleatoriedade ainda não estão fechadas.

## 19. Persistência e conta

O jogo deverá oferecer login por Google.

A conta deverá possuir:

- Nome.
- E-mail.
- Progresso persistente.

A persistência será integrada ao Supabase.

O jogo será single-player, sem multiplayer na versão alfa.

## 20. Conquistas

Conquistas foram consideradas, mas não são prioridade da alfa.

Não devem competir com o desenvolvimento dos sistemas principais.

## 21. Princípio de integração

Os sistemas não devem funcionar como minijogos isolados.

A agricultura deve alimentar a economia e a fabricação.

A exploração deve fornecer recursos e recompensas.

O conhecimento deve ampliar as possibilidades do personagem.

A fabricação deve contribuir para a progressão e o combate.

As hordas devem oferecer desafios que valorizem a preparação feita nas demais atividades.
'@
$content | Set-Content -LiteralPath (Join-Path $projectRoot 'docs/GAME_DESIGN.md') -Encoding utf8
Write-Host 'Criado: docs/GAME_DESIGN.md'

$content = @'
# Escopo da Versão Alfa

## Farms & Forges VS Dungeons & Hordes

## 1. Objetivo

A versão alfa tem como objetivo validar a estrutura central do jogo e demonstrar que seus principais sistemas funcionam de maneira integrada.

A prioridade não é quantidade de conteúdo, mas consistência, jogabilidade e possibilidade de evolução.

## 2. Conteúdo incluído

### 2.1. Plataforma

- Jogo para navegador.
- Experiência single-player.
- Interface 2D com profundidade.
- Conta com autenticação Google.
- Persistência de progresso.

### 2.2. Personagem

- Personagem jogável.
- Nível geral.
- Progressão de habilidades.
- Sistema inicial de atributos.
- Recursos básicos de personagem.
- Equipamentos.

O detalhamento das fórmulas será feito conforme as decisões de gameplay forem concluídas.

### 2.3. Equipamentos

Slots previstos:

- Capacete.
- Armadura superior.
- Armadura inferior.
- Botas.
- Braceletes.
- Mãos.

### 2.4. Propriedade

A propriedade inicial deverá conter:

- Casa.
- Terreno cultivável.
- Ferraria abandonada a reconstruir.

Animais não fazem parte da alfa.

### 2.5. Região inicial

A alfa deverá contemplar:

- Vila pequena.
- Propriedade do jogador.
- Guilda.
- Floresta.
- Dungeon principal.
- Áreas próximas.

### 2.6. Dungeon

- Três andares.
- Mineração integrada.
- Uma área segura.

### 2.7. Grupo

- Protagonista.
- Até três companheiros.
- Formações A e B.

O recrutamento de companheiros não será implementado inicialmente.

### 2.8. Hordas

- Uma horda por estação.
- Cinco waves por evento.
- Habilidades utilizáveis durante o combate.

A implementação deverá respeitar as regras de combate aprovadas e não assumir como definitivas ideias ainda pendentes.

### 2.9. Economia

- Moeda Real.
- Cálculo de preço de venda para todos os itens.
- Sistema inicial de comércio.
- Loja com equipamentos básicos e livros de conhecimento.

### 2.10. Persistência

- Login Google.
- Conta com nome e e-mail.
- Salvamento persistente do progresso.

## 3. Conteúdo fora do escopo inicial

Não implementar na alfa, salvo nova decisão explícita:

- Multiplayer.
- Recrutamento de companheiros.
- Animais na propriedade.
- Novas cidades e grandes regiões.
- Expansão mitológica completa.
- Coliseu e arenas avançadas.
- Templos especiais.
- Novas dungeons além da principal.
- Sistema completo de conquistas.
- Sistemas narrativos extensos.
- Conteúdo avançado que não seja necessário para validar os pilares centrais.

## 4. Prioridades de desenvolvimento

A ordem abaixo representa dependências gerais, não uma obrigação de concluir integralmente cada sistema antes de iniciar o próximo.

### Etapa 1: Fundação técnica

- Estrutura do projeto.
- Inicialização do React e Phaser.
- Integração entre interface e mundo.
- Organização dos módulos.
- Configuração de testes.
- Estrutura de persistência.

### Etapa 2: Núcleo jogável

- Personagem.
- Mundo inicial.
- Movimentação.
- Interações.
- Tempo e calendário.
- Interface principal.

### Etapa 3: Progressão

- Nível geral.
- Habilidades.
- Atributos.
- Equipamentos.
- Inventário.

### Etapa 4: Propriedade e economia

- Terreno.
- Agricultura.
- Itens e recursos.
- Preços.
- Comércio.
- Ferraria.

### Etapa 5: Exploração e combate

- Floresta.
- Dungeon.
- Mineração.
- Combate.
- Grupo e formações.

### Etapa 6: Hordas

- Evento sazonal.
- Waves.
- Preparação.
- Combate em grupo.
- Resultado e recompensas.

### Etapa 7: Persistência e validação

- Login.
- Salvamento.
- Carregamento de progresso.
- Testes de integração.
- Testes de ponta a ponta.
- Correção de problemas.

## 5. Critérios de conclusão da alfa

A alfa poderá ser considerada funcional quando:

1. O jogador conseguir acessar o jogo e manter seu progresso.
2. O mundo inicial puder ser explorado.
3. A propriedade puder ser utilizada.
4. A progressão do personagem funcionar.
5. O inventário e os equipamentos funcionarem.
6. A economia permitir calcular preços e realizar operações previstas.
7. A dungeon oferecer exploração e mineração.
8. O combate funcionar de maneira consistente.
9. O grupo e suas formações puderem ser utilizados.
10. As hordas puderem ser iniciadas e concluídas.
11. Os principais sistemas estiverem integrados.
12. Não houver falhas críticas que impeçam a experiência básica.

## 6. Controle de escopo

Qualquer funcionalidade nova deverá ser avaliada considerando:

- Sua importância para os pilares do jogo.
- Sua necessidade para a experiência alfa.
- Seu custo de implementação.
- Suas dependências.
- Seu impacto nos sistemas existentes.

A existência de uma ideia no roadmap não autoriza sua implementação na alfa.

## 7. Regra final

A alfa deve ser pequena o suficiente para ser concluída e completa o suficiente para demonstrar a identidade do jogo.
'@
$content | Set-Content -LiteralPath (Join-Path $projectRoot 'docs/ESCOPO_ALFA.md') -Encoding utf8
Write-Host 'Criado: docs/ESCOPO_ALFA.md'

$content = @'
# Registro de Decisões

## Farms & Forges VS Dungeons & Hordes

Este documento registra decisões confirmadas e diferencia essas decisões de propostas ainda em avaliação.

Seu objetivo é evitar que decisões sejam esquecidas, reinterpretadas ou modificadas silenciosamente durante o desenvolvimento.

## 1. Identidade e produto

| ID   | Decisão                                              | Estado     |
| ---- | ---------------------------------------------------- | ---------- |
| D001 | Nome provisório: Farms & Forges VS Dungeons & Hordes | Confirmada |
| D002 | Jogo gratuito                                        | Confirmada |
| D003 | Plataforma de navegador                              | Confirmada |
| D004 | Experiência single-player                            | Confirmada |
| D005 | Visual 2D com profundidade                           | Confirmada |
| D006 | Fantasia medieval com identidade própria             | Confirmada |
| D007 | Priorizar jogabilidade na alfa                       | Confirmada |

## 2. Escopo

| ID   | Decisão                                                     | Estado     |
| ---- | ----------------------------------------------------------- | ---------- |
| D008 | Propriedade inicial com casa, terreno e ferraria abandonada | Confirmada |
| D009 | Sem animais inicialmente                                    | Confirmada |
| D010 | Dungeon inicial com três andares                            | Confirmada |
| D011 | Dungeon com mineração integrada                             | Confirmada |
| D012 | Uma área segura na dungeon                                  | Confirmada |
| D013 | Grupo com protagonista e até três companheiros              | Confirmada |
| D014 | Formações A e B desde o início                              | Confirmada |
| D015 | Sem recrutamento de companheiros na alfa                    | Confirmada |
| D016 | Nível máximo 5 na versão inicial                            | Confirmada |
| D017 | Uma horda por estação                                       | Confirmada |
| D018 | Cinco waves por horda                                       | Confirmada |
| D019 | Habilidades utilizáveis durante as hordas                   | Confirmada |
| D020 | Sem multiplayer na alfa                                     | Confirmada |
| D021 | Conquistas não são prioridade da alfa                       | Confirmada |

## 3. Equipamentos e economia

| ID   | Decisão                                                                | Estado             |
| ---- | ---------------------------------------------------------------------- | ------------------ |
| D022 | Slots: capacete, armadura superior, inferior, botas, braceletes e mãos | Confirmada         |
| D023 | Moeda denominada Real                                                  | Confirmada         |
| D024 | Todo item deve possuir função de cálculo de preço de venda             | Confirmada         |
| D025 | Equipamentos básicos relativamente caros nas lojas                     | Direção confirmada |
| D026 | Livros de conhecimento relativamente acessíveis                        | Direção confirmada |

## 4. Conta e persistência

| ID   | Decisão                 | Estado     |
| ---- | ----------------------- | ---------- |
| D027 | Login por Google        | Confirmada |
| D028 | Conta com nome e e-mail | Confirmada |
| D029 | Progresso persistente   | Confirmada |

## 5. Tecnologia

| ID   | Decisão      | Estado     |
| ---- | ------------ | ---------- |
| D030 | TypeScript   | Confirmada |
| D031 | React        | Confirmada |
| D032 | Phaser       | Confirmada |
| D033 | Vite         | Confirmada |
| D034 | Supabase     | Confirmada |
| D035 | Vitest       | Confirmada |
| D036 | Playwright   | Confirmada |
| D037 | ESLint       | Confirmada |
| D038 | Git e GitHub | Confirmada |

## 6. Direções de design aceitas

| ID   | Direção                                                                   | Estado     |
| ---- | ------------------------------------------------------------------------- | ---------- |
| D039 | Progressão por nível geral e habilidades individuais                      | Confirmada |
| D040 | Liberdade para desenvolver diversas habilidades                           | Confirmada |
| D041 | Conhecimento e estudo como parte da progressão                            | Confirmada |
| D042 | Combate estratégico integrado à progressão                                | Confirmada |
| D043 | Hordas inspiradas em Auto Chess e Tower Defense, sem copiar esses gêneros | Confirmada |
| D044 | Algumas atividades podem continuar em segundo plano                       | Confirmada |
| D045 | Sistemas devem se integrar, não funcionar isoladamente                    | Confirmada |

## 7. Decisões pendentes

Os itens abaixo foram discutidos, mas não devem ser tratados como regras finais.

| ID   | Assunto             | Pendência                                                      |
| ---- | ------------------- | -------------------------------------------------------------- |
| P001 | Velocidade do tempo | Definir conversão entre tempo real e tempo do jogo             |
| P002 | Calendário          | Definir duração de dias, estações e anos                       |
| P003 | Atributos           | Confirmar nomenclatura e efeitos                               |
| P004 | Recursos            | Definir fórmulas de vida, energia, mana e regeneração          |
| P005 | Combate             | Definir regras de alcance, precisão, defesa, dano e iniciativa |
| P006 | Habilidades         | Definir lista, progressão e efeitos                            |
| P007 | Conhecimento        | Definir livros, custos, requisitos e desbloqueios              |
| P008 | Equipamentos        | Definir atributos, raridade e requisitos                       |
| P009 | Fabricação          | Definir receitas, custos, tempos e probabilidades              |
| P010 | Economia            | Definir fórmula de preço e margens comerciais                  |
| P011 | Agricultura         | Definir cultivos, crescimento e calendário                     |
| P012 | Companheiros        | Definir atributos, comportamento e controle                    |
| P013 | Dungeon             | Definir distribuição de inimigos, recursos e obstáculos        |
| P014 | Hordas              | Definir tabuleiro, posicionamento, unidades e regras           |
| P015 | Aleatoriedade       | Definir dados, rolagens e transparência dos cálculos           |
| P016 | Sono                | Definir duração, recuperação e consequências                   |
| P017 | Narrativa           | Confirmar ou descartar a introdução por reencarnação           |

## 8. Processo de alteração

Uma decisão confirmada só poderá ser alterada mediante solicitação ou aprovação explícita do responsável pelo projeto.

Quando houver alteração:

1. Registrar a decisão anterior.
2. Registrar a nova decisão.
3. Explicar a motivação.
4. Atualizar os documentos afetados.
5. Atualizar as regras e implementações relacionadas.

Não apagar o histórico de decisões sem necessidade.

## 9. Princípio

Uma sugestão não é uma decisão.

Uma hipótese não é uma decisão.

Uma implementação provisória não é uma decisão.

Somente decisões aprovadas devem ser registradas como confirmadas.
'@
$content | Set-Content -LiteralPath (Join-Path $projectRoot 'docs/DECISOES.md') -Encoding utf8
Write-Host 'Criado: docs/DECISOES.md'

$content = @'
# Roadmap

## Farms & Forges VS Dungeons & Hordes

## 1. Objetivo

Este roadmap registra a direção de evolução do jogo.

Ele não representa autorização automática para implementar funcionalidades futuras.

O escopo da versão alfa continua sendo definido por `ESCOPO_ALFA.md`.

## 2. Fase atual: estruturação e alfa

Objetivo: construir e validar o núcleo jogável.

Prioridades:

- Fundação técnica.
- Mundo inicial.
- Personagem e progressão.
- Propriedade.
- Agricultura.
- Economia.
- Fabricação.
- Exploração.
- Dungeon.
- Combate.
- Grupo.
- Hordas.
- Persistência.

A alfa deverá demonstrar a integração entre esses sistemas.

## 3. Expansão de conteúdo

Após a consolidação da alfa, poderão ser avaliadas:

- Novas regiões.
- Novas vilas e cidades.
- Estradas e áreas intermediárias.
- Novos biomas.
- Novas dungeons.
- Novos recursos e materiais.
- Novos equipamentos.
- Novas profissões.
- Novos conhecimentos.

## 4. Expansão mitológica

O universo poderá receber regiões e desafios inspirados em diferentes mitologias.

Ideias já discutidas:

### Templo dos monges e macacos

Uma região especial com referências a Wukong, monges e um bastão lendário.

### Coliseu de Ares

Uma arena voltada a desafios de combate, com artefatos associados à guerra.

### Dungeon de Yggdrasil

Uma dungeon especial com referências à árvore mitológica e a um artefato inspirado em Mjölnir.

Esses conceitos ainda precisam de desenvolvimento narrativo e mecânico.

O conteúdo deverá ser original e não reproduzir diretamente obras protegidas.

## 5. Expansão de sistemas

Possibilidades futuras:

- Recrutamento e desenvolvimento de companheiros.
- Mais formações.
- Novos papéis de combate.
- Novos sistemas de conhecimento.
- Mais opções de fabricação.
- Expansão da agricultura.
- Animais na propriedade.
- Mais eventos sazonais.
- Conquistas.
- Novos desafios e recompensas.

## 6. Expansão do mundo

O mapa poderá evoluir para uma estrutura com regiões conectadas.

Possibilidades:

- Novas cidades.
- Vilas especializadas.
- Regiões de mineração.
- Florestas avançadas.
- Montanhas.
- Templos.
- Arenas.
- Regiões de alto nível.

A expansão geográfica deverá acompanhar a necessidade real de gameplay.

## 7. Critérios para priorizar funcionalidades

Uma funcionalidade futura deverá ser avaliada por:

1. Relevância para a identidade do jogo.
2. Potencial de ampliar a experiência.
3. Dependências técnicas e de gameplay.
4. Custo de desenvolvimento.
5. Compatibilidade com os sistemas existentes.
6. Impacto na manutenção do projeto.

## 8. Regra de implementação

O roadmap é um registro de possibilidades e direção.

Nenhuma funcionalidade futura deve ser implementada apenas porque aparece neste documento.

A aprovação do escopo e das regras deverá acontecer antes do desenvolvimento.
'@
$content | Set-Content -LiteralPath (Join-Path $projectRoot 'docs/ROADMAP.md') -Encoding utf8
Write-Host 'Criado: docs/ROADMAP.md'

$content = @'
# Arquitetura do Sistema

## Farms & Forges VS Dungeons & Hordes

## 1. Objetivo

Este documento define a organização técnica do projeto e as responsabilidades das tecnologias utilizadas.

A arquitetura deve permitir desenvolver o jogo de forma incremental, mantendo a lógica de gameplay organizada e separada da interface.

## 2. Stack tecnológica

| Tecnologia | Responsabilidade                    |
| ---------- | ----------------------------------- |
| TypeScript | Linguagem principal                 |
| React      | Interface tradicional               |
| Phaser     | Mundo e elementos 2D                |
| Vite       | Servidor de desenvolvimento e build |
| Supabase   | Autenticação e persistência         |
| PostgreSQL | Banco de dados                      |
| Vitest     | Testes unitários                    |
| Playwright | Testes de ponta a ponta             |
| ESLint     | Qualidade e padronização            |
| Git/GitHub | Versionamento                       |

## 3. Separação de responsabilidades

### 3.1. React

Responsável por:

- Menus.
- Inventário.
- HUD.
- Painéis.
- Interfaces de equipamentos.
- Telas de configuração.
- Interfaces de comércio.
- Telas de conta e carregamento.

React não deverá assumir diretamente a simulação do mundo.

### 3.2. Phaser

Responsável por:

- Cenas.
- Mapa.
- Entidades.
- Movimentação.
- Animações.
- Interações espaciais.
- Elementos visuais do mundo.
- Renderização do ambiente.

Phaser não deverá armazenar isoladamente informações persistentes que também sejam necessárias para os demais sistemas.

### 3.3. Camada de coordenação

A comunicação entre React e Phaser deverá ser centralizada.

Essa camada deverá coordenar eventos e estados compartilhados, evitando que as duas tecnologias mantenham versões diferentes da mesma informação.

Exemplos de informações compartilhadas:

- Personagem selecionado.
- Vida e recursos.
- Inventário.
- Equipamentos.
- Estado da exploração.
- Interações disponíveis.

A implementação específica deverá respeitar a estrutura real do projeto.

## 4. Lógica de domínio

As regras do jogo devem ser separadas dos componentes visuais.

Exemplos de domínios:

- Personagem.
- Progressão.
- Habilidades.
- Inventário.
- Equipamentos.
- Economia.
- Agricultura.
- Fabricação.
- Exploração.
- Combate.
- Hordas.
- Tempo.

A lógica de domínio deve ser testável sem precisar renderizar o jogo.

Não criar módulos vazios ou abstrações antecipadas apenas para preencher uma arquitetura idealizada.

## 5. Organização sugerida

A estrutura poderá seguir uma organização semelhante a:

```text
src/
├── app/
│   ├── App.tsx
│   └── main.tsx
│
├── components/
│   ├── ui/
│   ├── hud/
│   └── panels/
│
├── game/
│   ├── config/
│   ├── scenes/
│   ├── entities/
│   ├── systems/
│   └── integration/
│
├── domain/
│   ├── character/
│   ├── progression/
│   ├── inventory/
│   ├── equipment/
│   ├── economy/
│   ├── farming/
│   ├── crafting/
│   ├── exploration/
│   ├── combat/
│   └── hordes/
│
├── infrastructure/
│   └── supabase/
│
├── hooks/
├── utils/
└── types/
```

Essa estrutura é uma referência inicial, não uma obrigação de criar todos os diretórios imediatamente.

## 6. Supabase

O Supabase será utilizado para autenticação e persistência.

Responsabilidades:

- Login por Google.
- Identificação da conta.
- Armazenamento do progresso.
- Recuperação do progresso.

O PostgreSQL será utilizado como banco de dados.

As regras de acesso deverão ser configuradas corretamente.

### Segurança

- Não expor chaves secretas no frontend.
- Utilizar somente credenciais públicas apropriadas no cliente.
- Configurar RLS nas tabelas que armazenam dados de usuário.
- Validar permissões de acesso.
- Não confiar em dados enviados pelo cliente sem validação.

## 7. Persistência

O estado do jogo deverá ser organizado para permitir salvar e carregar o progresso.

A estrutura de persistência deve evitar salvar diretamente objetos internos do Phaser ou referências de componentes React.

O progresso deverá ser representado por dados serializáveis.

A frequência, os gatilhos e a estratégia de salvamento automático ainda deverão ser definidos.

## 8. Testes

### Vitest

Utilizado para testar:

- Cálculos.
- Regras de progressão.
- Economia.
- Inventário.
- Equipamentos.
- Regras de combate.
- Sistemas de jogo independentes da interface.

### Playwright

Utilizado para validar fluxos completos, como:

- Inicialização.
- Navegação.
- Interações principais.
- Autenticação, quando viável no ambiente de teste.
- Persistência.
- Fluxos essenciais de gameplay.

Os testes deverão evitar dependências desnecessárias de serviços externos.

## 9. Configuração e dependências

Novas dependências deverão ser justificadas antes de serem adicionadas.

Não adicionar frameworks de backend, gerenciamento global de estado ou bibliotecas auxiliares sem necessidade demonstrada.

Antes de alterar a configuração, consultar os arquivos existentes e verificar compatibilidade com as versões instaladas.

## 10. Build e desenvolvimento

Vite será responsável pelo ambiente de desenvolvimento e pela geração do build.

O projeto deverá manter comandos claros para:

- Desenvolvimento.
- Build.
- Testes unitários.
- Testes de ponta a ponta.
- Verificação de lint.

Os comandos oficiais deverão ser registrados no `README.md`.

## 11. Versionamento

Git e GitHub serão utilizados para controle de versão.

As alterações deverão ser pequenas e compreensíveis.

Commits devem descrever o objetivo da alteração.

Evitar commits que misturem funcionalidades independentes.

Não executar operações destrutivas de Git sem autorização.

## 12. Princípios arquiteturais

1. Separar lógica de domínio e apresentação.
2. Evitar duplicação de estado.
3. Evitar abstrações desnecessárias.
4. Manter módulos pequenos e coesos.
5. Priorizar testabilidade.
6. Não antecipar funcionalidades futuras.
7. Preservar a simplicidade enquanto ela atender ao projeto.
8. Documentar decisões arquiteturais relevantes.

## 13. Evolução da arquitetura

A arquitetura poderá mudar conforme o projeto crescer.

Mudanças deverão ser motivadas por necessidades reais, com justificativa técnica e avaliação dos impactos.

A arquitetura deve servir ao jogo, e não obrigar o jogo a servir à arquitetura.
'@
$content | Set-Content -LiteralPath (Join-Path $projectRoot 'docs/ARQUITETURA.md') -Encoding utf8
Write-Host 'Criado: docs/ARQUITETURA.md'

$content = @'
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
| Vigor       | Recurso relacionado à realização de ações físicas            |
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
| Supabase   | Plataforma utilizada para autenticação e persistência                           |
| PostgreSQL | Sistema de banco de dados relacional                                            |
| Vitest     | Ferramenta de testes unitários                                                  |
| Playwright | Ferramenta de testes de ponta a ponta                                           |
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

## 7. Termos ainda sujeitos a definição

Alguns conceitos ainda não possuem nomenclatura definitiva:

- Vigor ou Vitalidade como atributo.
- Nome oficial das formações e posições.
- Categorias completas de itens.
- Categorias de habilidades e profissões.
- Terminologia específica das mecânicas de combate.

Não estabelecer nomenclaturas definitivas sem aprovação.
'@
$content | Set-Content -LiteralPath (Join-Path $projectRoot 'docs/GLOSSARIO.md') -Encoding utf8
Write-Host 'Criado: docs/GLOSSARIO.md'

Write-Host ''
Write-Host 'Documentação criada com sucesso.' -ForegroundColor Green