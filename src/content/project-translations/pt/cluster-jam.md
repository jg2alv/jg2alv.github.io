---
summary: "Agrupamento de músicas do Spotify com MiniBatchKMeans e perfis musicais interpretáveis."
role: "Explorei a qualidade dos dados e as distribuições dos atributos e preparei os dados do Spotify para agrupamento."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Agrupar músicas pelo som não equivale a recuperar seus gêneros. Nossa equipe explorou o agrupamento não supervisionado de faixas do Spotify com Python, pandas e scikit-learn, comparando recomendações básicas de um LLM com uma abordagem explicitamente guiada por princípios de IA responsável. Fiquei responsável pela compreensão e preparação dos dados: distribuições, valores ausentes, faixas repetidas, identificadores e escalas desiguais de atributos musicais antes da modelagem.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

A comparação se concentrou em eficiência, escalabilidade, usabilidade e acessibilidade. A abordagem básica já recomendava padronização, PCA opcional e resumos das características dos grupos. As instruções guiadas explicitaram restrições computacionais e necessidades de comunicação: reforçaram MiniBatchKMeans, reduziram a prioridade do agrupamento hierárquico custoso e acrescentaram gráficos de radar aos mapas de calor para facilitar a interpretação dos perfis acústicos. Na preparação, também ampliaram a discussão sobre viés comercial, valores atípicos e o compromisso entre redução de dimensionalidade e interpretabilidade.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

O fluxo final da equipe combinou StandardScaler, PCA preservando 90% da variância e MiniBatchKMeans com 15 grupos. Lemos as métricas internas junto a visualizações dos perfis de atributos e distribuições de gêneros, sem tratá-las como medida única de utilidade. A silhueta baixa destacou a sobreposição dos grupos e a necessidade de apresentá-los como perfis musicais exploratórios, sem afirmar categorias definitivas ou um sistema de recomendação validado.

O principal aprendizado foi que as diretrizes alteraram mais as prioridades do LLM do que os critérios de avaliação: ambas as abordagens propuseram as mesmas métricas centrais, mas a guiada conectou melhor algoritmos e apresentação às restrições do projeto. Minha preparação também reforçou que recomendações sobre extremos, codificação de atributos e perda de informação exigem revisão humana; uma resposta mais detalhada nem sempre é a melhor para a base.
