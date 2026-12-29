# Portfólio de Felipe Barbosa Franceliano

[Visitar o portfólio](https://feb4rbosa.github.io/portfolio/)

Site estático sobre análise de dados e desenvolvimento de produtos digitais. Reúne a apresentação de Felipe, quatro projetos, dez cartões de formação e contatos para recrutamento e serviços.

## Idiomas e temas

O seletor **PT | EN | ES** oferece português do Brasil (padrão), inglês e espanhol. A página 404 também respeita o idioma escolhido. A página principal abre no tema escuro na primeira visita. O botão de tema alterna entre Escuro, Claro e Leitura. O modo Leitura combina fundo marfim (`#F6F3EC`), texto marinho (`#141E30`) e detalhes em azul.

## Privacidade e preferências

O navegador guarda apenas as preferências escolhidas no `localStorage` do aparelho.

| Chave | Valores aceitos |
| --- | --- |
| `portfolio.language` | `pt-BR`, `en`, `es` |
| `portfolio.theme` | `dark`, `light`, `reading` |

O tema fica no dispositivo. Os caminhos das páginas em inglês e espanhol incluem o idioma e são enviados à hospedagem. Para removê-las, limpe os dados do site no navegador. Se o armazenamento estiver bloqueado, os controles continuam funcionando até a página ser recarregada.

O portfólio não usa banco de dados próprio, cookies de rastreamento, ferramentas de análise de visitas ou formulários de contato. O GitHub Pages [registra endereços IP por segurança](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). A Política de Privacidade e os Termos de Uso estão no rodapé, com atualização de 29/12/2026.

## Projetos

| Projeto | Status |
| --- | --- |
| [Checklist CCXP](https://feb4rbosa.github.io/checklist-ccxp/) | Publicado |
| [Zipy](https://zipyapp.lovable.app/) | Publicado |
| [MaraMária](https://carmomaramaria.wixsite.com/massoterapeuta) | Publicado |
| Dashboard Analytics | Em construção |

## Executar localmente

Na raiz do repositório, com Python 3 instalado, execute o comando abaixo e abra [localhost na porta 8000](http://localhost:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Para reproduzir o subdiretório do GitHub Pages, execute o servidor na pasta que contém o repositório e abra [localhost/portfolio/](http://localhost:8000/portfolio/). A página não exige instalação de dependências nem compilação.

## Estrutura e manutenção

- `index.html` contém o conteúdo, os metadados, os links e os cartões. A galeria usa nove imagens de cursos distintos e um cartão SVG do Sebrae sem CPF. Evite publicar o certificado original do Sebrae.
- `opening.js`, `camera.js` e `motion.css` controlam a abertura e o Mochi. Os clipes e os quadros estáticos ficam em `assets/`. A geração dos clipes é opcional e está em `tools/render.sh`.
- `scenes.js`, `scenes.css` e `certificates.js` controlam navegação, transições, projetos e certificados.
- `language.js` controla as traduções e a preferência de idioma. `opening.js` aplica o tema salvo e `preferences.css` define o seletor e o modo Leitura.

## Páginas estáticas e SEO

A página inicial, a [página de serviços](servicos/index.html) e os estudos de caso de [Checklist CCXP](projetos/checklist-ccxp/index.html), [Zipy](projetos/zipy/index.html) e [MaraMária](projetos/maramaria/index.html) têm HTML próprio em português, inglês e espanhol. Os endereços em inglês começam por `en/` e os em espanhol por `es/`. A página 404 permanece fora do sitemap.

Para editar, use `index.html` em português como fonte da página inicial fora do bloco SEO, `language.js` para suas traduções e `tools/content.mjs` para os textos das páginas internas. O gerador `tools/build.mjs` cria os metadados, o conteúdo traduzido e o sitemap. Mantenha a tag de verificação do Search Console fora do bloco gerado. O Node.js e o parser HTML são necessários apenas para gerar e validar as páginas.

```sh
npm ci --prefix tools --ignore-scripts
npm --prefix tools run build
npm --prefix tools test
```

Inclua os HTML gerados e o sitemap no mesmo commit. Nenhum processo de compilação roda no GitHub Pages. Os vídeos H.264 mantêm 330 quadros a 60 fps e usam faststart para iniciar a reprodução durante a transferência.

## Publicação e verificação

O GitHub Pages publica a raiz de `main`. Confira o resultado da implantação no GitHub Actions. Cada página tem URL canônica, Open Graph, dados estruturados e links recíprocos de idioma. As 15 URLs estão no [sitemap.xml](https://feb4rbosa.github.io/portfolio/sitemap.xml).

O arquivo deste projeto fica em `/portfolio/robots.txt`. Os buscadores consultam [a raiz do host](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt), em `https://feb4rbosa.github.io/robots.txt`. Para anunciar o sitemap por esse arquivo, inclua a referência também no site da raiz, preservando as regras dos demais projetos.

Antes de publicar, verifique os três temas e os três idiomas em telas largas e estreitas, navegação por teclado, movimento reduzido, ampliação dos certificados e download do PDF. Meça a fluidez sem gravar a tela.
