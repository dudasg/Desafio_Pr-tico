# Relatório de Correções — Projeto Moto Nacional

Olá! Este documento resume os pontos que foram revisados e corrigidos no projeto para ajudar você a entender cada ajuste feito no HTML, CSS e JavaScript.

---

## 1. `index.html`

### 1.1. Remoção de `<br>` usados para espaçamento no Hero (linha ~77)
- **Onde estava:** Dentro de `<div class="hero-actions">` na seção `#inicio`.
- **O que estava errado:** Havia 23 tags `<br>` em sequência para tentar empurrar os botões para baixo.
- **Por que isso é um problema:** Além de poluir o HTML, quebras de linha não se adaptam a telas de tamanhos diferentes (no celular, por exemplo, cria um buraco enorme na tela) e atrapalham o layout `flex` de `.hero-actions`.
- **O que mudou:** Os `<br>` foram removidos. O posicionamento e a altura da seção agora são controlados exclusivamente pelo CSS (`.moto-hero`).

### 1.2. Tags HTML desbalanceadas na vitrine da categoria (linhas ~300–303)
- **Onde estava:** Dentro de `.squadro-hero-top`, na área da imagem/ícone da categoria (`.squadro-hero-icon`).
- **O que estava errado:**
  ```html
  <div class="squadro-hero-icon">
      <img src="img/capacete.jpg" alt="Ícone da Categoria" id="cat-hero-img">
  </div>
      <i class="fas fa-helmet-safety" id="cat-hero-icon"></i>
  </div>
  ```
  1. Havia uma `</div>` sobrando, que fechava o bloco antes da hora e deixava o `<i id="cat-hero-icon">` solto fora do círculo.
  2. O caminho `img/capacete.jpg` não existia na pasta `img/` — o arquivo real se chama `capacete.jpg.jpeg`.
- **O que mudou:** A estrutura foi corrigida, mantendo apenas a `<img>` dentro de `.squadro-hero-icon` e ajustando o caminho inicial para `img/capacete.jpg.jpeg`:
  ```html
  <div class="squadro-hero-icon">
      <img src="img/capacete.jpg.jpeg" alt="Ícone da Categoria" id="cat-hero-img">
  </div>
  ```

### 1.3. Tag `</a>` órfã no rodapé (linhas ~386–390)
- **Onde estava:** Dentro de `<footer class="footer">` (`.footer-inner`), logo após `.footer-nav`.
- **O que estava errado:** Havia um fechamento `</a>` sem nenhuma tag `<a>` aberta antes dele.
- **O que mudou:** A tag `</a>` sobrando foi removida.

---

## 2. `style.css`

### 2.1. Classe `.container` ausente e regra inválida (linhas 35–40)
- **Onde estava:** No início do `style.css`, logo após `body`.
- **O que estava errado:**
  1. Todo o HTML usa `class="container"` para centralizar e limitar a largura do conteúdo, mas a classe `.container` não existia no CSS.
  2. Havia uma regra vazia e com erro de sintaxe: `.container hero-content-wrap{ }` (faltava o ponto `.` antes de `hero-content-wrap`).
  3. A classe `.container1` tentava colocar `img/moto-hero2.jpg` manualmente com `margin-top: 5%` e `height: 80dvh`, entrando em conflito com o restante do Hero.
- **O que mudou:** `.container1` e a regra vazia foram removidas, e foi criada a classe `.container`:
  ```css
  .container {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 24px;
  }
  ```

### 2.2. Seletor do Hero incompatível e link de página no lugar de imagem (linhas 183–201)
- **Onde estava:** Seção `2. HERO ENTRADA` (`.hero-mahindra` e `.hero-bg-image`).
- **O que estava errado:**
  1. O CSS definia `.hero-mahindra`, mas no `index.html` a `<section>` se chama `class="moto-hero"`. Por causa dessa diferença de nome, o Hero não recebia `min-height: 100vh`, `display: flex`, `position: relative` nem `overflow: hidden`.
  2. Em `.hero-bg-image`, o `background-image` apontava para a URL de uma notícia do Estadão (`https://www.estadao.com.br/...`), que é uma página HTML e não um arquivo de imagem.
- **O que mudou:**
  - `.hero-mahindra` foi renomeado para `.moto-hero`.
  - `.hero-bg-image` passou a usar a imagem local `url('img/moto-hero2.jpg')` centralizada.

