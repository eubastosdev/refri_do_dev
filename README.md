**Português** · [English](README.en.md)

# Refri do Dev

Vitrine animada de refrigerantes com três sabores: morango, abacate e laranja. Ao trocar de sabor, o nome e as frutas sobem até o centro da tela e o fundo muda de cor.

Projeto de estudo de animações em CSS, desenvolvido a partir de um conteúdo do canal [DevClub](https://www.youtube.com/@canaldevclub).

## Como funciona

- Cada sabor é um bloco `.item`, e só o que tem a classe `active` aparece
- Os botões **<** e **>** movem essa classe com JavaScript; depois do último sabor, a vitrine volta ao primeiro
- Quando o bloco aparece, o CSS dispara a animação `toActive`, definida com `@keyframes`
- A cor de fundo vem da variável CSS `--background`, declarada em cada bloco no HTML

## Tecnologias

HTML5 · CSS3 · JavaScript

## Como executar

Não há nada para instalar. Clone o repositório e abra o `index.html` no navegador:

```bash
git clone https://github.com/eubastosdev/refri_do_dev.git
```

## Estrutura

```text
index.html        Os três sabores e os botões
css/style.css     Posicionamento e animação
js/script.js      Troca do sabor ativo
assets/img/       Latas e frutas
```

## Como adicionar um sabor

Copie um bloco `.item` no `index.html` e troque o título, a cor e as imagens. O JavaScript conta os blocos sozinho.

```html
<div class="item" style="--background:#6A4BC4">
    <div class="title">Uva</div>
    <img src="./assets/img/Uva-refrigerante-foregroundBlur.png" alt="Uvas" class="fruit">
    <img src="./assets/img/Uva-refrigerante.png" alt="Lata de refrigerante de uva" class="refrigerante">
</div>
```

## Próximos passos

- [ ] Ajustar o tamanho do título em celulares, onde ele fica cortado
- [ ] Corrigir os textos alternativos de abacate e laranja, que ainda falam em morango
- [ ] Respeitar `prefers-reduced-motion`

## Créditos

Baseado em um conteúdo do canal [DevClub | Programação](https://www.youtube.com/@canaldevclub).

## Autor

**Luiz** · [GitHub](https://github.com/eubastosdev) · [LinkedIn](https://www.linkedin.com/in/luiz-pereira-3803a4335)
