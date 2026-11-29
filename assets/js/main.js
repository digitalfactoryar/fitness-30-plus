(function () {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const grid = document.getElementById("product-grid");
  const emptyNote = document.getElementById("empty-note");
  const products = Array.isArray(window.FITNESS_PRODUCTS) ? window.FITNESS_PRODUCTS : [];

  if (!grid) return;
  if (!products.length) {
    if (emptyNote) emptyNote.hidden = false;
    return;
  }

  if (emptyNote) emptyNote.hidden = true;
  products.forEach((product) => {
    if (!product.title || !product.url) return;
    const article = document.createElement("article");
    article.className = "product-card";

    const tag = document.createElement("span");
    tag.className = "product-tag";
    tag.textContent = product.category || "RECURSO DIGITAL";

    const title = document.createElement("h3");
    title.textContent = product.title;

    const description = document.createElement("p");
    description.textContent = product.description || "";

    const link = document.createElement("a");
    link.href = product.url;
    link.target = "_blank";
    link.rel = "nofollow sponsored noopener";
    link.textContent = product.button || "Conocer el recurso ↗";

    article.append(tag, title, description, link);
    grid.appendChild(article);
  });
})();