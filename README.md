# Portfólio · Vinicius André

Site pessoal feito com HTML, CSS e JavaScript puros, sem dependências e sem etapa de build.

- Português e inglês (botão PT/EN no topo; o idioma inicial segue o navegador)
- Fundo em pixel art que aproxima, desfoca e ganha o verde Forest (#064734) conforme a página rola; textos e cards em Leaf (#E0FFC2)
- Segunda paisagem que aparece com fade-in a partir de "Ferramentas que uso" e fica até o fim, com uma árvore que cresce pixel a pixel no morro
- Modo dia e noite (segue o sistema; o botão troca e lembra a escolha)
- Responsivo, de 360px a telas largas

## Arquitetura em camadas

Cada camada tem um papel: o HTML guarda a estrutura e o conteúdo, o CSS cuida da aparência e o JavaScript cuida do comportamento.

```
index.html                  estrutura e conteúdo (cada texto em PT e EN)

css/                        aparência, carregada nesta ordem:
  tokens.css                cores, fontes e variáveis do tema dia/noite
  base.css                  troca de idioma, reset, utilitários e escopo dos cards
  layout.css                paisagens de fundo, cabeçalho, espaçamento das seções e rodapé
  components.css            peças reutilizáveis: títulos de seção, botões, tags, painéis,
                            terminal e calculadora de SMS
  sections.css              estilos próprios de cada seção, de cima para baixo
  motion.css                ajustes para quem pede "reduzir movimento" (sempre por último)

js/                         comportamento:
  preferences.js            aplica idioma e tema salvos antes de a página aparecer
  core.js                   namespace `Portfolio`, armazenamento local e eventos
  data/tree.js              pixels da árvore (dados, sem lógica)
  modules/                  uma funcionalidade por arquivo
    language.js             botão PT/EN
    theme.js                botão dia/noite
    navigation.js           menu do celular, link ativo e barra de progresso
    hero.js                 tamanho do nome no topo
    scene.js                movimento de câmera na primeira paisagem
    meadow.js               fade-in da segunda paisagem e crescimento da árvore
    cases.js                brilho que segue o cursor nos casos
    sms-calculator.js       calculadora de segmentos de SMS
    contact.js              botão de copiar o e-mail
  main.js                   inicia os módulos na ordem certa

assets/img/                 paisagem.webp, campo.webp, foto-96.jpg, favicon.svg
```

Os módulos não chamam uns aos outros diretamente. Quando o idioma muda, `language.js` avisa com o evento `lang` e quem precisa reage (o nome do topo e a calculadora de SMS).

