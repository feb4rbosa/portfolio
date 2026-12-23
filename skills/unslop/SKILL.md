---
name: unslop
description: Use para auditar telas, localizar padrões genéricos e verificar correções visuais com evidências comparáveis.
---

# Unslop

## Preparação

Defina o objetivo da tela e os elementos aprovados. Capture a versão inicial com o mesmo conteúdo, navegador, zoom, tema, largura e posição de rolagem que serão usados ao final. Comece em 390, 768 e 1440 px, depois verifique 320 px e larguras próximas das quebras reais. Registre limitações de acesso. Se houver apenas código, identifique a análise como estática.

## Auditoria em passagens

| Passagem | Sinal observável | Verificação ou correção |
| --- | --- | --- |
| Hierarquia | Vários elementos disputam atenção | Reduza ênfase secundária e identifique a primeira ação visível |
| Estrutura | Todas as seções repetem a mesma grade | Agrupe por relação, retire caixas redundantes e compare a leitura |
| Tipografia | Quebras ruins, caixa alta extensa, rótulos minúsculos | Teste nomes longos, zoom e fontes de substituição |
| Material | Sombras, desfoque e brilho uniformes | Desative um efeito por vez e mantenha apenas o que comunica profundidade ou estado |
| Conteúdo | Métricas sem fonte, chamadas vagas, trabalhos simulados | Confira contra material autorizado e remova alegações sem evidência |
| Interação | Controle decorativo, gesto duplicado, foco perdido | Execute a ação com ponteiro e teclado e confira o resultado |
| Movimento | Animação esconde a ação ou reaparece ao rolar | Verifique entrada, interrupção, repetição e movimento reduzido |
| Adaptação | Cortes, saltos ou rolagem horizontal inesperada | Compare extremos, orientações, temas e tamanho intermediário |

## Classificação e correção

- **Bloqueador** quando há informação falsa, exposição indevida, conteúdo inacessível, ação central quebrada ou foco preso. Corrija antes de recomendar entrega.
- **Importante** quando a composição, o texto ou a resposta dificultam uma tarefa. Reproduza o problema e corrija a causa compartilhada.
- **Refinamento** para inconsistência sem prejuízo funcional. Evite substituir uma escolha autoral por preferência pessoal.

No modo auditoria, entregue achados em ordem de impacto. Quando houver pedido de edição, faça uma alteração por causa identificada e preserve o restante. Compare antes e depois nas mesmas condições. Se a correção piorar outra tela, limite seu escopo e repita a verificação.

## Roteiro do portfólio

Confira se a neve termina na abertura, Mochi permanece na barra da tela e os botões continuam disponíveis. Quando existirem trilhos, percorra todos os itens nos dois sentidos, arraste uma vez e confirme avanço de um item. Amplie o último certificado, navegue, feche com Escape e confira a devolução do foco. Verifique arquivos e destinos reais sem enviar mensagens.

Registre cada achado com local, condição de reprodução, evidência, impacto, ajuste e resultado do reteste. Separe falhas observadas de hipóteses. Uma pontuação automática isolada não comprova aprovação visual.

[Referência Unslop](https://github.com/heydamir/unslop)
