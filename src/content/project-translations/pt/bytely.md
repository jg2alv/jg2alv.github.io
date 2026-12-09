---
summary: "Encurtador de URLs com backend em Express e armazenamento no MongoDB."
role: ""
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

bytely implementa o fluxo central de um encurtador de URLs: enviar um destino, armazenar um identificador compacto e abrir o endereço original por um link curto. Conectei uma interface que verifica a sintaxe das URLs e envia destinos via Fetch a um backend Express, com integração à área de transferência e retorno visual dos links gerados.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

O backend usa views Mustache e modelos Mongoose para armazenar destinos e identificadores no MongoDB. O controlador deriva candidatos de somas de verificação Adler-32, tenta novos valores enquanto houver registros correspondentes e salva o novo link. Abrir um identificador armazenado renderiza uma página cujo JavaScript navega para o destino.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

A implementação reúne operações assíncronas de banco, templates renderizados no servidor e eventos do navegador em um fluxo completo. Também evidencia a diferença entre verificar colisões na aplicação e garantir unicidade no banco. Validação de destinos no servidor, tratamento de erros mais robusto e um índice único no banco são próximos passos concretos para uso em produção.
