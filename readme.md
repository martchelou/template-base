# Template Base

Projeto base para criar, estilizar e processar requisições de uma página web com HTML5, CSS3 e JavaScript.

## Dependências de desenvolvimento

Crie um projeto node. Dê um nome e descrição ao projeto.

> `npm init -y`

Instale o esbuild como dependência de desenvolvimento para monitorar os arquivos js.

> `npm i -D esbuild` # para javascript (instalação no projeto)

Instale o sass para gerenciar os blocos de código css em arquivos scss separados. Eu prefiro manter ele global pois uso em vários projetos.

> `npm i -g sass` # para css (instalação global)

Cada um será configurado separadamente para rodar em segundo plano como parte ou todos juntos. Veja o arquivo `package.json`, no bloco de `scripts`, para conferir como cada comando é executado.

## Server dev tool

Há um servidor local para desenvolvimento com sass e live reload para js no mesmo comando

> `npm run dev:server`

Para minificar e concatenar os arquivos com sass

> `npm run dev:css`

Para minificar e gerar o bundle js

> `npm run dev:js`

Para iniciar o desenvolvimento com tudo junto js/css/server

> `npm run dev`
