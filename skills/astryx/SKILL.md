---
name: astryx
description: Use ao projetar ou refatorar componentes, contratos de estado, composição, tokens e temas.
---

# Astryx

## Arquitetura adaptada ao portfólio

Adote convenções previsíveis na tecnologia existente. Estas diretrizes podem ser aplicadas em HTML, CSS e módulos JavaScript sem introduzir um framework.

| Camada | Responsabilidade | Exemplo |
| --- | --- | --- |
| Valores básicos | Escalas de cor, espaço, raio, tipo e duração | `--space-3` |
| Tokens semânticos | Funções que variam com o tema | `--surface`, `--text-muted`, `--focus-ring` |
| Primitivos | Elementos pequenos com semântica e foco | Botão de ícone com nome acessível |
| Composições | Coordenar partes e interações | Trilho com controles e posição |
| Seções | Dados, conteúdo e regras específicas | Projetos e Certificados |
| Página | Ordem, navegação e tema compartilhado | Portfólio |

Dependências seguem das seções para os primitivos. Evite que um botão conheça o catálogo de projetos. Mantenha dados fora da marcação repetida e estilos internos sob escopo do componente. Crie token específico apenas quando uma variação realmente precisar dele.

## Contrato de componente

1. Defina finalidade, elemento nativo, entradas obrigatórias, valores padrão, partes substituíveis, eventos, estados, foco e descarte. Prefira nomes comuns entre componentes. Diferencie aparência de comportamento.
2. Componha partes reutilizáveis, como raiz, conteúdo, controles e indicador. Permita personalizar conteúdo sem exigir a duplicação de teclado, semântica ou estado. Evite combinações de booleanos incompatíveis.
3. Escolha uma autoridade por estado. No modo controlado, o pai confirma a mudança. No modo interno, o componente mantém o valor e comunica a mudança uma vez. Derive os estados secundários.
4. Gere IDs únicos por instância, mantenha chaves estáveis por item e preserve foco quando a lista mudar. Atualize os tokens no ancestral de tema, sem recriar componentes ou perder a posição.
5. Documente a inicialização, a atualização e a desmontagem. Remova observadores, ouvintes, temporizadores e animações. Uma segunda montagem não deve duplicar reações.

## Exemplo de contrato para um trilho

- Entradas `items`, `activeId` e `onChange(id, origin)`. Cada item tem ID estável, título e mídia com alternativa textual. Um link só existe quando há destino válido.
- Use o mesmo ID na miniatura e na ampliação. Botões, setas do teclado e gesto solicitam a mesma mudança. Um gesto confirmado produz um evento. Desabilite o controle que ultrapassaria o limite.
- Sem itens, apresente o estado vazio apropriado ou omita a seção. Com um item, omita a navegação. Se o ativo desaparecer, selecione um vizinho válido. Em erro de mídia, preserve título e acesso ao original quando disponível.
- Mantenha dados de projetos separados dos de certificados. Compartilhe apenas a lógica que tem o mesmo comportamento nos dois casos.

## Testes e documentação

Inclua exemplo mínimo e variações relevantes. Exercite duas instâncias simultâneas, lista vazia, um item, vários itens, textos longos, erro, foco, temas, redimensionamento e remontagem. Verifique a ordem dos eventos e ausência de efeitos residuais. Atualize os consumidores e documente migração ao alterar um contrato público.

[Referência Astryx](https://github.com/meta/astryx)
