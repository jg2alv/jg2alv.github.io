---
summary: "Estudo de privacidade diferencial em aprendizado federado com dados desiguais entre clientes."
role: "Ajudei a definir o tema de pesquisa, executei experimentos no Flautim, interpretei resultados e propus novos experimentos de privacidade diferencial em aprendizado federado."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Nossa equipe investigou como mecanismos de privacidade diferencial afetam o aprendizado federado quando os clientes têm distribuições de dados diferentes. Com Python, PyTorch, Flower e Flautim, treinamos um classificador de roupas Fashion-MNIST usando Federated Averaging e partições de clientes baseadas em Dirichlet. Comparamos treinamento sem mecanismos de privacidade a limitação de norma fixa e adaptativa no servidor, com ruído gaussiano, sob a hipótese de um servidor confiável.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Ajudei a definir o tema e fiquei responsável por executar os experimentos no Flautim, plataforma desenvolvida pelo FutureLab, laboratório do qual faço parte. Interpretei trajetórias de acurácia, macro-F1 e perda, examinei diferenças entre clientes e propus experimentos adicionais de privacidade diferencial em aprendizado federado. Isso conectou a pergunta de pesquisa à experimentação prática e à análise crítica dos resultados.

Nas execuções documentadas no relatório, a limitação fixa com C = 1,0 foi competitiva com a referência heterogênea sem privacidade; C = 5,0 e a configuração adaptativa testada tiveram desempenho substancialmente pior. Essas observações destacaram a interação entre heterogeneidade, limitação de norma e ruído, sem estabelecer uma regra geral de que ruído melhora o aprendizado ou de que a abordagem adaptativa é inferior.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

O projeto trouxe experiência prática com Flower e experimentação federada e aprofundou minha compreensão do compromisso entre privacidade e utilidade. Um aprendizado importante foi distinguir observações experimentais de garantias formais: a acurácia sozinha não estabelece um orçamento de privacidade, e as conclusões devem permanecer vinculadas à configuração testada.
