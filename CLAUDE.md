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
- `docs/DIRECAO_ARTISTICA.md`, `docs/GUIA_DE_ASSETS.md` e
  `docs/ASSET_CREDITS.md`: identidade visual, organização e créditos de assets.
- `docs/STATUS_DO_PROJETO.md`: distinção entre o código observado e o design
  planejado.

O `README.md` contém instruções de instalação, execução, build, lint e testes.
O estado da suíte de testes deve ser conferido em
`docs/STATUS_DO_PROJETO.md`.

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

A lista abaixo descreve a arquitetura e as ferramentas planejadas para o
projeto; ela não garante que cada dependência ou integração já esteja presente.
Consulte `docs/STATUS_DO_PROJETO.md` para o estado técnico efetivamente
observado.

A arquitetura planejada utiliza:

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
