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

- Preserve decisões já aprovadas. A abertura é a primeira etapa. Aguarde a aprovação de Felipe antes de implementar as demais seções.
- Use português brasileiro direto, sem travessões no texto da interface. Mantenha o título “Analista de dados e desenvolvedor de produtos digitais”. Atenda tanto recrutadores quanto pessoas interessadas em projetos.
- Direcione vagas ao LinkedIn ou currículo e projetos a [WhatsApp](https://wa.me/5511959007251). Nunca invente dados, resultados, clientes ou links. Empregadores e histórico profissional ficam exclusivamente no PDF. Cidade apenas em Sobre.
- Mostre projetos com telas reais e situação correta. Mantenha o Dashboard Analytics em construção até haver entrega verificável. Evite certificados duplicados e imagens com CPF. Não inclua documentos pessoais em commits de diretrizes.
- Tema inicial escuro, alternativa clara. Use marinho, gelo, azul elétrico e ciano. Reserve dourado para o raio da marca. Exclua verde, laranja, violeta, magenta e rosa. Preserve a legibilidade em ambos os temas.
- Na abertura, integre o robô ao notebook, sincronize os textos aos feixes azuis e limite a neve branca e azul-gelo à cena. Mantenha o conteúdo acessível se a animação falhar ou estiver reduzida.
- Mantenha dados editáveis separados da apresentação. Preserve caminhos relativos para GitHub Pages. Não introduza rastreadores, bibliotecas ou serviços sem necessidade demonstrada.

## Implementação e revisão

1. Confira a branch, o estado do Git, a estrutura e as instruções específicas do diretório. Preserve alterações alheias. Identifique a tarefa do visitante e o estado inicial antes de editar.
2. Priorize conteúdo correto, acesso por teclado, leitura e funcionamento. Simplifique ou remova efeitos que prejudiquem esses objetivos. Registre exceções visuais intencionais.
3. Para interface, verifique no navegador celular, tablet e desktop, temas claro e escuro, zoom, foco e movimento reduzido. Examine o início, as transições e o estado final. Diferencie emulação de aparelho real. Declare o que não conseguiu testar.
4. Para documentação, valide caminhos, links relativos, metadados de cada skill e a coerência das instruções. Execute os testes existentes pertinentes ao escopo e `git diff --cached --check` antes do commit local.
5. Trabalhe em branch própria. Revise a diferença contra a base. Descreva no PR o objetivo, arquivos afetados, testes, limitações e, para mudanças visuais, evidências comparáveis. Não faça merge ou publicação por iniciativa própria.
