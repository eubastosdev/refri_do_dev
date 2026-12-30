[Português](README.md) · **English**

# Refri do Dev

An animated soda showcase with three flavors: strawberry, avocado and orange. When you switch flavors, the name and the fruit rise to the center of the screen and the background changes color.

This is a study project on CSS animations, based on content from the [DevClub](https://www.youtube.com/@canaldevclub) channel. "Refri" is short for *refrigerante*, Portuguese for soda.

## How it works

- Each flavor is an `.item` block, and only the one with the `active` class is visible
- The **<** and **>** buttons move that class with JavaScript; after the last flavor, the showcase returns to the first
- When a block appears, the CSS triggers the `toActive` animation, defined with `@keyframes`
- The background color comes from the `--background` CSS variable, declared on each block in the HTML

## Tech stack

HTML5 · CSS3 · JavaScript

## Getting started

There is nothing to install. Clone the repository and open `index.html` in your browser:

```bash
git clone https://github.com/eubastosdev/refri_do_dev.git
```

## Project structure

```text
index.html        The three flavors and the buttons
css/style.css     Positioning and animation
js/script.js      Switches the active flavor
assets/img/       Cans and fruit
```

## Adding a flavor

Copy an `.item` block in `index.html` and change the title, color and images. The JavaScript counts the blocks by itself.

```html
<div class="item" style="--background:#6A4BC4">
    <div class="title">Uva</div>
    <img src="./assets/img/Uva-refrigerante-foregroundBlur.png" alt="Uvas" class="fruit">
    <img src="./assets/img/Uva-refrigerante.png" alt="Lata de refrigerante de uva" class="refrigerante">
</div>
```

## Next steps

- [ ] Adjust the title size on phones, where it gets cut off
- [ ] Fix the alternative text for avocado and orange, which still mentions strawberry
- [ ] Respect `prefers-reduced-motion`

## Credits

Based on content from the [DevClub | Programação](https://www.youtube.com/@canaldevclub) channel.

## Author

**Luiz** · [GitHub](https://github.com/eubastosdev) · [LinkedIn](https://www.linkedin.com/in/luiz-pereira-3803a4335)
