# Diretrizes do portfólio

Estas instruções abrangem o repositório inteiro. Os guias em `skills/` são adaptações locais em português. Leia os arquivos aplicáveis diretamente, mesmo quando o editor não descobrir skills nesse caminho. A documentação funciona sem instalar pacotes.

## Escolha do guia

| Quando trabalhar em | Leia | Resultado esperado |
| --- | --- | --- |
| HTML, CSS, JavaScript no navegador ou desempenho | [Modern Web Guidance](skills/modern-web-guidance/SKILL.md) | Semântica, suporte e alternativa funcional |
| Conceito visual, hierarquia ou texto | [Hallmark](skills/hallmark/SKILL.md) | Uma direção autoral justificada pelo conteúdo |
| Revisão de interface existente | [Unslop](skills/unslop/SKILL.md) | Problemas observáveis e comparação antes/depois |
| Componentes, estados e temas | [Astryx](skills/astryx/SKILL.md) | Contratos pequenos, reutilizáveis e acessíveis |
| Linhas, gestos e movimento | [Hairline](skills/hairline/SKILL.md) | Interação leve com alternativa estática |

Combine os guias conforme a mudança. Ao criar uma seção, defina a intenção com Hallmark, planeje componentes com Astryx, escolha recursos nativos com Modern Web Guidance e aplique Hairline se o movimento ajudar. Revise o resultado com Unslop. Em uma correção pontual, limite o trabalho ao comportamento afetado.

## Regras do projeto

- Preserve decisões já aprovadas. Mantenha a composição e o fio de luz entre Início, Sobre, Projetos, Certificados e Contato.
- Use português brasileiro direto, sem travessões no texto da interface. Mantenha o título “Analista de dados e desenvolvedor de produtos digitais”. Atenda tanto recrutadores quanto pessoas interessadas em projetos.
- Direcione vagas ao LinkedIn ou currículo e projetos a <a href="https://wa.me/5511959007251?text=Ol%C3%A1%2C%20Felipe!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto%20ou%20site." target="_blank" rel="noopener noreferrer">WhatsApp</a>. Nunca invente dados, resultados, clientes ou links. Empregadores e histórico profissional ficam exclusivamente no PDF. Cidade apenas em Sobre.
- Mostre projetos com telas reais e situação correta. Mantenha o Dashboard Analytics em construção até haver entrega verificável. Evite certificados duplicados e imagens com CPF. Não inclua documentos pessoais em commits de diretrizes.
- Tema inicial escuro, alternativa clara. Use marinho, gelo, azul elétrico e ciano. Mantenha as cores originais em fotos, telas de projetos e certificados. A paleta se aplica apenas à interface. Reserve dourado para o raio da marca. Exclua verde, laranja, violeta e magenta. Use as cores originais dos adesivos na tampa. Mochi tem corpo branco e olhos pretos sobre preto, sem acessórios. Preserve a legibilidade em ambos os temas.
- Na abertura, mantenha Mochi dentro da barra da tela do notebook em uma cena 3D pré-renderizada, sincronize os textos aos feixes azuis e limite a neve branca e azul-gelo à cena. Mantenha o conteúdo acessível se a animação falhar ou estiver reduzida.
- Mantenha dados editáveis separados da apresentação. Preserve caminhos relativos para GitHub Pages. Não introduza rastreadores, bibliotecas ou serviços sem necessidade demonstrada.

## Implementação e revisão

1. Confira a branch, o estado do Git, a estrutura e as instruções específicas do diretório. Preserve alterações alheias. Identifique a tarefa do visitante e o estado inicial antes de editar.
2. Priorize conteúdo correto, acesso por teclado, leitura e funcionamento. Simplifique ou remova efeitos que prejudiquem esses objetivos. Registre exceções visuais intencionais.
3. Para interface, verifique no navegador celular, tablet e desktop, temas claro e escuro, zoom, foco e movimento reduzido. Examine o início, as transições e o estado final. Diferencie emulação de aparelho real. Declare o que não conseguiu testar.
4. Para documentação, valide caminhos, links relativos, metadados de cada skill e a coerência das instruções. Execute os testes existentes pertinentes ao escopo e `git diff --cached --check` antes do commit local.
5. Trabalhe em branch própria. Revise a diferença contra a base. Descreva no PR o objetivo, arquivos afetados, testes, limitações e, para mudanças visuais, evidências comparáveis. Não faça merge ou publicação por iniciativa própria.

## Continuidade entre cenas

- Preserve a abertura aprovada. Estenda a composição a partir da luz na tela do notebook. Um único fio azul contínuo acompanha a página, com um pulso que avança e recua conforme a rolagem. Mantenha o traçado longe do texto, do rosto e das ações. Recalcule a origem quando o layout mudar.
- Planeje cada passagem com um elemento em comum. Da abertura para Sobre, a luz passa ao lado do retrato natural, sem anel nem filtro. De Sobre para Projetos, o fio lateral conduz à tela do trabalho em destaque. Documente a ligação ao acrescentar outra cena.
- Revele os títulos com uma cortina suave. Misture os tons de fundo com discrição. Evite palavras gigantes repetidas, gradientes e brilhos sem função. Oculte a camada decorativa da árvore de acessibilidade.
- Compartilhe cor de luz, duração e curva de aceleração entre as cenas. Vincule o pulso diretamente à posição de leitura. Preserve a rolagem nativa, a pausa e a preferência por movimento reduzido, com fio estático e títulos visíveis.
- Use navegação flutuante compacta, âncoras reais, indicador deslizante, aria-current e barra fina de progresso. Deixe a navegação por teclado e o foco livres de sobreposições. Verifique a ida e a volta, a abertura por endereço com fragmento e o fim da página.
- Em Sobre, use o retrato com enquadramento responsivo. Em Projetos, mostre um trabalho por vez, com captura real, estado, setas, teclado e gesto lateral. Diferencie projetos em desenvolvimento e não simule interfaces indisponíveis.
- Use o [Reel de referência](https://www.instagram.com/reel/DgOMVyzN6uZ/) apenas para avaliar qualidade, ritmo e continuidade. Não copie código ou conteúdo.

- Exiba os nove certificados selecionados sem duplicatas. Inclua um décimo cartão autoral do Sebrae com curso e carga horária. Não publique o documento que contém parte do CPF.

## Revisão de produção

- Entregue um site estático sem manifesto de instalação, service worker ou botão de instalação. Teste a versão hospedada por HTTPS.
- Não versione segredos. Se houver exposição, revogue e rotacione a credencial, investigue o uso e remova a origem do vazamento. Use HTTPS, rel="noopener" em links externos, textContent para texto dinâmico e validação de destinos. Revise a política de segurança de conteúdo ao mudar os scripts.
- Descreva o tratamento real de dados. Sem rastreadores, dispense o banner. Se houver análise de uso no futuro, condicione o carregamento ao consentimento prévio, permita recusar e revogar e atualize a política.
- Confira title, descrição, Open Graph, imagem, favicon e Person. Com o endereço de produção confirmado, alinhe canonical, og:url, og:image e sitemap.xml com o domínio definitivo. Não publique métricas sem medição.
- Carregue apenas o clipe do formato atual. Preserve os quadros estáticos para movimento reduzido e falha de mídia. Confira imagens leves, carregamento tardio depois da abertura, teclado, zoom, contraste e todos os controles em múltiplas larguras.
