---
name: hairline
description: Use para criar ou revisar microinterações de traço, resposta ao cursor e toque, animação e descarte.
---

# Hairline

## Desenho e intenção

Defina o que a linha conecta, qual ação provoca a resposta e onde fica o repouso. No portfólio, conduza o olhar entre seções com um traço fino. Preserve a origem da luz no notebook. Evite rastros que cruzem texto, interceptem cliques ou substituam informação.

Use bordas ou pseudo-elementos para segmentos simples, SVG com `viewBox` para curvas e Canvas quando a quantidade de traços justificar. Em SVG, considere `vector-effect="non-scaling-stroke"` e `pathLength="1"` para revelar um caminho com `stroke-dashoffset`. Confira a nitidez em diferentes densidades. Use tokens semânticos nos dois temas e aplique `pointer-events: none` e `aria-hidden="true"` à camada decorativa.

## Modelo de movimento

1. Escute Pointer Events na região relevante. Meça o contêiner ao entrar e invalide a medida ao rolar ou redimensionar. Leia a geometria antes de escrever estilos. Guarde apenas a amostra mais recente.
2. Converta as coordenadas para o espaço local. Para cada eixo, calcule `2 * (posição - início) / tamanho - 1`, limite a [-1, 1] e ignore dimensões nulas. Aproxime a curva do ponteiro deslocando pontos de controle, mantendo as extremidades fixas.
3. Comece com amplitude máxima de 6 px e constante de tempo de 90 ms. São ajustes iniciais do projeto. Reduza em áreas pequenas. Interpole pelo tempo decorrido para manter resposta semelhante em 60 e 120 Hz.

```js
function advance(current, target, elapsedMs) {
  const dt = Math.min(50, Math.max(0, elapsedMs))
  const weight = 1 - Math.exp(-dt / 90)
  const next = current + (target - current) * weight
  return Math.abs(target - next) < 0.05 ? target : next
}
```

4. Agende no máximo um `requestAnimationFrame` por vez. Atualize somente o caminho ou a transformação necessária. Pare quando o valor alcançar o alvo. Em saída, cancelamento ou perda de foco, retorne ao repouso. Nunca acumule ciclos por evento.
5. Suspenda o efeito fora da área visível e em aba oculta. Ao retornar, reinicie o relógio. Na desmontagem, cancele o quadro pendente, remova eventos, desconecte observadores e restaure estilos.

## Toque, teclado e preferências

- Para ponteiro preciso, responda à proximidade. No toque, use resposta curta no contato e libere em `pointerup` ou `pointercancel`. Preserve a rolagem vertical e o zoom. Não solicite sensores.
- Para controles, ofereça indicação equivalente em `:focus-visible`, com foco independente do efeito. A ação deve funcionar com teclado e sem a camada gráfica.
- Com `prefers-reduced-motion: reduce`, mostre a linha estática e interrompa o ciclo inclusive se a preferência mudar durante a sessão. Para movimento contínuo relevante, disponibilize pausa.
- Se a biblioteca Hairline já estiver presente, use `update` ao alterar opções e `destroy` ao desmontar no adaptador DOM. Não presuma que zerar a intensidade desativa a reação. Use a versão estática quando preciso.

## Aceite

Teste entrada rápida, saída durante o movimento, toque seguido de rolagem, troca de tema, zoom e remontagem. Verifique no painel Performance se há leituras de layout forçadas, quadros ociosos ou atraso em cliques. Compare com o efeito desligado. Se houver regressão, simplifique a geometria ou mantenha o traço estático.

[Referência Hairline](https://github.com/lucasmarkes/hairline)
