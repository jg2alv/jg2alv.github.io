---
summary: "Estudo de classificação de músicas do Spotify com atributos acústicos e rótulos baseados em popularidade."
role: "Preparei os dados e o alvo derivado da popularidade para classificação acústica, com análise exploratória e verificações de qualidade."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Atributos acústicos distinguem um sucesso de uma faixa de nicho? Nossa equipe explorou classificação binária com o Spotify Tracks Dataset, usando rótulos definidos pela popularidade e comparando instruções padrão para um LLM com uma abordagem guiada por eficiência, escalabilidade, usabilidade e acessibilidade. Além de escolher um classificador, queríamos examinar como restrições explícitas alteravam as recomendações e onde a revisão humana continuava essencial.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Examinei distribuições e correlações, verifiquei dados ausentes e faixas repetidas e preparei as entradas acústicas. O trabalho incluiu deduplicação por artista e nome da faixa, definição do alvo Hit/Niche pela popularidade, remoção de identificadores e da coluna que originou o alvo e escalonamento robusto preservando extremos acústicos legítimos. Isso destacou como a definição dos rótulos e a exclusão de contexto artístico e de marketing afetam o desbalanceamento e os limites da pergunta.

A abordagem guiada explicitou custos computacionais e riscos metodológicos, priorizando uma referência leve de regressão logística e configurações delimitadas de Random Forest. Ela não foi sempre melhor: a resposta básica sugeriu SHAP, omitido na guiada apesar do objetivo de acessibilidade. As duas propostas iniciais trataram insuficientemente o desbalanceamento, mostrando que citar princípios de IA responsável não garante uma implementação completa.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

O fluxo final combinou Random Forest e XGBoost, pesos por classe, validação cruzada estratificada e visualizações de importância de atributos e SHAP. Examinar revocação e F1 junto à acurácia revelou como uma pontuação aparentemente forte podia ocultar sucessos não detectados. Meu principal aprendizado foi que a assistência útil de um LLM depende de traduzir diretrizes em decisões de dados verificáveis e confrontar recomendações com a distribuição real, sem presumir superioridade da abordagem guiada.