### 2.3. Ajuste do círculo de imagem da vitrine (`.squadro-hero-icon`, linhas 585–606)
- **Onde estava:** Estilo da página dedicada da vitrine (`#pagina-vitrine-acessorio`).
- **O que estava errado:** O contêiner circular (`.squadro-hero-icon`) não tinha `overflow: hidden` nem regras para dimensionar a `<img>` dentro dele, fazendo a imagem vazar para fora do círculo ou distorcer o layout.
- **O que mudou:** Foram adicionados `overflow: hidden`, `flex-shrink: 0` e a regra `.squadro-hero-icon img` com `width: 100%; height: 100%; object-fit: cover;` para encaixar a foto perfeitamente dentro do círculo.

### 2.4. Responsividade no mobile (`@media (max-width: 960px)`, linhas 1102–1121)
- **Onde estava:** Bloco de media query no final do `style.css`.
- **O que estava errado:**
  1. A regra `.hero-giant-title { font-size: 3.6rem; }` estava comentada, deixando o título gigante (`5.5rem`) estourar a largura em telas de celular.
  2. A imagem mobile estava dentro de `.container1` em vez de `.hero-bg-image`.
- **O que mudou:** `.hero-bg-image` passou a trocar para `url('img/moto-hero.jpg')` no mobile, `.hero-giant-title { font-size: 3.6rem; }` foi reativado e a regra antiga de `.container1` foi removida.

---

## 3. `script.js`

### 3.1. Caminhos de imagens inexistentes em `categoriesData` (linhas 12, 103 e 133)
- **Onde estava:** Objeto `categoriesData` nas categorias `capacetes`, `freios-pneus` e `acessorios-gerais`.
- **O que estava errado:** Alguns arquivos configurados no JS não existiam na pasta `img/`:
  - `capacetes`: `"img/capacete.jpg"` (o arquivo real é `capacete.jpg.jpeg`)
  - `freios-pneus`: `"img/acessorio4.jpg"` (não existe)
  - `acessorios-gerais`: `"img/acessorio5.jpg"` (não existe)
- **O que mudou:** Atualizados para imagens reais da pasta `img/`:
  - `capacetes`: `"img/capacete.jpg.jpeg"`
  - `freios-pneus`: `"img/pneu.jpeg"`
  - `acessorios-gerais`: `"img/luvas.jpeg"`

### 3.2. Atualização da imagem da categoria em `renderCategory()` (linhas 181–185)
- **Onde estava:** Função `renderCategory(catKey)`.
- **O que estava errado:** O código fazia:
  ```js
  const heroIcon = document.getElementById("cat-hero-icon");
  heroIcon.className = `fas ${data.icon}`;
  ```
  Porém nenhuma categoria em `categoriesData` tinha a propriedade `icon` (`data.icon` era `undefined`), e a imagem `#cat-hero-img` nunca era trocada ao mudar de categoria.
- **O que mudou:** Passou a atualizar diretamente `#cat-hero-img`:
  ```js
  const heroImg = document.getElementById("cat-hero-img");
  if (heroImg) {
      heroImg.src = data.img;
      heroImg.alt = data.breadcrumb;
  }
  ```

### 3.3. Seletor do efeito parallax no Hero (linha 350)
- **Onde estava:** Seção `4. PARALLAX SUTIL NA MOTO DO HERO AO MOVER O MOUSE`.
- **O que estava errado:** `const heroBg = document.querySelector(".container1");` apontava para a classe antiga removida.
- **O que mudou:** Atualizado para `const heroBg = document.querySelector(".hero-bg-image");`, aplicando o movimento na imagem de fundo real do Hero.

---

## Dicas para os próximos projetos
- Sempre confira **exatamente** o nome e a extensão dos arquivos na pasta `img/` (por exemplo, `.jpg` vs `.jpeg` vs `.jpg.jpeg`).
- Evite usar vários `<br>` para criar espaçamento; prefira `margin`, `padding` ou `flexbox`/`grid` no CSS.
- Mantenha os nomes das classes consistentes entre HTML, CSS e JavaScript (ex.: `.moto-hero` e `.hero-bg-image`).
- Use o **Inspecionar Elemento (F12)** do navegador na aba *Console* e *Network* para identificar rapidamente imagens quebradas (`404`) ou erros de JavaScript.
