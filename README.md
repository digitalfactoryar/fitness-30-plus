# Fitness 30+

Sitio estático en español para Fitness 30+, un proyecto de recursos digitales sobre movimiento, bienestar y vida activa para mujeres mayores de 30 años.

## Estructura

- `index.html`: página principal.
- `assets/css/styles.css`: estilos responsive.
- `assets/js/products.js`: catálogo editable de productos.
- `assets/js/main.js`: renderizado del catálogo.
- `data/products-template.csv`: plantilla para organizar productos.
- `.github/workflows/deploy.yml`: publicación automática en GitHub Pages.

## Publicar con GitHub Pages

1. Abrí **Settings → Pages** en el repositorio.
2. En **Build and deployment**, elegí **GitHub Actions** como source.
3. Confirmá que el workflow `Deploy static site to GitHub Pages` se ejecute desde la rama `main`.
4. Revisá la pestaña **Actions** para ver el resultado de la publicación.

La dirección esperada del sitio es: https://digitalfactoryar.github.io/fitness-30-plus/

## Agregar productos

Editá `assets/js/products.js` y agregá objetos al arreglo `window.FITNESS_PRODUCTS`. Cada producto debe tener un título y un enlace real. Verificá previamente el contenido, las condiciones de afiliación y el enlace proporcionado por la plataforma.

## Buenas prácticas

- No guardar contraseñas, tokens ni claves en este repositorio.
- No publicar enlaces afiliados sin verificar.
- Identificar claramente los enlaces de afiliación y respetar las políticas de cada plataforma.
- Evitar promesas de resultados físicos o médicos garantizados.
- El contenido del sitio es informativo y no reemplaza orientación médica o profesional.
