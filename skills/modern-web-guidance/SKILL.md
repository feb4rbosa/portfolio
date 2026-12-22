---
name: modern-web-guidance
description: Use ao implementar ou revisar APIs web, layouts adaptáveis, animações, acessibilidade e desempenho.
---

# Modern Web Guidance

## Escolha e compatibilidade

Parta de HTML funcional. Use links para navegação, botões para comandos, formulários com rótulos e validação nativa, listas para coleções e títulos hierárquicos. Separe estado, apresentação e efeitos. Antes de adicionar dependências, consulte Baseline e MDN para os navegadores atendidos. Verifique a capacidade com `@supports` ou detecção da API, sem identificar o navegador pelo nome.

Se a ferramenta estiver disponível, pesquise uma capacidade por vez com `npx -y modern-web-guidance@latest search "modal dialog"`. Leia a descrição e use `retrieve` com o identificador retornado. Se a busca falhar, reformule uma vez e consulte a documentação primária. Registre a solução básica e a melhoria opcional.

## Layout e cor

- Comece com Grid ou Flexbox fluido. Use media queries para a página e container queries para o espaço interno de cada componente. Defina o contêiner no ancestral e altere o descendente. Escolha o ponto de quebra onde o conteúdo deixa de caber.
- Defina cores por função nos dois temas. Declare uma cor sRGB antes de OKLCH. Em propriedades personalizadas, proteja a sobrescrita com `@supports`. Verifique contraste na cor renderizada, inclusive sobre imagens, sem inferi-lo pela luminosidade de OKLCH.

```css
:root { --link: #85ceff; }
[data-theme="light"] { --link: #164b95; }
@supports (color: oklch(70% 0.1 240)) {
  :root { --link: oklch(82% 0.1 240); }
  [data-theme="light"] { --link: oklch(42% 0.13 255); }
}
.project { container: project / inline-size; }
.project__body { display: grid; gap: 1rem; }
@container project (min-width: 38rem) {
  .project__body { grid-template-columns: 3fr 2fr; }
}
```

## Camadas e foco

Use `popover="auto"` com botão `popovertarget` e ID único para conteúdo não modal dispensável. Verifique Escape, clique externo e ordem de foco. Um popover não fornece por si só a semântica de um menu. Se indisponível, ofereça conteúdo em fluxo ou `details` com `summary`.

Para ampliar certificados, use `dialog` com título associado por `aria-labelledby`, `showModal()`, botão de fechar e foco inicial apropriado. Preserve Escape e devolva o foco ao acionador quando ainda existir. Não duplique o bloqueio de foco nativo. Ofereça link direto ao documento quando o diálogo não puder abrir. Teste a primeira e a última imagem.

## Transições e gestos

Mantenha a atualização de estado independente da animação. Execute a alteração exatamente uma vez. Evite nomes de transição duplicados e capturas de áreas grandes sem necessidade.

```js
function changeView(render) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce || !document.startViewTransition) return render()
  return document.startViewTransition(render).updateCallbackDone
}
```

Em navegação entre documentos de mesma origem, habilite `@view-transition { navigation: auto; }` nos dois lados somente se adequado. Preserve a navegação normal. Use `scroll-snap` em trilhos, botões acessíveis e um único controlador de índice. Prefira animações vinculadas à rolagem com suporte detectado. O estado básico deve ser visível mesmo sem JavaScript.

## Desempenho e acessibilidade

1. Avalie INP de campo no percentil 75, separando celular e desktop. A meta é até 200 ms. Sem amostra real, relate apenas medições de laboratório. No painel Performance, investigue atraso de entrada, execução dos manipuladores e atraso até a pintura.
2. Dê feedback imediato, divida tarefas longas e adie trabalho secundário. Agrupe leituras antes de escritas no DOM. Reserve dimensões de mídia, carregue sob demanda abaixo da dobra e evite lazy loading no elemento principal de LCP.
3. Teste Tab, Shift+Tab, Enter, Espaço, Escape e leitor de tela. Garanta foco visível e livre de sobreposição, texto alternativo útil e ícones decorativos ocultos. Evite anunciar automaticamente cada palavra rotativa.
4. Confira contraste mínimo de 4,5:1 para texto comum e 3:1 para texto grande e elementos gráficos essenciais. Teste zoom de 200%, largura de 320 px CSS, alvos de pelo menos 24 × 24 px CSS ou espaçamento equivalente e ausência de dependência exclusiva de cor.
5. Respeite movimento reduzido e ofereça pausa para movimento contínuo aplicável. Registre capacidades verificadas, alternativa testada, falhas e medições.

[Guia original](https://github.com/GoogleChrome/modern-web-guidance) · [INP](https://web.dev/articles/inp) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [View Transitions](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API)
