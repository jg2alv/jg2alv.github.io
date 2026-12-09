---
summary: "Editor de linha de comando em Python para metadados JSON inseridos em arquivos MP3 e OGG."
role: ""
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Inspirado por Mr. Robot, morlock trata um arquivo de áudio como mais que uma trilha sonora. Construí uma ferramenta interativa em Python que acrescenta um cabeçalho JSON próprio a arquivos MP3 e OGG, permitindo que informações estruturadas acompanhem a mídia no mesmo arquivo.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

A interface gerencia vários arquivos carregados e mantém uma seleção ativa. Implementei comandos para inspecionar e editar metadados, trocar o arquivo ativo, salvar explicitamente, limpar dados e remover o cabeçalho. Um comando de atribuição por caminho aceita chaves de dicionários e índices de listas, interpretando valores JSON válidos em vez de tratar toda entrada como texto.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

O desafio central foi coordenar estado da sessão, edições pendentes e a fronteira entre cabeçalho textual e conteúdo binário. O projeto reuniu interpretador de comandos Python, serialização e manipulação de arquivos por bytes e tornou concreta a diferença entre verificação de senhas e criptografia: bcrypt verifica senhas ao carregar arquivos protegidos ou alterar suas configurações, mas o JSON continua legível.
