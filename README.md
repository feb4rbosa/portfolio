# Portfólio de Felipe Barbosa Franceliano

[Visitar o portfólio](https://feb4rbosa.github.io/portfolio/)

Site estático em português sobre análise de dados e desenvolvimento de produtos digitais. Reúne a apresentação de Felipe, quatro projetos, dez cartões de formação e contatos para recrutamento e serviços.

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
- O site não define cookies nem inclui analytics, rastreadores ou formulários. O GitHub Pages [registra endereços IP por segurança](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). O aviso no rodapé descreve a hospedagem e os contatos.

## Publicação e verificação

O GitHub Pages publica a raiz de `main`. Confira o resultado da implantação no GitHub Actions. A página única usa o mesmo endereço em canonical, Open Graph, Person e [sitemap.xml](https://feb4rbosa.github.io/portfolio/sitemap.xml).

O arquivo deste projeto fica em `/portfolio/robots.txt`. Os buscadores consultam [a raiz do host](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt), em `https://feb4rbosa.github.io/robots.txt`. Para anunciar o sitemap por esse arquivo, inclua a referência também no site da raiz, preservando as regras dos demais projetos.

Antes de publicar, verifique os dois temas em telas largas e estreitas, navegação por teclado, movimento reduzido, ampliação dos certificados e download do PDF. Meça a fluidez sem gravar a tela.
